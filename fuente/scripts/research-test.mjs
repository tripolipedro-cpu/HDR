import {research} from './ontology.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const script=research.split('<script>')[1].split('</script>')[0]
const make=()=>({children:[],dataset:{},style:{setProperty(){}},classList:{toggle(){}},append(...a){this.children.push(...a)},get firstChild(){return this.children[0]??(this.first??=make())},setAttribute(){},addEventListener(){},getBoundingClientRect(){return {width:1320,height:500,left:0,top:0}},offsetHeight:650,clientWidth:1320,clientHeight:650,value:''})
const els=new Map(),get=id=>{if(!els.has(id))els.set(id,make());return els.get(id)}
get('connections').getContext=()=>({})
const doc={getElementById:get,createElement:()=>make(),addEventListener(){}}
const api=new Function('document','ResizeObserver','requestAnimationFrame','cancelAnimationFrame',script+';return {nodes,originals,copies,topicNodes,mapNodes,validEdges,index,groups,select,clearSelection,get selected(){return selected},get focusIds(){return focusIds}}')(doc,class{observe(){}},()=>0,()=>{})
assert.equal(api.originals.size,578)
assert.equal(api.topicNodes.size,12)
assert.equal(api.mapNodes.size,4)
assert.equal(api.nodes.length,1161)
assert.equal(api.validEdges.length,917)
for(const [id,e] of api.index){assert.equal(api.copies.get(id).length,e.member.length);api.select('card',id);assert(api.focusIds.has(id));assert(get('detail').innerHTML.includes(id.toUpperCase()))}
for(let i=0;i<12;i++){api.select('topic',i);assert.equal(api.focusIds.size,api.groups[i].size)}
api.clearSelection();assert.equal(api.selected,null);assert(get('drawer').hidden)
for(const path of ['web/index.html','ontology/index.html'])assert(fs.readFileSync(path,'utf8').includes('href="/ontologia/investigacion/"'))
console.log('Research atlas OK: 578 original fichas, 583 membership instances, 917 HDR edges, both entries')
