export default {async fetch(req,env){
 const u=new URL(req.url)
 const json=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store'}})
 if(u.pathname==='/api/hdr/contrast'){
 if(req.method!=='POST'||req.headers.get('origin')!==u.origin||req.headers.get('content-type')!=='application/json')return json({},403)
 if(!env.HDR_ENDPOINT?.startsWith('https://')||!env.HDR_MODEL_TOKEN||!env.HDR_PILOT_TOKEN)return json({available:false},503)
 if(req.headers.get('authorization')!=='Bearer '+env.HDR_PILOT_TOKEN)return json({},403)
 const len=Number(req.headers.get('content-length'))
 if(!len||len>12000)return json({},413)
 const data=await req.json().catch(()=>null)
 if(data?.consent!==true||typeof data.article!=='string'||!Array.isArray(data.scenes)||data.scenes.length<1||data.scenes.length>3||![data.article,...data.scenes].every(v=>typeof v==='string'&&v.trim()&&v.length<=1200))return json({},400)
 try{return json(await generate(env.HDR_ENDPOINT,env.HDR_MODEL_TOKEN,[['Artículo',data.article],...data.scenes.map((s,i)=>['Escena '+(i+1),s])]))}catch{return json({},502)}
 }
 if(!['GET','HEAD'].includes(req.method))return new Response(null,{status:405})
 const path=u.pathname.replace(/index\.html$/,'').replace(/\/$/,'')
 if(!Object.hasOwn(pages,path))return new Response('Página no encontrada',{status:404})
 return new Response(req.method==='HEAD'?null:pages[path],{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache','x-content-type-options':'nosniff'}})
}}
