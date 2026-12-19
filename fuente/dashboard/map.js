const openMap31=(()=>{
const index=__INDEX__,css=__CSS__
const maps=['obs','exp','emo','elc'],units={s:'Escala de 0 a 10',b:'Sí o no',m:'Minutos',t:'Segundos',n:'Cantidad',x:'Texto libre'},areas=Object.keys(starters93)
const catalog=index.map(([i,name,q,u],j)=>({id:'i'+j,k:maps.find(k=>M[k].v===topics6[i].parent),topic:topics6[i].name,name,q,u}))
const tiles=maps.flatMap(k=>D[k].els.map(e=>({id:k+e.n,k,topic:'Ficha · '+k.toUpperCase()+e.n,name:e.es,q:e.q||'¿Cómo se manifestó esta ficha en mi experiencia?',u:'x'})))
const all=[...catalog,...tiles],lookup=id=>all.find(t=>t.id===id)||custom.find(t=>t.id===id)
const custom=[];const preset=__PRESET__,base=preset.map(([j])=>catalog[j].id)
const esc31=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const newState=()=>({pins:[...base],defs:{},logs:[],focus39:'',goal38:0,pair35:'',lens37:0,series37:0,area:'',period:0,tab:'pins',map:'',topic:'',search:''})
const mine=newState(),sample=newState()
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
const today=()=>iso(new Date())
const seed=preset.map(x=>x[1])
base.forEach((id,j)=>seed[j].forEach((v,n)=>{let d=new Date();d.setDate(d.getDate()-[24,17,11,6,3,0][n]);sample.logs.push({id,link33:'demo35-'+n,q:lookup(id).q,u:lookup(id).u,v:String(v),day:iso(d),area:[areas[1],areas[3],areas[0]][n%3],note:['Al negociar una entrega','Al organizar el domingo','Al decidir si aceptaba otro compromiso'][n%3]})}))
let state,host,ui,selected='',notice='',returnPage='start',scroll=0
const button=(a,t,c='')=>'<button type="button" data-do="'+esc31(a)+'" class="'+c+'">'+t+'</button>'
const opts=(list,current)=>list.map(([v,l])=>'<option value="'+esc31(v)+'" '+(v==current?'selected':'')+'>'+esc31(l)+'</option>').join('')
const def=t=>state.defs[t.id]||t
const unit=(u,v)=>esc31(v)+({s:' / 10',m:' min',t:' s'}[u]||'')
const active=()=>state.logs.filter(r=>(!state.area||r.area===state.area)&&(!state.period||(Date.parse(today())-Date.parse(r.day))/86400000<state.period)).sort((a,b)=>a.day.localeCompare(b.day))
const series=(t,logs)=>logs.filter(r=>r.id===t.id&&r.u===def(t).u&&r.q===def(t).q)
function spark(rs){
 if(rs.length<2||rs[0].u==='x')return ''
 const vals=rs.map(r=>r.u==='b'?Number(r.v==='Sí'):Number(r.v)),max=rs[0].u==='s'?10:Math.max(1,...vals)
 const pts=vals.map((v,i)=>[4+i*152/(vals.length-1),46-40*v/max])
 return '<svg class="spark" viewBox="0 0 160 52" aria-hidden="true"><path d="M4 46H156" stroke="#fff2"/><polyline fill="none" stroke="var(--c)" stroke-width="2.3" stroke-linejoin="round" points="'+pts.join(' ')+'"/>'+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="var(--c)"/>').join('')+'</svg>'
}
function card(t,logs){
 const rs=series(t,logs),v=rs.at(-1),d=def(t)
 return '<button class="card" style="--c:'+M[t.k].c+'" data-do="detail:'+t.id+'"><span class="tag">'+M[t.k].v+'　'+(state.pins.includes(t.id)?'★':'')+'</span><b>'+esc31(t.name)+'</b>'+(catalog.includes(t)?'<small>'+kinds34[kind34(t)]+'</small>':'')+'<span class="line"><span class="value">'+(v?d.u==='x'?'Nota':unit(d.u,v.v):'＋')+'</span>'+spark(rs)+'</span><small>'+esc31(v?v.day+' · '+v.area:units[d.u])+'</small></button>'
}
function wheel(logs){
 return '<div class="wheel">'+maps.map((k,j)=>{
 const count=new Set(logs.filter(r=>lookup(r.id)?.k===k).map(r=>r.id)).size
 return '<button data-do="map:'+k+'" style="--c:'+M[k].c+'"><svg viewBox="0 0 160 160" aria-hidden="true">'+Array.from({length:15},(_,i)=>'<ellipse cx="80" cy="80" rx="'+(20+3*i)+'" ry="74" transform="rotate('+(i*6+40*j)+' 80 80)" stroke="var(--c)" stroke-width=".65" fill="none"/>').join('')+'</svg><b>'+M[k].v+'</b><small>'+catalog.filter(t=>t.k===k).length+' indicadores</small><span>'+count+' en uso</span></button>'
 }).join('')+'<i>'+logs.length+'<small>registros</small></i></div>'
}
function grid(){
 const s=state,logs=active(),norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 let a=s.tab==='pins'?s.pins.map(lookup):s.tab==='tiles'?tiles:catalog.concat(custom.filter(t=>t.owner===s))
 a=a.filter(t=>(!s.map||t.k===s.map)&&(!s.topic||t.topic===s.topic)&&norm([t.name,t.topic,t.id,catalog.includes(t)?kinds34[kind34(t)]:'',def(t).q].join(' ')).includes(norm(s.search.trim())))
 ui.querySelector('#cards').innerHTML=a.length?'<small>'+a.length+' elementos · Último registro y evolución por observación</small><div class="grid">'+a.map(t=>card(t,logs)).join('')+'</div>':'<p class="empty">Sin resultados. Prueba otro filtro o elige un indicador del índice.</p>'
}
function insight(logs){
 const t=lookup(state.pins.includes('i40')?'i40':state.pins[0])
 if(!t)return ''
 const rows=series(t,logs),u=def(t).u
 if(!rows.length)return '<p class="hint">Empieza con una situación concreta. Elige un indicador y anota qué pasó.</p>'
 const last=rows.at(-1),first=rows.find(x=>x.area===last.area)
 if(u==='x'||first===last)return ''
 return '<button class="insight" data-do="detail:'+t.id+'"><small>'+esc31(t.name)+' · '+esc31(last.area)+'</small><b>'+unit(u,first.v)+' → '+unit(u,last.v)+'</b><small>Primer y último registro en este ámbito ↗</small></button>'
}
let review33=null
function sources33(){
 return (state===sample?mock27():real27()).filter(x=>{
 const d=new Date(get26(x,date27))
 return (!state.area||x.area.split(' + ').includes(state.area))&&(!state.period||(!isNaN(+d)&&d<=new Date()&&(Date.parse(today())-Date.parse(iso(d)))/86400000<state.period))
 }).sort((a,b)=>get26(b,date27).localeCompare(get26(a,date27)))
}
function proposals33(x){
 const key=get26(x,date27)||JSON.stringify([x.area,get26(x,'Qué ocurrió')])
 const bal=get26(x,'Mi balance'),change=get26(x,key27)
 return [
 ['i15',get26(x,expected26)?bal===matches26[2]?'Sí':bal===matches26[0]?'No':'':'',bal],
 ['i49',change===change27[1]?'Sí':change===change27[0]?'No':'',change],
 ['i51',get26(x,'Mi aprendizaje'),'']
 ].map(([id,v,source])=>{
 const t=lookup(id),d=def(t),linked=state.logs.some(r=>r.link33===key&&r.id===id&&r.q===d.q&&r.u===d.u)
 return {t,d,v:t.q===d.q&&t.u===d.u?v:'',source,linked,key}
 })
}
const kinds34=['Observable','Autodeclarado','Inferido']
const hints34={
 i12:'¿Algo que dabas por hecho quedó en duda?',
 i19:'¿Qué dato quedó fuera de tu primera lectura?',
 i23:'¿Sentías que te tocaba cumplir un papel?',
 i26:'¿Podría haber otra explicación para lo que pasó?',
 i33:'¿Quedó claro hasta dónde querías llegar?',
 i42:'¿Tu respuesta cuidó lo que querías proteger?',
 i44:'¿Algo del contexto te llevó a repetir una respuesta?',
 i46:'Si hubo algo que callaste, ¿qué quedó pendiente?',
 i48:'¿Cambiaste de plan cuando llegó el momento?'
}
function kind34(t){
 const d=def(t)
 if(t.q!==d.q||t.u!==d.u)return 1
 return ['i15','i49','i13','i25','i29','i31','i45','i50'].includes(t.id)?0:hints34[t.id]?2:1
}
function extended34(x){
 const start=proposals33(x),key=start[0].key
 return start.concat(catalog.filter(t=>!start.some(z=>z.t.id===t.id)).map(t=>{
 const d=def(t),linked=state.logs.some(r=>r.link33===key&&r.id===t.id&&r.q===d.q&&r.u===d.u)
 return {t,d,key,linked,v:'',source:''}
 }))
}
function context34(x,t){
 const topic=t.topic,kind=kind34(t)
 if(t.q!==def(t).q||t.u!==def(t).u)return '<small>Pregunta personalizada · Responde con tu propio criterio.</small>'
 const note=get26(x,M[t.k].v+' · '+topic),cards=get26(x,topic+' → Fichas elegidas')
 const keys=['i42','i48','i43','i40'].includes(t.id)?['Mi próximo paso','Mi conducta']:['i12','i19','i26','i15','i6','i21'].includes(t.id)?[expected26,'Qué ocurrió']:['i49','i44','i41','i2'].includes(t.id)?[key27,'Mi conducta']:kind===0||['i33','i46','i23'].includes(t.id)?['Mi conducta','Qué ocurrió']:['Mi reflexión']
 const refs=[[topic,note],['Fichas',cards],...keys.map(k=>[k,get26(x,k)])].filter(r=>r[1])
 return (kind===2?'<p>Posible lectura · '+hints34[t.id]+'</p>':'')+refs.map(([k,v])=>'<small>'+esc31(k)+' · '+esc31(v)+'</small>').join('')+(!refs.length?'<small>Sin referencia directa. Puedes dejarlo en blanco.</small>':'')
}
function bridge33(){
 const arr=sources33()
 if(!arr.length)return ''
 const pending=arr.filter(x=>extended34(x).some(z=>!z.linked))
 return '<div class="box bridge33"><div class="tag">De la conversación a mi registro'+(state===sample?' · Ejemplo':'')+'</div><h2>¿Qué quieres llevarte de esta experiencia?</h2>'+(pending.length?'<p>Revisa tus respuestas y elige cuáles sumar a tus indicadores.</p>'+pending.map(x=>button('review:'+arr.indexOf(x),'<small>'+esc31(x.area)+' · '+esc31(get26(x,date27).slice(0,10))+'</small>'+esc31(get26(x,'Qué ocurrió').slice(0,115))+' ↗')).join(''):'<p>Ya registraste todos los indicadores de cada revisión visible.</p>')+'</div>'
}
function transfer33(x){
 review33=x
 const d=new Date(get26(x,date27)),day=isNaN(+d)?today():iso(d)
 const rows=extended34(x)
 const extra=rows.map((z,i)=>({...z,i})).slice(3).filter(z=>!z.linked)
 const picker='<section class="box"><div class="tag">Explorar otros indicadores</div><p>Elige una acción observable, una vivencia que solo vos puedes valorar o una interpretación para revisar.</p><label>¿Qué más quieres observar?<select id="extra34"><option value="">Elegir indicador</option>'+kinds34.map((name,k)=>'<optgroup label="'+name+'">'+opts(extra.filter(z=>kind34(z.t)===k).map(z=>[z.i,z.t.name]),'')+'</optgroup>').join('')+'</select></label></section>'
 const parts=rows.map(({t,d,v,source,linked},i)=>{
 if(i>=3&&linked)return ''
 const field=d.u==='b'?'<select name="v'+i+'">'+opts([['','Elige si quieres responder'],['Sí','Sí'],['No','No']],v)+'</select>':d.u==='x'?'<textarea name="v'+i+'" maxlength="30000">'+esc31(v)+'</textarea>':'<input type="number" min="0" max="'+(d.u==='s'?10:999999)+'" step="'+(['t','m'].includes(d.u)?0.1:1)+'" name="v'+i+'">'
 return '<section id="row34-'+i+'" class="box" style="--c:'+M[t.k].c+'" '+(i>=3?'hidden':'')+'><div class="tag">'+kinds34[kind34(t)]+' · '+M[t.k].v+'</div><h3>'+esc31(t.name)+'</h3>'+(linked?'<p>Ya está en tu registro.</p>':(i>=3?context34(x,t):'')+(source?'<small>En tu revisión · '+esc31(source)+'</small>':'')+'<label>'+esc31(d.q)+' · '+units[d.u]+field+'</label><label class="include33"><input type="checkbox" name="a'+i+'"> Incluir este registro</label>')+'</section>'
 }).join('')
 ui.querySelector('main').innerHTML='<div class="focus">'+button('cancel33','← Volver sin añadir')+'<form id="transfer33" novalidate><div class="box"><div class="tag">'+(state===sample?'Ejemplo ficticio':'Revisión del cruce de criterios')+'</div><h2>Elige qué registrar</h2>'+[expected26,'Qué ocurrió','Mi conducta'].map(k=>get26(x,k)?'<small>'+k+'</small><p>'+esc31(get26(x,k))+'</p>':'').join('')+'<label>Ámbito<select name="area">'+opts([['','Elige un ámbito'],...areas.map(a=>[a,a])],state.area||x.area.split(' + ')[0])+'</select></label><small>Fecha de revisión · '+day+'</small></div>'+parts+(extra.length?picker:'')+'<p>Solo se copian las respuestas marcadas. Tu revisión original se conserva.</p><p role="alert"></p><button class="primary">'+(state===sample?'Añadir al ejemplo':'Añadir a mi registro')+'</button></form></div>'
 host.scrollTop=0
}
function evidence(){
 const demo=state===sample,rows=sources33()
 const groups=[['Ocurrió algo distinto',x=>get26(x,expected26)&&get26(x,'Mi balance')===matches26[2],x=>get26(x,expected26)&&matches26.slice(0,3).includes(get26(x,'Mi balance'))],['Actué distinto',x=>get26(x,key27)===change27[1],x=>change27.slice(0,2).includes(get26(x,key27))],['Identifiqué un aprendizaje',x=>get26(x,'Mi aprendizaje')?.trim(),()=>true]]
 return '<section class="box"><div class="tag">Memoria · '+(demo?'Tres escenas ficticias':'Revisiones del cruce de criterios')+'</div><h2>¿Qué pasó después?</h2>'+(rows.length?'<p>Compara el resultado con tu forma de responder. Abre cada indicador para ver las escenas.</p><div class="reviews">'+groups.map(([label,match,ok])=>{
 const valid=rows.filter(ok),hits=valid.filter(match)
 return '<details><summary>'+label+'<b>'+(valid.length?hits.length+' de '+valid.length:'Sin datos')+'</b></summary>'+valid.map(r=>'<div class="log"><small>'+esc31(r.area)+' · '+(match(r)?'Sí':'Sin marcar')+'</small>'+esc31(get26(r,'Qué ocurrió'))+'<p>'+esc31(get26(r,label.startsWith('Identifiqué')?'Mi aprendizaje':label.startsWith('Actué')?'Mi conducta':expected26))+'</p></div>').join('')+'</details>'
 }).join('')+'</div><small>Se cuentan las revisiones con respuesta en cada indicador, según la fecha de revisión.</small>':'<p>Sin revisiones en este filtro. Para comparar, anota una expectativa en el cruce de criterios y después revisa lo que ocurrió.</p>')+'</section>'
}
const lenses36=[
 ['Lo que esperaba','¿Qué parte de tu anticipación revisarías hoy?','Daba por hecho que… Ahora veo que…'],
 ['Lo que quería cuidar','¿Qué pudiste cuidar con tu respuesta? ¿Qué quedó pendiente?','Al elegir esto cuidé… y dejé para después…'],
 ['Cómo me veo','¿Qué parte de esa descripción cambiarías al mirar esta escena?','A veces me describo así, aunque esta vez pude…']
]
function points36(rows,demo){
 const result=[[],[],[]]
 for(const x of rows){
 const read=k=>get26(x,k).trim(),bal=read('Mi balance'),action=read('Mi conducta'),outcome=read('Qué ocurrió')
 const add=(i,left,right,why)=>result[i].push({x,left,right,why})
 if(read(expected26)&&outcome&&[matches26[1],matches26[2]].includes(bal))
 add(0,['Anticipé',read(expected26)],['Ocurrió',outcome],bal)
 if(!action)continue
 const second=x.rows.find(([k])=>k.startsWith('Segundo criterio'))?.[1]
 const criteria=demo?sample96.map(a=>a.criterion):[x.before,second]
 for(const c of new Set(criteria.filter(v=>typeof v==='string'&&v.trim())))
 add(1,['Criterio de esa conversación',c],['Hice',action],'Para contrastar')
 if(read(key27)===change27[1])add(2,['Cómo suelo describirme',demo?'Siempre termino cediendo.':''],['Esta vez',action],change27[1])
 }
 return result
}
function blind36(){
 const demo=state===sample,groups=points36(sources33(),demo)
 const intro='<div class="tag">Mi identidad · '+(demo?'Ejemplo ficticio':'Revisiones del cruce de criterios')+'</div><h2>Posibles puntos ciegos</h2>'
 if(!groups.some(g=>g.length))return '<section class="box blind36">'+intro+'<p>Al revisar una conversación, anota qué esperabas, qué pasó y cómo respondiste. Acá vas a poder contrastarlo con tus criterios y con la idea que tienes de ti.</p>'+button(demo?'go:memory':'switch',demo?'Explorar la memoria de ejemplo':'Probar con un ejemplo')+'</section>'
 const first=groups.findIndex(g=>g.length)
 return '<section class="box blind36">'+intro+'<small>Explora una diferencia posible. Vos decides si tiene sentido.</small>'+groups.map((group,i)=>{
 const [title,question,template]=lenses36[i]
 return '<details name="lenses36" '+(i===first?'open':'')+'><summary>0'+(i+1)+'　'+title+'</summary>'+(!group.length?'<p>'+['Aparece cuando marcas que tu expectativa se cumplió solo en parte o que ocurrió algo diferente.','Necesitas una revisión con un criterio y una conducta.','Aparece si marcaste que actuaste de otra manera y contaste qué hiciste.'][i]+'</p>':group.map(({x,left,right,why},j)=>{
 const field=(pair,editable)=>'<div><small>'+pair[0]+'</small>'+(editable?'<textarea name="self" maxlength="400" required aria-label="Cómo suelo describirme" placeholder="Suelo decir de mí que…">'+esc31(pair[1])+'</textarea>':'<p>'+esc31(pair[1])+'</p>')+'</div>'
 return '<form class="case36" data-lens="'+i+'" data-pos="'+j+'" '+(j?'hidden':'')+'><div class="line"><small>'+esc31(x.area)+' · '+esc31(get26(x,date27).slice(0,10))+' · '+esc31(why)+'</small>'+(group.length>1?'<div>'+button('prev36','← Anterior')+' '+(j+1)+' / '+group.length+' '+button('next36','Siguiente →')+'</div>':'')+'</div><div class="duo35">'+field(left,i===2)+field(right,false)+'</div><b>'+question+'</b><details><summary>Escribir mi lectura</summary><label>Mi reflexión<textarea name="thought" required maxlength="1200" placeholder="Lo que veo ahora…"></textarea></label>'+button('hint36','＋ Usar plantilla')+'<button class="primary">'+(demo?'Probar en el ejemplo':'Añadir a mis huellas')+'</button><small>'+(demo?'Esta prueba queda fuera de tus huellas.':'Se incluyen las dos frases y tu reflexión. Tus criterios siguen iguales.')+'</small><p role="status"></p></details></form>'
 }).join(''))+'</details>'
 }).join('')+'</section>'
}
function save36(form,o){
 const i=+form.dataset.lens,j=+form.dataset.pos,status=form.querySelector('[role=status]')
 const item=points36(sources33(),state===sample)[i][j]
 if(!item||!o.thought.trim()||(i===2&&!o.self.trim())){status.textContent='Completa las frases antes de continuar.';return}
 if(state===sample){status.textContent='Ejemplo revisado. Tus datos personales siguen iguales.';return}
 const {x,left,right}=item
 const trace={area:x.area,label:'Puntos ciegos · '+lenses36[i][0],before:lenses36[i][1],after:o.thought.trim(),rows:[[date27,get26(x,date27)],[left[0],i===2?o.self.trim():left[1]],right]}
 if(!traces93.some(t=>JSON.stringify(t)===JSON.stringify(trace)))traces93.unshift(trace)
 status.textContent='Disponible en Mis huellas internas. Para conservarla al recargar, elegila en Privacidad y copias.'
}
const paths37=[
 ['Patrones','¿Qué respuesta estoy dejando de repetir?','Antes solía… Esta vez…',['i49','i2','i41','i7','i44','i32']],
 ['Recursos','¿Qué recurso estoy desarrollando?','Algo que ahora tengo más a mano es…',['i40','i12','i33','i38','i0','i1','i3','i4','i5','i8','i9','i13','i14','i16','i17','i18','i19','i20','i25','i27','i29','i31','i34','i35','i37','i45','i47','i50','i51','i28','i30','i36','i39']],
 ['Creencias','¿Qué idea estoy empezando a revisar?','Antes daba por hecho que… Hoy pienso…',['i21','i15','i6','i22','i23','i24','i26','i11']],
 ['Decisiones','¿Qué puedo elegir hoy que antes me costaba?','Una decisión que hoy puedo tomar es…',['i48','i43','i42','i46','i10']]
]
function histories37(logs,reviews,i){
 const groups=new Map()
 function add(key,title,area,item){
 if(!groups.has(key))groups.set(key,{title,area,items:[]})
 groups.get(key).items.push(item)
 }
 for(const x of reviews){
 const when=get26(x,date27),d=new Date(when),action=get26(x,'Mi conducta'),change=get26(x,key27),forecast=get26(x,expected26).trim(),bal=get26(x,'Mi balance'),result=get26(x,'Qué ocurrió')
 if(!when||isNaN(+d))continue
 const put=(key,title,value,note)=>add(JSON.stringify([key,x.area]),title,x.area,{day:iso(d),time:+d,value,note})
 if(i===0&&change27.slice(0,2).includes(change))put('habit','Mi respuesta habitual',change,action||result)
 if(i===2&&forecast&&matches26.slice(0,3).includes(bal)&&result)put('belief:'+normalized28(forecast),'«'+forecast+'»',bal,result)
 if(i===3&&action)put('choice','Lo que hice',action,get26(x,'Mi próximo paso')?'Me propuse · '+get26(x,'Mi próximo paso'):result)
 }
 for(const r of logs){
 if(!paths37[i][3].includes(r.id))continue
 const t=lookup(r.id),d=def(t)
 if(r.q!==d.q||r.u!==d.u||d.q!==t.q||d.u!==t.u)continue
 add(JSON.stringify([r.id,r.area]),t.name+' · '+d.q,r.area,{day:r.day,time:Date.parse(r.link33)||0,value:r.v+({s:' / 10',m:' min',t:' s'}[r.u]||''),note:r.note})
 }
 return [...groups.values()].map(g=>{
 g.items.sort((a,b)=>a.day.localeCompare(b.day)||a.time-b.time)
 g.days=new Set(g.items.map(x=>x.day)).size
 return g
 }).sort((a,b)=>b.days-a.days||b.items.length-a.items.length)
}
function evolution37(){
 const i=state.lens37,[,question,template]=paths37[i],groups=histories37(active(),sources33(),i)
 const group=groups[state.series37]||groups[0]
 const html='<div class="tag">Mi registro　/　'+(state===sample?'Ejemplo ficticio':'Mi visita')+'</div><h2>Evolución de mi identidad</h2><div class="row">'+paths37.map(([label],j)=>'<button type="button" aria-pressed="'+(i===j)+'" data-do="lens37:'+j+'">'+label+'</button>').join('')+'</div><h3>'+question+'</h3>'
 if(!group)return html+'<p>Sin registros comparables en este filtro. '+['Revisa si respondiste como de costumbre.','Registra un recurso, como las opciones que viste al decidir.','Anota qué anticipas y revisa después qué ocurrió.','Al revisar la conversación, describí qué hiciste.'][i]+'</p>'+button(state===sample?'switch':'go:map96',state===sample?'Usar mis datos':'Abrir el cruce de criterios')
 const {items,area,title,days}=group
 const row=(r,label)=>'<article><small>'+label+' · '+r.day+'</small><b>'+esc31(r.value)+'</b>'+(r.note?'<p>'+esc31(r.note)+'</p>':'')+'</article>'
 const interior=items.slice(1,-1)
 return html+'<label>Serie y ámbito<select id="series37">'+opts(groups.map((g,j)=>[j,g.area+' · '+g.title+' ('+g.items.length+')']),groups.indexOf(group))+'</select></label><p>'+esc31(title)+'</p><div class="timeline37">'+row(items[0],items.length>1?'Primer registro':'Registro único')+(interior.length?'<details><summary>Ver registros intermedios · '+interior.length+'</summary>'+interior.map(r=>row(r,'Registro')).join('')+'</details>':'')+(items.length>1?row(items.at(-1),'Último registro'):'')+'</div><small>'+esc31(area)+' · '+(days<2?'Hace falta otra fecha para comparar cambios.':days+' fechas en el período elegido. Los registros pueden corresponder a situaciones distintas.')+'</small>'+(i===2?'<small>Que un resultado cambie no indica cuánto crees en esa idea.</small>':'')+
 '<details><summary>¿Qué cambió para mí?</summary><form id="evoForm37"><label>Mi lectura<textarea name="thought" maxlength="1200" required placeholder="'+template+'"></textarea></label>'+button('hint37','＋ Usar plantilla')+'<button class="primary">'+(state===sample?'Probar en el ejemplo':'Añadir a mis huellas')+'</button><small>Incluye el primer y último registro y tu lectura. '+(state===sample?'La prueba queda fuera de tus huellas.':'')+'</small><p role="status"></p></form></details>'
}
function update37(){
 const el=ui.querySelector('#evolution37')
 el.innerHTML=evolution37()
}
function save37(form,o){
 const status=form.querySelector('[role=status]'),i=state.lens37
 const groups=histories37(active(),sources33(),i),g=groups[state.series37]||groups[0]
 if(!g||!o.thought.trim()||o.thought.trim()===paths37[i][2]){status.textContent='Completa la reflexión con tus palabras.';return}
 if(state===sample){status.textContent='Ejemplo revisado. Tus huellas siguen iguales.';return}
 const ends=g.items.length>1?[g.items[0],g.items.at(-1)]:g.items
 const trace={area:g.area,label:'Evolución · '+paths37[i][0],before:g.title,after:o.thought.trim(),rows:ends.map((r,j)=>[(j?'Último':'Primero')+' · '+r.day,[r.value,r.note].filter(Boolean).join('\n')])}
 if(!traces93.some(t=>JSON.stringify(t)===JSON.stringify(trace)))traces93.unshift(trace)
 status.textContent='Disponible en Mis huellas internas. Para conservarla al recargar, elegila en Privacidad y copias.'
}
function pairs35(logs){
 const scenes=new Map(),pairs=new Map()
 for(const r of logs){
 if(typeof r.link33!=='string'||(!/^demo35-/.test(r.link33)&&!/^\d{4}-\d{2}-\d{2}T/.test(r.link33)))continue
 const t=lookup(r.id)
 if(!t||r.q!==def(t).q||r.u!==def(t).u)continue
 const key=JSON.stringify([r.link33,r.area,r.day])
 if(!scenes.has(key))scenes.set(key,new Map())
 const scene=scenes.get(key)
 scene.set(r.id,scene.has(r.id)?null:r)
 }
 for(const scene of scenes.values()){
 const rows=[...scene.values()].filter(Boolean).sort((a,b)=>a.id.localeCompare(b.id))
 rows.forEach((a,i)=>rows.slice(i+1).forEach(b=>{
 const key=a.id+'-'+b.id
 if(!pairs.has(key))pairs.set(key,{key,a:lookup(a.id),b:lookup(b.id),rows:[]})
 pairs.get(key).rows.push({a,b,area:a.area,day:a.day})
 }))
 }
 return [...pairs.values()].sort((a,b)=>b.rows.length-a.rows.length||Number([a.a,a.b].some(t=>def(t).u==='x'))-Number([b.a,b.b].some(t=>def(t).u==='x')))
}
function compare35(pair){
 const prev=new Map(),counts=new Map()
 const num=r=>r.u==='b'?Number(r.v==='Sí'):Number(r.v)
 const rows=pair.rows.slice().sort((x,y)=>x.day.localeCompare(y.day)||x.a.link33.localeCompare(y.a.link33)).map(r=>{
 const old=prev.get(r.area)
 prev.set(r.area,r)
 const delta=k=>r[k].u==='x'||!old?null:Math.sign(num(r[k])-num(old[k]))
 const a=delta('a'),b=delta('b')
 const kind=a===null||b===null?'':!a||!b?'stable':a===b?'same':'opposite'
 if(kind)counts.set(kind,(counts.get(kind)||0)+1)
 return {...r,old,aDelta:a,bDelta:b,kind}
 })
 const total=rows.filter(r=>r.kind).length
 const majority=[...counts].find(([k,n])=>n>=2&&n>total/2)?.[0]
 return {rows,counts,total,majority}
}
function relations35(logs){
 const pairs=pairs35(logs)
 const p=pairs.find(x=>x.key===state.pair35)||pairs.find(x=>x.key==='i12-i40'&&x.rows.length===pairs[0].rows.length)||pairs[0]
 const title='<div class="tag">Relaciones · '+(state===sample?'Ejemplo ficticio':'Mi visita')+'</div><h2>¿Qué cambia junto?</h2>'
 if(!p)return '<section class="box rel35">'+title+'<p>Guarda dos indicadores de la misma revisión para verlos juntos. Repetí el registro en otra conversación del mismo ámbito para comparar cambios.</p>'+ (sources33().length?button('review:0','Abrir última revisión ↗'):button('switch','Ver ejemplo'))+'</section>'
 const {rows,counts,total,majority}=compare35(p)
 const labels={same:'Mismo sentido',opposite:'Sentidos opuestos',stable:'Al menos uno sin cambio'}
 const exceptions=rows.filter(r=>r.kind&&majority&&r.kind!==majority)
 const arrow=n=>n===null?'':['↓','→','↑'][n+1]
 const cell=(r,k)=>'<span class="val35"><small>'+esc31(p[k].name)+'</small>'+(r.kind?unit(r.old[k].u,r.old[k].v)+' '+arrow(r[k+'Delta'])+' ':'')+unit(r[k].u,r[k].v)+'</span>'
 const render=r=>'<article><small>'+esc31(r.area)+' · '+r.day+'</small>'+cell(r,'a')+cell(r,'b')+'<small>'+(r.kind?labels[r.kind]+' · desde '+r.old.day:r.old?'Lectura en contexto':'Primer registro del ámbito')+'</small>'+(state===sample&&r.a.link33.startsWith('demo35-')?'<small>'+esc31(r.a.note)+'</small>':'')+'</article>'
 const options=pairs.map(x=>[x.key,x.a.name+' × '+x.b.name+' · '+x.rows.length])
 return '<section class="box rel35">'+title+'<label>Indicadores de una misma revisión<select id="pair35">'+opts(options,p.key)+'</select></label><div class="duo35">'+[p.a,p.b].map((t,i)=>'<div style="--c:'+['#93e4fb','#d9b4ff'][i]+'"><b>'+esc31(t.name)+'</b><small>'+esc31(def(t).q)+'</small></div>').join('')+'</div>'+
 (total?'<div class="duo35 stats35">'+Object.entries(labels).map(([k,l])=>'<div><strong>'+(counts.get(k)||0)+'</strong><small>'+l+'</small></div>').join('')+'</div><small>'+total+' '+(total===1?'comparación':'comparaciones')+' entre revisiones consecutivas del mismo ámbito. Las flechas muestran cambios de valor. ↑ indica aumento o paso a Sí, ↓ descenso o paso a No y → el mismo valor. La coincidencia no demuestra causalidad.</small>':'<small>'+([p.a,p.b].some(t=>def(t).u==='x')?'Lee las respuestas juntas. Los textos quedan fuera del cálculo de tendencias.':'Para ver cambios, registra ambos indicadores de nuevo en el mismo ámbito.')+'</small>')+
 (exceptions.length?'<details open><summary>Excepciones · '+exceptions.length+'</summary><p>En '+counts.get(majority)+' de '+total+' comparaciones se repitió «'+labels[majority]+'». ¿Qué fue distinto acá?</p>'+exceptions.map(render).join('')+'</details>':'')+
 '<details '+(!exceptions.length?'open':'')+'><summary>Revisiones compartidas · '+rows.length+'</summary><div class="history35">'+rows.slice().reverse().map(render).join('')+'</div></details></section>'
}
function paint(){
 const s=state,demo=s===sample,logs=active(),t=lookup(selected)
 const head='<header><div class="brand">HDR <span class="tag">/ MI REGISTRO</span></div><div class="row">'+(demo?'<span class="chip">Ejemplo ficticio</span>':'<small>Mi visita</small>')+button('switch',demo?'Usar mis datos':'Ver ejemplo')+button('exit','Salir ×')+'</div></header>'
 let html=''
 if(!t){
 const aa=articles93().filter(a=>a.enabled),r=real27()
 html='<div class="line intro39"><div><h1>Mi registro</h1><p>Empieza a hacer visible lo invisible.</p></div><div class="row"><select aria-label="Ámbito" id="area">'+opts([['','Toda mi vida'],...areas.map(x=>[x,x])],s.area)+'</select><select id="period" aria-label="Período">'+opts([[0,'Todo el tiempo'],[7,'Últimos 7 días'],[30,'Últimos 30 días'],[90,'Últimos 90 días'],[180,'Últimos 180 días']],s.period)+'</select></div></div><section id="overview39" aria-label="Panorama de mi identidad">'+overview39(logs)+'</section>'
 html+='<div id="maps39" class="hero"><section><div class="tag">Mis cuatro mapas</div><h2>¿Dónde se concentra mi atención?</h2><p>Elige un mapa para ver sus indicadores.</p>'+insight(logs)+'</section>'+wheel(logs)+'</div>'

 html+='<section class="box" id="evolution37">'+evolution37()+'</section>'
 html+='<section class="box" id="identity38">'+identity38()+'</section>'
 html+='<div id="relations35">'+relations35(logs)+'</div>'+blind36()
 html+='<div class="line section"><h2>¿Qué quieres observar?</h2>'+button('new','＋ Crear indicador','primary')+'</div><div class="bar">'+[['pins','Mi selección · '+s.pins.length],['all','Índice · '+(catalog.length+custom.filter(t=>t.owner===s).length)],['tiles','Fichas · '+tiles.length]].map(([k,l])=>'<button aria-pressed="'+(s.tab===k)+'" data-do="tab:'+k+'">'+l+'</button>').join('')+'</div>'
 if(s.tab!=='pins'){
 html+='<div class="row"><select id="map" aria-label="Mapa">'+opts([['','Todos los mapas'],...maps.map(k=>[k,M[k].v])],s.map)+'</select>'+(s.tab==='all'?'<select id="topic" aria-label="Submapa">'+opts([['','Todos los submapas'],...topics6.filter(x=>!s.map||x.parent===M[s.map].v).map(x=>[x.name,x.name])],s.topic)+'</select>':'')+'<input type="search" class="search" id="search" placeholder="Buscar por nombre, pregunta o código" aria-label="Buscar" value="'+esc31(s.search)+'"></div>'
 }
 html+='<div id="cards" class="section"></div><small>Los valores son tus observaciones. Una subida puede significar algo distinto en cada indicador. La regulación corporal es percibida.</small>'
 html+=bridge33()+evidence()+'<section class="box"><h2>Del mapa a la práctica</h2><p>Accesos a HDR · Al abrirlos sales del panel. Los datos del ejemplo quedan separados.</p><div class="row links">'+[['start','Preparar una conversación'],['self93','Hablar conmigo'+(demo?'':' · '+aa.length+' criterios activos')],['areas93','Crear criterio'],['deep','Entender qué me frena'],['map96','Cruce de criterios y escenarios'],['journal93','Huellas'],['memory','Memoria'+(demo?'':' · '+r.length+' revisiones')],['live','En plena conversación'],['past','Revisar una conversación'],['trail','Huella de conversación'],['more','Explorar HDR']].map(([a,b])=>button('go:'+a,b)).join('')+'</div><small>Los accesos muestran totales de la visita, fuera del período seleccionado.</small></section>'
 if(!demo){
 const copies=traces93.filter(t=>t.label==='Configuración · Mi mapa'&&t.rows.some(r=>r[0]==='Panel HDR 31'))
 html+='<div class="box"><h2>Mi panel en otra visita</h2><p>Crea una instantánea con los registros, indicadores y preferencias de este panel. Para conservarla, selecciona la instantánea en Privacidad y copias.</p>'+button('snapshot','Añadir instantánea a mis huellas')+copies.map(t=>button('restore:'+traces93.indexOf(t),'Restaurar · '+esc31(t.after))).join('')+'</div>'
 }
 html+=button('go:privacy94','Privacidad y copias')+'<p class="hint">Este panel dura una visita. Para conservar una observación personal, añadila a tus huellas desde su historial y guarda una copia. La instantánea permite recuperar el panel completo.</p>'
 }else html=detail(t,logs)
 ui.querySelector('main').innerHTML=head+(notice?'<p role="status" class="notice">'+esc31(notice)+'</p>':'')+html
 notice=''
 if(!t){
 grid()
 ui.querySelector('main').insertAdjacentHTML('beforeend',button('jump39:overview39','↑ Panorama','up39'))
 }
}
function detail(t,logs){
 const d=def(t),rs=series(t,logs),v=rs.at(-1),allRows=logs.filter(x=>x.id===t.id).reverse()
 const input=u=>u==='x'?'<textarea required maxlength="600" placeholder="En esta situación noté…"></textarea>':u==='b'?'<select required><option value="">Elige una respuesta</option><option>Sí</option><option>No</option></select>':'<input required type="number" min="0" '+(u==='s'?'max="10"':'max="999999"')+' step="'+(['m','t'].includes(u)?'0.1':'1')+'" placeholder="'+units[u]+'">'
 return '<section class="focus" style="--c:'+M[t.k].c+'"><div class="line">'+button('back','← Mi registro')+button('pin',state.pins.includes(t.id)?'★ Quitar de mi selección':'☆ Añadir a mi selección')+'</div><div class="box"><div class="tag">'+M[t.k].v+' / '+esc31(t.topic)+'</div><h2>'+esc31(t.name)+'</h2>'+(catalog.includes(t)?'<small>'+['Observable · Una acción o un resultado que tú registras.','Autodeclarado · Solo vos puedes valorar esta experiencia.','Inferido · Una posible lectura que puedes cuestionar o descartar.'][kind34(t)]+'</small>':'')+'<p>'+esc31(d.q)+'</p><small>'+units[d.u]+' · '+esc31(state.area||'Todos los ámbitos')+' · '+(state.period?state.period+' días':'Todo el tiempo')+'</small>'+(v?'<div class="value">'+unit(d.u,v.v)+'</div>'+spark(rs)+'<small>'+rs.length+' registros comparables · Último '+v.day+'</small>':'<small>Sin registros para esta configuración.</small>')+'<details><summary>Personalizar cómo lo observo</summary><form id="param"><label>Mi pregunta<textarea maxlength="300" required name="q">'+esc31(d.q)+'</textarea></label><label>Mi unidad<select name="u">'+opts(Object.entries(units),d.u)+'</select></label><small>Al cambiar la pregunta o la unidad empiezas otra serie. Conservas todo el historial.</small><button>Aplicar cambios</button></form>'+button('reset','Volver a la sugerencia inicial')+'</details></div><form class="box" id="entry"><h2>Registrar un momento</h2><label>Ámbito<select name="area">'+opts(areas.map(x=>[x,x]),state.area||areas[0])+'</select></label><label>Fecha<input type="date" name="day" required max="'+today()+'" value="'+today()+'"></label><label>'+esc31(d.q)+input(d.u).replace(/^(<\w+)/,'$1 name="v"')+'</label>'+(d.u==='s'?'<small>0 · Nada　/　10 · Por completo</small>':'')+'<label>Contexto opcional<textarea name="note" maxlength="500" placeholder="Esto ocurrió cuando…"></textarea></label><button class="primary">Registrar en '+(state===sample?'el ejemplo':'mi registro')+'</button></form><h2>Historial · '+allRows.length+'</h2>'+allRows.map(r=>'<div class="log"><small>'+r.day+' · '+esc31(r.area)+'</small>'+esc31(r.q)+'<br><b>'+unit(r.u,r.v)+'</b><p>'+esc31(r.note)+'</p><div class="row">'+(state===mine?button('keep:'+state.logs.indexOf(r),'Añadir a mi huella'):'')+button('remove:'+state.logs.indexOf(r),'Quitar del panel')+'</div></div>').join('')+'</section>'
}
function closeScene(){const b=root.querySelector('[data-quick="own"]');if(b)b.click();else {draw('start');root.querySelector('[data-quick="own"]')?.click()}}
function close(){host.close();host.remove();host=null}
const title38='Identidad deseada'
const prompts38=[
 ['Parto de','Cuando me piden algo, suelo…'],
 ['Quiero ser','Quiero ser alguien que pueda… sin dejar de…'],
 ['Voy a probar','La próxima vez que… voy a…'],
 ['Qué ocurrió','Cuando llegó el momento… Lo que hice fue…']
]
const sampleGoals38=[{area:'Familiar',before:'Digo que sí antes de mirar mi agenda.',after:'Quiero ayudar sin renunciar a mi descanso.',label:title38,rows:[['Fecha','2026-12-02'],['Conducta','Antes de aceptar, voy a mirar mi agenda y ofrecer un horario.'],['Inicio','3'],['Meta','8'],['Artículo', 'Quiero reservar una tarde a la semana para descansar.'],['Prueba · 2026-12-09 · 5','Propuse un horario, pero me quedé más tiempo.'],['Prueba · 2026-12-16 · 7','Ofrecí la mañana y reservé la tarde.']]}]
const store38=()=>state===sample?sampleGoals38:traces93
const goals38=()=>store38().filter(t=>t.label===title38&&(!state.area||t.area===state.area)&&get26(t,'Conducta'))
function progress38(t){
 const trials=t.rows.filter(([k])=>/^Prueba · \d{4}-\d{2}-\d{2} · (10|[0-9])$/.test(k))
 const start=+get26(t,'Inicio'),target=+get26(t,'Meta'),now=trials.length?+trials.at(-1)[0].split(' · ')[2]:start
 return {trials,start,target,now,gap:Math.max(0,target-now)}
}
const score38=(name,label,value='')=>'<label>'+label+'<select required name="'+name+'">'+opts([['','Elige'],...Array.from({length:11},(_,n)=>[String(n),n+' / 10'])],value)+'</select></label>'
const text38=(n,val='')=>'<label>'+prompts38[n][0]+'<textarea name="field'+n+'" required maxlength="1200" placeholder="'+prompts38[n][1]+'">'+esc31(val)+'</textarea></label>'+button('model38:'+n,'＋ Usar plantilla')
const instructions38='¿Cuánto pudiste sostener esa conducta? 0 significa nada y 10, por completo.'
function editor38(t){
 const g=histories37(active(),sources33(),state.lens37),group=g[state.series37]||g[0],last=group?.items.at(-1)
 const origin=last?[group.title,last.day,last.value,last.note].filter(Boolean).join(' · ').slice(0,1200):''
 const articles=state===sample?sample96:articles93().filter(a=>a.enabled)
 return '<form id="goal38"><div class="line"><h2>'+title38+'</h2>'+button('cancel38','Cancelar')+'</div><label>Ámbito<select name="scope">'+opts(areas.map(a=>[a,a]),t?.area||state.area||group?.area.split(' + ')[0]||areas[0])+'</select></label>'+text38(0,t?.before)+(origin?button('origin38','Usar último registro de Evolución')+'<input type="hidden" name="origin" value="'+esc31(origin)+'">':'')+text38(1,t?.after)+text38(2,t?get26(t,'Conducta'):'')+'<p>'+instructions38+'</p><div class="duo35">'+score38('start','Hoy',t?String(progress38(t).now):'')+score38('target','Mi meta',t?get26(t,'Meta'):'')+'</div><label>Criterio para revisar · Opcional<select name="article">'+opts([['','Sin criterio'],...articles.map(a=>[a.criterion,a.area+' · '+a.criterion])],t?get26(t,'Artículo'):'')+'</select></label><small>El criterio original queda intacto. '+(t?'Se conserva el objetivo anterior con sus pruebas.':'')+'</small><button class="primary">'+(state===sample?'Crear en el ejemplo':'Guardar en mis huellas')+'</button><p role="status"></p></form>'
}
function identity38(msg=''){
 const list=goals38(),t=list[state.goal38]||list[0]
 const head='<div class="tag">'+(state===sample?'Ejemplo ficticio':'Mis huellas')+' · Todos los períodos</div><div class="line"><h2>'+title38+'</h2>'+button('new38','＋ Diseñar un objetivo','primary')+'</div>'+(msg?'<p role="status">'+esc31(msg)+'</p>':'')
 if(!t)return head+'<p>Elige cómo quieres responder la próxima vez. Después puedes volver y comparar tu intención con lo que hiciste.</p>'
 const {start,target,now,trials,gap}=progress38(t),article=get26(t,'Artículo')
 return head+(list.length>1?'<label>Mis objetivos<select id="choose38">'+opts(list.map((x,j)=>[j,x.area+' · '+x.after]),list.indexOf(t))+'</select></label>':'')+'<small>'+esc31(t.area)+' · '+esc31(get26(t,'Fecha'))+'</small><div class="duo35"><div><small>Mi punto de partida</small><p>'+esc31(t.before)+'</p></div><div><small>Quién quiero ser</small><p>'+esc31(t.after)+'</p></div></div><h3>'+esc31(get26(t,'Conducta'))+'</h3><div class="line"><b>Mi valoración · '+now+' / 10</b><small>Inicio '+start+' · Meta '+target+'</small></div><div class="track38"><i style="width:'+now*10+'%"></i><span style="left:'+target*10+'%"></span></div><small>'+(gap?'Distancia a mi meta · '+gap+' de 10':'Alcancé mi meta en esta valoración')+' · '+trials.length+' pruebas</small>'+
 (article?'<details><summary>Criterio para revisar</summary><p>'+esc31(article)+'</p><small>¿Sigue representándote este criterio?</small>'+(state===sample?'':button('go:self93','Revisar en Hablar conmigo ↗'))+'</details>':'')+
 (trials.length?'<details><summary>Ver qué pasó · '+trials.length+'</summary>'+trials.slice().reverse().map(([k,v])=>'<article><small>'+esc31(k)+' / 10</small><p>'+esc31(v)+'</p></article>').join('')+'</details>':'')+
 '<details><summary>Registrar una prueba</summary><form id="test38">'+text38(3)+'<p>'+instructions38+'</p>'+score38('score','Mi valoración')+'<button class="primary">Registrar prueba</button><p role="status"></p></form></details>'+button('edit38','Crear otra versión')+(state===sample?'<small>Los cambios del ejemplo quedan fuera de tus huellas.</small>':'<small>Para volver otro día, guarda una copia actualizada del objetivo en Privacidad y copias.</small>'+button('go:privacy94','Privacidad y copias ↗'))
}
function render38(html){
 const el=ui.querySelector('#identity38')
 el.innerHTML=html
 if(ui.querySelector('#overview39')?.id==='overview39')refresh39()
 el.scrollIntoView({block:'start'})
}
function submit38(form,o){
 const error=m=>{form.querySelector('[role=status]').textContent=m}
 const valid=v=>/^(10|[0-9])$/.test(v)
 const fields=form.id==='goal38'?[0,1,2]:[3]
 for(const i of fields){
 const v=o['field'+i].trim()
 if(!v||v===prompts38[i][1])return error('Completa «'+prompts38[i][0]+'» con tus palabras.')
 o['field'+i]=v
 }
 if(form.id==='goal38'){
 if(!areas.includes(o.scope)||!valid(o.start)||!valid(o.target)||+o.target<=+o.start)return error('Elige una meta mayor que tu punto de partida.')
 const t={area:o.scope,before:o.field0,after:o.field1,label:title38,rows:[['Fecha',today()],['Conducta',o.field2],['Inicio',o.start],['Meta',o.target],...(o.article?[['Artículo',o.article]]:[])]}
 store38().unshift(t)
 state.goal38=0
 if(state.area&&state.area!==o.scope){state.area=o.scope;paint()}
 render38(identity38(state===sample?'Objetivo añadido al ejemplo.':'Objetivo añadido a tus huellas.'))
 }else{
 const t=goals38()[state.goal38]||goals38()[0]
 if(!t||!valid(o.score))return error('Elige una valoración.')
 t.rows.push(['Prueba · '+today()+' · '+o.score,o.field3])
 render38(identity38('Prueba registrada · '+o.score+' / 10'))
 }
}
function overview39(logs){
 const reviews=sources33(),last=reviews.find(x=>get26(x,'Mi conducta').trim())
 const plans=goals38(),plan=plans[state.goal38]||plans[0]
 const point=points36(reviews,state===sample)[0][0]
 const resource=logs.slice().reverse().find(r=>paths37[1][3].includes(r.id)&&series(lookup(r.id),[r]).length&&r.q===lookup(r.id).q&&r.u===lookup(r.id).u)
 const trend=histories37(logs,reviews,0).find(g=>g.days>1)
 const first39=trend?.items[0].value,last39=trend?.items.at(-1).value
 const change39=trend?(trend.title==='Mi respuesta habitual'?'':trend.title.split(' · ')[0]+' · ')+(first39===last39?'Mismo valor al inicio y al final · '+first39:first39+' → '+last39):''
 const focus=state.pins.includes(state.focus39)?lookup(state.focus39):null
 const val=focus&&series(focus,logs).at(-1)
 const ref=x=>x.area+' · '+get26(x,date27).slice(0,10)
 const value=r=>r.v+({s:' / 10',t:' s',m:' min'}[r.u]||'')
 const cells=[
 ['Mi respuesta',last?get26(last,'Mi conducta'):'Revisa cómo respondiste en una conversación.',last?ref(last):'Abrir el cruce de criterios',last?'review:'+reviews.indexOf(last):'go:map96','#88d8ff','M3 11Q12 -1 21 11Q12 23 3 11ZM9 11a3 3 0 1 0 6 0a3 3 0 1 0 -6 0'],
 ['Quién quiero ser',plan?plan.after:'Elige una conducta que quieras probar.',plan?plan.area+' · Meta '+progress38(plan).target+'/10 · Todo el tiempo':'Diseñar un objetivo',plan?'jump39:identity38':'new38','#cca7ff','M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z'],
 ['Lo que anticipé',point?point.left[1]:'Contrasta tus expectativas con lo que ocurrió.',point?point.why+' · '+ref(point.x):'Posibles puntos ciegos','jump39:blind','#ffc68b','M4 20V14Q4 10 10 10H20M16 6L20 10L16 14M4 4V6M4 9V10'],
 ['Un recurso',resource?lookup(resource.id).name+' · '+value(resource):'Elige qué recurso quieres observar.',resource?resource.area+' · '+resource.day:'Explorar el índice',resource?'detail:'+resource.id:'tab:all','#80ebce','M3 12L12 3L21 12L12 21ZM3 17L12 26L21 17'],
 ['Qué cambió',trend?change39:'Compara tu respuesta en dos fechas distintas.',trend?trend.area+' · '+trend.days+' fechas':'Evolución de mi identidad','jump39:evolution37','#a5baff','M2 17L8 10L13 14L21 5M14 5H21V12'],
 ['Mi atención',focus?focus.name:'¿Dónde quiero poner mi atención hoy?',val?value(val)+' · '+val.area+' · '+val.day:focus?'Registrar un momento':state.pins.length?'Elegir un indicador':'Armar mi selección',focus?'detail:'+focus.id:state.pins.length?'jump39:focus39':'tab:all','#ffacbd','M12 4a8 8 0 1 0 .1 0M12 1V7M12 17V23M1 12H7M17 12H23']
 ]
 return '<div class="matrix39">'+cells.map(([label,body,source,action,color,path],i)=>'<button class="tile39" data-do="'+action+'" style="--c:'+color+'"><span class="cap39"><svg aria-hidden="true" viewBox="0 0 24 27"><path d="'+path+'"/></svg>0'+(i+1)+'　'+label+'<i>↗</i></span><b>'+esc31(body)+'</b><small>'+esc31(source)+'</small></button>').join('')+'</div><div class="line tools39">'+(state.pins.length?'<label>Foco de esta visita <select id="focus39">'+opts([['','Elige un indicador'],...state.pins.map(id=>[id,lookup(id).name])],focus?.id||'')+'</select></label>':'')+'<div class="row">'+button('jump39:maps39','Cuatro mapas')+button('jump39:relations35','Relaciones')+button('jump39:blind','Puntos ciegos')+'</div></div>'
}
function refresh39(){
 const panel=ui.querySelector('#overview39')
 if(panel)panel.innerHTML=overview39(active())
}
function jump39(k){
 const dest=ui.querySelector(k==='blind'?'.blind36':'#'+k)
 if(!dest)return
 if(k==='blind')dest.querySelector('details')?.setAttribute('open','')
 if(k==='evolution37'&&state.lens37!==0){state.lens37=0;state.series37=0;update37()}
 else if(k==='evolution37'&&state.series37!==0){state.series37=0;update37()}
 if(k!=='focus39')dest.tabIndex=-1
 dest.focus({preventScroll:true})
 dest.scrollIntoView({block:k==='focus39'?'center':'start'})
}
function handle(e){
 const b=e.target.closest('button[data-do]')
 if(!b)return
 const [a,k]=b.dataset.do.split(':'),s=state,t=lookup(selected)
 if(a==='jump39')return jump39(k)
 if(a==='new38'||a==='edit38')return render38(editor38(a==='edit38'?(goals38()[s.goal38]||goals38()[0]):null))
 if(a==='cancel38')return render38(identity38())
 if(a==='model38'||a==='origin38'){
 const f=b.closest('form'),field=f.elements['field'+(k||0)]
 const v=a==='origin38'?f.elements.origin.value:prompts38[k][1]
 if(field.value.length+v.length>1200){f.querySelector('[role=status]').textContent='Acorta el texto para añadir la plantilla.';return}
 field.setRangeText(v,field.selectionStart,field.selectionEnd,'end');field.focus();return
 }
 if(a==='lens37'){
 if(s.lens37===+k)return
 s.lens37=+k;s.series37=0;update37()
 ui.querySelector('#evolution37 [aria-pressed=true]').focus({preventScroll:true});return
 }
 if(a==='hint37'){
 const field=b.closest('form').elements.thought
 if(!field.value.trim())field.value=paths37[s.lens37][2]
 field.focus();return
 }
 if(a==='hint36'){
 const form=b.closest('form'),field=form.elements.thought
 field.setRangeText(lenses36[form.dataset.lens][2],field.selectionStart,field.selectionEnd,'end')
 field.value=field.value.slice(0,1200)
 field.focus();return
 }
 if(a==='prev36'||a==='next36'){
 const form=b.closest('form'),list=[...form.parentElement.querySelectorAll('form')]
 const next=list[(+form.dataset.pos+(a==='prev36'?-1:1)+list.length)%list.length]
 form.hidden=true;next.hidden=false;next.querySelector('[data-do="'+a+'"]').focus({preventScroll:true});return
 }
 if(a==='review'){scroll=host.scrollTop;return transfer33(sources33()[+k])}
 if(a==='cancel33'){review33=null;paint();host.scrollTop=scroll;return}
 if(a==='exit'){close();return}
 if(a==='go'){
 close()
 if(k==='memory'){demo27=s===sample;filter27=0;back27='start';return draw('memory96')}
 if(k==='deep'){closeScene();return}
 if(k==='map96')return96='start'
 if(['live','past','trail'].includes(k)){draw('start');const b=root.querySelector('[data-quick="'+k+'"]');if(b)return b.click();return draw(k)}
 return draw(k)
 }
 if(a==='snapshot'&&s===mine){
 const data=JSON.stringify({pins:s.pins,defs:s.defs,logs:s.logs,custom:custom.filter(t=>t.owner===s).map(({owner,...t})=>t)})
 if(data.length>360000){notice='El panel es demasiado grande para una instantánea.'}
 else{
 traces93.unshift({area:'Personal',before:'Panel personal · incluye todos los ámbitos',label:'Configuración · Mi mapa',after:new Date().toLocaleString('es-ES')+' · '+s.logs.length+' registros',rows:data.match(/[\s\S]{1,20000}/g).map(x=>['Panel HDR 31',x])})
 notice='Instantánea preparada. Seleccionala en Privacidad y copias para conservarla.'
 }
 }
 if(a==='restore'&&s===mine){
 try{
 const obj=JSON.parse(traces93[k].rows.filter(r=>r[0]==='Panel HDR 31').map(r=>r[1]).join(''))
 const valid=x=>typeof x.q==='string'&&Object.hasOwn(units,x.u)&&typeof x.u==='string'
 const ids=new Map(all.map(t=>[t.id,t.id]))
 const extra=obj.custom.map((x,j)=>{if(!valid(x)||!maps.includes(x.k)||typeof x.name!=='string'||!/^c[0-9]+$/.test(x.id))throw Error();const id='c'+(custom.length+j);ids.set(x.id,id);return {id,k:x.k,name:x.name,topic:'Creación propia',q:x.q,u:x.u,owner:mine}})
 const id=x=>{if(!ids.has(x))throw Error();return ids.get(x)}
 const pins=obj.pins.map(id),defs=Object.fromEntries(Object.entries(obj.defs).map(([k,x])=>{if(!valid(x))throw Error();return [id(k),x]}))
 const logs=obj.logs.map(x=>{if(!valid(x)||!areas.includes(x.area)||!/^\d{4}-\d{2}-\d{2}$/.test(x.day)||typeof x.day!=='string'||typeof x.note!=='string'||typeof x.v!=='string'||(!['x','b'].includes(x.u)&&(!Number.isFinite(+x.v)||+x.v<0||+x.v>999999)))throw Error();return {...x,id:id(x.id)}})
 if(!confirm('¿Reemplazar el panel de esta visita por la instantánea? Las huellas se mantienen.'))return
 for(const x of custom)if(x.owner===mine)x.owner=null
 custom.push(...extra);Object.assign(mine,newState(),{pins,defs,logs});notice='Panel restaurado.'
 }catch{notice='No se pudo restaurar esta instantánea. El panel sigue intacto.'}
 }
 if(a==='switch'){state=s===mine?sample:mine;selected='';scroll=0}
 if(a==='detail'){scroll=host.scrollTop;selected=k}
 if(a==='back')selected=''
 if(a==='tab'||a==='map'){s.tab=a==='map'?'all':k;s.map=a==='map'?k:'';s.topic='';s.search=''}
 if(a==='new'){
 ui.querySelector('main').innerHTML='<section class="focus">'+button('back','← Cancelar')+'<form class="box" id="custom"><h2>Mi indicador</h2><label>Nombre<input name="name" required maxlength="70" placeholder="Por ejemplo, espacio para mí"></label><label>Mapa<select name="k">'+opts(maps.map(k=>[k,M[k].v]),s.map)+'</select></label><label>¿Cómo lo vas a observar?<textarea name="q" required maxlength="300" placeholder="¿Cuánto tiempo me reservé hoy?"></textarea></label><label>Unidad<select name="u">'+opts(Object.entries(units),'m')+'</select></label><button class="primary">Crear y añadir</button></form></section>'
 host.scrollTop=0;return
 }
 if(a==='pin'){s.pins=s.pins.includes(selected)?s.pins.filter(x=>x!==selected):[...s.pins,selected]}
 if(a==='reset')delete s.defs[selected]
 if(a==='remove'){if(!confirm('¿Quitar este registro del panel? Las copias y huellas ya creadas se conservan.'))return;s.logs.splice(+k,1)}
 if(a==='keep'){
 const r=s.logs[k],trace={area:r.area,before:r.q,label:'Mi mapa · '+t.name,after:r.v,rows:[['Fecha',r.day],['Unidad',units[r.u]],['Mapa',M[t.k].v],['Contexto',r.note]]}
 if(!traces93.some(x=>JSON.stringify(x)===JSON.stringify(trace)))traces93.unshift(trace)
 notice='Disponible en Mis huellas internas. Para conservarlo al recargar, selecciona la huella en Privacidad y copias.'
 }
 paint()
 if(a==='map'||a==='tab')ui.querySelector('.bar').scrollIntoView({block:'start'})
 else host.scrollTop=a==='back'?scroll:0
}
function submit(e){
 e.preventDefault()
 const form=e.target,o=Object.fromEntries(new FormData(form)),s=state
 if(['goal38','test38'].includes(form.id))return submit38(form,o)
 if(form.id==='evoForm37')return save37(form,o)
 if(form.classList.contains('case36'))return save36(form,o)
 if(form.id==='transfer33'){
 const x=review33,d=new Date(get26(x,date27)),day=isNaN(+d)?today():iso(d),batch=[]
 const error=m=>{form.querySelector('[role=alert]').textContent=m}
 if(!areas.includes(o.area))return error('Elige el ámbito de estos registros.')
 for(const [i,z] of extended34(x).entries()){
 if(!o['a'+i]||z.linked)continue
 const v=o['v'+i]?.trim()
 if(!form.elements['v'+i].reportValidity())return
 if(!v)return error('Completa la respuesta de '+z.t.name+' o quita la marca.')
 batch.push({id:z.t.id,q:z.d.q,u:z.d.u,v,area:o.area,day,note:'Revisión del cruce de criterios · '+day+' · '+(z.v&&v===z.v?'Recuperado y confirmado':kind34(z.t)===2?'Lectura revisada por ti':'Respuesta propia'),link33:z.key})
 }
 if(!batch.length)return error('Marca al menos un registro para añadirlo.')
 for(const r of batch){s.logs.push(r);if(!s.pins.includes(r.id))s.pins.push(r.id)}
 s.tab='pins';s.topic=s.search=s.map='';if(s.area)s.area=o.area
 notice=(s===sample?'Ejemplo · ':'')+'Añadiste '+batch.map(r=>lookup(r.id).name).join(' · ')+'.'
 review33=null;paint();host.scrollTop=0;return
 }
 for(const [key,val] of Object.entries(o)){o[key]=val.trim();if(!o[key]&&key!=='note'){form.elements[key].focus();return}}
 if(form.id==='custom'){
 selected='c'+custom.length;custom.push({...o,topic:'Creación propia',id:selected,owner:s});s.pins.push(selected);s.tab='pins';s.map=s.topic=s.search=''
 }else if(form.id==='param'){s.defs[selected]=o;notice='Parámetro actualizado.'}
 else if(form.id==='entry'){
 const {q,u}=def(lookup(selected));s.logs.push({...o,q,u,id:selected})
 if(!s.pins.includes(selected))s.pins.push(selected)
 if(s.area)s.area=o.area
 if(s.period&&(Date.parse(today())-Date.parse(o.day))/86400000>=s.period)s.period=0
 notice='Registro añadido a '+(s===sample?'la demostración.':'tu registro de esta visita.')
 }
 paint();host.scrollTop=0
}
return (demo,review)=>{
 if(host)close()
 state=demo?sample:mine;selected='';scroll=0
 host=document.createElement('dialog');host.setAttribute('aria-label','Mi registro de identidad')
 host.style.cssText='position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;overflow:auto;overscroll-behavior:contain;padding:0;border:0;margin:0;background:#070a10'
 const shell=document.createElement('div');host.append(shell);ui=shell.attachShadow({mode:'open'})
 ui.innerHTML='<style>'+css+'</style><main></main>'
 ui.addEventListener('click',handle);ui.addEventListener('submit',submit)
 ui.addEventListener('change',e=>{const k=e.target.id
 if(k==='focus39'){state.focus39=e.target.value;refresh39();ui.querySelector('#focus39').focus({preventScroll:true});return}
 if(k==='choose38'){state.goal38=+e.target.value;render38(identity38());ui.querySelector('#choose38').focus({preventScroll:true});return}
 if(k==='area')state.goal38=0
 if(k==='series37'){state.series37=+e.target.value;update37();ui.querySelector('#series37').focus({preventScroll:true});return}
 if(k==='area'||k==='period')state.series37=0
 if(k==='pair35'){
 state.pair35=e.target.value
 const target=ui.querySelector('#relations35')
 target.innerHTML=relations35(active())
 target.querySelector('select').focus({preventScroll:true})
 return
 }
 if(k==='extra34'&&e.target.value){
 const row=ui.querySelector('#row34-'+e.target.value)
 row.hidden=false
 e.target.selectedOptions[0].remove()
 e.target.value=''
 if(!e.target.querySelector('optgroup option'))e.target.closest('section').hidden=true
 row.querySelector('[name]').focus({preventScroll:true})
 row.scrollIntoView({block:'center'})
 return
 }
 if(!['area','period','map','topic'].includes(k))return;state[k]=e.target.value;if(k==='map')state.topic='';const y=host.scrollTop;paint();host.scrollTop=y})
 ui.addEventListener('input',e=>{if(e.target.id==='search'){state.search=e.target.value;grid()}})
 host.addEventListener('scroll',e=>e.currentTarget.firstElementChild?.classList.toggle('scrolled39',e.currentTarget.scrollTop>400),{passive:true})
 host.oncancel=e=>{e.preventDefault();close()}
 document.body.append(host);paint();host.showModal();if(review&&!demo&&extended34(review).some(z=>!z.linked))transfer33(review)
}
})()
