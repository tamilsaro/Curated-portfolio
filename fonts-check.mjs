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
const type=()=>document.documentElement.dataset.font
assert.equal(type(),w.localStorage.getItem('portfolio-font')||'Helvetica')
await click('.fontTrigger')
assert.equal(all('[role=option]').length,33)
const key=async k=>{query('.fontSearch input').dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));await wait(30)}
const search=async text=>{const el=query('.fontSearch input'); Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set.call(el,text); el.dispatchEvent(new w.Event('input',{bubbles:true}));await wait(25)}
await key('ArrowDown')
assert.equal(type(),'Inter')
await key('Escape')
assert.equal(type(),'Helvetica')
await click('.fontTrigger');await search('Playfair')
assert.equal(all('[role=option]').length,1)
assert.equal(type(),'Playfair Display')
await key('Enter')
assert.equal(w.localStorage.getItem('portfolio-font'),'Playfair Display')
assert.equal(type(),'Playfair Display')
await click('.fontTrigger');await search('notafont');assert.ok(query('.noFonts'));await click('.fontBottom button')
assert.equal(type(),'Helvetica')
for(let i=1;i<33;i++){
 await click('.fontTrigger')
 const name=all('[role=option]')[i].textContent
 await click('[role=option]',i)
 assert.equal(type(),name)
 assert.equal(w.localStorage.getItem('portfolio-font'),name)
}
await click('.fontTrigger');await click('.fontBottom button')
console.log('All 33 font options, live search, arrow previews, Enter, Escape, storage, reset passed')
assert.equal(all('a.project').length,4)
assert.ok(query('header .rail'))
assert.ok(all('h1 .revealWord').length>=10)
assert.equal(all('.cover[style]').length,4)
assert.ok(query('.toolstage small').textContent.includes('Illustrator'))
all('a.archiveRow')[2].focus()
await wait(60)
assert.equal(query('.proof .current').getAttribute('src'),'/style-studio.webp')
w.dispatchEvent(new w.WheelEvent('wheel',{deltaY:300,bubbles:true,cancelable:true}))
await wait(90)
const first=wheelY
await wait(220)
console.log('Wheel interpolation',first,wheelY)
assert.ok(first>0 && first<wheelY && wheelY<=301)
assert.equal(all('a.archiveRow').length,4)
await click('.menu');assert.ok(query('nav.open'))
query('.menu').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await wait(20);assert.ok(!query('nav.open'))
await click('.menu');await click('nav a');assert.ok(!query('nav.open'))
await click('.switch button',1);assert.equal(all('.list .project').length,4)
await click('.switch button',0);assert.equal(all('.grid .project').length,4)
for(let i=0;i<4;i++){await click('.steps button',i);assert.ok(query('.brief').textContent.includes('0'+(i+1)))}
await click('.filters button',1);assert.equal(all('.item').length,2)
await click('.filters button',2);assert.equal(all('.item').length,1)
await click('.item button');assert.ok(query('.empty'));assert.equal(query('.stockGraph strong').textContent,'237 units')
await click('.empty button');assert.equal(all('.item').length,5)
assert.equal(all('.item b')[2].textContent,'24')
await click('.undo button');assert.equal(query('.stockGraph strong').textContent,'213 units');assert.equal(all('.item b')[2].textContent,'0')
await click('.item button');await click('.demoTop button')
assert.equal(query('.item b').textContent,'128')
for(let i=0;i<6;i++){await click('.toolbox button',i);assert.equal(query('.toolstage small').textContent,all('.toolbox button')[i].textContent)}
for(let i=0;i<4;i++){await click('.question button',i);assert.equal(all('.answer[aria-hidden=false]').length,1);assert.ok(!all('.answer')[i].hasAttribute('inert'))}
await click('.question button',3);assert.ok(!query('.answer[aria-hidden=false]'))
await click('.contactRow button');assert.equal(w.getSelection().toString(),query('.contactRow a').textContent)
let copied='';w.navigator.clipboard={writeText:async text=>{copied=text}}
await click('.contactRow button');assert.equal(copied,query('.contactRow a').textContent)
console.log('Menu, Escape, anchors, gallery, inventory, process, tools, FAQ, copy and selection fallback passed')
assert.equal(errors.length,0);console.log('Live inventory chart and animation elements passed');process.exit(0)



