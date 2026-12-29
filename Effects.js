// Animate only while the page opts into motion. All content defaults to visible.
export function useMotion(paused,setPaused){
 useEffect(()=>{
  const query=matchMedia('(prefers-reduced-motion: reduce)')
  const change=()=>setPaused(query.matches)
  query.addEventListener('change',change)
  return ()=>query.removeEventListener('change',change)
 },[setPaused])
 useEffect(()=>{
  if(paused)return
  const root=document.querySelector('#home')
  const listeners=new AbortController()
  const signal=listeners.signal
  const resets=[]
  const context=gsap.context(()=>{
   gsap.from('.hero small,.hero h1,.hero p,.hero .actions,.field',{
    autoAlpha:0,y:26,stagger:.095,duration:.76,ease:'power3.out',clearProps:'transform,opacity,visibility'
   })
   gsap.from('.hero h1',{clipPath:'inset(0 0 100% 0)',duration:1,ease:'power3.inOut',clearProps:'clipPath'})
   gsap.to('.reading',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}})
   // Two-way scroll reveals. Inactive elements are never removed from the tab order.
   const groups=['.sectionHead','.archive','.dark .split','#tools','.about','.numbers','figure','#faq','footer .wrap']
   for(const group of groups){
    const target=root.querySelector(group)
    const nodes=target.querySelectorAll('small:not(.demo *):not(.toolstage *),h2,.switch,.archiveRow,.steps button,.demo,.toolbox button,.toolstage,.portrait,.about p,.numbers>div,blockquote,figcaption,.question,.contactRow,.foot')
    if(!nodes.length)continue
    gsap.fromTo(nodes,{y:28,opacity:0},{y:0,opacity:1,duration:.65,stagger:.065,ease:'power3.out',
     scrollTrigger:{trigger:target,start:'top 94%',end:'bottom top',toggleActions:'play none none reverse'}})
   }
   // Scrub a small distance on exit so reversing the scroll restores position immediately.
   for(const target of root.querySelectorAll('.hero,.sectionHead,.archive,.about,figure,.numbers,.demo,.toolstage')){
    gsap.to(target,{yPercent:-4,filter:'opacity(0.12)',ease:'none',scrollTrigger:{trigger:target,start:'bottom 16%',end:'bottom top',scrub:true}})
   }
   for(const title of root.querySelectorAll('h2')){
    gsap.from(title,{clipPath:'inset(0 0 95% 0)',duration:.84,ease:'power3.out',scrollTrigger:{trigger:title,start:'top 96%',toggleActions:'play none none reverse'}})
   }
   gsap.fromTo('.portrait img',{yPercent:5,scale:1.13},{yPercent:-3,scale:1.08,ease:'none',scrollTrigger:{trigger:'.portrait',start:'top bottom',end:'bottom top',scrub:.6}})
   gsap.fromTo('.dark',{backgroundPosition:'50% 0%'},{backgroundPosition:'50% 100%',ease:'none',scrollTrigger:{trigger:'.dark',start:'top bottom',end:'bottom top',scrub:true}})
   gsap.fromTo('footer canvas',{yPercent:18},{yPercent:-3,ease:'none',scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:.6}})
   for(const el of root.querySelectorAll('.count')){
    const text=el.textContent
    const n={value:0}
    gsap.to(n,{value:Number(text),duration:1.25,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%'},onUpdate:()=>{el.textContent=n.value.toFixed(text.includes('.')?1:0)}})
    resets.push(()=>{el.textContent=text})
   }
   const pointer=root.querySelector('.pointer')
   const fine=matchMedia('(hover:hover) and (pointer:fine)')
   const cursorX=gsap.quickTo(pointer,'x',{duration:.16,ease:'power3.out'})
   const cursorY=gsap.quickTo(pointer,'y',{duration:.16,ease:'power3.out'})
   const hide=()=>pointer.classList.remove('show')
   window.addEventListener('scroll',hide,{passive:true,signal})
   document.addEventListener('pointermove',e=>{
    if(!fine.matches||e.pointerType==='touch'||!e.target.closest('[data-preview]'))return hide()
    cursorX(e.clientX);cursorY(e.clientY);pointer.classList.add('show')
   },{signal})
   document.addEventListener('pointerleave',hide,{signal})
   resets.push(hide)
   for(const button of root.querySelectorAll('.btn,.contactRow button')){
    const dx=gsap.quickTo(button,'x',{duration:.3})
    const dy=gsap.quickTo(button,'y',{duration:.3})
    button.addEventListener('pointermove',e=>{
     if(!fine.matches||e.pointerType==='touch')return
     const rect=button.getBoundingClientRect()
     dx((e.clientX-rect.left-rect.width/2)*.085)
     dy((e.clientY-rect.top-rect.height/2)*.15)
    },{signal})
    button.addEventListener('pointerleave',()=>{dx(0);dy(0)},{signal})
   }
  },root)
  let frame
  const observer=new ResizeObserver(()=>{
   cancelAnimationFrame(frame)
   frame=requestAnimationFrame(()=>ScrollTrigger.refresh())
  })
  observer.observe(root)
  return ()=>{
   observer.disconnect();cancelAnimationFrame(frame)
   listeners.abort();context.revert();resets.forEach(fn=>fn())
  }
 },[paused])
}
