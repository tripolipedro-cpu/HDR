/* Adaptador local añadido únicamente para esta exportación.
   No altera los HTML ni la lógica original de HDR. Node.js >= 20. */
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT || 8913);
const paths = new Set(['','/demo','/luz','/plataforma','/recorrido','/ontologia','/ontologia/investigacion']);
const original = await readFile(resolve(root,'fuente/dist/server/index.js'),'utf8');
const backend = (await import('data:text/javascript;base64,'+Buffer.from(original).toString('base64'))).default;
createServer(async (req,res)=>{
  try {
    const url = new URL(req.url,'http://127.0.0.1:'+port);
    if(url.pathname==='/api/hdr/contrast'){
      const chunks=[]; let size=0;
      for await(const c of req){ size+=c.length; if(size>12000){res.writeHead(413);res.end();return;} chunks.push(c); }
      const headers = new Headers();
      for(const [k,v] of Object.entries(req.headers)) if(v!==undefined)headers.set(k,Array.isArray(v)?v.join(', '):v);
      const opts={method:req.method,headers};
      if(!['GET','HEAD'].includes(req.method))opts.body=Buffer.concat(chunks);
      const answer=await backend.fetch(new Request(url,opts),process.env);
      res.writeHead(answer.status,Object.fromEntries(answer.headers)); res.end(Buffer.from(await answer.arrayBuffer()));return;
    }
    const route=url.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
    if(!paths.has(route)){res.writeHead(404);res.end('Página no encontrada');return;}
    const contents=await readFile(resolve(root,route.slice(1),'index.html'));
    res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-cache','x-content-type-options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:contents);
  }catch{res.writeHead(500);res.end('Error del servidor local');}
}).listen(port,'127.0.0.1',()=>console.log('HDR OS V47 — http://127.0.0.1:'+port+'/'));
