import {useEffect,useRef,useState} from 'react'
import {FiArrowRight,FiArrowDown,FiArrowUp,FiArrowUpRight,FiCheck,FiCopy,FiGrid,FiList,FiMenu,FiX,FiPause,FiPlay,FiPlus,FiChevronRight} from 'react-icons/fi'
import {HeroMotion,useMotion,Wave} from './Experience'
import {projects,sideProjects} from './projects'
import Process from './Process'
import figma from 'devicon/icons/figma/figma-original.svg'
import xd from 'devicon/icons/xd/xd-original.svg'
import photoshop from 'devicon/icons/photoshop/photoshop-original.svg'
import illustrator from 'devicon/icons/illustrator/illustrator-original.svg'
import webflow from 'devicon/icons/webflow/webflow-original.svg'
import html5 from 'devicon/icons/html5/html5-original.svg'

const tools=[
 [figma,'Figma','Interface design','I build reusable components, map states and prototype complete user flows.'],
 [xd,'Adobe XD','Prototyping','I link screens to test navigation and timing before development.'],
 [photoshop,'Photoshop','Image editing','I retouch photography and prepare assets for different screen sizes.'],
 [illustrator,'Illustrator','Visual identity','I draw brand marks and icons that work across digital and print formats.'],
 [webflow,'Webflow','Site development','I build responsive layouts and test interactions on working pages.'],
 [html5,'HTML/CSS','Front-end design','I use semantic markup and CSS to refine responsive layouts, focus states and motion.']
]
const email='tamil.saro1@gmail.com'
const linkedin='https://www.linkedin.com/in/tamilmaniuxd/'
const behance='https://www.behance.net/tamilmaniuxd'
const nav=['Work','Process','Tools','About','FAQ']
const faq=[
 ['What projects do you work on?','My work spans B2B tools, mobile apps, landing pages and brand identities. Stockwise and HealthHub show two different sides of my product design work.'],
 ['Where are you based?','I’m based in Chennai, India, in the IST time zone (UTC+5:30).'],
 ['Where can I see the full case studies?',<>Select any project in <a href="#work">Selected work</a> or browse my <a href={behance}>Behance portfolio</a>.</>],
 ['How can we work together?',<>Email <a href={'mailto:'+email}>{email}</a> with a short description of your project, timeline and the help you need.</>]
]
function Logo(){return <a className="logo" href="#home" aria-label="Tamilmani, back to top">tamilmani <span>&gt;_</span></a>}
function Header({paused,setPaused}){
 const [open,toggle]=useState(false)
 const [active,setActive]=useState('')
 const menu=useRef(null)
 const root=useRef(null)
 useEffect(()=>{
  const sections=[...nav,'Contact'].map(n=>document.getElementById(n.toLowerCase()))
  const update=()=>{
   const current=sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.4).at(-1)
   setActive(current?.id||'')
  }
  const outside=e=>{if(!root.current.contains(e.target))toggle(false)}
  const resize=()=>{toggle(false);update()}
  update()
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('resize',resize)
  document.addEventListener('pointerdown',outside)
  return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',resize);document.removeEventListener('pointerdown',outside)}
 },[])
 return <header ref={root} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))toggle(false)}} onKeyDown={e=>{if(e.key==='Escape'){toggle(false);menu.current.focus()}}} onClick={e=>{if(e.target.closest('a'))toggle(false)}}>
  <div className="wrap bar">
   <Logo/>
   <button className="icon menu" ref={menu} aria-controls="navigation" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>toggle(!open)}>{open?<FiX/>:<FiMenu/>}</button>
   <nav id="navigation" aria-label="Main" className={open?'open':''}>{nav.map(n=><a key={n} href={'#'+n.toLowerCase()} aria-current={active===n.toLowerCase()?'location':undefined}>{n}</a>)}</nav>
   <div className="actions">
    <button className="icon" aria-label={paused?'Play animations':'Pause animations'} title={paused?'Play animations':'Pause animations'} onClick={()=>setPaused(!paused)}>{paused?<FiPlay/>:<FiPause/>}</button>
    <a className="btn lime" href="#contact">Get in touch <FiArrowUpRight/></a>
   </div>
   <div className="reading" aria-hidden="true"/>
  </div>
 </header>
}

function Work(){
 const [list,set]=useState(false)
 return <section id="work" className="wrap section">
 <div className="sectionHead"><div><small>01 / Portfolio</small><h2>Selected work.</h2></div>
 <div className="switch" role="group" aria-label="Project layout">
 {[FiGrid,FiList].map((Icon,i)=><button key={i} className="icon" aria-label={i?'List view':'Grid view'} aria-pressed={list===!!i} onClick={()=>set(!!i)}><Icon/></button>)}</div></div>
 <div className={'gallery '+(list?'list':'grid')} key={String(list)}>
 {projects.map((p,i)=><a className="project" href={p.href} key={p.mark} data-preview="">
 <div className="cover"><img src={'/'+p.mark+'.webp'} alt="" loading={i<2?'eager':'lazy'}/></div>
 <div className="label"><div><small>0{i+1} / {p.category}</small><h3>{p.name}</h3></div><FiArrowUpRight/></div>
 <p>{p.description}</p>
 </a>)}</div>
 <div className="archive split"><div><small>Also on my desk</small><h3>Side projects</h3></div>
 <div>{sideProjects.map((p,i)=><a className="archiveRow" href={p.href} key={p.title}><span>0{i+1}</span><div><strong>{p.title}</strong><p>{p.detail}</p></div><FiArrowUpRight/></a>)}</div></div>
 </section>
}

function Tools(){
 const [selected,set]=useState(0)
 const [src,title,role,description]=tools[selected]
 return <section id="tools" className="wrap section split"><div><small>03 / Toolkit</small><h2>Tools of the trade.</h2>
 <div className="toolbox" role="group" aria-label="Explore my tools">{tools.map(([img,name],i)=><button aria-pressed={i===selected} key={name} onClick={()=>set(i)}><img src={img} alt=""/>{name}<FiChevronRight/></button>)}</div></div>
 <div className="toolstage" aria-live="polite"><div key={title} className="swap">
 <div className="dial"><img alt="" src={src}/></div><small>{title}</small><h3>{role}</h3><p>{description}</p></div></div>
 </section>
}

function About(){
 return <section id="about" className="wrap section">
 <div className="split about"><div className="portrait"><img src="/portrait.webp" alt="Tamilmani" loading="lazy"/></div>
 <div><small>04 / About me</small><h2>Hi, I’m Tamilmani.</h2>
 <p>I’m a product designer based in Chennai, India. I like figuring out where people get stuck and building interfaces that make the next step clear.</p>
 <p>My background in computer applications and advanced UX/UI helps me take ideas from the first user flow to the final interaction.</p>
 <a className="text" href={linkedin}>More on LinkedIn <FiArrowUpRight/></a></div></div>
 <div className="numbers">{[['2.3',' yrs','Design experience'],['4','+','Case studies'],['6','','Design tools'],['4','','Side projects']].map(([n,u,label])=><div key={label}><b className="count">{n}</b><span>{u}</span><p>{label}</p></div>)}</div>
 <figure><blockquote>“Tamilmani’s design thinking is exceptional. He brings clarity, creativity, and a user-first mindset to every project.”</blockquote><figcaption>Product Manager · Dunu</figcaption></figure>
 </section>
}

function Questions(){
 const [active,set]=useState(null)
 return <section className="wrap section split" id="faq">
 <div><small>05 / FAQ</small><h2>Common questions.</h2></div>
 <div>{faq.map(([q,a],i)=><div className="question" key={q}>
 <h3><button aria-controls={'answer'+i} aria-expanded={active===i} onClick={()=>set(active===i?null:i)}>{q}<FiPlus/></button></h3>
 <div id={'answer'+i} className="answer" inert={active!==i} aria-hidden={active!==i}><div><p>{a}</p></div></div>
 </div>)}</div></section>
}

function Contact({paused}){
 const [status,set]=useState('')
 const address=useRef(null)
 useEffect(()=>{if(status){const t=setTimeout(()=>set(''),3500);return ()=>clearTimeout(t)}},[status])
 async function copy(){
  try{await navigator.clipboard.writeText(email);set('Email copied')}
  catch{
   const range=document.createRange()
   range.selectNodeContents(address.current)
   const selection=window.getSelection()
   selection.removeAllRanges();selection.addRange(range)
   set('Email selected. Use Copy to save it.')
  }
 }
 return <footer id="contact">
 <div className="wrap">
 <small>06 / Contact</small><h2>Let’s build something together.</h2>
 <div className="contactRow"><a ref={address} href={'mailto:'+email}>{email}</a><button className="icon" aria-label="Copy email address" onClick={copy}>{status==='Email copied'?<FiCheck/>:<FiCopy/>}</button></div>
 <div className="notice" role="status">{status}</div>
 <Wave paused={paused}/>
 <div className="foot"><Logo/><div><a href={linkedin}>LinkedIn <FiArrowUpRight/></a><a href={behance}>Behance <FiArrowUpRight/></a></div><a href="#home">Back to top <FiArrowUp/></a></div>
 <div className="legal">© {new Date().getFullYear()} Tamilmani · Chennai, India</div>
 </div></footer>
}
export default function App(){
 const [paused,setPaused]=useState(()=>typeof window!=='undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 useMotion(paused,setPaused)
 return <div id="home" className={paused?'still':'moving'}>
 <a className="skip" href="#main">Skip to content</a>
 <Header paused={paused} setPaused={setPaused}/>
 <main id="main">
 <section className="hero wrap">
 <div><small>Product designer · Chennai, India</small>
 <h1>Design is how I think.<br/>Execution is how I make it real.</h1>
 <p>I’m Tamilmani. I turn complex workflows into clear, usable web and mobile experiences.</p>
 <div className="actions"><a className="btn lime" href="#work">Explore work <FiArrowDown/></a><a className="btn" href="#process">My process <FiArrowRight/></a></div></div>
 <HeroMotion paused={paused}/>
 </section>
 <Work/><Process/><Tools/><About/><Questions/>
 </main>
 <Contact paused={paused}/>
 <div className="pointer" aria-hidden="true">View <FiArrowUpRight/></div>
 </div>
}
