import { assistantResponse } from './assistantResponses';
import { useEffect, useRef, useState } from 'react';
import { Circle, CheckCircle, DownloadSimple, ShareNetwork } from '@phosphor-icons/react';
import { AUDIT_STAGES, activeStage, stageProgress } from './audit';
import type { AuditRun } from './audit';
export function AuditCard({ run, reportUrl, onShare, onDownload, followProgress }: {
    run: AuditRun;
    reportUrl: string;
    followProgress: boolean;
    onShare: () => void;
    onDownload: () => void;
}) {
    const element = useRef<HTMLElement>(null);
    const [phase, setPhase] = useState<'progress'|'settling'|'exiting'|'report'>(() => (run.status === 'complete' || run.status === 'partial') ? 'report' : 'progress');
    useEffect(() => {
        if (run.status !== 'complete' && run.status !== 'partial' || phase !== 'progress') return;
        setPhase('settling');
    }, [run.status, phase]);
    useEffect(() => {
        if (phase !== 'settling' && phase !== 'exiting') return;
        const timer = window.setTimeout(() => setPhase(phase === 'settling' ? 'exiting' : 'report'), phase === 'settling' ? 650 : 260);
        return () => window.clearTimeout(timer);
    }, [phase]);
    useEffect(() => {
        if (phase !== 'report' || !followProgress) return;
        const card = element.current, box = card?.closest('.conversation');
        if (!card || !box) return;
        const bounds = box.getBoundingClientRect(), target = card.getBoundingClientRect();
        if (target.top < bounds.top || target.bottom > bounds.bottom)
            box.scrollTop += target.top - bounds.top - 16;
    }, [phase, followProgress]);
    useEffect(() => {
        if (!followProgress)
            return;
        const card = element.current, box = card?.closest('.conversation'), row = card;
        if (!box || !row)
            return;
        const bounds = box.getBoundingClientRect(), target = row.getBoundingClientRect();
        if (target.bottom > bounds.bottom - 12)
            box.scrollTop += Math.min(target.bottom - bounds.bottom + 24, target.top - bounds.top - 12);
        else if (target.top < bounds.top + 12)
            box.scrollTop -= bounds.top - target.top + 24;
    }, [followProgress]);
    if (phase === 'report')
        return <article ref={element} className="audit-complete audit-report-enter" data-testid="audit-complete" data-customer={run.customerId} data-site={run.site} data-runid={run.id}>
  <a href={reportUrl} target="_blank" rel="noopener noreferrer" className="audit-report-link"><span className="audit-report-heading"><span>SEO Audit Report</span><CheckCircle size={26} aria-label="Audit complete"/></span><span className="audit-site">{run.site}</span></a>
  <div className="audit-report-actions"><button title="Share" aria-label="Share SEO audit report" onClick={onShare}><ShareNetwork size={26}/></button><button title="Download" aria-label="Download SEO audit report" onClick={onDownload}><DownloadSimple size={27}/></button></div>

 </article>;
    const stopped = run.status === 'stopped';
    const failed = run.status === 'failed';
    const current = activeStage(run);
    const overall = Math.min(100, (run.stage||0)/AUDIT_STAGES.length*100);
    return <article ref={element} className={`audit-progress audit-compact${stopped ? ' audit-stopped' : ''}${phase === 'exiting' ? ' audit-progress-exit' : ''}`} style={(run.status === 'complete' || run.status === 'partial') ? {maxHeight: phase === 'exiting' ? 108 : element.current?.scrollHeight ?? 1200} : undefined} data-testid="audit-progress" data-customer={run.customerId} data-site={run.site} data-runid={run.id} aria-label="SEO audit progress">
  <h2>{failed ? 'SEO Audit Could Not Finish' : stopped ? 'SEO Audit Stopped' : 'Conducting SEO Audit'}</h2><p className="audit-site">{run.site}</p>{failed?<p role="alert">{run.error||"The website could not be assessed. Please try again."}</p>:<p>{run.pagesChecked||0} pages reviewed</p>}
  <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{stopped ? assistantResponse('R041') : (run.status === 'complete' || run.status === 'partial') ? assistantResponse('R042') : `${AUDIT_STAGES[current]} — stage ${current + 1} of ${AUDIT_STAGES.length}`}</div>
  <div className="audit-overall-label"><span>{stopped ? `Stopped at step ${current + 1} of ${AUDIT_STAGES.length}` : `Step ${current + 1} of ${AUDIT_STAGES.length}`}</span><span>{failed ? "Unavailable" : stopped ? "Stopped" : "In progress"}</span></div>
  <div className="audit-overall-track" role="progressbar" aria-label="Overall SEO audit progress" aria-valuemin={0} aria-valuemax={100} aria-valuetext={failed?"Failed":stopped?"Stopped":`${AUDIT_STAGES[current]}, ${run.pagesChecked||0} pages reviewed`}><span style={{width:`${overall}%`}}/></div>
  <ol>{AUDIT_STAGES.map((stage, index) => {
            const progress = stageProgress(run, index), complete = progress === 100;
            return <li key={stage} className={complete ? 'stage-complete' : index === current && !stopped && !failed ? 'stage-active' : 'stage-pending'}>
   <span className="audit-stage-icon">{complete ? <CheckCircle size={21} weight="fill" aria-label={`${stage} complete`}/> : index === current && !stopped && !failed ? <span className="audit-spinner" aria-label={`${stage} in progress`}/> : <Circle size={21} aria-label={`${stage} pending`}/>}</span><span className="audit-stage-label">{stage}</span>
  </li>;
        })}</ol>
 </article>;
}
