import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('dashboard/map.js','utf8'),site=fs.readFileSync('web/plataforma/index.html','utf8')
const mine={area:'',goal38:0},sample={area:'',goal38:0},traces=[],get26=(x,k)=>x.rows.find(r=>r[0]===k)?.[1]||''
const api=new Function('mine','sample','traces93','get26','areas','today','ui',
code.slice(code.indexOf('const esc31'),code.indexOf('const newState'))+code.slice(code.indexOf('const button='),code.indexOf('const def='))+'let state=mine;'+code.slice(code.indexOf('const title38'),code.indexOf('function handle'))+site.slice(site.indexOf('function clean94('),site.indexOf('function read94('))+';return {clean94,submit38,progress38,identity38,goals38,demo(){state=sample}}')(mine,sample,traces,get26,['Personal','Familiar'],()=> '2026-12-18',{querySelector:()=>({scrollIntoView(){}})})
const status={},f={id:'goal38',querySelector:()=>status}
const goal={field0:'Hoy',field1:'Mi objetivo',field2:'Pedir tiempo',scope:'Personal',start:'0',target:'8',article:'<script>'}
api.submit38(f,{...goal,start:'8'})
assert.equal(traces.length,0)
api.submit38(f,goal)
assert.equal(traces.length,1)
assert.ok(api.identity38().includes('&lt;script&gt;'))
for(const score of ['8','3','0','9'])api.submit38({...f,id:'test38'},{score,field3:'Mi intento'})
const data=api.clean94(JSON.parse(JSON.stringify({articles:[],traces})))
assert.deepEqual(data.traces,traces)
assert.equal(api.progress38(data.traces[0]).trials.length,4)
assert.equal(api.progress38(traces[0]).gap,0)
api.submit38(f,{...goal,field1:'Otro objetivo'})
assert.equal(api.progress38(traces[0]).gap,8)
assert.equal(api.progress38(traces[1]).trials.length,4)
mine.area='Familiar';assert.equal(api.goals38().length,0)
api.demo();api.submit38(f,goal)
assert.equal(traces.length,2)
assert.equal(api.goals38().length,2)
console.log('Identity OK')
