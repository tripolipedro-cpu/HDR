import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('dashboard/map.js','utf8')
const models=fs.readFileSync('dashboard/index.txt','utf8').trim().split('\n').map(l=>l.split('|'))
const get26=(x,k)=>x[k]||'',date27='date',expected26='expect',key27='behavior',matches26=['yes','partial','different','unknown'],change27=['repeat','change','unknown']
const state={logs:[]}
const lookup=id=>{const [,name,q,u]=models[+id.slice(1)];return {id,name,q,u}}
const props=new Function('get26','date27','expected26','key27','matches26','change27','state','lookup','def',code.slice(code.indexOf('function proposals33'),code.indexOf('function bridge33'))+';return proposals33')(get26,date27,expected26,key27,matches26,change27,state,lookup,x=>x)
const row={date:'2026-01-02',expect:'Un retraso','Mi balance':'partial',behavior:'change','Mi aprendizaje':'Preguntar'}
assert.deepEqual(props(row).map(x=>x.v),['','Sí','Preguntar'])
assert.deepEqual(props({...row,'Mi balance':'different',behavior:'repeat'}).map(x=>x.v),['Sí','No','Preguntar'])
assert.equal(props({...row,expect:'','Mi balance':'different'})[0].v,'')
const {t,key}=props(row)[1]
state.logs.push({...t,link33:key})
assert.deepEqual(props(row).map(x=>x.linked),[false,true,false])
console.log('Transfer tests OK')
const catalog=models.map((_,i)=>({...lookup('i'+i),k:'obs',topic:'Prueba'}))
let defs={},main={}
const app=new Function('get26','date27','expected26','key27','matches26','change27','state','lookup','def','catalog','ui','M','sample','host','areas','iso','units',
code.slice(code.indexOf('const esc31'),code.indexOf('const newState'))+
code.slice(code.indexOf('const button='),code.indexOf('const def='))+
code.slice(code.indexOf('let review33'),code.indexOf('function evidence'))+
';return {extended34,transfer33,kind34}')(get26,date27,expected26,key27,matches26,change27,state,id=>catalog.find(t=>t.id===id),t=>defs[t.id]||t,catalog,{querySelector:()=>main},{obs:{v:'Observo',c:'blue'}},{},{},['Personal'],()=>row.date,{})
const review={...row,area:'Personal','Mi próximo paso':'Pedir tiempo','Mi conducta':'Pedí tiempo','Observo · Prueba':'<script>','Prueba → Fichas elegidas':'Pausa'}
const entries=app.extended34(review)
assert.equal(new Set(entries.map(z=>z.t.id)).size,52)
assert.ok(entries.slice(3).every(z=>z.v===''))
assert.deepEqual([0,1,2].map(k=>catalog.filter(t=>app.kind34(t)===k).length),[8,35,9])
app.transfer33(review)
assert.equal(main.innerHTML.match(/id="row34-/g).length,52)
assert.ok(main.innerHTML.includes('Pedir tiempo')&&main.innerHTML.includes('Pedí tiempo')&&main.innerHTML.includes('&lt;script&gt;')&&!main.innerHTML.includes('<script>'))
state.logs.push({...catalog[42],link33:key})
app.transfer33(review)
assert.ok(!main.innerHTML.includes('Coherencia decisional'))
defs.i49={q:'Otra pregunta',u:'s'}
assert.equal(app.extended34(review)[1].v,'')
assert.equal(app.extended34(review)[1].linked,false)
assert.equal(app.kind34(catalog[49]),1)
console.log('52 indicators OK')
