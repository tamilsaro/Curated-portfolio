import {useEffect,useRef,useState} from 'react'
import {FiBox,FiCheck,FiGrid,FiShoppingCart,FiTruck,FiArrowUpRight,FiBarChart2} from 'react-icons/fi'

const items=[
 ['Wireless keyboard',128,12],['Studio headphones',9,24],['USB-C hub',0,50],['Laptop stand',64,18],['Wireless mouse',12,40],['Desk lamp',35,10]
]
const filters=['Overview','In stock','Low stock','Out of stock']
const status=qty=>qty===0?3:qty<20?2:1
export function Workspace({project}){
 const [filter,set]=useState(0)
 const ref=useRef(null)
 useEffect(()=>{
   const el=ref.current
   const update=()=>el.style.setProperty('--tilt',Math.max(0,Math.min(1,(el.getBoundingClientRect().top-70)/480)))
   update()
   window.addEventListener('scroll',update,{passive:true})
   return ()=>window.removeEventListener('scroll',update)
 },[])
 return <div className="workspace panel" ref={ref}>
   <div className="chrome"><i/>Stockwise — Inventory workspace<span>TM</span></div>
   <div className="desk">
    <aside><strong><FiBox/> Stockwise</strong><small>Workspace</small>
    {filters.map((s,i)=>{const Icon=[FiGrid,FiBox,FiTruck,FiShoppingCart][i];return <button key={s} aria-pressed={filter===i} onClick={()=>set(i)}><Icon/>{s}</button>})}</aside>
    <article>
      <div className="row"><strong>Inventory / {filters[filter]}</strong><a href={project.href}>Case study <FiArrowUpRight/></a></div>
      <div className="metrics">{filters.slice(1).map((s,i)=><button key={s} aria-pressed={filter===i+1} onClick={()=>set(filter===i+1?0:i+1)}>{s}<b>{items.filter(x=>status(x[1])===i+1).length}</b></button>)}</div>
      <div className="line"><span>Product name</span><span>Qty</span><span>Status</span></div>
      {items.filter(x=>!filter||status(x[1])===filter).map(([name,qty])=><div className="line" key={name}><span><FiBox/>{name}</span>{qty}<span className={'tag t'+status(qty)}>{filters[status(qty)]}</span></div>)}
    </article>
    <section><small>Activity</small><p><FiCheck/> Stock updated</p><p><FiTruck/> Order received</p><p><FiBox/> Inventory synced</p><small>Incoming units</small><div className="bars">{items.map(([name,,n],i)=><i key={name} style={{height:n*2+'%',animationDelay:i*.12+'s'}}/>)}</div><FiBarChart2/> This week</section>
   </div></div>
}

// Draw isometric columns in depth order, with a travelling wave across the grid.
export function Wave(){
 const ref=useRef(null)
 useEffect(()=>{
  const canvas=ref.current,ctx=canvas.getContext('2d')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let id
  function draw(time){
   ctx.clearRect(0,0,1200,340)
   function face(color,...points){
    ctx.fillStyle=color;ctx.beginPath()
    points.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fill()
   }
   for(let j=0;j<10;j++)for(let i=0;i<60;i++){
    const x=110+i*18-j*9,y=70+i*2.6+j*9
    const k=(Math.sin(i*.29+j*.5-time*.0016)+1)*.28+(Math.sin(i*3.7+j*6.8)+1)*.19
    const h=9+k*54,b=y-h,l=92-k*33
    face('hsl(88 34% '+(l-10)+'%)',[x-8,b+8],[x+9,b+11],[x+9,y+11],[x-8,y+8])
    face('hsl(88 42% '+(l-21)+'%)',[x+9,b+11],[x+17,b+3],[x+17,y+3],[x+9,y+11])
    face('hsl(85 76% '+l+'%)',[x,b],[x+17,b+3],[x+9,b+11],[x-8,b+8])
   }
   if(!reduced.matches)id=requestAnimationFrame(draw)
  }
  const observer=new IntersectionObserver(([entry])=>{cancelAnimationFrame(id);if(entry.isIntersecting)draw(0)})
  observer.observe(canvas)
  return ()=>{observer.disconnect();cancelAnimationFrame(id)}
 },[])
 return <canvas ref={ref} width="1200" height="340" aria-hidden="true"/>
}

const steps=[
 ['Understand the problem','Start with the people doing the work and the decisions they need to make.','Which products need attention today?'],
 ['Map the workflow','Group the most important decisions into a short path through the product.','Inventory → Low stock → Product'],
 ['Prototype the interface','Give each stock level a clear label and a visible next step.','Studio headphones · 9 remaining'],
 ['Review and refine','Check empty states, small screens and how the interface responds to a change.','Stock updated · 33 available']
]
export function Process(){
 const [step,set]=useState(0)
 const [auto,play]=useState(()=>typeof window==="undefined" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
 const ref=useRef(null)
 useEffect(()=>{
  if(!auto)return
  let timer
  const observer=new IntersectionObserver(([e])=>{clearInterval(timer);if(e.isIntersecting)timer=setInterval(()=>set(i=>(i+1)%4),3300)})
  observer.observe(ref.current)
  return ()=>{observer.disconnect();clearInterval(timer)}
 },[auto])
 return <section className="split block" id="process" ref={ref}>
  <div><small>Design process</small><h2>From a question to a working interface.</h2>
  {steps.map(([name,detail],i)=><button className="step" key={name} aria-pressed={step===i} onClick={()=>{set(i);play(false)}}>{name}{step===i&&<p>{detail}</p>}</button>)}</div>
  <div className="panel process"><div className="chrome"><i/>Stockwise — Design notes<span>0{step+1} / 04</span></div>
  <progress value={step+1} max="4"/>
  <div className="note" key={step}><small>Step 0{step+1}</small><h3>{steps[step][0]}</h3><p>{steps[step][2]}</p></div>
  <button className="textlink" onClick={()=>play(!auto)}>{auto?'Pause':'Play'} walkthrough</button></div>
 </section>
}
