import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('dashboard/map.js','utf8')
const date27='Fecha',key27='habitual',expected26='expectativa',change27=['igual','otra','duda'],matches26=['sí','parte','distinto','duda']
const get26=(x,k)=>x.rows.find(r=>r[0]===k)?.[1]||''
let x={area:'Personal',before:'v1 · Cuidar mi tiempo',rows:[[expected26,'<script>'],['Mi balance','distinto'],['Qué ocurrió','Aceptaron'],['Mi conducta','Pedí tiempo'],[key27,'otra'],['Segundo criterio · Familiar','v3 · Ayudar'],[date27,'2026-12-10']]}
const traces=[],sample={}
const app=new Function('get26','date27','key27','expected26','change27','matches26','sources33','traces93','sample','sample96',
code.slice(code.indexOf('const esc31'),code.indexOf('const newState'))+code.slice(code.indexOf('const button='),code.indexOf('const opts='))+'let state={};'+code.slice(code.indexOf('const lenses36'),code.indexOf('function pairs35'))+';return {points36,blind36,save36,demo(){state=sample}}')(get26,date27,key27,expected26,change27,matches26,()=>[x],traces,sample,[{criterion:'Ejemplo'}])
assert.deepEqual(app.points36([x],false).map(a=>a.length),[1,2,1])
assert.equal(app.points36([x],false)[2][0].left[1],'')
assert.ok(app.blind36().includes('&lt;script&gt;')&&!app.blind36().includes('<script>'))
const form={dataset:{lens:2,pos:0},querySelector:()=>({})}
const o={self:'Suelo ceder',thought:'Esta vez pude pedir tiempo'}
app.save36(form,{...o,self:'  '})
assert.equal(traces.length,0)
app.save36(form,o);app.save36(form,o)
assert.equal(traces.length,1)
assert.equal(traces[0].rows[1][1],o.self)
assert.equal(traces[0].after,o.thought)
app.demo();app.save36(form,{...o,thought:'Otra frase'})
assert.equal(traces.length,1)
assert.ok(!app.blind36().includes('v1 · Cuidar'))
x.rows[1][1]='duda';x.rows[4][1]='igual'
assert.deepEqual(app.points36([x],false).map(a=>a.length),[0,2,0])
x.rows=[]
assert.deepEqual(app.points36([x],false).map(a=>a.length),[0,0,0])
console.log('Points OK')
