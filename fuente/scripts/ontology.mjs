import fs from 'node:fs'
const html=fs.readFileSync('web/plataforma/index.html','utf8')
const line=name=>html.split('const '+name+'=')[1].split('\n')[0]
const db=name=>JSON.parse(line(name).split(';Object.assign')[0].replace(/;$/,''))
const D=db('D'),topics=JSON.parse(line('topics6').split(', edges6=')[0]),edges=JSON.parse(line('topics6').split(', edges6=')[1])
const models={...db('models'),...db('feelDB')}
const lenses=Object.fromEntries(Object.entries(models).map(([k,v])=>[k,v.lens]))
const cut=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)))
const engine=cut('const nz=t=>','/* ---------- maquetación')+'\nconst C={}\n'+cut('const linkName=id=>','function traceHTML')
export const code='const D='+JSON.stringify(D)+',topics='+JSON.stringify(topics)+',edges='+JSON.stringify(edges)+',lenses='+JSON.stringify(lenses)+';\n'+engine+'\n'+fs.readFileSync('ontology/graph.js','utf8')
export const page=fs.readFileSync('ontology/index.html','utf8').replace('/*ENGINE*/',()=>code.replace(/<\/script/gi,'<\\/script'))

export const research=fs.readFileSync("research/index.html","utf8").replace("/*ENGINE*/",()=>code.replace(/<\/script/gi,"<\\/script")).replace("/*AUDIT*/",()=>fs.readFileSync("research/audit.json","utf8").replace(/<\/script/gi,"<\\/script"))
