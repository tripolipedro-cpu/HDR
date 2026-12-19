import fs from 'node:fs'
import assert from 'node:assert/strict'
const html=fs.readFileSync('web/index.html','utf8').split('<!-- HERO32 -->')[1].split('<footer class="minor">')[0]
assert.ok(html.includes('Mirar un momento mío'))
assert.ok(html.includes('href="/ontologia/"')&&html.includes('href="/ontologia/investigacion/"'))
assert.ok(html.indexOf('Mirar un momento mío')<html.indexOf('href="/ontologia/"'))
assert.ok(html.includes('id="viaje"'))
assert.ok(html.includes('id="five"')&&html.includes('id="ciclo"'))
assert.ok(!nodesFree(html))
function nodesFree(h){return /NaN/.test(h.replace(/data:[^"')]+/g,''))}
assert.ok(html.includes('#mimapa')&&html.includes('#mipanel'))
assert.ok(!html.includes('Ejemplo ficticio')&&!html.includes('Mi familia')&&!html.includes('__PREVIEW__'))
const full=fs.readFileSync('web/index.html','utf8')
for(const name of ['El Intervalo','Metamapa','Artículos personales'])assert.ok(!full.includes(name),name)
console.log('Home OK')
const app=fs.readFileSync('web/plataforma/index.html','utf8')
for(const route of ['articulos','criterio','conexiones','escenarios','revisiones']){
 assert.ok(html.includes('?v=43#'+route))
 assert.ok(app.includes("'#"+route+"'"))
 assert.ok(!app.includes("if(location.hash==='#"+route+"')queueMicrotask"))
}
for(const text of ['4 mapas','12 submapas','578 fichas','IA opcional','Tus criterios','Huella y memoria','Escenarios','Verdad o ilusión','HDR One'])assert.ok(html.includes(text))
