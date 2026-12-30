const fs=require('fs')
function update(file,change){
 const path='src/'+file
 const source=fs.readFileSync(path,'utf8')
 const result=change(source)
 if(result===source)throw Error(file)
 fs.writeFileSync(path,result)
}

update('App.jsx',s=>s.replace(/export default function App\(\) \{[\s\S]*?useMotion\(paused, setPaused\);/,`
const motionKey = 'portfolio-motion'
const isPreview = () => ['localhost','127.0.0.1','[::1]'].includes(window.location.hostname)
function initialPause(){
 if(typeof window==='undefined')return true
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 // The explicit preview URL is local only. Public visitors follow their device by default.
 if(isPreview() && new URLSearchParams(window.location.search).get('motion')==='on')return false
 try {
   const saved=JSON.parse(window.localStorage.getItem(motionKey))
   if(saved?.reduced===reduced && typeof saved.paused==='boolean')return saved.paused
 }catch{}
 return reduced
}
export default function App(){
 const [paused,setPaused]=useState(initialPause)
 function chooseMotion(next){
   setPaused(next)
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
   try {window.localStorage.setItem(motionKey,JSON.stringify({paused:next,reduced}))}catch{}
   const url=new URL(window.location.href)
   if(isPreview() && url.searchParams.has('motion')){
    url.searchParams.delete('motion')
    window.history.replaceState(window.history.state,'',url)
   }
 }
 useMotion(paused,setPaused);
`).replace('<Header paused={paused} setPaused={setPaused}', '<Header paused={paused} setPaused={chooseMotion}')
.replace(/className="icon"\s+aria-label=\{paused/,'className="icon motionControl" aria-label={paused')
.replace('{paused ? <FiPlay /> : <FiPause />}','{paused ? <FiPlay /> : <FiPause />}<span>{paused ? "Play" : "Pause"}<span className="longLabel"> motion</span></span>'))
update('Experience.jsx',s=>s.replace('const change = () => setPaused(query.matches);',`const change = () => {
 try{window.localStorage.removeItem('portfolio-motion')}catch{}
 setPaused(query.matches)
};`))
update('styles.css',s=>{
 const start=s.indexOf('@media (prefers-reduced-motion: no-preference)')
 const end=s.indexOf('@keyframes card-in',start)
 if(start<0||end<0)throw Error('motion CSS')
 const inner=s.slice(start,end).trim()
 if(!inner.endsWith('}'))throw Error('wrapper')
 return (s.slice(0,start)+inner.slice(inner.indexOf('{')+1,-1)+s.slice(end))
 .replace(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\n\}/,'')+`
/* React resolves system preferences and explicit choices once for CSS, GSAP and canvases. */
.bar .motionControl{display:flex;width:auto;gap:7px;justify-content:center;border:1px solid var(--line);border-radius:10px;padding:0 13px;font-size:13px;min-height:42px}
.motionControl svg{font-size:15px}
.still .motionControl{background:#e5ffc6;border-color:#b6e18a}
.still .motionControl:hover{background:var(--lime)}
@media(max-width:1100px){.motionControl .longLabel{display:none}}
@media(max-width:480px){.bar .motionControl{font-size:12px;gap:4px;padding:0 8px;margin-right:4px}}
@media(max-width:380px){.bar .btn{font-size:11px;padding-inline:6px}.bar .motionControl{padding:0 5px}.bar .logo{font-size:16px}.bar .icon.menu{width:32px}}
`
})
