import assert from 'node:assert/strict'
import app from '../dist/server/index.js'
const origin='https://test.invalid'
for(const path of ['/','/plataforma/','/demo/','/recorrido/','/luz/']){
 const r=await app.fetch(new Request(origin+path),{})
 assert.equal(r.status,200);assert((await r.text()).length>1000)
}
const body=JSON.stringify({consent:true,article:'Cuidar mi tiempo',scenes:['Reservé la tarde.']})
const call=(env={},b=body)=>app.fetch(new Request(origin+'/api/hdr/contrast',{method:'POST',headers:{origin,'content-type':'application/json','content-length':String(Buffer.byteLength(b)),authorization:'Bearer test'},body:b}),env)
assert.equal((await call()).status,503)
const env={HDR_ENDPOINT:'https://test.invalid',HDR_PILOT_TOKEN:'test',HDR_MODEL_TOKEN:'mock'}
assert.equal((await call({...env,HDR_PILOT_TOKEN:'other'})).status,403)
assert.equal((await call(env,'{}')).status,400)
for(const v of ['Inventado','Reservé la tarde.']){
 globalThis.fetch=async()=>Response.json({done_reason:'stop',message:{content:JSON.stringify({scene0:v})}})
 assert.equal((await call(env)).status,v==='Inventado'?502:200)
}
console.log('OK')
