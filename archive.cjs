const fs=require('fs')
const read=f=>fs.readFileSync('src/'+f,'utf8')
const write=(f,s)=>fs.writeFileSync('src/'+f,s)
let s=read('App.jsx')
const start=s.indexOf('<div className="archive split">')
const end=s.indexOf('</section>',start)
if(start<0||end<0)throw Error('Unexpected project archive')
s=s.slice(0,start)+'<Archive/>\n'+s.slice(end)
s=s.replace('function Tools() {',`
const covers=['/harmony-homes.webp','/chat-gpt.webp','/style-studio.webp','/scuts.webp']
function Archive(){
 const [selected,select]=useState(0)
 return <div className="archive split">
 <div><small>Also on my desk</small><h3>Side projects</h3>
 <div className="proof" aria-hidden="true">
 {covers.map((src,i)=><img key={src} src={src} loading="lazy" alt="" className={i===selected?'current':''}/>)}
 </div></div>
 <div>{sideProjects.map((p,i)=>
 <a className="archiveRow" data-active={i===selected} href={p.href} key={p.title} onPointerEnter={()=>select(i)} onFocus={()=>select(i)}>
 <span>0{i+1}</span><img className="thumb" alt="" src={covers[i]} loading="lazy"/>
 <div><strong>{p.title}</strong><p>{p.detail}</p></div><FiArrowUpRight/></a>
 )}</div></div>
}
function Tools() {`)
write('App.jsx',s)
write('voxel.mjs',read('voxel.mjs').replace('i: [4, 0, 12, 4, 4, 4, 14]','i: [4, 0, 4, 4, 4, 4, 4]'))
write('styles.css',read('styles.css')+`
/* Project index: the same covers stay beside their links on touch devices. */
.proof{position:relative;isolation:isolate;margin-top:26px;max-width:390px;aspect-ratio:808/632;border-radius:16px;background:#fff0dd;overflow:hidden;border:1px solid #2618080c}
.proof img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:translateY(6%) scale(1.07);transition:opacity .38s,transform .64s var(--ease)}
.proof img:last-child,.thumb[src="/scuts.webp"]{object-fit:contain;background:#f0eafa}
.proof .current{opacity:1;transform:none;z-index:1}
.archiveRow .thumb{display:none}
.archive{align-items:center}
@media(min-width:851px) and (hover:hover){
 .archiveRow[data-active=true] strong{color:#9b4700}
 .archiveRow[data-active=true]>span{color:#9b4700;font-weight:bold}
}
@media(max-width:850px),(hover:none){
 .proof,.archiveRow>span{display:none}
 .archiveRow .thumb{display:block;width:clamp(65px,15vw,110px);aspect-ratio:1.28;object-fit:cover;border-radius:9px}
 .archiveRow{gap:14px}
 .archiveRow strong{font-size:clamp(17px,3vw,22px)}
 .archiveRow p{font-size:13px}
 .archiveRow svg{width:32px;padding:6px}
}
@media(max-width:370px){.archiveRow{gap:9px}.archiveRow .thumb{width:56px}}
.still .roll span,.still .roll span:after{transform:none}
`)

