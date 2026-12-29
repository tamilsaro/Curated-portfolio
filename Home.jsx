import {useEffect,useState} from 'react'
import {FiArrowRight,FiArrowUpRight,FiMenu,FiX,FiPlay,FiCheck} from 'react-icons/fi'
import {Workspace,Wave,Process} from './Motion'
import {projects,sideProjects} from './projects'
import figma from 'devicon/icons/figma/figma-original.svg'
import xd from 'devicon/icons/xd/xd-original.svg'
import photoshop from 'devicon/icons/photoshop/photoshop-original.svg'
import illustrator from 'devicon/icons/illustrator/illustrator-original.svg'
import webflow from 'devicon/icons/webflow/webflow-original.svg'
import html5 from 'devicon/icons/html5/html5-original.svg'
const tools=[[figma,'Figma'],[xd,'Adobe XD'],[photoshop,'Photoshop'],[illustrator,'Illustrator'],[webflow,'Webflow'],[html5,'HTML/CSS']]
const email='mailto:tamil.saro1@gmail.com'
const linkedin='https://www.linkedin.com/in/tamilmaniuxd/'
const behance='https://www.behance.net/tamilmaniuxd'
const nav=['Work','Process','Tools','About']
const faq=[
 ['What kind of projects do you work on?','I design B2B tools, mobile apps, landing pages and brand identities. Stockwise and HealthHub show two different sides of my product work.'],
 ['Where are you based?','I’m based in Chennai, India.'],
 ['Where can I see the full case studies?',<>Each featured project links to its case study. You can also browse my <a href={behance}>Behance portfolio</a>.</>],
 ['How can we work together?',<>Email <a href={email}>tamil.saro1@gmail.com</a> with a short description of your project, timeline and the help you need.</>]
]
function Logo(){return <a className="logo" href="#home">tamilmani <span>&gt;<b>_</b></span></a>}
function Links(){return nav.map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}
function Contact(){return <a href={email} className="btn green">Get in touch <FiArrowRight/></a>}
function Heading({tag,children}){return <div className="heading"><small>{tag}</small><h2>{children}</h2></div>}
export default function App(){
 const [open,toggle]=useState(false)
 useEffect(()=>{
  const watcher=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');watcher.unobserve(e.target)}}),{rootMargin:'0px 0px -4%'})
  document.querySelectorAll('.block,.heading').forEach(el=>watcher.observe(el))
  return ()=>watcher.disconnect()
 },[])
 return <div id="home">
 <header onKeyDown={e=>{if(e.key==='Escape')toggle(false)}}><div className="top">
 <Logo/><nav className={open?'open':''} onClick={()=>toggle(false)}><Links/></nav>
 <div className="actions"><a href={linkedin}>LinkedIn</a><Contact/><button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<FiX/>:<FiMenu/>}</button></div>
 </div></header>
 <main>
 <section className="hero">
 <h1>Design is how I think.<br/>Execution is how I make it real.</h1>
 <p>I’m Tamilmani, a product designer turning complex workflows into clear, usable web and mobile experiences.</p>
 <div className="buttons"><a className="btn green" href="#work">Explore my work <FiArrowRight/></a><a className="btn" href="#process"><FiPlay/> See my process</a></div>
 <div className="caption">Chennai, India · Open to new opportunities</div>
 </section>
 <Workspace project={projects[0]}/>
 <section id="work" className="block"><small>Selected work</small>
 <div className="split intro"><h2>Products and brands<br/>I’ve designed.</h2><p>From managing inventory to organizing files, each project starts with a task someone needs to finish.</p></div>
 <div className="cards">{projects.slice(1).map((p,i)=><a className="card" key={p.mark} href={p.href}>
 <img alt="" src={'/'+p.mark+'.webp'}/><small>0{i+1} / {p.category}</small><h3>{p.name} <FiArrowUpRight/></h3><p>{p.description}</p></a>)}</div></section>
 <section className="block split feature"><div><small>B2B product design</small><h2>Inventory decisions at a glance.</h2><p>Stockwise brings quantities, incoming orders and low-stock alerts together so teams can see what needs attention.</p>
 {['Inventory overview','Stock status filters','Order tracking'].map(item=><div className="check" key={item}><FiCheck/>{item}</div>)}
 <a className="textlink" href={projects[0].href}>View Stockwise <FiArrowRight/></a></div>
 <a href={projects[0].href}><img className="panel" src="/S.webp" alt="Stockwise inventory dashboard"/></a></section>
 <Process/>
 <section id="tools" className="block"><Heading tag="Tools">The tools behind<br/>my work.</Heading>
 <div className="orbit"><strong>&gt;_</strong>{tools.map(([src,name],i)=><span key={name} style={{'--angle':i*60+'deg'}}><img src={src} alt=""/>{name}</span>)}</div></section>
 <section className="block"><Wave/><div className="numbers">{[['2.3',' yrs','Design experience'],['4','+','Case studies'],['6','','Design & web tools'],['4','','Side projects']].map(([n,u,label])=><div key={label}>{n}<span>{u}</span><p>{label}</p></div>)}</div></section>
 <section className="block split" id="about"><div><small>About me</small><h2>Hi, I’m Tamilmani.</h2><p>I’m a UI/UX and product designer based in Chennai. I enjoy working through the details of a product, from the first user flow to the final interaction.</p><p>BCA · Advanced UX/UI</p><a className="textlink" href={linkedin}>More about me <FiArrowRight/></a></div>
 <div className="bio"><img src="/portrait.webp" alt="Tamilmani"/><blockquote>“Tamilmani’s design thinking is exceptional. He brings clarity, creativity, and a user-first mindset to every project.”<cite>Product Manager, Dunu</cite></blockquote></div></section>
 <section className="block"><Heading tag="Side projects">More from my portfolio.</Heading><div className="more">{sideProjects.map(p=><a key={p.title} href={p.href}><h3>{p.title} <FiArrowUpRight/></h3><p>{p.detail}</p></a>)}</div></section>
 <section className="block faq"><Heading tag="FAQ">Common questions.</Heading>{faq.map(([q,a])=><details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</section>
 <section className="block cta"><h2>Let’s build something together.</h2><div className="buttons"><Contact/><a href={behance} className="btn">View Behance <FiArrowUpRight/></a></div><Wave/></section>
 </main>
 <footer><Logo/><div className="foot"><div><Logo/><p>Product designer, Chennai.</p></div><div><strong>Portfolio</strong><Links/></div><div><strong>Projects</strong>{projects.map(p=><a key={p.mark} href={p.href}>{p.name}</a>)}</div><div><strong>Connect</strong><a href={email}>Email</a><a href={linkedin}>LinkedIn</a><a href={behance}>Behance</a></div></div><div className="end">© {new Date().getFullYear()} Tamilmani<a href="#home">Back to top ↑</a></div></footer>
 </div>
}
