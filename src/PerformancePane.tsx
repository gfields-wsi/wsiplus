import { X, Triangle, CaretDown } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import type { ReactNode, MouseEvent } from 'react';
import type { Customer } from './demo';
import { money } from './demo';
import { products, analytics, revenueSummary } from './fixtures';
const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
export function PerformancePane({ customer, drawer, onClose, onProfile, menuOpen, controls }: {
 customer: Customer;
 drawer: string;
 onClose: () => void;
 onProfile: (event: MouseEvent<HTMLButtonElement>) => void;
 menuOpen: boolean;
 controls: (section: string) => ReactNode;
}) {
 const [expanded,setExpanded]=useState(false);
 useEffect(()=>setExpanded(false),[customer.id]);
 return <aside className={`performance performance-flat ${drawer === 'performance' ? 'open' : ''}`} role={drawer === 'performance' ? 'dialog' : undefined} aria-modal={drawer === 'performance' ? true : undefined} aria-label="Marketing performance" inert={drawer === 'nav'}>
  <button className="drawer-close" aria-label="Close performance" onClick={onClose}><X /></button>
  <div className="performance-top"><img className="customer-logo" src={asset(customer.logo)} alt={customer.name}/><button className="profile" aria-label="Open profile menu" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={onProfile}><img src={asset('avatar.jpg')} alt="User profile"/></button></div>
  <div className="performance-content">
   <section id="purchases" className="purchases">
    <div className="section-heading"><h2>Top Purchases</h2>{controls('purchases')}</div>
    <div className="table-wrap"><table><caption className="sr-only">Top {expanded ? 'ten' : 'five'} products ranked by units sold</caption><thead><tr><th>Product</th><th>Sessions</th><th>Conversions</th><th>Sales</th></tr></thead><tbody id="purchase-rows">{products.slice(0,expanded?10:5).map(p=><tr key={p.product}><td><span>{p.product}</span></td><td>{p.sessions.toLocaleString()}</td><td>{p.conversion.toFixed(2)}%</td><td>{money(p.gross)}</td></tr>)}</tbody></table></div>
    <button className="purchases-toggle" aria-expanded={expanded} aria-controls="purchase-rows" onClick={()=>setExpanded(value=>!value)}>{expanded?'Show top 5':'View all 10'}<CaretDown size={16} aria-hidden="true"/></button>
   </section>
   <section id="performance" className="sales">
    <div className="section-heading"><h2>Sales Performance</h2>{controls('performance')}</div>
    <div className="flat-analytics">
     <section className="weekly-traffic" aria-labelledby="weekly-traffic-title"><h3 id="weekly-traffic-title">Weekly Web Traffic</h3>
      <div className="weekly-bars" role="img" aria-label={`Weekly web traffic, Sunday to Saturday: ${analytics.traffic.map(n=>(n*1000).toLocaleString()).join(', ')}`}>{analytics.traffic.map((n,i)=><div className="weekly-day" key={i}><div className="weekly-bar-track"><div className="weekly-bar" style={{height:`${n/Math.max(...analytics.traffic)*100}%`}}/></div><span>{'SMTWTFS'[i]}</span></div>)}</div>
     </section>
     <div className="revenue-summary">{[{label:'Weekly Revenue',value:revenueSummary.weekly,change:revenueSummary.weeklyChange},{label:'Monthly Revenue',value:analytics.revenue,change:revenueSummary.monthlyChange}].map(metric=><section className="flat-revenue" key={metric.label} aria-label={metric.label}><h3>{metric.label}</h3><div className="revenue-metric"><span className="revenue-value">{money(metric.value)}</span><span className="metric-change"><Triangle size={12} weight="fill" aria-hidden="true"/>{metric.change}%</span></div></section>)}</div>
    </div>
   </section>
  </div>
 </aside>;
}
