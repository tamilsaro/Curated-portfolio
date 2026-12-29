import {useRef} from 'react'
import {FiArrowRight,FiBox,FiPenTool,FiCloud,FiHeart} from 'react-icons/fi'
import {projects} from './projects'
import './Showcase.css'

const icons={S:FiBox,T:FiPenTool,C:FiCloud,H:FiHeart}
export default function Showcase({index,select}){
 const tabs=useRef([])
 const project=projects[index]
 function navigate(event){
  const count=projects.length
  const next={ArrowLeft:(index+count-1)%count,ArrowRight:(index+1)%count,Home:0,End:count-1}[event.key]
  if(typeof next!=='number')return
  event.preventDefault()
  select(next)
  tabs.current[next].focus({preventScroll:true})
 }
 return <div className="showcase">
  <div className="projectTabs" role="tablist" aria-label="Featured projects" onKeyDown={navigate}>
   {projects.map((p,i)=>{
    const Icon=icons[p.mark]
    return <button key={p.mark} ref={el=>tabs.current[i]=el} type="button" role="tab" aria-selected={index===i} id={'tab-'+p.mark} aria-controls={'panel-'+p.mark} tabIndex={index===i?0:-1} onClick={()=>select(i)}>
     <Icon aria-hidden="true" className={'mark-'+p.mark}/>{p.label}
    </button>
   })}
  </div>
  {projects.map(p=><div key={p.mark} role="tabpanel" hidden={project!==p} id={'panel-'+p.mark} aria-labelledby={'tab-'+p.mark}>
   {project===p&&<a className="showCard" href={p.href}>
    <div className="showInfo"><h3>{p.name}</h3><p>{p.description}</p><span>View case study <FiArrowRight/></span></div>
    <div className="showImage" style={{viewTransitionName:'cover-'+p.mark}}>
     <img src={'/'+p.mark+'.webp'} alt="" />
    </div>
   </a>}
  </div>)}
 </div>
}
