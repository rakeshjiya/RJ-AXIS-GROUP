import { useEffect, useRef, useState } from 'react';
import { Sparkles, MessageCircle, X, Send, RotateCcw, ArrowUpRight, AlertCircle } from 'lucide-react';
const greeting={role:'assistant',content:"Hi! I'm AKSHA, RJ Axis Group’s AI assistant. I can help you explore our digital services, industrial IoT products, or find the right person to speak with. What would you like to know?"};
const suggestions=['What digital services do you offer?','How does factory monitoring work?','Tell me about AI vision inspection.','How can I get a quote?'];

export default function Aksha(){
  const [open,setOpen]=useState(false),[messages,setMessages]=useState([greeting]),[draft,setDraft]=useState(''),[pending,setPending]=useState(false),[error,setError]=useState('');
  const scroller=useRef(null),input=useRef(null),fab=useRef(null),panel=useRef(null),controller=useRef(null),operating=useRef(false);
  useEffect(()=>{if(open){(window.matchMedia('(pointer: coarse), (max-width: 760px)').matches?panel.current:input.current)?.focus({preventScroll:true});}},[open]);
  useEffect(()=>{if(open&&scroller.current){scroller.current.scrollTop=scroller.current.scrollHeight;}},[messages,pending,error,open]);
  useEffect(()=>()=>controller.current?.abort(),[]);
  function close(){setOpen(false);fab.current?.focus({preventScroll:true});}
  function reset(){controller.current?.abort();controller.current=null;operating.current=false;setMessages([greeting]);setDraft('');setPending(false);setError('');input.current?.focus({preventScroll:true});}
  async function request(history) {
    if(operating.current) return;
    operating.current=true;setError('');setPending(true);
    const abort=new AbortController();controller.current=abort;
    try{
      const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.filter(m=>m!==greeting).slice(-12)}),signal:abort.signal});
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||'AKSHA is temporarily unavailable. Please try again or contact our team.');
      if(typeof data.reply!=='string'||!data.reply.trim())throw new Error('AKSHA returned an empty response. Please try again.');
      if(controller.current===abort)setMessages(previous=>[...previous,{role:'assistant',content:data.reply}]);
    }catch(err){
      if(err.name!=='AbortError'&&controller.current===abort)setError(err.message==='Failed to fetch'?'Unable to reach AKSHA. Check your connection and try again.':err.message);
    }finally{
      if(controller.current===abort){controller.current=null;operating.current=false;setPending(false);}
    }
  }
  function send(text) {
    const value=text.trim();if(!value||operating.current)return;
    const history=[...messages,{role:'user',content:value}];setMessages(history);setDraft('');request(history);
  }
  return <>
    <button ref={fab} className={'aksha-launch'+(open?' launched':'')} onClick={()=>open?close():setOpen(true)} aria-label={open?'Close AKSHA chat':'Chat with AKSHA'} aria-controls="aksha-panel" aria-expanded={open}>{open?<X size={24}/>:<><span className="launch-icon"><Sparkles size={21}/></span><span>Ask AKSHA<small>AI assistant</small></span><MessageCircle className="launch-message" size={20}/></>}</button>
    {open&&<section ref={panel} tabIndex={-1} id="aksha-panel" className="aksha-panel" aria-label="AKSHA AI assistant" onKeyDown={e=>{if(e.key==='Escape')close();}}>
      <header className="aksha-header"><span className="aksha-avatar"><Sparkles size={22}/></span><div className="aksha-name"><strong>AKSHA</strong><small>RJ Axis Group AI assistant</small></div><button type="button" onClick={reset} aria-label="New conversation" title="New conversation"><RotateCcw size={17}/></button><button type="button" onClick={close} aria-label="Close chat"><X size={21}/></button></header>
      <div ref={scroller} className="aksha-log" role="log" aria-label="Conversation" aria-live="polite">
        {messages.map((m,i)=><div className={'message '+m.role} key={i}><span className="message-label">{m.role==='assistant'?'AKSHA':'You'}</span><p>{m.content}</p></div>)}
        {messages.length===1&&!pending&&<div className="suggestions">{suggestions.map(s=><button key={s} type="button" onClick={()=>send(s)}>{s}<ArrowUpRight size={13}/></button>)}</div>}
        {pending&&<div className="message assistant"><span className="message-label">AKSHA</span><p className="typing"><i/><i/><i/><span className="sr-only">Thinking</span></p></div>}
        {error&&<div className="aksha-error" role="alert"><AlertCircle size={16}/><div>{error}<div className="error-actions"><button type="button" onClick={()=>request(messages)}>Retry</button><a href="#contact" onClick={close}>Talk to our team</a></div></div></div>}
      </div>
      <div className="aksha-bottom"><form onSubmit={e=>{e.preventDefault();send(draft);}}><label className="sr-only" htmlFor="aksha-input">Your message</label><input id="aksha-input" ref={input} maxLength={2000} autoComplete="off" placeholder="Ask me anything about RJ Axis…" value={draft} onChange={e=>setDraft(e.target.value)}/><button type="submit" disabled={pending||!draft.trim()} aria-label="Send message"><Send size={18}/></button></form><p>AI-generated answers may be inaccurate. Messages are processed by OpenAI; avoid sensitive information. <a href="#contact" onClick={close}>Contact our team.</a></p></div>
    </section>}
  </>;
}
