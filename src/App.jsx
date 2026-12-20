import { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowRight, Menu, X, Globe, Factory, Activity, ScanLine, TrendingUp, Search, Workflow, ShieldCheck, Code2, Target, Compass, Handshake, Check, Phone, Mail, MapPin, ChevronRight } from 'lucide-react';
import { contact, digitalServices, products, values, interests } from './content.js';
import Aksha from './Aksha.jsx';

const icons = { Globe, Factory, Activity, ScanLine, TrendingUp, Search, Workflow, ShieldCheck, Code2 };
const navigation = [['Businesses', '#businesses'], ['About', '#about'], ['Digital', '#digital'], ['Products', '#products'], ['Story', '#story']];
function Brand() {
  return <a href="#top" className="brand" aria-label="RJ Axis Group home"><img src="/favicon.svg" alt="" width="45" height="45"/><span>RJ AXIS <strong>GROUP</strong><small>Technology • Industry • Growth</small></span></a>;
}
function Header() {
  const [open,setOpen] = useState(false);
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false); }
    document.addEventListener('keydown',onKey);
    return () => document.removeEventListener('keydown',onKey);
  },[]);
  return <header className="top"><div className="wrap bar"><Brand/><button className="menu-toggle" aria-expanded={open} aria-controls="nav" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav id="nav" className={open?'open':''} aria-label="Main navigation">{navigation.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Let's talk <ArrowUpRight size={16}/></a></nav></div></header>;
}
function SectionHeading({kicker,title,description,center=false}) {
  return <div className={'section-heading'+(center?' center':'')}><p className="kicker">{kicker}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>;
}
function ButtonLink({href,children,variant='primary',onClick}) {
  return <a className={'button '+variant} href={href} onClick={onClick}>{children}<ArrowUpRight size={18} aria-hidden="true"/></a>;
}
function Hero() {
  return <section id="top" className="hero"><div className="hero-image" aria-hidden="true"/><div className="hero-shade"/><div className="wrap hero-wrap"><div className="hero-content"><p className="hero-kicker"><span/> DIGITAL GROWTH & INDUSTRIAL INTELLIGENCE</p><h1>Built in India.<br/>Built to <em>connect.</em></h1><p className="hero-description">Helping ambitious businesses grow digitally and run smarter, from their first customer online to their next connected factory.</p><div className="hero-actions"><ButtonLink href="#businesses">Explore our businesses</ButtonLink><ButtonLink href="#contact" variant="outline">Talk to our team</ButtonLink></div></div><div className="hero-bottom"><div><span className="hero-line"/><span>A technology-led Indian group</span></div><span className="visual-caption">Industrial image for illustration</span></div></div></section>;
}
function Businesses() {
  return <section id="businesses" className="section businesses"><div className="wrap"><SectionHeading kicker="OUR BUSINESSES" title="Two businesses. One group." description="Distinct expertise, one shared commitment: helping businesses move forward."/><div className="business-grid">
    <article className="business-card digital-card"><div className="business-top"><div className="business-icon"><Globe size={28}/></div><span className="status"><i/> Available now</span></div><h3>RJ Axis Digital</h3><p className="business-tagline">Build. Grow. Automate.</p><p>Websites, marketing and automation that turn visitors into customers and keep your business moving.</p><a className="text-link" href="#digital">Explore digital services <ArrowRight size={17}/></a></article>
    <article className="business-card iot-card"><div className="business-top"><div className="business-icon"><Factory size={28}/></div><span className="status"><i/> Early access</span></div><h3>RJ Axis IoT</h3><p className="business-tagline">See. Understand. Improve.</p><p>Smart factory monitoring and AI vision inspection for manufacturers and energy businesses.</p><a className="text-link" href="#products">Explore IoT products <ArrowRight size={17}/></a></article>
  </div></div></section>;
}
function About() {
  const items=[{icon:Target,title:'Our purpose',text:'Help Indian businesses grow and work smarter through technology.'},{icon:Compass,title:'Our vision',text:'Become a globally respected Indian group, built for the long term.'},{icon:Handshake,title:'Our promise',text:'Clear work, measured results and long-term partnership.'}];
  return <section className="section about" id="about"><div className="wrap about-layout"><SectionHeading kicker="WHO WE ARE" title="The centre that moves industry forward." description="We are building a long-term Indian group where technology, people and industry meet."/><div className="about-items">{items.map(({icon:Icon,title,text})=><article key={title}><Icon size={24}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div><div className="wrap"><div className="values">{values.map(v=><span key={v}><Check size={16}/>{v}</span>)}</div></div></section>;
}
function Digital({choose}) {
  return <section className="section digital" id="digital"><div className="wrap"><SectionHeading kicker="RJ AXIS DIGITAL" title="Make your digital presence work harder." description="Everything a business needs to be found, trusted and followed up — from one accountable partner."/><div className="services-grid">{digitalServices.map(item=>{const Icon=icons[item.icon];return <article key={item.title} className="service-card"><div className="service-icon"><Icon size={25}/></div><h3>{item.title}</h3><p>{item.description}</p></article>})}</div><div className="process-row"><span>How we work</span>{['Discover','Plan','Build','Launch','Improve'].map((s,i)=><div key={s}><b>{String(i+1).padStart(2,'0')}</b>{s}{i<4&&<ChevronRight size={16} className="process-arrow"/>}</div>)}</div><ButtonLink href="#contact" onClick={()=>choose('Websites and apps')}>Discuss your digital project</ButtonLink></div></section>;
}
function Products({choose}) {
  return <section id="products" className="section products"><div className="wrap"><SectionHeading kicker="RJ AXIS IOT · EARLY ACCESS" title="Intelligence for the shop floor." description="Developed with our manufacturing partner. We begin with a focused pilot, then scale with your operation."/><div className="product-grid">{products.map(({icon,title,description,features,note})=>{const Icon=icons[icon];return <article className="product-card" key={title}><div className="product-head"><div className="product-icon"><Icon size={29}/></div><div><h3>{title}</h3><p>{description}</p></div></div><ul>{features.map(f=><li key={f}><Check size={17}/><span>{f}</span></li>)}</ul>{note&&<p className="product-note">{note}</p>}<a href="#contact" className="text-link" onClick={()=>choose(title)}>Discuss a pilot <ArrowRight size={17}/></a></article>})}</div><div className="pilot"><h3>From study to scale</h3><div className="pilot-grid">{[['Study','Understand your process, parts and goals.'],['Validate','Run a pilot with agreed success measures.'],['Deploy','Roll out and integrate when validated.']].map(([t,d],i)=><div key={t}><span>0{i+1}</span><h4>{t}</h4><p>{d}</p></div>)}</div></div></div></section>;
}
function Story() {
  return <section className="section story" id="story"><div className="wrap story-grid"><div><p className="kicker">OUR STORY</p><h2>Ambition is rarely the problem.<br/><em>Connection is.</em></h2><p className="story-founder">Rakesh Jiya <span>Founder & Managing Director</span></p></div><div className="story-copy"><p>India’s next chapter will be written by its businesses: the factory on the edge of town, the clean energy plant, the shop finding its first customer online. Each deserves world-class technology.</p><p>RJ Axis Group is being built around one idea: a strong centre connecting technology, people and industry. We begin with digital services, add connected-machine intelligence, and build new ventures where the need is real.</p><p className="pledge">Our pledge: create skilled jobs, build in India and earn trust one result at a time.</p></div></div></section>;
}
function Contact({interest,setInterest}) {
  const [name,setName]=useState(''),[reach,setReach]=useState(''),[message,setMessage]=useState(''),[status,setStatus]=useState('');
  const validContact = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g,'').length>=7 && value.replace(/\D/g,'').length<=15;
  const submit=e=>{
    e.preventDefault();setStatus('');
    if(!name.trim()||!validContact(reach.trim())) {setStatus('Please enter your name and a valid phone number or email address.');return;}
    const body=['Name: '+name.trim(),'Phone or email: '+reach.trim(),'Interested in: '+interest,'Message: '+message.trim()].join('\n');
    window.location.href='mailto:'+contact.email+'?subject='+encodeURIComponent('RJ Axis Group website enquiry')+'&body='+encodeURIComponent(body);
    setStatus('Your email draft has been opened if an email app is configured. Please send it from your email app to complete the enquiry.');
  };
  return <section id="contact" className="section contact"><div className="wrap contact-grid"><div><SectionHeading kicker="CONNECT WITH US" title="Let’s build something together." description="Tell us what you want to achieve. We’ll help you identify the right next step."/><div className="contact-info"><p><strong>{contact.name}</strong><br/><span>{contact.role}</span></p><a href={'tel:'+contact.tel}><Phone size={19}/>{contact.phone}</a><a href={'mailto:'+contact.email}><Mail size={19}/>{contact.email}</a><p><MapPin size={19}/><span>{contact.address}</span></p></div></div><form className="contact-form" onSubmit={submit}><h3>Tell us about your project</h3><div className="form-row"><label>Your name<input required maxLength={100} value={name} onChange={e=>setName(e.target.value)} autoComplete="name" placeholder="Full name"/></label><label>Phone or email<input required maxLength={160} value={reach} onChange={e=>setReach(e.target.value)} placeholder="How can we reach you?"/></label></div><label>I'm interested in<select value={interest} onChange={e=>setInterest(e.target.value)}>{interests.map(i=><option key={i}>{i}</option>)}</select></label><label>Tell us more<textarea value={message} onChange={e=>setMessage(e.target.value)} maxLength={1800} rows={4} placeholder="What are you looking to achieve?"/></label><button className="button primary" type="submit">Open enquiry email <ArrowUpRight size={17}/></button><p className="form-note">Opens your email app with the enquiry filled in. You can also email or call us directly.</p>{status&&<p className="form-status" role="status">{status}</p>}</form></div></section>;
}
function Footer() {
  return <footer className="footer"><div className="wrap footer-grid"><div><Brand/><p>Digital growth and industrial intelligence, built in India.</p></div><div><h3>Explore</h3><a href="#about">About the group</a><a href="#digital">RJ Axis Digital</a><a href="#products">RJ Axis IoT</a></div><div><h3>Connect</h3><a href={'mailto:'+contact.email}>{contact.email}</a><a href={'tel:'+contact.tel}>{contact.phone}</a><a href="#contact">Contact our team</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} RJ Axis Group. All rights reserved.</span><span>Integrity · Ownership · Innovation · Nation First</span></div></footer>;
}
export default function App() {
  const [interest,setInterest]=useState(interests[0]);
  return <><a className="skip" href="#main">Skip to content</a><Header/><main id="main"><Hero/><Businesses/><About/><Digital choose={setInterest}/><Products choose={setInterest}/><Story/><Contact interest={interest} setInterest={setInterest}/></main><Footer/><Aksha/></>;
}
