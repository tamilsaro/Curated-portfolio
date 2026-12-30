const fs=require('fs')
const read=p=>fs.readFileSync(p,'utf8')
const stage=f=>read(process.argv[2]+'/'+f)
const write=(f,data)=>fs.writeFileSync('src/'+f,data)
if(read('src/App.jsx').includes('useScrollEngine'))throw Error('Already applied')
write('Studio.jsx',stage('Studio.jsx'))
function titles(s){
 return s.replaceAll('<h2>','<Title>').replaceAll('</h2>','</Title>').replace(/<h1>[\s\S]*?<\/h1>/,'<Title hero>Design is how I think.|Execution is how I make it real.</Title>')
}
let app=titles(read('src/App.jsx'))
app="import {Title, Roll, NavRail, showLayout, useScrollEngine} from './Studio'\n"+app
.replaceAll('btn lime','btn orange')
.replace('const update = () => {\n      const current','const update = () => {\n      root.current?.classList.toggle("compact",window.scrollY>24);\n      const current')
.replace('<nav id="navigation"', '<nav data-lenis-prevent="" id="navigation"')
.replace('{nav.map((n)', '<NavRail active={active}>{nav.map((n)')
.replace('</nav>','</NavRail></nav>')
.replace('              {n}\n','              <Roll>{n}</Roll>\n')
.replace('onClick={() => set(!!i)}','onClick={() => showLayout(!!i,list,set)}')
.replace('<div className="cover">','<div className="cover" style={{viewTransitionName:"cover-"+p.mark}}>')
.replace('const [selected, set] = useState(0)','const [selected, set] = useState(3)')
.replace('  useMotion(paused);','  useScrollEngine(paused);\n  useMotion(paused);')
for(const label of ['Explore work','My process','Get in touch','More on LinkedIn','Back to top']){
 app=app.replace(label+' <Fi','<Roll>'+label+'</Roll> <Fi')
}
write('App.jsx',app)
write('Process.jsx',"import {Title} from './Studio'\n"+titles(read('src/Process.jsx')))
let css=read('src/styles.css').replace(/@import[^;]*;/,`
@font-face{font-family:"Portfolio Helvetica";src:local("Helvetica"),local("Helvetica Regular");font-weight:100 500;font-display:swap}
@font-face{font-family:"Portfolio Helvetica";src:local("Helvetica-Bold"),local("Helvetica Bold");font-weight:501 900;font-display:swap}
`).replace('"Space Grotesk Variable", Arial, sans-serif','var(--type)').replace(/font:\s*500 12px\/1.5 "Courier New",\s*monospace;/,'font:500 12px/1.5 var(--type);').replaceAll('lime','orange')
const palette={
 '151615':'201816','beff73':'ff9a00','4b751f':'914100','dedfdc':'e6dfd9','f5f6f3':'f6f4f2','575b55':'5f5955','a2f449':'ffad32','86ce3a':'ff9a00','81cf33':'ff9200','ecfada':'fff0db','739542':'ca6a07','161815':'221b19','34442c':'613311','151815':'211816','ccd1ca':'e2d6cb','c1c5be':'d7c9c0','effbdd':'fff0d6','2d3529':'452810','171915':'2d1914','ebffd2':'ffedcf','addd77':'e59b40','d6dcd0':'ead7be','bdc7af':'dcab70','98da51':'ff9a00','d6ffa7':'ffdab0','e6ffc9':'fff0da','243a1a':'3b1c0c','456327':'83420d','161915':'251911','edffdd':'fff0d8','89c838':'ff9a00','141815':'301c13','182417':'39200b','171918':'21140c'
}
for(const [from,to] of Object.entries(palette))css=css.replaceAll('#'+from,'#'+to)
write('styles.css',css+'\n'+stage('Studio.css'))
let motion=read('src/Experience.jsx').replace('Lime blocks forming a terminal prompt, UX and UI','Orange blocks forming Ai, UX and UI')
.replaceAll('hsl(88 34%','hsl(28 56%').replaceAll('hsl(88 42%','hsl(20 67%').replaceAll('hsl(85 76%','hsl(35 100%')
.replace('#767d70','#8a786c').replace('#151615','#211612')
.replace(/gsap.from\("\.hero small,[\s\S]*?gsap.to\("\.reading"/,`
      const intro=gsap.timeline({defaults:{ease:'power3.out',duration:.82}})
      intro.from('header .bar',{opacity:0,y:-12,clearProps:'opacity,transform'},0)
       .from('.hero small',{opacity:0,y:10},.08)
       .from('.hero .revealWord',{yPercent:112,rotation:3,stagger:.045,duration:.82,ease:'power4.out'},.12)
       .from('.field',{scale:.93,rotation:4,opacity:0,duration:1.1,clearProps:'transform,opacity'},.16)
       .from('.hero p,.hero .btn',{opacity:0,y:18,stagger:.08,clearProps:'opacity,transform'},.49)
      gsap.to(".reading"`)
.replace('),h2,.switch', '),.switch')
.replace(/for \(const title of root.querySelectorAll\("h2"\)\) \{[\s\S]*?gsap.fromTo\(\s*"\.portrait img"/,`
      for(const title of root.querySelectorAll("h2")){
        gsap.from(title.querySelectorAll(".revealWord"),{
          yPercent:112,rotation:2,stagger:.057,duration:.86,ease:"power4.out",
          scrollTrigger:{trigger:title,start:"top 93%",toggleActions:"play none none reverse"}
        })
      }
      gsap.fromTo(".portrait img"`)
.replace('duration: 0.65,\n            stagger: 0.065','duration: 0.76,\n            stagger: 0.055')
.replace('cursorX(e.clientX);','cursorX(e.clientX);')
write('Experience.jsx',motion)
write('voxel.mjs',read('src/voxel.mjs').replace('const glyph = {','const glyph = {\n A:[14,17,17,31,17,17,17],i:[4,0,12,4,4,4,14],').replace('[">_", "UX", "UI"]','["Ai", "UX", "UI"]').replace('95 - energy * 42','96 - energy * 46').replace('12 + energy * 79','22 + energy * 78').replace('hsl(88 ','hsl(22 ').replace('hsl(87 ','hsl(28 ').replace('hsl(84 ','hsl(36 '))
fs.writeFileSync('index.html',read('index.html').replace('content="#ffffff"','content="#fffdfa"'))

