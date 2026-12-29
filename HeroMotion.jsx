import {useEffect,useRef,useState} from 'react'
import {FiPause,FiPlay} from 'react-icons/fi'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {drawField} from './voxel.mjs'

gsap.registerPlugin(ScrollTrigger)

export function HeroMotion(){
 const canvas=useRef(null)
 const [paused,setPaused]=useState(()=>typeof window!=='undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)
 const elapsed=useRef(0)
 useEffect(()=>{
  const el=canvas.current,ctx=el.getContext('2d')
  const pointer={x:0,y:0,power:0}
  let w,h,last=0,id,visible=false,goal=0
  function paint(){
   const progress=Math.max(0,Math.min(1,-el.getBoundingClientRect().top/h))
   drawField(ctx,w,h,elapsed.current,pointer,progress)
  }
  function resize(){
   const dpr=Math.min(2,window.devicePixelRatio)
   w=el.clientWidth;h=el.clientHeight
   el.width=Math.round(w*dpr);el.height=Math.round(h*dpr)
   ctx.setTransform(dpr,0,0,dpr,0,0)
   paint()
  }
  function animate(now){
   if(now-last>=1000/40){
    elapsed.current+=Math.min(.06,(now-last)/1000)
    last=now
    pointer.power+=(goal-pointer.power)*.18
    paint()
   }
   id=requestAnimationFrame(animate)
  }
  function run(){
   cancelAnimationFrame(id)
   if(visible&&!paused&&!document.hidden)id=requestAnimationFrame(animate)
  }
  function move(e){
   const rect=el.getBoundingClientRect()
   pointer.x=e.clientX-rect.left;pointer.y=e.clientY-rect.top
   goal=1
  }
  function leave(){goal=0}
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()})
  const size=new ResizeObserver(resize)
  resize();size.observe(el);observer.observe(el)
  document.addEventListener('visibilitychange',run)
  el.addEventListener('pointermove',move)
  el.addEventListener('pointerleave',leave)
  return ()=>{
   observer.disconnect();size.disconnect();cancelAnimationFrame(id)
   document.removeEventListener('visibilitychange',run)
   el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)
  }
 },[paused])
 return <div className="field">
  <canvas ref={canvas} role="img" aria-label="Lime blocks forming a terminal prompt, UX and UI"/>
  <button aria-label={paused?'Play graphic':'Pause graphic'} title={paused?'Play graphic':'Pause graphic'} onClick={()=>setPaused(!paused)}>{paused?<FiPlay/>:<FiPause/>}</button>
 </div>
}

export function usePortfolioMotion(){
 useEffect(()=>{
  const media=gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.from('.hero h1,.hero p,.hero .buttons,.hero .caption',{y:22,opacity:0,stagger:.1,duration:.7,ease:'power3.out',clearProps:'transform,opacity'})
   gsap.from('.field',{scale:.84,opacity:0,duration:1,ease:'power3.out'})
   for(const selector of ['.cards .card','.more a','.flow>span','.faq details','.check']){
    const nodes=gsap.utils.toArray(selector)
    gsap.from(nodes,{scrollTrigger:{trigger:nodes[0],start:'top 94%'},y:55,rotateX:-15,opacity:0,stagger:.12,duration:.75,ease:'power3.out',clearProps:'transform,opacity'})
   }
   gsap.fromTo('.feature img',{scale:.87,rotation:-4},{scale:1,rotation:0,ease:'none',scrollTrigger:{trigger:'.feature',start:'top 90%',end:'center 48%',scrub:.6}})
   gsap.from('footer>.logo',{display:'inline-block',xPercent:-9,opacity:0,scrollTrigger:{trigger:'footer',start:'top 88%',end:'top 47%',scrub:.5}})
   const counters=gsap.utils.toArray('.count')
   const reset=counters.map(el=>{
    const text=el.textContent
    const n={value:0}
    gsap.to(n,{value:parseFloat(text),duration:1.35,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 93%'},onUpdate:()=>{el.textContent=n.value.toFixed(text.includes('.')?1:0)}})
    return ()=>{el.textContent=text}
   })
   return ()=>reset.forEach(fn=>fn())
  })
  return ()=>media.revert()
 },[])
}
