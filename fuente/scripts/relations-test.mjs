import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('dashboard/map.js','utf8')
const models=fs.readFileSync('dashboard/index.txt','utf8').trim().split('\n').map(l=>l.split('|'))
const preset=JSON.parse(fs.readFileSync('dashboard/example.json'))
const lookup=id=>{const [,name,q,u]=models[+id.slice(1)];return {id,name,q,u}}
const state={}
const {pairs35,compare35,relations35}=new Function('lookup','def','state','sample',
code.slice(code.indexOf('const esc31'),code.indexOf('const newState'))+
code.slice(code.indexOf('const opts='),code.indexOf('const def='))+
code.slice(code.indexOf('const unit='),code.indexOf('const active='))+
code.slice(code.indexOf('function pairs35'),code.indexOf('function paint'))+';return {pairs35,compare35,relations35}')(lookup,t=>t,state,state)
const logs=preset.flatMap(([i,values])=>values.map((v,n)=>({...lookup('i'+i),day:'2026-12-0'+(n+1),area:'area'+n%3,link33:'demo35-'+n,v:String(v)})))
const pairs=pairs35(logs.reverse())
assert.equal(pairs.length,28)
const pair=(id)=>pairs.find(p=>p.key===id)
const summary=compare35(pair('i12-i40'))
assert.equal(summary.total,3)
assert.equal(summary.majority,'same')
assert.equal(summary.counts.get('opposite'),1)
assert.ok(relations35(logs).includes('Excepciones · 1'))
assert.equal(compare35(pair('i12-i23')).total,0)
assert.equal(compare35({...pair('i12-i40'),rows:pair('i12-i40').rows.slice(-3)}).total,0)
const {a,b}=pair('i12-i40').rows[0]
for(const diff of [{q:'otro'},{u:'m'},{area:'otra'},{link33:''},{link33:'demo35-99'},{day:'2025-11-09'}])assert.equal(pairs35([a,{...b,...diff}]).length,0)
assert.equal(pairs35([a,a,b]).length,0)
assert.equal(pairs35([a,b].map(r=>({...r,link33:'2026-12-01T10:01:11.456Z'}))).length,1)
state.pair35='i12-i23'
assert.ok(relations35(logs).includes('Lee las respuestas'))
console.log('Relations OK')
