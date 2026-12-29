import {Vector3, Euler, Matrix4} from 'three'

// Seven rows per symbol. Depth rises from the back edge towards the viewer.
const glyph = {
 U:[17,17,17,17,17,17,14], X:[17,17,10,4,10,17,17],
 I:[31,4,4,4,4,4,31], '>':[16,8,4,2,4,8,16], '_':[0,0,0,0,0,0,31]
}
const words=['>_', 'UX', 'UI']
function mask(word,x,z){
 if(z<0||z>6||x<0||x>11||x===5||x===6)return 0
 return (glyph[word[x<5?0:1]][z]>>(4-x%7))&1
}
const clamp=n=>Math.min(1,Math.max(0,n))
const smooth=n=>n*n*(3-2*n)

export function drawField(ctx,w,h,t,pointer,scroll=0){
 const cols=w/h<2.4?18:32
 const unit=Math.min(w/(cols+3),h/(cols===18?15:17))
 const view=new Matrix4().makeRotationFromEuler(new Euler(.86+scroll*.24,-.19+.09*Math.sin(t*.74),0))
 const basis=(x,y,z)=>new Vector3(x,y,z).applyMatrix4(view).multiplyScalar(unit)
 const X=basis(1,0,0),Y=basis(0,1,0),Z=basis(0,0,1)
 ctx.clearRect(0,0,w,h)
 function face(a,b,c,d,color){
  ctx.beginPath()
  ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.lineTo(d.x,d.y)
  ctx.closePath();ctx.fillStyle=color;ctx.fill()
 }
 const point=(x,y,z)=>({x:w*.5+x*X.x+y*Y.x+z*Z.x,y:h*.56-x*X.y-y*Y.y-z*Z.y})
 for(let j=0;j<11;j++)for(let i=0;i<cols;i++){
  const x=i-cols/2+.5,z=j-5
  const cycle=(t+1.1-x*.044-z*.03)/3.15
  const index=Math.floor(cycle)
  const weight=smooth(clamp((cycle-index-.7)/.3))
  const symbol=k=>mask(words[k%3],x+5.5,z+3)
  const ink=symbol(index)*(1-weight)+symbol(index+1)*weight
  const wave=.5+.5*Math.sin(x*.57+z*.75-t*3.2)
  const edge=smooth(clamp((Math.abs(x)-5)/6))
  const p=point(x,0,z)
  const distance=Math.hypot(pointer.x-p.x,pointer.y-p.y)/unit
  const ripple=pointer.power*Math.exp(-distance*distance/10)
  const lift=.14+wave*(.14+edge*1.65)+ink*1.26+ripple*2.6
  const height=lift*(1-scroll*.42)
  const r=.455
  const a=point(x-r,height,z-r),b=point(x+r,height,z-r),c=point(x+r,height,z+r),d=point(x-r,height,z+r)
  const e=point(x+r,-.12,z-r),f=point(x+r,-.12,z+r),g=point(x-r,-.12,z+r)
  const energy=clamp(ink+.72*ripple+edge*wave*.74)
  const l=95-energy*42
  const s=12+energy*79
  face(b,e,f,c,'hsl(88 '+s*.56+'% '+(l-26)+'%)')
  face(d,c,f,g,'hsl(87 '+s*.65+'% '+(l-14)+'%)')
  face(a,b,c,d,'hsl(84 '+s+'% '+l+'%)')
 }
}
