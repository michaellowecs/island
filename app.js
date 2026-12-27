const tips=[
'Landung in Keflavík gegen 16 Uhr Ortszeit. Für Gepäck und Mietwagenübernahme 60–90 Minuten einplanen. Direkt zum Sand Hotel in Reykjavík, Ankunft etwa 18–18.30 Uhr. Nach dem Einchecken Abendessen und je nach Zeit ein Spaziergang zur Hallgrímskirkja und zur Harpa. Die Blue Lagoon bleibt optional.',
'In Þingvellir etwa 90 Minuten für die Felsspalte und den Weg zum Öxarárfoss reservieren. Beim Strokkur sind 30–45 Minuten für mehrere Ausbrüche schön. Am Gullfoss führen zwei Aussichtsebenen an die Schlucht. Auf dem Weg zum Hotel den Vulkankrater Kerið auf dem Rand umrunden und zum See hinuntergehen, etwa 45 Minuten.',
'Ab Landhotel mit dem Hochlandbus. Vor Ort für die Runde durch das Lavafeld Laugahraun etwa zwei Stunden rechnen. Badesachen, Handtuch und Lunch mitnehmen. Die Rückfahrt bestimmt das Zeitfenster für längere Wanderungen. Den Fahrplan für 2027 vor der Buchung prüfen.',
'Seljalandsfoss und Gljúfrabúi lassen sich vom gleichen Parkplatz aus in rund einer Stunde verbinden. Am Skógafoss lohnt sich die Treppe für den Blick von oben. Im Freilichtmuseum Skógar rund eine Stunde für die Torfhäuser einplanen. Danach vom Museum etwa 45–60 Minuten für den Hin- und Rückweg zum Kvernufoss.',
'Vom Parkplatz am Sólheimajökull zum Aussichtspunkt gehen und auf dem markierten Weg bleiben. Anschliessend Dyrhólaey und Reynisfjara. Strandwarnungen beachten. Optional zum Flugzeugwrack auf dem Sólheimasandur wandern, 7–8 km hin und zurück ohne Schatten oder Windschutz. Die Eishöhle ist nur als geführte Alternative vorgesehen.',
'Unterwegs ein kurzer Halt am moosbedeckten Lavafeld Eldhraun. Das Moos nicht betreten. Am Canyon eine Stunde einplanen. Ab Skaftafell auf dem Wanderweg zum Svartifoss und zurück. Bei gutem Wetter anschliessend den 4,1 km langen Gletscherlehrpfad S1 gehen. Auf den Wegen bleiben und das Eis nicht selbst betreten.',
'Am Morgen Fjallsárlón, Jökulsárlón und Diamond Beach besuchen. Der Strand liegt auf der Meerseite der Brücke. Danach über Höfn zum Vestrahorn, dort 1½ Stunden für Dünen und Strand. Zufahrt und Eintritt beim Viking Café. Bei tiefen Wolken Vestrahorn streichen: Das spart rund 2 h 20 min Fahrt und lässt Zeit für eine Bootsfahrt auf der Lagune.',
'Puffertag für Wetter und verpasste Stopps. Über Vík zurück bis Selfoss. Bei gutem Wetter kann die Wanderung im Reykjadalur auf heute vorgezogen werden, um morgen mehr Zeit am Hafen zu haben.',
'Am frühen Morgen zum warmen Fluss im Reykjadalur wandern. Mittagessen und Bummel am alten Hafen von Reykjavík. Am Nachmittag auf die Halbinsel Reykjanes zu den Dampfquellen Gunnuhver und zur Brücke zwischen den Kontinenten. Danach volltanken und am Aurora Hotel parken. Wegen der Vulkanaktivität die Zugänglichkeit kurz vorher auf safetravel.is prüfen.',
'Rückflug um 07:20 Uhr. Hertz KEF bietet eine Schlüsselbox ausserhalb der Öffnungszeiten. Rückgabeort und Weg zum Terminal bei Abholung bestätigen. Für eine längere Anfahrt früher starten.'
]
const $=id=>document.getElementById(id)
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=x=>'CHF '+x.toLocaleString('de-CH',{maximumFractionDigits:2})
const labels=['Flüge','Hertz Toyota RAV4 · gesamte Reise','Treibstoff, Parken und Gebühren','Verpflegung']
const key='island-blog-27-v3'
const stopPrices={27:370,64:200,65:400,66:10,67:180,68:300,62:190,70:9,71:37,74:15}
let trip={video:true,solo:true,early:true,arrival16:true,base:[858,1000,270,1100],days:d.map(([title,time,b,ids,e,c],i)=>({hotel:h[e][0],cost:c,note:'',time,stops:ids.map(id=>({name:a[id][0],id,off:[65,68,67,62,64,72].includes(id),price:stopPrices[id]||0}))}))}

function changed(){ $("incoming").hidden=true;
 $('shareStatus').textContent=''
 $('linkText').hidden=true
 try{localStorage.setItem(key,JSON.stringify(trip))}catch{$('warning').textContent='Speichern im Browser nicht möglich. Bitte Link sichern.'}
 update()
}
function active(day){return day.stops.filter(x=>!x.off)}
function update(){
 drawTimeline();drawChoices()
 listPlaces()
 let rooms=0,extras=0
 const report=trip.days.map((day,i)=>{
 rooms+=day.cost
 const cost=active(day).reduce((sum,x)=>sum+x.price,0)
 extras+=cost
 $('stay'+i).textContent=i===9?'Rückflug nach Zürich':day.hotel
 $('duration'+i).textContent=day.time
 $('amount'+i).textContent=day.cost+cost?money(day.cost+cost)+' · Hotel und Aktivitäten':''
 $('sum'+i).textContent=money(day.cost+cost)+' · Unterkunft und Aktivitäten'
 const r=routes[i]
 const start=i?trip.days[i-1].hotel:h[0][0]
 const label=r?r.km+' km · '+Math.floor(r.min/60)+' h '+String(r.min%60).padStart(2,'0')+' min reine Fahrt':i===9?'Hertz KEF · 04:00 Uhr':'Kein Mietwagen · ca. 3½ h Bus'
 $('route'+i).innerHTML='<strong>'+(i===9?'Hertz KEF → Terminal → Zürich':safe(start)+' → '+safe(day.hotel))+'</strong><small>'+label+(r?' · Ausgangsroute':'')+'</small><div class="navlinks">'+route(i)+(i<9?' <button onclick="showRoadDay('+i+')">Strassenkarte ↓</button>':'')+'</div>'
 if(i<9&&$('hotel'+i).dataset.name!==day.hotel){$('hotel'+i).innerHTML=hotelPreview(i);$('hotel'+i).dataset.name=day.hotel}
 return ['Tag '+(i+1)+' · '+d[i][0]+' · '+day.time,day.stops.map(x=>(x.off?'Gestrichen: ':'')+x.name+' ('+money(x.price)+')').join(' / '),day.hotel+' '+money(day.cost),day.note].join('\n')
 })
 const total=rooms+extras+trip.base.reduce((x,y)=>x+y,0)
 $('total').textContent=money(total)
 $('each').textContent=money(total/2)
 $('distance').textContent=routes.reduce((n,r)=>n+(r?.km||0),0).toLocaleString('de-CH')+' km'
 if(window.refreshRoadLinks)window.refreshRoadLinks()
 $('breakdown').textContent='Hotels '+money(rooms)+' · Stopps und Bus '+money(extras)+' · Gesamt '+money(total)+' · pro Person '+money(total/2)
 $('plan').value=['Bitte prüfe Route, Fahrzeiten, Hotel- und Flugpreise für zwei Erwachsene, 28.07.–06.08.2027. Direkt ab Zürich nach Keflavík, Landung ca. 16 Uhr Ortszeit, Hertz RAV4, selbstständige Ausflüge bevorzugt, Mietwagenrückgabe 06.08. gegen 04:00 Uhr, Rückflug um 07:20 Uhr, erste Nacht Reykjavík, moderne Unterkünfte. Berücksichtige die Tageskommentare und berechne die Gesamtkosten neu.',...report,labels.map((x,i)=>x+' '+money(trip.base[i])).join(', '),$('breakdown').textContent].join('\n\n')

}
function gm(label,url){
 return '<a target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>'
}
function mapsURL(pts,mode='driving'){
 return 'https://www.google.com/maps/dir/?api=1&travelmode='+mode+'&origin='+pts[0]+'&destination='+pts.at(-1)+(pts.length>2?'&waypoints='+pts.slice(1,-1).join('%7C'):'')
}
function route(i,short=false){
 if(i===9)return gm('Hertz · Rückgabe','https://www.google.com/maps/search/?api=1&query=Hertz+Return+Station+Keflavik+International+Airport')+(short?'':' '+gm('Google Maps · Terminal','https://www.google.com/maps/search/?api=1&query=Keflavik%20Airport%20Terminal'))
 if(i===2){
 const bus=gm('Google Maps · Busziel','https://www.google.com/maps/search/?api=1&query=Landmannalaugar%20Iceland')
 return short?bus:bus+' '+gm('Landhotel · Einstieg','https://www.google.com/maps/search/?api=1&query=Landhotel%20Hella%20Iceland')+' '+gm('TREX · Fahrplan','https://trex.is/tour/landmannalaugar/')
 }
 const stops=active(trip.days[i]).filter(x=>![60,61,63,7,68].includes(x.id)).map(x=>({21:'Solheimajokull Parking',69:'Old Harbour Reykjavik',55:'Reynisfjara Beach Parking',31:'Dyrholaey Viewpoint Parking',26:'Seljalandsfoss Parking',39:'Skogafoss Parking',41:'Geysir Parking',43:'Gullfoss Parking',28:'Fjallsarlon Glacier Parking',52:'Diamond Beach Iceland Parking',70:'Kerid Crater Parking',71:'Skogar Museum',72:'Solheimasandur Plane Wreck Parking',73:'63.74593,-18.16107',74:'Viking Cafe Stokksnes',75:'Bridge Between Continents',76:'Gunnuhver',65:'Katlatrack Vik',66:'Reykjadalur Hot Spring Thermal River Parking',17:'Skogar Museum',57:'Skaftafell Visitor Centre',44:'Thingvellir P1',30:'Fjadrargljufur Parking',53:'Jokulsarlon Main Parking'}[x.id]||x.name))
 const pts=[i?trip.days[i-1].hotel:h[0][0],...stops,trip.days[i].hotel].filter((p,k,l)=>p!==l[k-1]).map(p=>encodeURIComponent(/^\d/.test(p)?p:p+', Iceland'))
 let links=[]
 for(let j=0;j<pts.length-1;j+=4){
 const q=pts.slice(j,j+5)
 links.push(gm('Google Maps'+(pts.length>5?' · Teil '+(links.length+1):''),mapsURL(q)))
 }
 if(!short){
 const walk=active(trip.days[i]).filter(x=>[60,61,63,7].includes(x.id))
 if(walk.length){
 const from=i===0?trip.days[0].hotel:i===3?'Seljalandsfoss Parking':'Skaftafell Visitor Centre'
 links.push(gm('Fussweg',mapsURL([from,...walk.map(x=>x.name)].map(x=>encodeURIComponent(x+', Iceland')),'walking')))
 }
 if(i===5&&active(trip.days[i]).some(x=>x.id===68))links.push(gm('Gletschertour · Treffpunkt prüfen',media[68][1]))
 }
 return links.join(' ')
}
function price(v,path){return '<input aria-label="Kosten in CHF" class="price" type="number" min="0" max="999999" step="0.01" data-path="'+path+'" value="'+v+'">'}
function card(i){
 const day=trip.days[i], [title,file,author,license]=photos[i],p='days.'+i+'.'
 return `<div class="pad"><small>Titelbild: ${title} · <a href="https://commons.wikimedia.org/wiki/File:${file}" target="_blank">${author}</a> · <a href="https://creativecommons.org/licenses/${license}/">CC ${license.toUpperCase()}</a> · Ausschnitt</small>
 <label class="row">Fahrzeit (Schätzung)<input style="width:145px" data-path="${p}time" value="${safe(day.time)}"></label>
 <strong>Stopps · CHF für zwei</strong>
 ${day.stops.map((x,j)=>`<div class="row stop"><span class="${x.off?'cut':''}">${placePreview(x.name,x.id)}</span>${x.off?money(x.price):price(x.price,p+'stops.'+j+'.price')}<button onclick="toggleStop(${i},${j})">${x.off?'Einplanen':'Streichen'}</button></div>`).join('')}
 <form class="row" onsubmit="addStop(event,${i})"><input required maxlength="140" aria-label="Neuer Stopp" placeholder="Ort oder Aktivität"><button>+ Hinzufügen</button></form>
 ${i<9?`<div id="hotel${i}"></div><label>Hotel und Zimmerpreis in CHF</label><div class="row"><input aria-label="Hotel" value="${safe(day.hotel)}" data-path="${p}hotel">${price(day.cost,p+'cost')}</div>`:'Rückflug ab Keflavík'}
 <label>Gemeinsame Notizen · Tag ${i+1}<textarea rows="3" placeholder="Name und Kommentar …" data-path="${p}note">${safe(day.note)}</textarea></label><strong id="sum${i}"></strong></div>`
}

function selectHotel(start,count,idx,cost){
 for(let j=start;j<start+count;j++){trip.days[j].hotel=h[idx][0];trip.days[j].cost=cost}
 render();changed()
}
function compare(){
 const prices=[[11,340,428,1856403],[8,500,631,9469184],[1,310,385,74431957],[9,255,318,4849923],[2,450,564,4346325],[10,520,649,9154340],[3,510,634,2917498]]
 const date=j=>new Date(Date.UTC(2027,6,28+j)).toISOString().slice(0,10)
 $('comparison').innerHTML=[[0,1,[8]],[1,2,[1,9]],[3,2,[2,10]],[5,2,[3]],[7,1,[9,1]],[8,1,[11,8]]].map(([i,n,opts])=>{
 const fmt=j=>date(j).slice(5).split('-').reverse().join('.')
 return '<h3>'+fmt(i)+' – '+fmt(i+n)+' · '+n+(n===1?' Nacht':' Nächte')+'</h3>'+opts.map(k=>{
 const [,cost,usd,code]=prices.find(x=>x[0]===k)
 const url='https://www.booking.com/searchresults.html?ss='+encodeURIComponent(h[k][0]+', Iceland')+'&checkin='+date(i)+'&checkout='+date(i+n)+'&group_adults=2&group_children=0&no_rooms=1&selected_currency=CHF'
 return '<div class="box">'+hotelBox(k)+'<a target="_blank" href="https://www.vio.com/Hotel/'+code+'/en">Ø '+(k===3?'Juli':'August')+' USD '+usd+'</a> · '+money(cost)+' / Nacht · '+money(cost*n)+' gesamt<br><a target="_blank" href="'+url+'">Preis für unsere Daten prüfen ↗</a> <button onclick="selectHotel('+[i,n,k,cost].join(',')+')">Übernehmen</button></div>'
 }).join('')
 }).join('')
}
function hotelBox(k){return placePreview(h[k][0],hotelImages[k],true)}
compare()
function render(){
 const opened=new Set([...document.querySelectorAll('#days details[open]')].map(x=>x.id))
 $('days').innerHTML=trip.days.map((_,i)=>`<section class="trip-day" id="tag${i+1}">
 <div class="dayhead"><img loading="lazy" src="images/${i}.jpg" alt=""><div><span class="when">Tag ${i+1} · ${['Mi','Do','Fr','Sa','So','Mo','Di','Mi','Do','Fr'][i]}, ${i<4?28+i+'. Juli':i-3+'. August'}</span><h3>${d[i][0]}</h3><p class="facts"><span id="duration${i}"></span><span id="stay${i}"></span><span id="amount${i}"></span></p></div></div>
 <div id="route${i}" class="routebox"></div><p class="tip">${tips[i]}</p>
 <ol id="list${i}"></ol><div class="options" id="options${i}"></div><p class="noted" id="noted${i}"></p>
 <details class="day" id="day${i}" ${opened.has('day'+i)?'open':''}><summary>Tag ${i+1} bearbeiten · Stopps, Preise${i<9?', Hotel':''} und Notizen</summary><article id="body${i}">${card(i)}</article></details></section>`).join('')
 $('expenses').innerHTML=labels.map((s,i)=>'<label class="row">'+s+price(trip.base[i],'base.'+i)+'</label>').join('')
 update()
 if(window.watchDays)watchDays()
}
function toggleStop(i,j){let x=trip.days[i].stops[j];x.off=!x.off;if(!x.off){const pair=decisions.find(([k,t,a])=>k===i&&[t,a].includes(x.id));if(pair)for(const other of trip.days[i].stops)if(other!==x&&pair.slice(1,3).includes(other.id))other.off=true;clash(trip.days[i],x.id)}$('body'+i).innerHTML=card(i);changed()}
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
 return Array.isArray(t?.base)&&t.base.length===4&&t.base.every(cost)&&Array.isArray(t.days)&&t.days.length===10&&t.days.every((x,i)=>x&&str(x.time)&&str(x.note)&&str(x.hotel)&&cost(x.cost)&&Array.isArray(x.stops)&&x.stops.length<=150&&x.stops.every(y=>y&&str(y.name)&&cost(y.price)&&typeof y.off==='boolean'&&(y.id===undefined||d[i][3].includes(y.id))))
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
function arrivalPlan(t){
 if(!t.arrival16){
  const first=t.days[0]
  if(first.time==='1¼–1½ h'){
   first.time='50–60 min'
   const lagoon=first.stops.find(x=>x.id===64)
   if(lagoon)lagoon.off=true
  }
  t.arrival16=true
 }
 if(!t.early){
  if(t.days[8].hotel===h[8][0]&&t.days[8].cost===500){
    Object.assign(t.days[8],{hotel:h[11][0],cost:340,time:d[8][1]})
    t.days[9].time=d[9][1]
  }
  t.early=true
 }
 if(!t.solo){
  for(const [i,tour,alt] of [[4,65,21],[5,68,7],[8,67,69]]){
   const list=t.days[i].stops
   if(!list.some(s=>s.id===alt))list.splice(1,0,{id:alt,name:a[alt][0],price:0,off:false})
   const paid=list.find(s=>s.id===tour)
   if(paid&&!paid.off){paid.off=true;list.find(s=>s.id===alt).off=false}
  }
  t.solo=true
 }
 if(!t.video){
  const before={"1":"3½–4 h","6":"1–1½ h","8":"2–2½ h"}
  for(const i in before)if(t.days[i].time===before[i])t.days[i].time=d[i][1]
  if(t.base[2]===230)t.base[2]=270
  for(const [i,id] of [[1,70],[3,71],[4,72],[5,73],[6,74],[8,76],[8,75]]){
   const list=t.days[i].stops,ids=d[i][3]
   if(list.some(s=>s.id===id))continue
   const prev=list.findIndex(s=>s.id===ids[ids.indexOf(id)-1])
   const off=id===72||i===8&&list.some(s=>[62,67].includes(s.id)&&!s.off)
   list.splice(prev+1,0,{name:a[id][0],id,off,price:stopPrices[id]||0})
  }
  t.video=true
 }
 if(t.days[9].time==='5 Min. zu Fuss')t.days[9].time=d[9][1]
 return t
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
