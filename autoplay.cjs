const fs=require('fs')
function edit(name,change){
 const path='src/'+name
 const source=fs.readFileSync(path,'utf8')
 const result=change(source)
 if(result===source||result.includes('motionControl')||result.includes('portfolio-motion'))throw Error(name)
 fs.writeFileSync(path,result)
}
edit('App.jsx',s=>s.replace(/  FiPause,\s+FiPlay,/,'').replace('function Header({ paused, setPaused })','function Header()')
 .replace(/<button\s+className="icon motionControl"[\s\S]*?<\/button>/,'')
 .replace(/const motionKey =[\s\S]*?useMotion\(paused, setPaused\);/,`// Local previews autoplay. Public builds follow the visitor's motion preference.
function reduceMotion(){
 if(typeof window==='undefined')return true
 const local=['localhost','127.0.0.1','[::1]'].includes(window.location.hostname)
 return !local && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
export default function App(){
 const [paused,setPaused]=useState(reduceMotion)
 useEffect(()=>{
   const query=window.matchMedia('(prefers-reduced-motion: reduce)')
   const update=()=>setPaused(reduceMotion())
   query.addEventListener('change',update)
   return ()=>query.removeEventListener('change',update)
 },[])
 useMotion(paused);`)
 .replace('<Header paused={paused} setPaused={chooseMotion} />','<Header/>'))
edit('Experience.jsx',s=>s.replace(/export function useMotion\(paused, setPaused\) \{[\s\S]*?useLayoutEffect\(/,'export function useMotion(paused) {\n useLayoutEffect(')
.replace('visible = false','visible = true').replace('resize();\n    size.observe','resize();\n    run();\n    size.observe')
.replace('time * 0.0016) + 1) * 0.28','time * 0.0032) + 1) * 0.36')
.replace('j * 6.8) + 1) * 0.19','j * 6.8 + time * 0.0019) + 1) * 0.12'))
edit('voxel.mjs',s=>s.replace('t+1.1-x*.044-z*.03)/3.15','t+.95-x*.044-z*.03)/2.5').replace('cycle-index-.7)/.3','cycle-index-.56)/.44').replace('wave*(.14+edge*1.65)','wave*(.32+edge*1.8)'))
edit('styles.css',s=>s.split('/* React resolves system preferences')[0])

