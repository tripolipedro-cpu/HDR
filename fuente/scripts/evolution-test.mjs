import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('dashboard/map.js','utf8')
const models=fs.readFileSync('dashboard/index.txt','utf8').trim().split('\n').map(l=>l.split('|'))
const lookup=id=>{const [,name,q,u]=models[+id.slice(1)];return {id,name,q,u}}
const state={lens37:2,series37:0},traces=[],sample={},reviews=['23','12','15'].map((day,j)=>({area:'Personal',date:'2026-01-'+day,habit:j?'same':'changed',forecast:'<test>', 'Mi balance':'diff','Mi conducta':'acción','Qué ocurrió':'resultado'}))
const app=new Function('get26','date27','key27','expected26','change27','matches26','sources33','traces93','sample','state','iso','normalized28','lookup','def','active',
code.slice(code.indexOf('const esc31'),code.indexOf('const newState'))+code.slice(code.indexOf('const button='),code.indexOf('const def='))+code.slice(code.indexOf('const paths37'),code.indexOf('function pairs35'))+';return {paths37,histories37,evolution37,save37,demo(){state=sample}}')((x,k)=>x[k]||'','date','habit','forecast',['same','changed'],['yes','part','diff'],()=>reviews,traces,sample,state,d=>d.toISOString().slice(0,10),x=>x.trim().toLowerCase(),lookup,t=>t,()=>[])
const ids=app.paths37.flatMap(x=>x[3])
assert.equal(new Set(ids).size,52)
for(let i=0;i<4;i++)assert.equal(app.histories37(models.map((_,j)=>({...lookup('i'+j),area:'Personal',day:'2026-01-01',v:'0'})),[],i).length,app.paths37[i][3].length)
const rows=app.histories37([],reviews.concat({...reviews[0],area:'Trabajo'},{...reviews[1],forecast:'otra'},{...reviews[2],'Mi balance':'unknown'}),2)
assert.deepEqual(rows.map(g=>g.days),[3,1,1])
assert.equal(rows[0].items[0].day,'2026-01-12')
assert.ok(app.evolution37().includes('&lt;test&gt;'))
const f={querySelector:()=>({})}
app.save37(f,{thought:app.paths37[2][2]});assert.equal(traces.length,0)
for(let j=0;j<2;j++)app.save37(f,{thought:'Mi lectura'})
assert.equal(traces.length,1);assert.equal(traces[0].rows.length,2)
reviews.splice(1);assert.ok(app.evolution37().includes('Hace falta otra fecha'))
console.log('Evolution OK')
