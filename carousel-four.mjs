import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const require=createRequire(process.env.TEMP+'/tamilmani-motion-check/index.js')
const {JSDOM}=require('jsdom')
const html=readFileSync('dist/index.html','utf8')
const {window:w}=new JSDOM(html,{pretendToBeVisual:true,url:'http://localhost:4173/'})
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
 const c=createCanvas(800,440),ctx=c.getContext('2d')
 const clear=ctx.clearRect.bind(ctx)
 ctx.clearRect=(...args)=>{draws++;clear(...args)}
 return ctx
}
Object.defineProperty(w.HTMLCanvasElement.prototype,'clientWidth',{value:620})
Object.defineProperty(w.HTMLCanvasElement.prototype,'clientHeight',{value:390})
w.ResizeObserver=w.IntersectionObserver=class {observe(el){if(el.tagName==='CANVAS')this.fn([{isIntersecting:true}])} constructor(fn){this.fn=fn} disconnect(){}}
for(const k of ['window','document','matchMedia','navigator','Element','HTMLElement','Node','SVGElement','getComputedStyle','requestAnimationFrame','cancelAnimationFrame','AbortController','ResizeObserver','IntersectionObserver','innerHeight','innerWidth','location','MutationObserver','history'])Object.defineProperty(globalThis,k,{value:w[k],configurable:true})
const query=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
const click=async(s,i=0)=>{const btn=all(s)[i];assert.ok(btn&&!btn.disabled,s);btn.click();await wait(12)}
const real=globalThis.setInterval;let start;let tick
globalThis.setInterval=(fn,ms,...args)=>{if(ms===4000){start=Date.now();tick=fn}return real(fn,ms,...args)}
await import(pathToFileURL(resolve('dist'+html.match(/src="(\/assets\/.*?js)"/)[1])))
await wait(550)
function check(i){
 assert.equal(all('[role=tab]').length,4)
 assert.equal(query('.switch'),null)
 assert.equal(all('[role=tab]')[i].getAttribute('aria-selected'),'true')
 assert.equal(all('[role=tabpanel][aria-hidden=false]').length,1)
 assert.equal(all('[role=tabpanel]')[i].hasAttribute('inert'),false)
 assert.equal(all('.projectPager button')[i].getAttribute('aria-current'),'true')
 assert.equal(all('.projectPager button[aria-current]').length,1)
}
assert.ok(start);check(0)
if(process.argv[2]==='fast'){
 for(const i of [1,2,3,0]){tick();await wait(30);check(i)}
 await click('.projectPager button',3);check(3)
 const key=async key=>{query('[aria-selected=true]').dispatchEvent(new w.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));await wait(40)}
 await key('ArrowRight');check(0);await key('End');check(3);await key('Home');check(0)
 tick();await wait(50);check(0)
 console.log('Wraparound, pagination, keyboard and stale tick passed')
}else{
 await wait(Math.max(0,start+3650-Date.now()));check(0)
 await wait(600);check(1);console.log('4 second auto-advance passed')
 await click('[role=tab]',3);await click('.projectPager button',0);await click('[role=tab]',2);check(2)
 document.dispatchEvent(new w.Event('visibilitychange'));await wait(4350);check(2)
 console.log('Rapid selection and persistent pause passed')
}
assert.equal(errors.length,0)
process.exit(0)

