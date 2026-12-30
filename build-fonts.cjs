const fs=require('fs')
const families=["Inter","DM Sans","Space Grotesk","Manrope","Plus Jakarta Sans","Outfit","Poppins","Montserrat","Roboto","Open Sans","Lato","Nunito Sans","Work Sans","Raleway","Rubik","Urbanist","Sora","Figtree","Geist","Onest","Barlow","IBM Plex Sans","Source Sans 3","Oswald","Playfair Display","Lora","Merriweather","Source Serif 4","Fraunces","Roboto Slab","JetBrains Mono","Space Mono"]
const pkg=name=>'@fontsource'+(['Poppins','Lato','Barlow','Space Mono','IBM Plex Sans'].includes(name)?'':'-variable')+'/'+name.toLowerCase().replaceAll(' ','-')
const read=f=>fs.readFileSync(f,'utf8')
let css='',notices=''
for(const family of families){
 const module=pkg(family)
 const base='node_modules/'+module
 const name=module.split('/')[1]
 const variable=module.includes('-variable')
 notices+=family+'\n'+read(base+'/LICENSE')+'\n\n'
 for(const type of variable?['wght']:[400,700]){
  const path='files/'+name+'-latin-'+type+'-normal.woff2'
  if(!fs.existsSync(base+'/'+path))throw Error(path)
  const weight=variable?read(base+'/index.css').match(/font-weight: ([\d ]+);/)[1]:type
  css+='@font-face { font-family: "'+family+'"; font-weight: '+weight+'; font-style: normal; font-display: swap; src: url("'+module+'/'+path+'") format("woff2"); }\n'
 }
}
fs.writeFileSync('src/fonts.css',css)
fs.writeFileSync('public/font-licenses.txt',notices)
for(const ext of ['jsx','css'])fs.copyFileSync(process.argv[2]+'/FontPicker.'+ext,'src/FontPicker.'+ext)
let app=read('src/App.jsx')
if(!app.includes("import FontPicker")){
app="import FontPicker from './FontPicker'\n"+app.replace('className="actions">','className="actions">\n<FontPicker onOpen={()=>toggle(false)}/>').replace('className="btn orange" href="#contact"', 'className="btn orange" aria-label="Get in touch" href="#contact"')
fs.writeFileSync('src/App.jsx',app)
}

