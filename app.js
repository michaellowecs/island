const tips=[
'Nach der Landung den Mietwagen übernehmen und im Zentrum parken. Für einen ersten Spaziergang von der Hallgrímskirkja über die Regenbogenstrasse bis zur Glasfassade der Harpa reichen 60–90 Minuten. Bei später Ankunft den Hafen auf Tag 9 verschieben.',
'In Þingvellir etwa 90 Minuten für die Felsspalte und den Weg zum Öxarárfoss reservieren. Beim Strokkur sind 30–45 Minuten für mehrere Ausbrüche schön. Am Gullfoss führen zwei Aussichtsebenen an die Schlucht. Danach über Flúðir zum Hotel.',
'Ab Landhotel mit dem Hochlandbus. Vor Ort für die Runde durch das Lavafeld Laugahraun etwa zwei Stunden rechnen. Badesachen, Handtuch und Lunch mitnehmen. Die Rückfahrt bestimmt das Zeitfenster für längere Wanderungen. Den Fahrplan für 2027 vor der Buchung prüfen.',
'Seljalandsfoss und Gljúfrabúi lassen sich vom gleichen Parkplatz aus in rund einer Stunde verbinden. Am Skógafoss lohnt sich die Treppe für den Blick von oben. Danach vom Museum Skógar etwa 45–60 Minuten für den Hin- und Rückweg zum Kvernufoss einplanen.',
'Vormittags zum Aussichtspunkt am Sólheimajökull laufen. Wer aufs Eis möchte, kann stattdessen eine geführte Tour einplanen. Am Nachmittag die Küste von Dyrhólaey aus anschauen. In Reynisfjara die lokalen Strandwarnungen beachten und Abstand zur Brandung halten.',
'Für die Aussichtspunkte am Fjaðrárgljúfur etwa eine Stunde einplanen. Nach der Fahrt über die Sanderebene startet am Besucherzentrum Skaftafell der Aufstieg zum Svartifoss. Für die Basaltsäulen und den Rückweg etwa zwei Stunden freihalten.',
'Zuerst die kleinere Lagune Fjallsárlón besuchen. Anschliessend für Jökulsárlón und Diamond Beach zwei Stunden reservieren. Der Strand liegt auf der Meerseite der Brücke. Eine Bootstour als bezahltes Extra eintragen. Die zweite Nacht im selben Hotel hält den Nachmittag frei.',
'Heute bleibt Zeit für einen Stopp, den das Wetter auf der Hinfahrt verhindert hat. In Vík Mittag essen und von der Kirche zum Meer schauen. Nachmittags Richtung Hella weiterfahren. Kein zusätzlicher langer Wanderweg eingeplant.',
'Für das Bad in der Sky Lagoon in Kópavogur etwa zwei Stunden plus Umziehen einrechnen. Danach in Reykjavík an der Uferpromenade zur Skulptur Sun Voyager spazieren. Zum letzten Abendessen bietet sich der alte Hafen an.',
'Die Abfahrtszeit ab Reykjavík vom Rückflug aus rückwärts planen. Neben der Fahrt noch Tanken, Mietwagenrückgabe, möglichen Shuttle und die Check-in-Empfehlung der Airline berücksichtigen. Bei frühem Flug das Gepäck am Vorabend packen.'
]
const $=id=>document.getElementById(id)
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=x=>'CHF '+x.toLocaleString('de-CH',{maximumFractionDigits:2})
const labels=['Flüge','Mietwagen inkl. Versicherung','Treibstoff, Parken und Gebühren','Verpflegung']
const key='island-local-27-v2'
let trip={base:[858,1000,230,1100],days:d.map(([title,time,b,ids,e,c],i)=>({hotel:h[e][0],cost:c,note:'',time,stops:ids.map(id=>({name:a[id][0],id,off:false,price:i===2?370:0}))}))}

function changed(){ $("incoming").hidden=true;
 $('shareStatus').textContent='Änderungen mit einem neuen Link weitergeben.'
 $('linkText').hidden=true
 try{localStorage.setItem(key,JSON.stringify(trip))}catch{$('warning').textContent='Speichern im Browser nicht möglich. Bitte Link sichern.'}
 update()
}
function active(day){return day.stops.filter(x=>!x.off)}
function update(){
 let rooms=0,extras=0
 const report=trip.days.map((day,i)=>{
 rooms+=day.cost
 const cost=active(day).reduce((sum,x)=>sum+x.price,0)
 extras+=cost
 $('sum'+i).textContent=money(day.cost+cost)+' · Unterkunft und Aktivitäten'
 $('route'+i).innerHTML=route(i)
 if(i<9&&$('hotel'+i).dataset.name!==day.hotel){$('hotel'+i).innerHTML=hotelPreview(i);$('hotel'+i).dataset.name=day.hotel}
 return ['Tag '+(i+1)+' · '+d[i][0]+' · '+day.time,day.stops.map(x=>(x.off?'Gestrichen: ':'')+x.name+' ('+money(x.price)+')').join(' / '),day.hotel+' '+money(day.cost),day.note].join('\n')
 })
 const total=rooms+extras+trip.base.reduce((x,y)=>x+y,0)
 $('total').textContent=money(total)+' · '+money(total/2)+' p. P.'
 $('breakdown').textContent='Hotels '+money(rooms)+' · Stopps und Bus '+money(extras)+' · Gesamt '+money(total)+' · pro Person '+money(total/2)
 $('plan').value=['Bitte prüfe Route, Fahrzeiten, Hotel- und Flugpreise für zwei Erwachsene, 28.07.–06.08.2027. Direkt ab Zürich nach Keflavík, erste Nacht Reykjavík, moderne Unterkünfte. Berücksichtige die Tageskommentare und berechne die Gesamtkosten neu.',...report,labels.map((x,i)=>x+' '+money(trip.base[i])).join(', '),$('breakdown').textContent].join('\n\n')

}
function route(i){
 if(i===2)return '<a href="https://trex.is/tour/landmannalaugar/" target="_blank">TREX · Hochlandbus prüfen ↗</a>'
 const stops=active(trip.days[i]).filter(x=>![60,61,63,7].includes(x.id)).map(x=>({17:'Skogar Museum',57:'Skaftafell Visitor Centre',44:'Thingvellir P1',30:'Fjadrargljufur Parking',53:'Jokulsarlon Main Parking'}[x.id]||x.name))
 const pts=[i?trip.days[i-1].hotel:h[0][0],...stops,trip.days[i].hotel].map(p=>encodeURIComponent(p+', Iceland'))
 let links=[]
 for(let j=0;j<pts.length-1;j+=4){
 const q=pts.slice(j,j+5)
 links.push('<a target="_blank" href="https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+q[0]+'&destination='+q.at(-1)+'&waypoints='+q.slice(1,-1).join('%7C')+'">Google Maps '+(pts.length>5?links.length+1:'')+' ↗</a>')
 }
 return links.join(' · ')
}
function price(v,path){return '<input aria-label="Kosten in CHF" class="price" type="number" min="0" max="999999" step="0.01" data-path="'+path+'" value="'+v+'">'}
function card(i){
 const day=trip.days[i], [title,file,author,license]=photos[i],p='days.'+i+'.'
 return `<img loading="lazy" src="images/${i}.jpg" alt="${title}"><div class="pad"><small>${title} · <a href="https://commons.wikimedia.org/wiki/File:${file}" target="_blank">${author}</a> · <a href="https://creativecommons.org/licenses/${license}/">CC ${license.toUpperCase()}</a> · Ausschnitt</small>
 <strong>TAG ${i+1}　/　${i<4?28+i+'. JULI':i-3+'. AUGUST'}</strong><h2>${d[i][0]}</h2><p>${tips[i]}</p>
 <label class="row">Fahrzeit (Schätzung)<input style="width:145px" data-path="${p}time" value="${safe(day.time)}"></label>
 <strong>Stopps · CHF für zwei</strong>
 ${day.stops.map((x,j)=>`<div class="row stop"><span class="${x.off?'cut':''}">${placePreview(x.name,x.id)}</span>${x.off?'':price(x.price,p+'stops.'+j+'.price')}<button onclick="toggleStop(${i},${j})">${x.off?'Zurück':'Streichen'}</button></div>`).join('')}
 <form class="row" onsubmit="addStop(event,${i})"><input required maxlength="140" aria-label="Neuer Stopp" placeholder="Ort oder Aktivität"><button>+ Hinzufügen</button></form>
 <p id="route${i}"></p>
 ${i<9?`<div id="hotel${i}"></div><label>Hotel und Zimmerpreis in CHF</label><div class="row"><input aria-label="Hotel" value="${safe(day.hotel)}" data-path="${p}hotel">${price(day.cost,p+'cost')}</div>`:'Rückflug ab Keflavík'}
 <label>Gemeinsame Notizen · Tag ${i+1}<textarea rows="3" placeholder="Name und Kommentar …" data-path="${p}note">${safe(day.note)}</textarea></label><strong id="sum${i}"></strong></div>`
}
function render(){
 $('days').innerHTML=trip.days.map((_,i)=>'<article id="day'+i+'">'+card(i)+'</article>').join('')
 $('expenses').innerHTML=labels.map((s,i)=>'<label class="row">'+s+price(trip.base[i],'base.'+i)+'</label>').join('')
 update()
}
function toggleStop(i,j){let x=trip.days[i].stops[j];x.off=!x.off;$('day'+i).innerHTML=card(i);changed()}
function addStop(ev,i){ev.preventDefault();let name=ev.target.elements[0].value.trim();if(!name)return;trip.days[i].stops.push({name,off:false,price:0});$('day'+i).innerHTML=card(i);changed()}
document.addEventListener('input',e=>{
 const el=e.target;if(!el.dataset.path)return
 let parts=el.dataset.path.split('.'),prop=parts.pop(),obj=parts.reduce((v,k)=>v[k],trip)
 obj[prop]=el.type==='number'?Math.max(0,Math.min(999999,Number(el.value)||0)):el.value
 changed()
})
$('jump').innerHTML=d.map((_,i)=>'<a href="#day'+i+'">Tag '+(i+1)+'</a>').join('')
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
 const status=$('shareStatus'),box=$('linkText')
 try{
 const url=location.href.split('#')[0]+'#plan='+await encode(trip)
 box.hidden=false;box.value=url
 try{await navigator.clipboard.writeText(url);status.textContent='Link kopiert. Jetzt in die Nachricht einfügen.'}
 catch{box.select();status.textContent='Bitte den markierten Link kopieren.'}
 }catch{status.textContent='Link konnte nicht erstellt werden. Nutze einen aktuellen Browser oder speichere den Plan als TXT.'}
}
async function openPlan(){
 let local=trip
 try{const saved=JSON.parse(localStorage.getItem(key));if(valid(saved))local=saved}catch{}
 trip=local
 $('incoming').hidden=true
 $('warning').textContent=''
 $('linkText').hidden=true
 $('shareStatus').textContent=''
 if(location.hash.startsWith('#plan=')){
 try{
 trip=await decode(location.hash.slice(6))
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

