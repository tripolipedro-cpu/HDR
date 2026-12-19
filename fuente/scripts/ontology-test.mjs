import {code,page} from './ontology.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
new Function(page.split('<script>')[1].split('</script>')[0])
const {graph,index,groups,direct}=new Function(code+';return {graph,index,groups,direct}')()
assert.equal(index.size,578)
assert.equal(groups.length,12)
assert.equal(new Set(direct.flatMap(s=>[...s])).size,116)
for(const [id,e] of index){
 assert(e.member.length)
 const g=graph('card',id)
 assert(g.paths.some(p=>index.has(p.b)&&p.b!==id))
}
groups.forEach((s,i)=>{assert(s.size);assert.equal(graph('topic',i).paths.length,s.size);for(const x of s)assert(index.has(x))})
for(const s of ['miedo','siento presión y quiero poner un límite','vi una luz']){
 const g=graph('text',null,s)
 assert(g.roots.size)
 for(const p of g.paths)for(const x of [p.a,p.b])assert(index.has(x)||x==='hub'||/^topic\d+$/.test(x))
}
assert(fs.readFileSync('web/index.html','utf8').includes('href="/ontologia/"'))
console.log('Ontology OK')
