import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const require=createRequire(process.env.TEMP+'/tamilmani-motion-check/index.js')
const {JSDOM}=require('jsdom')
const html=readFileSync('dist/index.html','utf8')
const {window:w}=new JSDOM(html,{pretendToBeVisual:true,url:'http://127.0.0.1:4173/?motion=on'})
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
await import(pathToFileURL(resolve('dist'+html.match(/src="(\/assets\/.*?js)"/)[1])))
await wait(180)
assert.ok(query('.moving'))
const before=draws
await wait(300)
assert.ok(draws>before)
console.log('Local motion URL with reduced motion set: active frames',draws-before)
await click('.motionControl')
assert.equal(w.location.search,'')
assert.equal(JSON.parse(w.localStorage.getItem('portfolio-motion')).paused,true)
await click('.motionControl')
assert.equal(JSON.parse(w.localStorage.getItem('portfolio-motion')).paused,false)
assert.ok(query('.moving'))
await wait(1400)
assert.ok(!errors.length)
assert.ok(Number(query('h1').style.opacity||1)>.99)
console.log('Play override saved, heading visible, canvas running')
process.exit(0)
