import {research,code} from './ontology.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const audit=JSON.parse(fs.readFileSync('research/audit.json','utf8'))
const {index,edges}=new Function(code+';return {index,edges}')()
const zero=[...index].filter(([id,e])=>!e.peers.size).map(([id])=>id).sort()
assert.deepEqual(audit.rows.map(r=>r[0]).sort(),zero)
const pairs=new Set(edges.map(([a,b])=>[a,b].sort().join('|'))),adj=new Map([...index.keys()].map(id=>[id,new Set(index.get(id).peers.keys())]))
for(const [a,source,limit,...links] of audit.rows){
 assert.equal(links.length,2);assert(audit.sources[source]);assert(limit.length>30)
 for(const [b,type,reason] of links){
  assert(index.has(b)&&index.get(b).peers.size>0);assert(type&&reason.length>35);assert(a!==b)
  const k=[a,b].sort().join('|');assert(!pairs.has(k));pairs.add(k);adj.get(a).add(b);adj.get(b).add(a)
 }
}
assert.equal(pairs.size,999)
const q=['exp1'],reached=new Set(q);for(let i=0;i<q.length;i++)for(const p of adj.get(q[i]))if(!reached.has(p)){reached.add(p);q.push(p)}
assert.equal(reached.size,578)
let seq=0,strokes=[],point,end,dash=[]
const make=()=>{const x=++seq;return {x,children:[],dataset:{},style:{setProperty(){}},classList:{toggle(){}},append(...a){this.children.push(...a)},get firstChild(){return this.children[0]??(this.first??=make())},setAttribute(){},addEventListener(k,f){this[k]=f},getBoundingClientRect(){return {width:0,height:0,left:x,top:0}},offsetHeight:650,clientWidth:1320,clientHeight:650,value:''}}
const els=new Map(),get=id=>{if(!els.has(id))els.set(id,make());return els.get(id)}
get('board').getBoundingClientRect=()=>({width:2400,height:650,left:0,top:0})
get('display').value='all'
get('connections').getContext=()=>({setTransform(){},clearRect(){strokes=[]},beginPath(){},setLineDash(v){dash=v},moveTo(x,y){point=x},bezierCurveTo(x,y,x2,y2,x3,y3){end=x3},stroke(){strokes.push({a:point,b:end,dash:dash.length===4})}})
const doc={getElementById:get,createElement:()=>make(),addEventListener(){}}
const script=research.split('<script>')[1].split('</script>')[0]
const api=new Function('document','ResizeObserver','requestAnimationFrame','cancelAnimationFrame','devicePixelRatio',script+';return {nodes,originals,copies,proposed,select,showAudit,setAudit,draw,get focusIds(){return focusIds}}')(doc,class{observe(){}},()=>0,()=>{},1)
const key=(a,b)=>[Math.min(a.x,b.x),Math.max(a.x,b.x)].join('|')
const drawn=()=>new Set(strokes.filter(s=>s.dash).map(s=>[Math.min(s.a,s.b),Math.max(s.a,s.b)].join('|')))
api.draw();assert.equal(drawn().size,0)
api.showAudit();api.draw();let paths=drawn();assert.equal(paths.size,82)
for(const p of api.proposed)assert(paths.has(key(api.originals.get(p.a),api.originals.get(p.b))))
for(const p of api.proposed)for(const id of [p.a,p.b]){api.select('card',id);api.draw();paths=drawn();assert(paths.has(key(api.originals.get(p.a),api.originals.get(p.b))));assert(api.focusIds.has(p.a)&&api.focusIds.has(p.b));assert(get('detail').innerHTML.includes(p.reason))}
api.setAudit(false);api.draw();assert.equal(drawn().size,0)
console.log('Audit phase 1: 41/41 isolated fichas reviewed, 82 distinct bidirectional proposals, 999 original + proposed pairs, 578 reachable in hypothetical combined network; baseline 917 preserved')
