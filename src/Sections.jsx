import {useState} from 'react'
import {FiMapPin, FiBriefcase, FiStar, FiUsers, FiArrowRight, FiCheckCircle} from 'react-icons/fi'
import {PiGraduationCap, PiDiamond, PiRocketLaunch, PiQuotesFill} from 'react-icons/pi'
import figma from 'devicon/icons/figma/figma-original.svg'
import xd from 'devicon/icons/xd/xd-original.svg'
import photoshop from 'devicon/icons/photoshop/photoshop-original.svg'
import illustrator from 'devicon/icons/illustrator/illustrator-original.svg'
import webflow from 'devicon/icons/webflow/webflow-original.svg'
import html5 from 'devicon/icons/html5/html5-original.svg'

const tools = [[figma,'Figma'],[xd,'Adobe XD'],[photoshop,'Photoshop'],[illustrator,'Illustrator'],[webflow,'Webflow'],[html5,'HTML/CSS']]
const facts = [[FiMapPin,'Chennai, India'],[FiBriefcase,'2.3+ Years Experience'],[PiGraduationCap,'BCA + Advanced UX/UI'],[PiDiamond,'Figma, Adobe, Webflow']]
const stats = [[FiStar,'2.3+ Years','of Experience'],[FiCheckCircle,'4+','Case Studies'],[FiUsers,'Happy Users','(Through Design)'],[PiRocketLaunch,'Always Learning']]

function Action({href,children}){
  return <a className="action" href={href}>{children} <FiArrowRight/></a>
}

function Gallery({projects}){
  const [start,setStart] = useState(0)
  const order = [projects[2],projects[0],projects[1],projects[3]]
  return <div className="gallery">
    <div className="slides" aria-live="polite">
      {[0,1,2].map(offset=>{
        const item = order[(start+offset)%order.length]
        return <a className="slide glass" key={item.mark} href={item.href} target="_blank" rel="noreferrer">
          <img src={'/'+item.mark+'.webp'} alt="" loading="lazy"/>
          <div><span>{item.name}<small>{item.category}</small></span><FiArrowRight className="circle"/></div>
        </a>
      })}
    </div>
    <div className="dots">{order.map((item,i)=>
      <button key={item.mark} aria-label={'Show '+item.name} aria-pressed={i===start} onClick={()=>setStart(i)}/>
    )}</div>
  </div>
}

export default function Sections({projects}){
  return <div className="details">
    <section className="about">
      <img src="/portrait.webp" alt="Tamilmani" />
      <div>
        <span className="badge">About Me</span>
        <h2>I’m Tamilmani,<br/>a UI/UX &amp; <em>Product Designer.</em></h2>
        <p>I love solving real problems through design — crafting intuitive experiences, exploring product ideas, and turning ideas into impactful products.</p>
        <Action href="https://www.linkedin.com/in/tamilmaniuxd/">Know more about me</Action>
      </div>
      <ul>{facts.map(([Icon,text])=><li key={text}><Icon/>{text}</li>)}</ul>
    </section>
    <section className="skills">
      <div><span className="badge">Skills</span><h2>Design. Plan. <em>Build.</em></h2>
      <p>A versatile skill set to ideate, design,<br/>and deliver exceptional products.</p></div>
      <ul>{tools.map(([src,label])=><li className="glass" key={label}><img src={src} alt=""/>{label}</li>)}</ul>
    </section>
    <section className="featured">
      <div><span className="badge">Featured Work</span><h2>Selected works<br/>from my <em>journey.</em></h2>
      <p>A mix of product design, branding,<br/>and UX research-driven solutions.</p>
      <Action href="https://www.behance.net/tamilmaniuxd">View all projects</Action></div>
      <Gallery projects={projects}/>
    </section>
    <ul className="stats glass">{stats.map(([Icon,title,detail])=><li key={title}><Icon/><span>{title}<small>{detail}</small></span></li>)}</ul>
    <section className="reviews">
      <div><span className="badge">Testimonials</span><h2>What people say<br/>about my <em>work.</em></h2></div>
      <blockquote className="glass"><PiQuotesFill/>Tamilmani’s design thinking is exceptional. He brings clarity, creativity, and a user-first mindset to every project.
        <footer><FiUsers/><span>Product Manager<small>Dunu</small></span></footer>
      </blockquote>
    </section>
    <footer className="contact glass"><div><h2>Let’s create something meaningful together.</h2>
    Open to new opportunities, collaborations, and exciting projects.</div>
    <Action href="mailto:tamil.saro1@gmail.com">Get in touch</Action></footer>
  </div>
}
