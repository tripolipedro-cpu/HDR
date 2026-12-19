const index=new Map(),groups=topics.map(()=>new Set()),direct=topics.map(t=>new Set(t.ids))
for(const k of KEYS)for(const e of D[k].els){
 const id=k+e.n
 const member=topics.map((t,i)=>i).filter(i=>lenses[id]===i||lenses[id+'b']===i||direct[i].has(id))
 for(const i of member)groups[i].add(id)
 index.set(id,{...e,k,id,member,peers:new Map()})
}
for(const [a,b,why] of edges){
 if(!index.has(a)||!index.has(b)||a===b)continue
 index.get(a).peers.set(b,why)
 index.get(b).peers.set(a,why)
}
function graph(mode,id,text=''){
 const active=new Set(),paths=[],seen=new Set(),roots=new Set(),notes=new Map()
 function add(a,b,why,kind){
 const key=[a,b].sort().join('|')
 if(seen.has(key)||a===b)return
 seen.add(key);paths.push({a,b,why,kind});active.add(a);active.add(b)
 }
 if(mode==='topic'){
 const i=+id
 for(const x of groups[i])add('topic'+i,x,direct[i].has(x)?'Selección explícita del submapa':'Clasificación del modelo HDR','topic')
 }else if(mode==='card'){
 const t=index.get(id)
 roots.add(id);active.add(id)
 for(const [b,w] of t.peers)add(id,b,w,'rule')
 for(const i of t.member)add(id,'topic'+i,direct[i].has(id)?'Selección explícita del submapa':'Clasificación del modelo HDR','topic')
 if(!t.peers.size)for(const b of [...groups[t.member[0]]].filter(b=>b!==id).sort((a,b)=>Number(index.get(b).k!==t.k)-Number(index.get(a).k!==t.k)).slice(0,4))
 add(id,b,'Comparten el submapa '+topics[t.member[0]].name+' · Afinidad temática, sin enlace directo','similar')
 }else if(mode==='text'&&text.trim()){
 const result=read(text)
 for(const x of result.roots){roots.add(x);notes.set(x,result.evidence[x][0].word)}
 for(const l of result.links)add(l.a,l.b,l.why,l.type)
 for(const x of result.ids)for(const i of index.get(x).member)add(x,'topic'+i,topics[i].name,'topic')
 }
 return {active,paths,roots,notes}
}
