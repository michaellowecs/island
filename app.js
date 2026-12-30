const tips=d.map(x=>x[6])
const $=id=>document.getElementById(id)
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=x=>'CHF '+x.toLocaleString('de-CH',{maximumFractionDigits:2})
const labels=['Flüge','Hertz Toyota RAV4 · gesamte Reise','Treibstoff, Parken und Gebühren','Verpflegung']
const key='island-blog-27-v3'
const noHotel=h[0][0]
const dayLabel=i=>21+i+'. Juli'
let trip={plan4:'inseln',lastReykjavik:true,city:true,base:[1088,1000,270,1100],days:d.map(([title,time,b,ids,e,c],i)=>({hotel:h[e][0],cost:c,note:'',time,stops:ids.map(id=>({name:a[id][0],id,off:optional.includes(id)||i===8&&id===66||i===3&&!variants[0].ids.includes(id),price:stopPrices[id]||0}))}))}

function changed(){ $("incoming").hidden=true;
 $('shareStatus').textContent=''
 $('linkText').hidden=true
 try{localStorage.setItem(key,JSON.stringify(trip))}catch{$('warning').textContent='Speichern im Browser nicht möglich. Bitte Link sichern.'}
 update()
}
const variant=()=>variants.find(x=>x.key===trip.plan4)||variants[0]
const hiddenStop=(i,x)=>i===3&&x.id!==undefined&&!variant().ids.includes(x.id)
function applyVariant(){
 const v=variant(),bath=v.bath&&active(trip.days[3]).some(x=>x.id===86)
 routes[3]=bath?v.bath:v.route;via[3]=v.via+(bath?' → Secret Lagoon':'');d[3][0]=v.title;tips[3]=v.tip;cover[3]=v.cover
 $('title3').textContent=v.title;$('tip3').textContent=v.tip;$('cover3').src='images/'+v.cover+'.jpg'
 $('variants').innerHTML='<strong>Was wollt ihr an diesem Tag machen?</strong><div>'+variants.map((x,k)=>{
  const price=trip.days[3].stops.filter(s=>x.ids.includes(s.id)&&!optional.includes(s.id)).reduce((n,s)=>n+s.price,0)
  return '<button aria-pressed="'+(x===v)+'" onclick="chooseVariant('+k+')"><b>'+(x===v?'✓ ':'')+x.name+'</b><span>'+x.info+' · '+(price?money(price):'nur Benzin')+'</span><small>'+x.note+'</small></button>'
 }).join('')+'</div>'
}
function chooseVariant(k){
 const v=variants[k],day=trip.days[3]
 trip.plan4=v.key;day.time=v.time
 for(const s of day.stops)if(s.id!==undefined)s.off=!v.ids.includes(s.id)||optional.includes(s.id)
 applyVariant();render();changed()
 if(window.redrawRoad)window.redrawRoad()
}
function active(day){return day.stops.filter(x=>!x.off)}
function update(){
 applyVariant();drawTimeline();drawChoices()
 listPlaces()
 let rooms=0,extras=0
 const report=trip.days.map((day,i)=>{
 rooms+=day.cost
 const cost=active(day).reduce((sum,x)=>sum+x.price,0)
 extras+=cost
 $('stay'+i).textContent=i===9?'Icelandair FI570':day.hotel===noHotel?'Nachtflug · kein Hotel':day.hotel
 $('duration'+i).textContent=day.time
 $('amount'+i).textContent=day.cost+cost?money(day.cost+cost)+' · Hotel und Aktivitäten':''
 $('sum'+i).textContent=money(day.cost+cost)+' · Unterkunft und Aktivitäten'
 const r=routes[i]
 const start=i?trip.days[i-1].hotel:h[0][0]
 const label=r?r.km+' km · '+Math.floor(r.min/60)+' h '+String(r.min%60).padStart(2,'0')+' min reine Fahrt':i===1?'Zu Fuss · das Auto bleibt bei der Unterkunft':i===3?'Kein Mietwagen · ca. 3½ h Bus':'FI570 · 01:05 bis 06:50 Uhr'
 $('route'+i).innerHTML='<strong>'+(i===9?'Keflavík → Zürich':safe(start)+' → '+safe(day.hotel))+'</strong><small>'+label+(r?' · Ausgangsroute':'')+'</small><div class="navlinks">'+route(i)+(i<9?' <button onclick="showRoadDay('+i+')">Strassenkarte ↓</button>':'')+'</div>'
 if(i<9&&day.hotel!==noHotel&&$('hotel'+i).dataset.name!==day.hotel){$('hotel'+i).innerHTML=hotelPreview(i);$('hotel'+i).dataset.name=day.hotel}
 return ['Tag '+(i+1)+' · '+d[i][0]+' · '+day.time,day.stops.filter(x=>!hiddenStop(i,x)).map(x=>(x.off?'Gestrichen: ':'')+x.name+' ('+money(x.price)+')').join(' / '),day.hotel+' '+money(day.cost),day.note].join('\n')
 })
 const total=rooms+extras+trip.base.reduce((x,y)=>x+y,0)
 $('total').textContent=money(total)
 $('each').textContent=money(total/2)
 $('distance').textContent=routes.reduce((n,r)=>n+(r?.km||0),0).toLocaleString('de-CH')+' km'
 if(window.refreshRoadLinks)window.refreshRoadLinks()
 $('breakdown').textContent='Unterkünfte '+money(rooms)+' · Stopps und Bus '+money(extras)+' · Gesamt '+money(total)+' · pro Person '+money(total/2)
 $('plan').value=['Bitte prüfe Route, Fahrzeiten, Hotel- und Flugpreise für zwei Erwachsene, 21.07.–30.07.2027. Icelandair FI569 ab Zürich 14:00 Uhr, Landung in Keflavík 16:00 Uhr, Hertz RAV4, selbstständige Ausflüge bevorzugt, Mietwagenrückgabe 29.07. gegen 21:30 Uhr, Rückflug FI570 am 30.07. um 01:05 Uhr, erste zwei Nächte Reykjavík, moderne Unterkünfte, vegane und laktosefreie Küche, guter Kaffee. Berücksichtige die Tageskommentare und berechne die Gesamtkosten neu.',...report,labels.map((x,i)=>x+' '+money(trip.base[i])).join(', '),$('breakdown').textContent].join('\n\n')

}
function gm(label,url){
 return '<a target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>'
}
function mapsURL(pts,mode='driving'){
 return 'https://www.google.com/maps/dir/?api=1&travelmode='+mode+'&origin='+pts[0]+'&destination='+pts.at(-1)+(pts.length>2?'&waypoints='+pts.slice(1,-1).join('%7C'):'')
}
function route(i,short=false){
 if(i===9)return gm('Google Maps · Terminal','https://www.google.com/maps/search/?api=1&query=Keflavik%20Airport%20Terminal')
 if(i===3&&variant().key!=='trex'){
 const v=variant(),on=active(trip.days[3]).map(x=>x.id)
 const p=[trip.days[2].hotel,...v.maps.filter(x=>on.includes(x[0])).map(x=>x[1]),trip.days[3].hotel].map(mapsPlace),links=[]
 for(let j=0;j<p.length-1;j+=4)links.push(gm('Google Maps'+(p.length>5?' · Teil '+(links.length+1):''),mapsURL(p.slice(j,j+5))))
 return [...links,...(short?[]:v.links.map(x=>gm(...x)))].join(' ')
 }
 if(i===3){
 const bus=gm('Google Maps · Busziel','https://www.google.com/maps/search/?api=1&query=Landmannalaugar%20Iceland')
 return short?bus:bus+' '+gm('Landhotel · Einstieg','https://www.google.com/maps/search/?api=1&query=Landhotel%20Hella%20Iceland')+' '+gm('TREX · Fahrplan','https://trex.is/tour/landmannalaugar/')
 }
 if(i===1){
 const foot=[trip.days[0].hotel,...active(trip.days[1]).filter(x=>[60,79,77,61,69].includes(x.id)).map(x=>({69:'Old Harbour Reykjavik',77:'Sun Voyager',79:'Rainbow Street Reykjavik',61:'Harpa Concert Hall'}[x.id]||x.name))].map(mapsPlace)
 const parts=[]
 for(let j=0;j<foot.length-1;j+=4)parts.push(gm('Google Maps · Rundgang'+(foot.length>5?' '+(parts.length+1):''),mapsURL(foot.slice(j,j+5),'walking')))
 return parts.join(' ')
 }
 const stops=active(trip.days[i]).filter(x=>![60,61,63,7,68].includes(x.id)).map(x=>({21:'Solheimajokull Parking',69:'Old Harbour Reykjavik',55:'Reynisfjara Beach Parking',31:'Dyrholaey Viewpoint Parking',26:'Seljalandsfoss Parking',39:'Skogafoss Parking',41:'Geysir Parking',43:'Gullfoss Parking',28:'Fjallsarlon Glacier Parking',52:'Diamond Beach Iceland Parking',70:'Kerid Crater Parking',71:'Skogar Museum',72:'Solheimasandur Plane Wreck Parking',73:'63.74593,-18.16107',74:'Viking Cafe Stokksnes',75:'Bridge Between Continents',76:'Gunnuhver',65:'Katlatrack Vik',66:'Reykjadalur Hot Spring Thermal River Parking',17:'Skogar Museum',57:'Skaftafell Visitor Centre',44:'Thingvellir P1',30:'Fjadrargljufur Parking',53:'Jokulsarlon Main Parking'}[x.id]||x.name))
 const pts=[i?trip.days[i-1].hotel:h[0][0],...stops,trip.days[i].hotel].filter((p,k,l)=>p!==l[k-1]).map(mapsPlace)
 let links=[]
 for(let j=0;j<pts.length-1;j+=4){
 const q=pts.slice(j,j+5)
 links.push(gm('Google Maps'+(pts.length>5?' · Teil '+(links.length+1):''),mapsURL(q)))
 }
 if(!short){
 const walk=active(trip.days[i]).filter(x=>[60,61,63,7].includes(x.id))
 if(walk.length){
 const from=i===0?trip.days[0].hotel:i===4?'Seljalandsfoss Parking':'Skaftafell Visitor Centre'
 links.push(gm('Fussweg',mapsURL([from,...walk.map(x=>x.name)].map(mapsPlace),'walking')))
 }
 if(i===5&&active(trip.days[i]).some(x=>x.id===68))links.push(gm('Gletschertour · Treffpunkt prüfen',media[68][1]))
 }
 if(i===8)links.push(gm('Hertz · Rückgabe','https://www.google.com/maps/search/?api=1&query=Hertz+Return+Station+Keflavik+International+Airport'))
 return links.join(' ')
}
function price(v,path){return '<input aria-label="Kosten in CHF" class="price" type="number" min="0" max="999999" step="0.01" data-path="'+path+'" value="'+v+'">'}
function card(i){
 const day=trip.days[i], [title,file,author,license]=photos[cover[i]]||[],p='days.'+i+'.'
 return `<div class="pad">${title?`<small>Titelbild: ${title} · <a href="https://commons.wikimedia.org/wiki/File:${file}" target="_blank">${author}</a> · <a href="https://creativecommons.org/licenses/${license}/">CC ${license.toUpperCase()}</a> · Ausschnitt</small>`:''}
 <label class="row">Fahrzeit (Schätzung)<input style="width:145px" data-path="${p}time" value="${safe(day.time)}"></label>
 <strong>Stopps · CHF für zwei</strong>
 ${day.stops.map((x,j)=>hiddenStop(i,x)?'':`<div class="row stop"><span class="${x.off?'cut':''}">${placePreview(x.name,x.id)}</span>${x.off?money(x.price):price(x.price,p+'stops.'+j+'.price')}<button onclick="toggleStop(${i},${j})">${x.off?'Einplanen':'Streichen'}</button></div>`).join('')}
 <form class="row" onsubmit="addStop(event,${i})"><input required maxlength="140" aria-label="Neuer Stopp" placeholder="Ort oder Aktivität"><button>+ Hinzufügen</button></form>
 ${i===8&&day.hotel===noHotel?'<p>Keine Unterkunft nötig. Der Flug startet um 01:05 Uhr.</p>':i<9?`<div id="hotel${i}"></div><label>Unterkunft und Preis pro Nacht in CHF</label><div class="row"><input aria-label="Hotel" value="${safe(day.hotel)}" data-path="${p}hotel">${price(day.cost,p+'cost')}</div>`:'Rückflug ab Keflavík'}
 <label>Gemeinsame Notizen · Tag ${i+1}<textarea rows="3" placeholder="Name und Kommentar …" data-path="${p}note">${safe(day.note)}</textarea></label><strong id="sum${i}"></strong></div>`
}

function selectHotel(start,count,idx,cost){
 for(let j=start;j<start+count;j++){trip.days[j].hotel=h[idx][0];trip.days[j].cost=cost}
 render();changed()
 if(window.redrawRoad)window.redrawRoad()
}
function compare(){
 const codes={8:9469184,1:74431957,9:4849923,2:4346325,10:9154340,3:2917498,12:2331978,13:2671439,14:2725652}
 const date=j=>new Date(Date.UTC(2027,6,21+j)).toISOString().slice(0,10)
 $('comparison').innerHTML=[[0,2,[8,14,12,13]],[2,2,[1,9]],[4,1,[2,10]],[5,2,[3]],[7,1,[8,14,12,13,9]]].map(([i,n,opts])=>{
 const fmt=j=>date(j).slice(5).split('-').reverse().join('.')
 return '<h3>'+fmt(i)+' – '+fmt(i+n)+' · '+n+(n===1?' Nacht':' Nächte')+'</h3>'+opts.map(k=>{
 const cost=altHotelPrices[k]||d.find(x=>x[4]===k)[5],code=codes[k]
 const url='https://www.booking.com/searchresults.html?ss='+encodeURIComponent(h[k][0]+', Iceland')+'&checkin='+date(i)+'&checkout='+date(i+n)+'&group_adults=2&group_children=0&no_rooms=1&selected_currency=CHF'
 return '<div class="box">'+hotelBox(k)+(hotelNotes[k]?'<p>'+hotelNotes[k]+'</p>':'')+'<a target="_blank" href="https://www.vio.com/Hotel/'+code+'/en">Ø Juli auf Vio</a> · '+money(cost)+' / Nacht · '+money(cost*n)+' gesamt<br><a target="_blank" href="'+url+'">Preis für unsere Daten prüfen ↗</a> <button onclick="selectHotel('+[i,n,k,cost].join(',')+')">Übernehmen</button></div>'
 }).join('')+bnbSort(bnbs.filter(x=>x.stay[0]===i)).map(x=>'<div class="box bnb">'+hotelBox(x.idx)+(x.wish?'<span class="fav wish">Eure Wunschliste</span>':'')+'<span class="fav">🏆 Gäste-Favorit · ★ '+x.rating+' ('+x.reviews+')</span>'+(bnbTop.includes(x)?'<span class="fav tip">Unsere Empfehlung</span>':'')+'<p>'+x.text+'<br>📍 '+x.way+'</p>'+(x.busy?'<b>✕ '+x.busy+'</b><br>Preis an freien Tagen: '+money(x.price)+' für '+n+(n===1?' Nacht':' Nächte'):'<b>'+money(x.price)+' gesamt</b> · '+money(x.night)+' / Nacht <button onclick="selectHotel('+[i,n,x.idx,x.night].join(',')+')">Übernehmen</button>')+'</div>').join('')
 }).join('')
}
function selectAll(airbnb){
 for(const x of bnbTop)for(let j=x.stay[0];j<x.stay[0]+x.stay[1];j++)Object.assign(trip.days[j],airbnb?{hotel:x.name,cost:x.night}:{hotel:h[d[j][4]][0],cost:d[j][5]})
 render();changed()
 if(window.redrawRoad)window.redrawRoad()
}
function staySums(){
 const bnb=bnbTop.reduce((n,x)=>n+x.price,0),hotels=d.slice(0,8).reduce((n,x)=>n+x[5],0)
 $('staySums').innerHTML='<button class="primary" onclick="selectAll(true)">Alle Airbnb-Empfehlungen übernehmen · '+money(bnb)+'</button> <button onclick="selectAll(false)">Alle Hotels · '+money(hotels)+'</button>'
}
staySums()
function hotelBox(k){return placePreview(h[k][0],hotelImages[k],true)}
compare()
function render(){
 const opened=new Set([...document.querySelectorAll('#days details[open]')].map(x=>x.id))
 $('days').innerHTML=trip.days.map((_,i)=>`<section class="trip-day" id="tag${i+1}">
 <div class="dayhead"><img loading="lazy" src="${cover[i]===null?media[76][0]:'images/'+cover[i]+'.jpg'}" alt="" id="cover${i}"><div><span class="when">Tag ${i+1} · ${['Mi','Do','Fr','Sa','So','Mo','Di','Mi','Do','Fr'][i]}, ${dayLabel(i)}</span><h3 id="title${i}">${d[i][0]}</h3><p class="facts"><span id="duration${i}"></span><span id="stay${i}"></span><span id="amount${i}"></span></p></div></div>
 <div id="route${i}" class="routebox"></div>${i===3?'<div id="variants"></div>':''}<p class="tip" id="tip${i}">${tips[i]}</p>
 <ol id="list${i}"></ol><div class="options" id="options${i}"></div><p class="noted" id="noted${i}"></p>
 <details class="day" id="day${i}" ${opened.has('day'+i)?'open':''}><summary>Tag ${i+1} bearbeiten · Stopps, Preise${i<8?', Hotel':''} und Notizen</summary><article id="body${i}">${card(i)}</article></details></section>`).join('')
 $('expenses').innerHTML=labels.map((s,i)=>'<label class="row">'+s+price(trip.base[i],'base.'+i)+'</label>').join('')
 update()
 if(window.watchDays)watchDays()
}
function toggleStop(i,j){let x=trip.days[i].stops[j];x.off=!x.off;if(!x.off){clash(trip.days[i],x.id)}if(i===3)applyVariant();$('body'+i).innerHTML=card(i);changed();if(i===3&&window.redrawRoad)window.redrawRoad()}
function addStop(ev,i){ev.preventDefault();let name=ev.target.elements[0].value.trim();if(!name)return;trip.days[i].stops.push({name,off:false,price:0});$('body'+i).innerHTML=card(i);changed()}
document.addEventListener('input',e=>{
 const el=e.target;if(!el.dataset.path)return
 let parts=el.dataset.path.split('.'),prop=parts.pop(),obj=parts.reduce((v,k)=>v[k],trip)
 obj[prop]=el.type==='number'?Math.max(0,Math.min(999999,Number(el.value)||0)):el.value
 changed()
})
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{const panel=$(a.hash.slice(1));if(panel.closest('#own'))showComparison(false);if(panel.tagName==='DETAILS')panel.open=true})

$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('plan').value);$('result').textContent='Kopiert.'}catch{$('plan').select();$('result').textContent='Bitte markierten Text kopieren.'}}
$('download').onclick=()=>{let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([$('plan').value],{type:'text/plain;charset=utf-8'}));link.download='Island-Plan.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)}
function valid(t){
 const cost=n=>Number.isFinite(n)&&n>=0&&n<=999999
 const str=v=>typeof v==='string'&&v.length<=60000
 return Array.isArray(t?.base)&&t.base.length===4&&t.base.every(cost)&&Array.isArray(t.days)&&t.days.length===10&&t.days.every((x,i)=>x&&str(x.time)&&str(x.note)&&str(x.hotel)&&cost(x.cost)&&Array.isArray(x.stops)&&x.stops.length<=150&&x.stops.every(y=>y&&str(y.name)&&cost(y.price)&&typeof y.off==='boolean'&&(y.id===undefined||Number.isInteger(y.id)&&y.id<a.length&&!!a[y.id])))
}
async function encode(t){
 if(!valid(t))throw Error()
 const bytes=new Uint8Array(await new Response(new Blob([JSON.stringify(t)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer())
 if(bytes.length>20000)throw Error()
 return btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
async function decode(v){
 if(v.length>27000)throw Error()
 const data=Uint8Array.from(atob(v.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
 const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip')).getReader()
 const parts=[]
 let n=0
 while(true){
 const {done,value}=await reader.read()
 if(done)break
 if((n+=value.length)>250000){await reader.cancel();throw Error()}
 parts.push(value)
 }
 const t=JSON.parse(await new Blob(parts).text())
 if(!valid(t))throw Error()
 return t
}
$('sharePlan').onclick=async()=>{
 const status=$('shareStatus'),box=$('linkText'); $('messages').scrollIntoView()
 try{
 const url=location.href.split('#')[0]+'#plan='+await encode(trip)
 box.hidden=false;box.value=url
 try{await navigator.clipboard.writeText(url);status.textContent='Link mit allen Änderungen und Notizen kopiert.'}
 catch{box.select();status.textContent='Bitte den markierten Link kopieren.'}
 }catch{status.textContent='Link konnte nicht erstellt werden. Nutze einen aktuellen Browser oder speichere den Plan als TXT.'}
}
const freshPlan=JSON.stringify(trip)
// Ältere Pläne auf die Reise vom 21. bis 30. Juli mit zwei Tagen in Reykjavík übertragen.
function arrivalPlan(t){
 // Alte Richtpreise (August, USD-Kurs 0.80) durch die Juli-Preise ersetzen, eigene Preise bleiben.
 const old={'Sand Hotel Reykjavík':[500,410],'Landhotel Hella':[310,340],'Hótel Kría':[450,540],'Fosshotel Glacier Lagoon':[510,610],'Hotel South Coast Selfoss':[255,280],'Hotel Katla by Keahotels':[520,550]}
 for(const day of t.days)if(old[day.hotel]?.[0]===day.cost)day.cost=old[day.hotel][1]
 if(t.city){
  const fresh=JSON.parse(freshPlan)
  const renew=(i,keep={})=>{const old=t.days[i];t.days[i]={...fresh.days[i],...keep,note:old.note,stops:[...fresh.days[i].stops,...old.stops.filter(x=>x.id===undefined)]}}
  if(!t.lastReykjavik){renew(7);renew(8);t.lastReykjavik=true}
  if(!variants.some(x=>x.key===t.plan4)){renew(3,{hotel:t.days[3].hotel,cost:t.days[3].cost});t.plan4=fresh.plan4}
  return t
 }
 const plan=JSON.parse(freshPlan)
 plan.base=t.base.map((x,i)=>i===0&&x===858||i===2&&x===230?plan.base[i]:x)
 const moved=[0,2,3,4,5,5,6,7,8,9]
 t.days.forEach((day,i)=>{
  const target=plan.days[moved[i]]
  if(day.note)target.note+=(target.note?'\n':'')+day.note
  target.stops.push(...day.stops.filter(x=>x.id===undefined))
  if([2,3,5,6].includes(i)&&day.hotel!==noHotel)Object.assign(target,{hotel:day.hotel,cost:day.cost})
 })
 Object.assign(plan.days[0],{hotel:t.days[0].hotel,cost:t.days[0].cost})
 Object.assign(plan.days[1],{hotel:t.days[0].hotel,cost:t.days[0].cost})
 plan.days[2].hotel=plan.days[3].hotel;plan.days[2].cost=plan.days[3].cost
 for(const day of plan.days)for(const stop of day.stops){
  const before=t.days.flatMap(x=>x.stops).find(x=>x.id===stop.id&&x.id!==undefined)
  if(before)stop.price=before.price
 }
 return plan
}
async function openPlan(){
 let local=trip
 try{const saved=JSON.parse(localStorage.getItem(key));if(valid(saved))local=arrivalPlan(saved)}catch{}
 trip=local
 $('incoming').hidden=true
 $('warning').textContent=''
 $('linkText').hidden=true
 $('shareStatus').textContent=''
 if(location.hash.startsWith('#plan=')){
 try{
 trip=arrivalPlan(await decode(location.hash.slice(6)))
 $('incoming').hidden=false
 $('discard').onclick=()=>{trip=local;$('incoming').hidden=true;render()}
 $('accept').onclick=()=>{changed();$('shareStatus').textContent='Plan übernommen.'}
 }catch{$('warning').textContent='Der Link ist unvollständig oder ungültig. Du siehst deinen lokalen Plan.'}
 history.replaceState(null,'',location.href.split('#')[0])
 }
 render()
}
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#plan='))openPlan()})
openPlan()

if(location.hash==='#places') $('places').open=true
$('pick').innerHTML='<a href="#start">Start</a>'+d.map((_,i)=>'<a href="#tag'+(i+1)+'">Tag '+(i+1)+'</a>').join('')+'<a href="#ende">Ende</a>'
if(/^#(tag\d+|start|ende)$/.test(location.hash))$(location.hash.slice(1))?.scrollIntoView()
var seen=new IntersectionObserver(list=>{
 for(const x of list)if(x.isIntersecting)for(const link of $('pick').children){
  const current=link.hash==='#'+x.target.id
  link.toggleAttribute('aria-current',current)
  if(current)$('pick').scrollTo({left:link.offsetLeft-$('pick').offsetWidth/2,behavior:'smooth'})
 }
},{rootMargin:'-25% 0px -70% 0px'})
function watchDays(){if(!seen)return;seen.disconnect();for(const el of document.querySelectorAll('#timeline>section,#days>section'))seen.observe(el)}
watchDays()
