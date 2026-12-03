import { assistantResponse } from './assistantResponses';
import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { Lifebuoy, Wallet, ToggleLeft, CaretDown, ArrowUp, Square, ArrowClockwise, DownloadSimple, ShareNetwork, List, ChartBar, X, Check, UserCircle, TreeStructure, UserSwitch, SignOut } from '@phosphor-icons/react';
import '@fontsource/outfit/300.css';
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import './style.css';
import './reference.css';
import './functional.css';
import './typography.css';
import './balancedLayout.css';
import './chatAppearance.css';
import { CHAT_APPEARANCE } from './chatAppearance';
import { customers, actions } from './demo';
import { products, analytics, revenueSummary } from './fixtures';
import { AuditStore, requestedAuditUrl } from './audit';
import { converse } from './conversation';
import type { ConversationMemory } from './conversation';
import { AuditCard } from './AuditCards';
import { PerformancePane } from './PerformancePane';
import { CustomerSelector } from './CustomerSelector';
const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
type Entry = {
    kind: 'text';
    id: string;
    role: 'user' | 'assistant';
    text: string;
} | {
    kind: 'audit';
    id: string;
    runId: string;
};

export function App() {
    const [customerId, setCustomerId] = useState('pela'), [chats, setChats] = useState<Record<string, Entry[]>>({}), [input, setInput] = useState(''), [dialog, setDialog] = useState(''), [drawer, setDrawer] = useState(''), [menuOpen, setMenuOpen] = useState(false), [toast, setToast] = useState(''), [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches), [helper, setHelper] = useState(''), [refreshing, setRefreshing] = useState(''), [shareUrl, setShareUrl] = useState(''), [menuAnchor,setMenuAnchor]=useState({top:4,right:20,paddingRight:30});
    const [store] = useState(() => new AuditStore());
    const runs = useSyncExternalStore(store.subscribe, store.getSnapshot);
    const field = useRef<HTMLTextAreaElement>(null), conversation = useRef<HTMLDivElement>(null), modal = useRef<HTMLDialogElement>(null), menu = useRef<HTMLDivElement>(null), profile = useRef<HTMLElement | null>(null), drawerTrigger = useRef<{
        kind: string;
        element: HTMLElement;
    } | null>(null), previousFocus = useRef<HTMLElement | null>(null), sequence = useRef(0);
    const conversationMemory = useRef<Record<string,ConversationMemory>>({});
    const sessionVersion = useRef(0), reportRequests = useRef(new Set<AbortController>()), feedbackTimers = useRef(new Set<ReturnType<typeof setTimeout>>());
    useEffect(() => () => { reportRequests.current.forEach(controller => controller.abort()); feedbackTimers.current.forEach(timer => clearTimeout(timer)); }, []);
    const customer = customers.find(c => c.id === customerId)!;
    const entries = chats[customerId] || [];
    const [reportErrorUrl,setReportErrorUrl]=useState('');
    const working = runs.some(run => run.customerId === customerId && run.status === 'running');
    useEffect(() => { if (!reduced) { const image = new Image(); image.src = asset('bear-working.gif'); } }, [reduced]);
    useEffect(() => { const stop = store.startClock(); return () => { stop(); store.reset(); }; }, [store]);
    useEffect(() => {
        let i = 0;
        const id = setInterval(() => {
            setHelper('Task WSI+'.slice(0, ++i));
            if (i >= 9)
                clearInterval(id);
        }, 110);
        return () => clearInterval(id);
    }, []);
    useEffect(() => {
        if (!toast)
            return;
        const id = setTimeout(() => setToast(''), 3200);
        return () => clearTimeout(id);
    }, [toast]);
    useEffect(() => {
        const box = conversation.current;
        if (box && box.lastElementChild) {
            const top = box.lastElementChild.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
            box.scrollTo({ top: Math.max(0, top - 12), behavior: reduced ? 'instant' : 'smooth' });
        }
    }, [entries.length, working, customerId, reduced]);
    useEffect(() => { const media = matchMedia('(prefers-reduced-motion: reduce)'); const change = () => setReduced(media.matches); media.addEventListener('change', change); return () => media.removeEventListener('change', change); }, []);
    useEffect(() => {
        if (dialog) {
            previousFocus.current = document.activeElement as HTMLElement;
            modal.current?.showModal();
        }
        else {
            modal.current?.close();
            if (previousFocus.current) {
                if (previousFocus.current.getClientRects().length)
                    previousFocus.current.focus();
                else
                    (document.querySelector('.mobile-bar button') as HTMLElement | null)?.focus();
                previousFocus.current = null;
            }
        }
    }, [dialog]);
    useEffect(() => {
        if (!drawer)
            return;
        const panel = document.querySelector(drawer === 'nav' ? '.navigation' : '.performance') as HTMLElement;
        const previous = drawerTrigger.current?.kind === drawer ? drawerTrigger.current.element : document.querySelector<HTMLElement>(`[aria-label="Open ${drawer === 'nav' ? 'navigation' : 'performance'}"]`);
        const first = Array.from(panel.querySelectorAll<HTMLElement>('button,select,a[href]')).find(e => !e.hasAttribute('disabled') && e.getClientRects().length > 0);
        first?.focus();
        return () => {
            drawerTrigger.current = null;
            if (previous?.getClientRects().length)
                previous.focus();
            else
                field.current?.focus();
        };
    }, [drawer]);
    useEffect(() => {
        if (!drawer || menuOpen)
            return;
        const panel = document.querySelector(drawer === 'nav' ? '.navigation' : '.performance') as HTMLElement;
        const visible = () => Array.from(panel.querySelectorAll<HTMLElement>('button,select,a[href]')).filter(e => !e.hasAttribute('disabled') && e.getClientRects().length > 0);
        const trap = (event: KeyboardEvent) => {
            if (event.key === 'Escape')
                setDrawer('');
            if (event.key === 'Tab') {
                event.preventDefault();
                const list = visible(), index = list.indexOf(document.activeElement as HTMLElement);
                list[(index + (event.shiftKey ? -1 : 1) + list.length) % list.length]?.focus();
            }
        };
        document.addEventListener('keydown', trap);
        return () => document.removeEventListener('keydown', trap);
    }, [drawer, menuOpen]);
    useEffect(() => { const resize = () => { setMenuOpen(false); setDrawer(current => (current === 'nav' && innerWidth >= 768) || (current === 'performance' && innerWidth >= 1200) ? '' : current); }; window.addEventListener('resize', resize); return () => window.removeEventListener('resize', resize); }, []);
    useEffect(() => {
        const select = () => {
            const [id, section] = location.hash.slice(1).split('/');
            if (!customers.some(c => c.id === id))
                return;
            setCustomerId(id);
            if (section === 'purchases' || section === 'performance') {
                if (innerWidth < 1200)
                    setDrawer('performance');
                requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ block: 'start' }));
            }
        };
        if ((performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'reload') {
            history.replaceState(null, '', location.pathname + location.search);
        }
        else
            select();
        window.addEventListener('hashchange', select);
        return () => window.removeEventListener('hashchange', select);
    }, []);
    useEffect(() => {
        if (!menuOpen)
            return;
        const previous = profile.current || document.activeElement as HTMLElement;
        const focus = Array.from(menu.current!.querySelectorAll<HTMLElement>('button'));
        (menu.current!.querySelector<HTMLElement>('ul button')||focus[0])?.focus();
        const key = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                setMenuOpen(false);
            }
            else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                const i = focus.indexOf(document.activeElement as HTMLElement);
                focus[(i + (event.key === 'ArrowDown' ? 1 : -1) + focus.length) % focus.length]?.focus();
            }
            else if (event.key === 'Home') {
                event.preventDefault();
                (menu.current!.querySelector<HTMLElement>('ul button')||focus[0])?.focus();
            }
            else if (event.key === 'End') {
                event.preventDefault();
                focus.at(-1)?.focus();
            }
            else if (event.key === 'Tab') {
                event.preventDefault();
                const index = focus.indexOf(document.activeElement as HTMLElement);
                focus[(index + (event.shiftKey ? -1 : 1) + focus.length) % focus.length]?.focus();
            }
        };
        const outside = (event: PointerEvent) => {
            if (!menu.current?.contains(event.target as Node) && !(event.target as Element).closest('.profile')) {
                event.preventDefault();
                setMenuOpen(false);
            }
        };
        document.addEventListener('keydown', key);
        document.addEventListener('pointerdown', outside);
        return () => {
            document.removeEventListener('keydown', key);
            document.removeEventListener('pointerdown', outside);
            if (previous?.getClientRects().length)
                previous.focus();
        };
    }, [menuOpen]);
    function append(id: string, ...items: Entry[]) { setChats(all => ({ ...all, [id]: [...(all[id] || []), ...items] })); }
    function text(role: 'user' | 'assistant', value: string): Entry { return { kind: 'text', role, text: value, id: `message-${++sequence.current}` }; }
    function startAudit(id: string, request = 'Conduct SEO Audit', site?:string, acknowledgement?:string) {
        conversationMemory.current[id]={turn:conversationMemory.current[id]?.turn,topic:'audit-scope',topicFamily:'audit',targetId:id,site:site||customers.find(customer=>customer.id===id)!.domain};
        setCustomerId(id);
        setDrawer('');
        setMenuOpen(false);
        setInput('');
        if (field.current)
            field.current.style.height = 'auto';
        const run = store.start(id, requestedAuditUrl(request,site || customers.find(customer => customer.id === id)!.domain));
        if (!run)
            return;
        append(id, text('user', request), ...(acknowledgement?[text('assistant',acknowledgement)]:[]), { kind: 'audit', id: run.id, runId: run.id });
    }
    function stopTask() {
        const focus=conversationMemory.current[customerId];
        if(focus){delete focus.pending;delete focus.pendingAudit;delete focus.auditDiscussion;}
        store.stop(customerId);
        field.current?.focus();
    }
    function submit(event?: React.FormEvent) {
        event?.preventDefault();
        if (!input.trim())
            return;
        const value = input.trim();
        const result = converse(value,customerId,customers,runs,conversationMemory.current[customerId]);
        conversationMemory.current[customerId]=result.memory;
        setInput('');
        if (field.current) field.current.style.height = 'auto';
        if (result.action === 'audit') {
            if(result.targets?.length){
                delete conversationMemory.current[customerId];
                const cards=result.targets.map(target=>{const run=store.start(customerId,requestedAuditUrl(value,target.site));return {kind:'audit' as const,id:run.id,runId:run.id}});
                append(customerId,text('user',value),...(result.text?[text('assistant',result.text)]:[]),...cards);
            }else startAudit(result.customerId,value,result.site,result.text);
        }
        else if(result.action==='report'){
            append(customerId,text('user',value),text('assistant',result.text));
            const selectedRun=runs.find(run=>run.id===result.runId);
            if(selectedRun?.reportUrl){if(result.operation==='open')window.open(selectedRun.reportUrl,'_blank','noopener,noreferrer');
            else if(result.operation==='download')void downloadReport(selectedRun.reportUrl);
            else void share(selectedRun.reportUrl,'SEO Audit Report');}
        }
        else {
            if (result.action === 'stop') stopTask();
            append(customerId,text('user',value),text('assistant',result.text));
        }
    }
    function switchCustomer(id: string) {
        conversationMemory.current={};
        setCustomerId(id);
        setInput('');
        setDrawer('');
        setMenuOpen(false);
        if (field.current)
            field.current.style.height = 'auto';
    }
    function reset(quiet = false) {
        sessionVersion.current++;
        setReduced(matchMedia('(prefers-reduced-motion: reduce)').matches);
        document.querySelectorAll('.navigation,.performance').forEach(element => { element.scrollTop = 0; });
        reportRequests.current.forEach(controller => controller.abort());
        reportRequests.current.clear();
        feedbackTimers.current.forEach(timer => clearTimeout(timer));
        feedbackTimers.current.clear();
        setRefreshing('');
        setShareUrl('');
        history.replaceState(null, '', location.pathname + location.search);
        store.reset();
        setChats({});
        conversationMemory.current={};
        setCustomerId('pela');
        setDrawer('');
        setInput('');
        setDialog('');
        setMenuOpen(false);
        setToast(quiet ? '' : 'Demo reset. Ready for a fresh start.');
        if (field.current)
            field.current.style.height = 'auto';
    }
    async function share(url: string, title: string) {
        const version = sessionVersion.current;
        setShareUrl(url);
        try {
            if (navigator.share)
                await navigator.share({ title, url });
            else {
                await navigator.clipboard.writeText(url);
                if (version === sessionVersion.current)
                    setToast('Link copied');
            }
        }
        catch (error) {
            if ((error as Error).name !== 'AbortError' && version === sessionVersion.current) {
                setDrawer('');
                setMenuOpen(false);
                setDialog('Share link');
            }
        }
    }
    async function downloadReport(reportUrl:string) {
        const controller = new AbortController();
        reportRequests.current.add(controller);
        try {
            const response = await fetch(reportUrl, { signal: controller.signal });
            if (!response.ok)
                throw Error();
            const bytes = await response.arrayBuffer();
            if (new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-')
                throw Error();
            const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = 'WSI-SEO-Audit-Report.pdf';
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
        catch (error) {
            if ((error as Error).name !== 'AbortError'){setReportErrorUrl(reportUrl);setDialog('Report unavailable');}
        }
        finally {
            reportRequests.current.delete(controller);
        }
    }
    function download(section: string) { const rows = section === 'purchases' ? [['Product', 'Sessions', 'Conversion %', 'Sales CAD'], ...products.map(p => [p.product, p.sessions, p.conversion.toFixed(2), p.gross])] : [['Metric', 'Value'], ['Weekly revenue CAD', revenueSummary.weekly], ['Weekly revenue change %', revenueSummary.weeklyChange], ['Monthly revenue CAD', analytics.revenue], ['Monthly revenue change %', revenueSummary.monthlyChange], ...analytics.traffic.map((n, i) => [`Web traffic day ${i + 1}`, n * 1000])]; const csv = rows.map(row => row.map(v => '"' + String(v).replaceAll('"', '""') + '"').join(',')).join('\r\n'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); const link = document.createElement('a'); link.href = url; link.download = `${customer.id}-${section}-sample.csv`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 0); }
    useEffect(() => { const restore = (event: PageTransitionEvent) => { if (event.persisted)
        reset(true); }; window.addEventListener('pageshow', restore); return () => window.removeEventListener('pageshow', restore); }, [store]);
    function exploreTask(id: string) { if (id === 'seo') {
        startAudit(customerId);
        return;
    } const action = actions.find(action => action.id === id)!; setDrawer(''); append(customerId, text('user', action.label), text('assistant', assistantResponse('R034', action.label.toLowerCase()))); }
    function openProfileAction(label: string) { setMenuOpen(false); setDrawer(''); if (label === 'Sign Out') {
        reset(true);
        setToast('Session cleared.');
        return;
    } setDialog(label); }
    const controls = (section: string) => <div className="section-controls"><button title="Refresh" aria-label={`Refresh ${section}`} onClick={() => { setRefreshing(section); const timer = setTimeout(() => { feedbackTimers.current.delete(timer); setRefreshing(''); setToast('Sample data refreshed'); }, 650); feedbackTimers.current.add(timer); }}><ArrowClockwise className={refreshing === section ? 'spin' : ''}/></button><button title="Download" aria-label={`Download ${section}`} onClick={() => download(section)}><DownloadSimple /></button><button title="Share" aria-label={`Share ${section}`} onClick={() => { const url = new URL(location.href); url.hash = `${customerId}/${section}`; void share(url.href, `${customer.name} · ${section}`); }}><ShareNetwork /></button></div>;
    return <div className={`app ${reduced ? 'reduced-motion' : ''}`}>
  <header className="mobile-bar" inert={!!drawer || menuOpen}><button aria-label="Open navigation" onClick={event => { drawerTrigger.current = { kind: 'nav', element: event.currentTarget }; setDrawer('nav'); }}><List /></button><span>WSI<span className="brand-plus">+</span></span><button aria-label="Open performance" onClick={event => { drawerTrigger.current = { kind: 'performance', element: event.currentTarget }; setDrawer('performance'); }}><ChartBar /></button></header>
  {drawer && !menuOpen && <button className="scrim" aria-label="Close panel" onClick={() => setDrawer('')}/>}
  <aside className={`navigation ${drawer === 'nav' ? 'open' : ''}`} role={drawer === 'nav' ? 'dialog' : undefined} aria-modal={drawer === 'nav' ? true : undefined} aria-label="Main navigation" inert={drawer === 'performance' || menuOpen}>
   <button className="drawer-close" aria-label="Close navigation" onClick={() => setDrawer('')}><X /></button><div className="nav-brand"><img src={asset('wsi.jpg')} alt="WSI"/><span>+</span></div>
   <CustomerSelector customers={customers} value={customerId} onChange={switchCustomer}/>

   <nav>{actions.map(action => <button key={action.id} className={action.id === 'seo' && working ? 'active' : ''} onClick={event => { if (event.detail < 2)
        exploreTask(action.id); }}><action.icon size={25}/><span>{action.label}</span></button>)}</nav>
   <div className="nav-bottom">{[{ label: 'Support', icon: Lifebuoy }, { label: 'Billing', icon: Wallet }, { label: 'Settings', icon: ToggleLeft }].map(action => <button key={action.label} onClick={() => { setDrawer(''); setDialog(action.label); }}><action.icon size={25}/>{action.label}</button>)}</div>
  </aside>
  <main className="chat" data-chat-appearance={CHAT_APPEARANCE} inert={!!drawer || menuOpen}>
   <div className="agent-header"><div className={`bear-frame${working ? ' bear-working' : ''}`}><img src={asset(working ? (reduced ? 'bear-working-still.png' : 'bear-working.gif') : (reduced ? 'bear-still.png' : 'bear.gif'))} alt={working ? 'WSI+ bear working on a laptop' : 'WSI+ bear mascot'}/></div><div className="identity"><strong>WSI<span>+</span></strong><span className="agent-status" role="status" aria-live="polite">{working ? '🛠️ is working' : 'Is Ready'}</span></div></div>
   {entries.length === 0 ? <div className="welcome"><div className="suggestions">{actions.filter(a => ['prospects', 'outbound', 'seo'].includes(a.id)).map(action => <button key={action.id} onClick={event => { if (event.detail < 2)
            exploreTask(action.id); }}><action.icon size={35}/><span>{action.id === 'prospects' ? 'Find Prospects' : action.label}</span></button>)}</div></div> : <div className="conversation" ref={conversation} aria-label={`${customer.name} conversation`}>
    {entries.map(entry => {
                if (entry.kind === 'audit') {
                    const run = runs.find(r => r.id === entry.runId);
                    return run ? <AuditCard key={entry.id} run={run} followProgress={run.id === runs.filter(item => item.customerId === customerId && item.status === 'running').at(-1)?.id} reportUrl={run.reportUrl||''} onDownload={() => run.reportUrl&&void downloadReport(run.reportUrl)} onShare={() => run.reportUrl&&void share(run.reportUrl, 'SEO Audit Report')}/> : null;
                }
                return <article key={entry.id} className={`message ${entry.role}`}><span className="message-author">{entry.role === 'user' ? 'You' : 'WSI+'}</span><div>{entry.text}</div></article>;
            })}
   </div>}
   <div className="composer-area"><form className="composer" onSubmit={submit}><textarea ref={field} autoFocus aria-label="Task WSI+" placeholder={helper} value={input} rows={1} onChange={event => { setInput(event.target.value); event.target.style.height = 'auto'; event.target.style.height = Math.min(event.target.scrollHeight, 120) + 'px'; }} onKeyDown={event => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                submit();
            }
        }}/><button className={`submit${working ? ' stop-task' : ''}`} type={working ? 'button' : 'submit'} title={working ? 'Stop audit' : 'Submit task'} aria-label={working ? 'Stop audit' : 'Submit task'} disabled={!working && !input.trim()} onClick={working ? event => { event.preventDefault(); stopTask(); } : undefined}>{working ? <Square size={19} weight="fill"/> : <ArrowUp size={25}/>}</button></form></div>
  </main>
  <PerformancePane customer={customer} drawer={drawer} menuOpen={menuOpen} onClose={() => setDrawer('')} onProfile={event => { profile.current = event.currentTarget;const rect=event.currentTarget.getBoundingClientRect();const right=0;setMenuAnchor({top:rect.top-35,right,paddingRight:innerWidth-right-rect.right-1});setMenuOpen(open => !open); }} controls={controls}/>
  {menuOpen && <><div className="profile-menu-shade" aria-hidden="true"/><div className="profile-flyout" style={{top:menuAnchor.top,right:menuAnchor.right,paddingRight:menuAnchor.paddingRight,maxHeight:`calc(100dvh - ${menuAnchor.top+12}px)`}} ref={menu} role="dialog" aria-modal="true" aria-label="Profile menu">
   <div className="profile-menu-identity"><div><strong>John Smith</strong><span>jsmith@wsi.ai</span></div><button className="profile-menu-photo" aria-label="Close profile menu" onClick={()=>setMenuOpen(false)}><img src={asset('avatar.jpg')} alt="John Smith"/></button></div>
   <ul>{[{ label: 'Profile', icon: UserCircle }, { label: 'WSI Directory', icon: TreeStructure }, { label: 'Switch Accounts', icon: UserSwitch }, { label: 'Sign Out', icon: SignOut }].map(item => <li key={item.label}><button onClick={() => openProfileAction(item.label)}><item.icon size={27}/><span>{item.label}</span></button></li>)}</ul>
  </div></>}
  <dialog ref={modal} aria-labelledby="dialog-title" onCancel={() => setDialog('')} onClick={event => {
            if (event.target === modal.current)
                setDialog('');
        }}><div className="dialog-heading"><h2 id="dialog-title">{dialog}</h2><button aria-label="Close dialog" onClick={() => setDialog('')}><X /></button></div>
   {dialog === 'Profile' ? <div className="account-panel"><img src={asset('avatar.jpg')} alt="John Smith"/><strong>John Smith</strong><span>jsmith@wsi.ai</span></div> : dialog === 'WSI Directory' ? <div className="account-panel"><strong>John Smith</strong><span>jsmith@wsi.ai</span></div> : dialog === 'Switch Accounts' ? <div className="account-panel"><strong>John Smith</strong><span>jsmith@wsi.ai</span><p>This is your current account.</p><button className="reset-button" onClick={() => setDialog('')}>Continue as John Smith</button></div> : dialog === 'Support' ? <><p>WSI+ support</p><p>John Smith · jsmith@wsi.ai</p><p>Audits review public website pages and generate a report from the observations collected.</p></> : dialog === 'Billing' ? <><span className="plan-badge">SAMPLE PLAN</span><h3>WSI+ Professional</h3><p>Your dedicated digital marketing workspace.</p><div className="billing-line"><span>Monthly subscription</span><strong>$199 CAD</strong></div><p className="muted">Illustrative billing details. There is no active subscription or payment processing.</p></> : dialog === 'Report unavailable' ? <p>{assistantResponse('R040')} <a href={reportErrorUrl} target="_blank" rel="noopener noreferrer">Open the report directly</a>.</p> : dialog === 'Share link' ? <><p>Copy this link:</p><input aria-label="Share link" readOnly value={shareUrl} onFocus={event => event.target.select()}/></> : <><label className="setting-row"><span>Reduce motion<small>Use a still mascot and disable transitions.</small></span><input type="checkbox" checked={reduced} onChange={event => setReduced(event.target.checked)}/></label><button className="reset-button" onClick={() => reset()}><ArrowClockwise /> Reset demo</button></>}
  </dialog>
  {toast && <div className="toast" role="status"><Check size={18}/>{toast}</div>}
 </div>;
}
