import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8')
const data=read('dashboard/index.txt').trim().split('\n').map(l=>l.split('|'))
const preset=JSON.parse(read('dashboard/example.json'))
const script=read('dashboard/map.js').replace('__PRESET__',JSON.stringify(preset)).replace('__INDEX__',JSON.stringify(data)).replace('__CSS__',JSON.stringify(read('dashboard/style.css')))
new Function(script)
const file='web/plataforma/index.html'
let s=read(file).replace(/\/\* MAP31 BEGIN \*\/[\s\S]*?\/\* MAP31 END \*\//,'/* MAP31 */')
if(!s.includes('/* MAP31 */')){
s=s.replace("['','#ampliar','#metamapa']","['','#ampliar','#metamapa','#mimapa']").replace(" root.classList.add('quickMode');draw(location.hash"," /* MAP31 */\n root.classList.add('quickMode');draw(location.hash").replace("?'more':'start')\n}","?'more':'start')\n if(location.hash==='#mimapa')openMap31(true)\n}").replace("body+=btn('privacy94','Privacidad y copias');if","body+=btn('dashboard31','Mi registro · Indicadores')+btn('privacy94','Privacidad y copias');if").replace("body+=btn('map96','Comparar dos artículos · Metamapa')","body+=btn('dashboard31','Mi registro · Indicadores')+btn('map96','Comparar dos artículos · Metamapa')").replace(" const a=b.dataset.quick\n"," const a=b.dataset.quick\n if(a==='dashboard31')return openMap31(false)\n")
}
if(!s.includes('openMap31(location.hash')||!s.includes('openMap31(false)'))throw Error()
fs.writeFileSync(file,s.replace('/* MAP31 */',()=> '/* MAP31 BEGIN */\n'+script+'\n/* MAP31 END */'))
const home='web/index.html'
const hero='<style>'+read('dashboard/hero.css')+'</style>'+read('dashboard/hero.html')
fs.writeFileSync(home,read(home).replace(/<!-- HERO32 -->(?:[\s\S]*?<!-- END32 -->)?/,()=>'<!-- HERO32 -->'+hero+'<!-- END32 -->'))
