import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('dashboard/map.js','utf8')
const models=fs.readFileSync('dashboard/index.txt','utf8').trim().split('\n').map(l=>l.split('|'))
const lookup=id=>{const [,name,q,u]=models[+id.slice(1)];return {id,name,q,u}}
const state={area:'',goal38:0,pins:['i40']},reviews=[],plans=[]
const render=new Function('sources33','goals38','state','sample','lookup','def','get26','date27','key27','expected26','change27','matches26','iso','normalized28',
code.slice(code.indexOf('const esc31'),code.indexOf('const newState'))+code.slice(code.indexOf('const button='),code.indexOf('const def='))+code.slice(code.indexOf('const series='),code.indexOf('function spark'))+code.slice(code.indexOf('function points36'),code.indexOf('function blind36'))+code.slice(code.indexOf('const paths37'),code.indexOf('function evolution37'))+code.slice(code.indexOf('function progress38'),code.indexOf('const score38'))+code.slice(code.indexOf('function overview39'),code.indexOf('function refresh39'))+';return overview39')(()=>reviews,()=>plans,state,{},lookup,x=>x,(x,k)=>x[k]||'','date','habit','forecast',['same','changed'],['yes','part','diff'],d=>d.toISOString().slice(0,10),x=>x)
const empty=render([])
assert.equal(empty.match(/class="tile39"/g).length,6)
assert.ok(empty.includes('Diseñar un objetivo')&&!empty.includes('undefined'))
state.focus39='i40'
reviews.push(...['14','12'].map((day,j)=>({rows:[],date:'2026-12-'+day,area:'Personal',habit:j?'same':'changed',forecast:'<script>','Mi balance':'diff','Mi conducta':'Respondí','Qué ocurrió':'resultado'})))
plans.push({area:'Personal',after:'Mi objetivo',rows:[],Meta:'8'})
const full=render([{...lookup('i40'),day:'2026-12-12',v:'3',area:'Personal'}])
for(const text of ['Respondí','Mi objetivo','&lt;script&gt;','Campo de posibilidad · 3','same → changed','detail:i40'])assert.ok(full.includes(text),text)
assert.ok(!full.includes('<script>'))
state.pins=[]
assert.ok(!render([]).includes('detail:i40'))
console.log('Overview OK')
reviews.length=0
assert.ok(render(['11','12'].map(day=>({...lookup('i2'),day:'2026-12-'+day,v:'No',area:'Profesional'}))).includes('Detección del automatismo · Mismo valor al inicio y al final · No'))
