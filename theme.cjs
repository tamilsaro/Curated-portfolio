const fs=require('fs')
function edit(path,cb){
 const s=fs.readFileSync(path,'utf8'),next=cb(s)
 if(s===next)throw Error(path)
 fs.writeFileSync(path,next)
}
edit('index.html',s=>s.replace('    <title>',`    <script>
      // Resolve the theme before the first paint, even when storage is unavailable.
      (() => {
        let theme
        try { theme = localStorage.getItem("portfolio-theme") } catch {}
        if (theme !== "light" && theme !== "dark") {
          theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
        }
        document.documentElement.dataset.theme = theme
        document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#141312" : "#fffdfa"
      })()
    </script>
    <title>`))
edit('src/App.jsx',s=>s.replace('  FiMenu,','  FiMenu, FiSun, FiMoon,')
.replace('function Header() {','function Header({dark,toggleTheme}) {')
.replace('<div className="actions">',`<div className="actions">
          <button type="button" className="icon themeToggle" aria-label={dark?'Switch to light mode':'Switch to dark mode'} title={dark?'Switch to light mode':'Switch to dark mode'} onClick={toggleTheme}>
           <FiSun aria-hidden="true" className="sun"/><FiMoon aria-hidden="true" className="moon"/>
          </button>`)
.replace('export default function App() {',`
function useTheme(){
 const [dark,setDark]=useState(()=>document.documentElement.dataset.theme==='dark')
 const manual=useRef(false)
 useEffect(()=>{
  const system=matchMedia('(prefers-color-scheme: dark)')
  function sync(){
   if(manual.current)return
   let saved
   try{saved=localStorage.getItem('portfolio-theme')}catch{}
   setDark(saved==='dark'||(saved!=='light' && system.matches))
  }
  sync()
  system.addEventListener('change',sync)
  return ()=>system.removeEventListener('change',sync)
 },[])
 useLayoutEffect(()=>{
  document.documentElement.dataset.theme=dark?'dark':'light'
  document.querySelector('meta[name="theme-color"]').content=dark?'#141312':'#fffdfa'
 },[dark])
 function toggleTheme(){
  manual.current=true
  try{window.localStorage.setItem('portfolio-theme',dark?'light':'dark')}catch{}
  setDark(!dark)
 }
 return [dark,toggleTheme]
}
export default function App() {
 const [dark,toggleTheme]=useTheme()`)
.replace('import { useEffect, useRef, useState }','import { useEffect, useLayoutEffect, useRef, useState }')
.replace('saved=localStorage.', 'saved=window.localStorage.')
.replace('<Header />','<Header dark={dark} toggleTheme={toggleTheme}/>')
.replace('function Contact({ paused })','function Contact({ paused,dark })')
.replaceAll('paused={paused}', 'paused={paused} dark={dark}'))
edit('src/Experience.jsx',s=>s.replaceAll('({ paused })','({ paused,dark })')
.replace('pointer, progress);','pointer, progress,dark);')
.replace('l = 92 - k * 33','l = dark ? 26 + k * 39 : 92 - k * 33')
.replaceAll('}, [paused]);','}, [paused,dark]);')
.replace('resets.forEach((fn) => fn());\n    };\n  }, [paused,dark]);','resets.forEach((fn) => fn());\n    };\n  }, [paused]);')
.replace('color: "#8a786c"','opacity: .58').replace('color: "#211612"','opacity: 1'))
edit('src/voxel.mjs',s=>s.replace('scroll = 0)', 'scroll = 0,dark=false)').replace('96 - energy * 46','dark ? 25 + energy * 29 : 96 - energy * 46').replace('22 + energy * 78','dark ? 9 + energy * 91 : 22 + energy * 78'))
fs.copyFileSync(process.argv[2]+'/theme.css','src/theme.css')
edit('src/main.jsx',s=>s.replace('import "./styles.css";','import "./styles.css";\nimport "./theme.css";'))

