import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const require=createRequire(process.env.TEMP+'/tamilmani-motion-check/index.js')
const {JSDOM}=require('jsdom')
const html=readFileSync('dist/index.html','utf8')
const {window:w}=new JSDOM(html,{pretendToBeVisual:true,url:'http://localhost:4173/?view=showcase#work'})
const errors=[]
w.addEventListener('error',e=>errors.push(e.error))
const wait=ms=>new Promise(r=>setTimeout(r,ms))
let reduced=true
const events=new w.EventTarget()
w.matchMedia=q=>Object.assign(q.includes('reduced-motion')?events:new w.EventTarget(),{matches:q.includes('pointer: fine'),media:q})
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
Object.defineProperty(w.HTMLElement.prototype,'scrollHeight',{configurable:true,get(){return 5300}});let wheelY=0;w.scrollTo=(arg,y)=>{wheelY=typeof arg==='object'?arg.top:y};const query=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
const click=async(s,i=0)=>{const btn=all(s)[i];assert.ok(btn&&!btn.disabled,s);btn.click();await wait(12)}
globalThis.Window=w.Window;globalThis.NodeList=w.NodeList;globalThis.HTMLAnchorElement=w.HTMLAnchorElement;globalThis.requestIdleCallback=(cb)=>setTimeout(cb,1);await import(pathToFileURL(resolve('dist'+html.match(/src="(\/assets\/.*?js)"/)[1])))
await wait(180)
console.log(document.documentElement.className);assert.ok(query('.moving'));assert.equal(query('.stockGraph strong').textContent,'213 units');assert.equal(all('.satellite').length,5);assert.ok(all('blockquote span').length>8)
for(const a of all('a')){
 const href=a.getAttribute('href')
 if(href.startsWith('#'))assert.ok(query(href),href)
 else assert.ok(/^https:\/\/|^mailto:/.test(href),href)
}
assert.equal(all('.switch button').length,3)
assert.ok(query('.showCard'));console.log('Direct preview opens Showcase');process.exit(0)
