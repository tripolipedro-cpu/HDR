import {page as ontology,research} from './ontology.mjs'
import './map.mjs';
import {readFileSync as read,writeFileSync as write,mkdirSync as mkdir,copyFileSync} from 'node:fs'
const pages={'/ontologia':ontology,'/ontologia/investigacion':research}
for(const path of ['','/demo','/luz','/plataforma','/recorrido'])pages[path]=read('web'+path+'/index.html','utf8')
mkdir('dist/.openai',{recursive:true})
mkdir('dist/server',{recursive:true})
copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
write('dist/server/index.js','const pages='+JSON.stringify(pages)+';\n'+read('worker/api.mjs','utf8').replace('export async','async')+'\n'+read('worker/handler.mjs','utf8'))
