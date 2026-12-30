import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const require=createRequire(process.env.TEMP+'/tamilmani-motion-check/index.js')
const {JSDOM}=require('jsdom')
const html=readFileSync('dist/index.html','utf8')
const {window:w}=new JSDOM(html,{pretendToBeVisual:true,url:'http://127.0.0.1:4173/'})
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
w.ResizeObserver=w.IntersectionObserver=class {observe(el){if(el.tagName==='CANVAS')this.fn([{isIntersecting:true}])} constructor(fn){this.fn=fn} disconnect(){}}
for(const k of ['window','document','matchMedia','navigator','Element','HTMLElement','Node','SVGElement','getComputedStyle','requestAnimationFrame','cancelAnimationFrame','AbortController','ResizeObserver','IntersectionObserver','innerHeight','innerWidth','location','MutationObserver','history'])Object.defineProperty(globalThis,k,{value:w[k],configurable:true})
const query=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
const click=async(s,i=0)=>{const btn=all(s)[i];assert.ok(btn&&!btn.disabled,s);btn.click();await wait(12)}
w.localStorage.setItem('portfolio-motion',JSON.stringify({paused:true,reduced:true}));await import(pathToFileURL(resolve('dist'+html.match(/src="(\/assets\/.*?js)"/)[1])))
await wait(1100); console.log(draws,errors)
assert.ok(query('.moving'))
assert.equal(query('.motionControl'),null)
const pixels=()=>all('canvas').map(el=>el.surface.getContext('2d').getImageData(0,0,1200,440).data)
await click('.themeToggle');await wait(180);assert.equal(document.documentElement.dataset.theme,'dark');const before=pixels()
await wait(950)
pixels().forEach((frame,i)=>{
let changes=0
for(let n=0;n<frame.length;n+=4)if(Math.abs(frame[n]-before[i][n])>8)changes++
console.log(['Hero','Footer'][i],changes,'pixels changed without input')
assert.ok(changes>500)
})
assert.equal(errors.length,0)
process.exit(0)


