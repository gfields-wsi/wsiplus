import {useEffect,useId,useRef,useState} from 'react';
import {CaretDown,Check} from '@phosphor-icons/react';
import type {Customer} from './demo';
export function CustomerSelector({customers,value,onChange}:{customers:Customer[];value:string;onChange:(value:string)=>void}){
 const [open,setOpen]=useState(false),[active,setActive]=useState(0);const root=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null);const id=useId();
 const selected=customers.findIndex(customer=>customer.id===value);
 useEffect(()=>{if(!open)return;const outside=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node))setOpen(false)};document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[open]);
 useEffect(()=>{setOpen(false)},[value]);
 function choose(index:number){onChange(customers[index].id);setOpen(false);trigger.current?.focus()}
 return <div className="customer-select" ref={root} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setOpen(false)}}>
  <button ref={trigger} className="customer-trigger" role="combobox" aria-label="Customer" data-value={value} aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-activedescendant={open?`${id}-${active}`:undefined} onClick={()=>{setActive(selected);setOpen(previous=>!previous)}} onKeyDown={event=>{
   if(event.key==='Escape'&&open){event.preventDefault();event.stopPropagation();setOpen(false);return}
   if(event.key==='Tab'){setOpen(false);return}
   if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();event.stopPropagation();if(!open){setActive(selected);setOpen(true)}else setActive(index=>event.key==='Home'?0:event.key==='End'?customers.length-1:(index+(event.key==='ArrowUp'?-1:1)+customers.length)%customers.length);return}
   if((event.key==='Enter'||event.key===' ')&&open){event.preventDefault();event.stopPropagation();choose(active)}
  }}><span>{customers[selected].domain}</span><CaretDown size={16}/></button>
  {open&&<ul id={id} role="listbox" aria-label="Customers" className="customer-options">{customers.map((customer,index)=><li id={`${id}-${index}`} key={customer.id} role="option" aria-selected={index===active} className={index===active?'highlighted':''} onPointerDown={event=>event.preventDefault()} onPointerMove={()=>setActive(index)} onClick={()=>choose(index)}><span>{customer.domain}</span>{customer.id===value&&<Check size={16} aria-hidden="true"/>}</li>)}</ul>}
 </div>
}
