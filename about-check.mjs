import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const require=createRequire(process.env.TEMP+'/tamilmani-motion-check/index.js')
const {JSDOM}=require('jsdom')
const html=readFileSync('dist/'+(process.argv[2]==='home'?'':'about/')+'index.html','utf8')
const {window:w}=new JSDOM(html,{pretendToBeVisual:true,url:'http://127.0.0.1:4173/'+(process.argv[2]==='home'?'#process':'about/#ioready')})
const errors=[]
w.addEventListener('error',e=>errors.push(e.error))
const wait=ms=>new Promise(r=>setTimeout(r,ms))
let reduced=true
const events=new w.EventTarget()
w.matchMedia=q=>Object.assign(q.includes('reduced-motion')?events:new w.EventTarget(),{matches:q.includes('reduced-motion')&&reduced,media:q})
w.scrollTo=()=>{}
const {createCanvas}=require('@napi-rs/canvas')
let draws=0
w.HTMLCanvasElement.prototype.getContext=function(){
 const c=this.surface=createCanvas(1200,440),ctx=c.getContext('2d')
 const clear=ctx.clearRect.bind(ctx)
 ctx.clearRect=(...args)=>{draws++;clear(...args)}
 return ctx
}
Object.defineProperty(w.HTMLCanvasElement.prototype,'clientWidth',{value:620})
Object.defineProperty(w.HTMLCanvasElement.prototype,'clientHeight',{value:390})
w.ResizeObserver=w.IntersectionObserver=class {observe(el){if(el.tagName==='CANVAS'||el.hasAttribute('data-enter'))this.fn([{isIntersecting:true,target:el}])} constructor(fn){this.fn=fn} unobserve(){} disconnect(){}}
for(const k of ['window','document','matchMedia','navigator','Element','HTMLElement','Node','SVGElement','getComputedStyle','requestAnimationFrame','cancelAnimationFrame','AbortController','ResizeObserver','IntersectionObserver','innerHeight','innerWidth','location','MutationObserver','history'])Object.defineProperty(globalThis,k,{value:w[k],configurable:true})
const query=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
const click=async(s,i=0)=>{const btn=all(s)[i];assert.ok(btn&&!btn.disabled,s);btn.click();await wait(12)}
let target=''
w.HTMLElement.prototype.scrollIntoView=function(){target=this.id}
let scroll=0
w.HTMLElement.prototype.getBoundingClientRect=function(){
 const pos=this.classList.contains('jobNode')?600+400*all('.jobNode').indexOf(this):({experience:500,education:1800,tools:2300,practice:2800}[this.id]||0)
 return {top:pos-scroll,bottom:pos-scroll+60,height:60,width:200,left:0,right:200}
}
await import(pathToFileURL(resolve('dist'+html.match(/src="(\/assets\/.*?js)"/)[1])))
await wait(1000)
assert.equal(errors.length,0)
assert.equal(query('header a[href="/about/"]').textContent,'About')
if(process.argv[2]==='home'){
assert.equal(target,'process')
assert.ok(query('#about a[href="/about/"]'))
assert.ok(query('.showcase'))
assert.ok(!query('.bioPage'))
console.log('Homepage, process anchor, About links and showcase passed')
}else{
assert.equal(target,'ioready')
assert.equal(all('.jobLine>li').length,3)
assert.equal(all('.study').length,3)
assert.equal(all('.bioTools li').length,9)
assert.equal(all('.bioIndex a').length,4)
assert.equal(query('[aria-current=page]').textContent,'About')
assert.ok(all('.arrive').length>12)
assert.ok(!query('.showcase'))
for(const a of all('a[href^="#"]'))assert.ok(query(a.getAttribute('href')))
for(const h of ['work','process','tools','faq'])assert.ok(query('header a[href="/#'+h+'"]'))
scroll=500;w.dispatchEvent(new w.Event('scroll'));await wait(70)
assert.equal(all('.jobNode.reached').length,1)
assert.ok(Number(query('.jobLine').style.getPropertyValue('--progress'))>0)
scroll=1800;w.dispatchEvent(new w.Event('scroll'));await wait(70)
assert.equal(query('.bioIndex [aria-current]').textContent,'Education')
assert.equal(all('.jobNode.reached').length,3)
await click('.themeToggle');assert.equal(document.documentElement.dataset.theme,'dark')
await click('.menu');assert.ok(query('nav.open'))
console.log('About deep link, three jobs, education, tools, simulated scroll progress, reveals, theme and menu passed')
}
process.exit(0)


