const daysPlan=[
[['16:00','Landung in Keflavík','Gepäck und Hertz RAV4 übernehmen'],['17:15','Abfahrt zum Hotel','Etwa 51 Minuten ohne Zwischenstopp'],['17:40',64,'Optional · danach den Abend nach hinten verschieben'],['18:15','Hotel'],['19:00','Abendessen'],['20:15',60,'Spaziergang'],['20:45',61,'Am Hafen ausklingen lassen']],
[['08:30','Start'],['09:30',44,'Rundweg und Öxarárfoss · 90 Min.'],['12:15','Mittagspause im Geysirgebiet'],['13:00',41,'Geysirgebiet · 45 Min.'],['14:00',43,'Beide Aussichtsebenen · 1 Std.'],['15:15','Weiterfahrt nach Süden'],['16:10',70,'Kraterrand und Seeufer · 45 Min.'],['18:00','Hotel','',s=>s(70)],['16:45','Hotel','',s=>!s(70)]],
[['08:30','Frühstück und Lunch einpacken'],['09:30','TREX ab Landhotel','Fahrplan für 2027 prüfen'],['11:20',27,'Selbstständig durch das Lavafeld Laugahraun'],['13:45','Picknick'],['14:30','Heiße Quelle und Zeit zum Wandern'],['17:30','Zum Bus zurückgehen'],['18:00','Bus nach Hella'],['19:45','Hotel']],
[['08:30','Start'],['09:30',26,'30 Min.'],['10:10',63,'Zu Fuss vom gleichen Parkplatz'],['11:30',39,'Aussichtstreppe · 1 Std.'],['12:30','Mittagspause in Skógar'],['13:30',71,'Freilichtmuseum · 1 Std. · im Sommer 2026 bis 18 Uhr geöffnet'],['14:30',17,'Ab Museum hin und zurück · 60 Min.'],['15:45','Weiter nach Vík'],['16:30','Hotel']],
[['08:30','Start'],['09:00',65,'Geführte Tour · rund 3 Std.'],['09:15',21,'Zu Fuss zum Aussichtspunkt · kein Betreten des Eises'],['10:45',72,'Wanderung ab Parkplatz · 7–8 km · 2½ Std.'],['13:30','Mittagspause nach der Wanderung','',s=>s(72)],['11:45','Mittagspause an der Südküste','',s=>!s(72)],['15:00',31,'Klippen und Aussicht · 1 Std.',s=>s(72)],['14:00',31,'Klippen und Aussicht · 1 Std.',s=>!s(72)],['16:30',55,'Strandwarnungen beachten',s=>s(72)],['15:45',55,'Strandwarnungen beachten',s=>!s(72)],['18:00','Hotel','',s=>s(72)],['17:15','Hotel','',s=>!s(72)]],
[['08:00','Start'],['09:00',73,'Fotostopp am Parkplatz · 20 Min. · Moos nicht betreten'],['09:30',30,'Aussichtspunkte · 1 Std.'],['11:45',57,'Picknick am Besucherzentrum'],['12:30',7,'Wanderung ab Besucherzentrum · 2 Std.'],['13:00',68,'Geführte Tour · 3–4 Std.'],['15:00','Gletscherlehrpfad S1','Optional · 4,1 km ab Besucherzentrum'],['17:45','Hotel']],
[['08:30','Start','',s=>s(74)],['09:00',28,'Lagune · 45 Min.',s=>s(74)],['10:00',53,'Spaziergang am Ufer · 1 Std.',s=>s(74)],['11:10',52,'Strand auf der anderen Seite der Brücke',s=>s(74)],['12:00','Fahrt nach Höfn','Wetter prüfen. Bei tiefen Wolken Vestrahorn unter „Tag 7 bearbeiten“ streichen.',s=>s(74)],['13:15','Mittagessen in Höfn','',s=>s(74)],['14:30',74,'Dünen, Strand und Bergblick · 1½ Std.'],['16:00','Rückfahrt zum Hotel','Gut 1½ Std. ohne Pause',s=>s(74)],['18:00','Hotel','',s=>s(74)],['09:00','Start','',s=>!s(74)],['09:30',28,'Lagune · 1 Std.',s=>!s(74)],['11:00',53,'Zeit für eine Bootsfahrt',s=>!s(74)],['13:00','Mittagspause','',s=>!s(74)],['14:00',52,'Strand auf der anderen Seite der Brücke',s=>!s(74)],['16:00','Hotel','',s=>!s(74)]],
[['09:00','Start'],['10:45','Pause in Kirkjubæjarklaustur'],['12:30',45,'Mittagessen und Aussicht von der Kirche'],['14:00','Weiterfahrt nach Selfoss','Zeit für wetterbedingte Nachholstopps'],['17:00','Hotel']],
[['07:30','Start'],['08:00',66,'Hinweg, Baden und Rückweg · 3 Std.'],['11:15','Weiterfahrt nach Reykjavík'],['12:15','Mittagessen am alten Hafen'],['13:00',69,'Hafen, Altstadt und Uferpromenade auf eigene Faust'],['14:00',67,'Tourvorschlag · 2½–3½ Std.'],['14:00',62,'Alternative zur Bootstour'],['14:30','Fahrt auf die Halbinsel Reykjanes','Zugänglichkeit vorher auf safetravel.is prüfen',s=>s(75)||s(76)],['15:45',76,'Dampfquellen, Küste und Leuchtturm · 45 Min.'],['16:45',75,'Kurzer Rundgang · 30 Min.'],['17:30','Volltanken und am Hotel parken','Rückgabestation und Schlüsselabgabe für morgen prüfen',s=>s(75)||s(76)],['18:15','Hotel','',s=>s(75)||s(76)],['19:00','Abendessen und Gepäck vorbereiten','',s=>s(75)||s(76)],['17:45','Fahrt nach Keflavík','Etwa 1 Std.',s=>!s(75)&&!s(76)],['19:00','Volltanken und am Hotel parken','Rückgabestation und Schlüsselabgabe für morgen prüfen',s=>!s(75)&&!s(76)],['20:00','Hotel','',s=>!s(75)&&!s(76)],['20:30','Abendessen und Gepäck vorbereiten','',s=>!s(75)&&!s(76)]],
[['03:30','Aufstehen und auschecken'],['03:55','Zur Rückgabestation fahren','Nur bei kurzer Anfahrt. Bei externem Depot früher losfahren.'],['04:00','Mietwagen zurückgeben','Hertz KEF · ausserhalb der Öffnungszeiten Schlüsselbox nutzen.'],['04:30','Abflughalle Keflavík','Gepäck abgeben und Sicherheitskontrolle'],['07:20','Rückflug nach Zürich','Abflugzeit · Ortszeit']]
]

const blogUrl='https://www.dasfreiheitsgefuhl.de/island/blog/8-tage-rundreise-suedisland/'
const blogStops={60:'8',61:'8',64:'1',44:'2–3',41:'2–3',43:'2–3',65:'4',45:'4',57:'5',68:'5',7:'5',53:'6',52:'6',66:'2–3',67:'8'}
const videoUrl='https://youtu.be/xBZ11ITBRvE'
const videoAt={70:2929,71:3831,72:1706,73:4059,74:1621,75:79,76:79}
const clock=t=>(t>=3600?Math.floor(t/3600)+':':'')+String(Math.floor(t/60)%60).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
const blogHotels={3:'5',9:'2–3',10:'4'}
function timelineItem(i,day,time,v,title,info){
 const stop=typeof v==='number'
 const hotel=v==='Hotel'||v==='Start'
 const hotelName=v==='Start'?trip.days[i-1].hotel:day.hotel
 const idx=hotel?h.findIndex(p=>p[0]===hotelName):-1
 const id=hotel?hotelImages[idx]:v
 const airport=(i===0&&time==='16:00')||(i===9&&time==='07:20')
 const local=airport?9:dailyImages[id]
 const src=local!==undefined?'images/'+local+'.jpg':media[id]?.[0]
 const link=local!==undefined?'https://commons.wikimedia.org/wiki/File:'+photos[local][1]:media[id]?.[1]
 const planned=stop&&day.stops.find(x=>x.id===v)
 const cost=v==='Hotel'?money(day.cost)+' · Doppelzimmer pro Nacht':planned?.price?money(planned.price)+' für zwei':''
 const site=hotel?media[id]?.[1]:stop?(dailyImages[v]<8?'':media[v]?.[1]):''
 const links=stop||v==='Hotel'?'<span class="itemlinks">'+gm('Karte',placeURL(hotel?hotelName:title,stop?v:undefined))+(site&&!site.includes('google.com/maps')?gm(hotel?'Hotelwebsite':'Infos',site):'')+'</span>':''
 const credit=local!==undefined?photos[local][2]+' · CC '+photos[local][3].toUpperCase():({26:'Robert Lukeman · CC0',28:'Unukorno · CC BY 4.0',30:'Guillaume Baviere · CC BY 2.0'})[id]
 const pic=src&&v!=='Start'?'<a class="snapshot" target="_blank" rel="noopener" href="'+safe(link)+'"><img loading="lazy" alt="'+safe(hotel?hotelName:title)+'" src="'+safe(src)+'" onerror="this.parentElement.hidden=true"></a>':''
 const chapter=stop?blogStops[v]:blogHotels[idx]
 const badge=chapter?'<a class="origin blog" target="_blank" rel="noopener" href="'+blogUrl+'">Im Blog · Tag '+chapter+'</a>':videoAt[v]&&stop?'<a class="origin video" target="_blank" rel="noopener" href="'+videoUrl+'?t='+videoAt[v]+'">'+(v>74?'Region im Video':'Im Video')+' · '+clock(videoAt[v])+'</a>':'<span class="origin">'+(airport?'Eure Flugzeit':stop||hotel||i===2?'Eigene Ergänzung':'Eigener Ablauf')+'</span>'
 const note=({41:'Im Blog wird Strokkur im selben Geysirgebiet empfohlen.',55:'Der Blog nennt die schwarzen Strände bei Vík allgemein.',71:'Das Video zeigt Torfhäuser. Skógar ist unsere Auswahl direkt an der Route.',67:'Der Blog empfiehlt Walbeobachtung. Elding ist unsere Auswahl.'})[v]
 return '<li><time>'+time+'</time><div class="moment">'+pic+'<section><strong>'+safe(title)+'</strong>'+badge+(cost?'<b class="cost">'+cost+'</b>':'')+(info?'<small>'+info+'</small>':'')+(note?'<small>'+note+'</small>':'')+links+(credit&&pic?'<small class="credit">'+credit+'</small>':'')+'</section></div></li>'
}
function drawTimeline(){
 for(let i=0;i<10;i++)drawDay(i)
 const step=(label,title,text,cost,links='')=>'<li><time>'+label+'</time><div class="moment"><section><strong>'+title+'</strong>'+(cost?'<b class="cost">'+cost+'</b>':'')+'<small>'+text+'</small>'+(links?'<span class="itemlinks">'+links+'</span>':'')+'</section></div></li>'
 const rooms=trip.days.reduce((n,x)=>n+x.cost,0),paid=trip.days.flatMap(active).filter(x=>x.price)
 const nights=[]
 trip.days.slice(0,9).forEach(x=>{const last=nights.at(-1);if(last?.[0]===x.hotel)last[1]++;else nights.push([x.hotel,1])})
 $('before').innerHTML=step('Buchen','Direktflug Zürich ⇄ Keflavík','28.07. mit Landung um 16:00 Uhr, zurück am 06.08. um 07:20 Uhr',money(trip.base[0])+' für zwei')
 +step('Buchen','Hertz Toyota RAV4','Übernahme am 28.07. nach der Landung, Rückgabe am 06.08. um 04:00 Uhr in Keflavík',money(trip.base[1]),gm('Mietbedingungen','https://www.hertz.is/rental-requirements/')+gm('Schlüsselbox','https://www.hertz.is/faqs/'))
 +step('Buchen','9 Nächte in '+nights.length+' Aufenthalten',safe(nights.map(x=>x[0]+(x[1]>1?' ('+x[1]+' Nächte)':'')).join(' → ')),money(rooms),'<a href="#hotels" onclick="document.getElementById(\'hotels\').open=true">Hotels vergleichen ↓</a>')
 +(paid.length?step('Planen','Eintritte, Bus und Aktivitäten',safe(paid.map(x=>x.name.split(' · ')[0]+' '+money(x.price)).join(' · ')),money(paid.reduce((n,x)=>n+x.price,0))+' für zwei',paid.some(x=>x.id===27)?gm('TREX-Hochlandbus','https://trex.is/tour/landmannalaugar/'):''):'')
 +step('Packen','Kleidung und Ausrüstung','Regenjacke, warme Schichten, Wanderschuhe, Badesachen, Handtuch, Schlafmaske und Trinkflasche')
 +step('Täglich','Wetter und Strassen prüfen','Vor jeder Abfahrt, besonders vor Tag 7 und vor Reykjanes an Tag 9','',gm('Strassen','https://umferdin.is/en')+gm('Wetter','https://en.vedur.is/')+gm('Sicherheit','https://safetravel.is/'))
 const total=rooms+paid.reduce((n,x)=>n+x.price,0)+trip.base.reduce((a,b)=>a+b,0)
 $('after').innerHTML=step('Ankunft','Landung in Zürich','Ankunftszeit gemäss Ticket')
 +step('Total','Die ganze Reise für zwei','Flüge '+money(trip.base[0])+' · Mietwagen '+money(trip.base[1])+' · Treibstoff und Parken '+money(trip.base[2])+' · Verpflegung '+money(trip.base[3])+' · Hotels '+money(rooms)+' · Aktivitäten '+money(paid.reduce((n,x)=>n+x.price,0)),money(total)+' · '+money(total/2)+' pro Person','<a href="#budget">Budget anpassen ↓</a>')
}
function drawDay(i){
 const day=trip.days[i],stops=active(day),has=id=>stops.some(x=>x.id===id)
 const entries=daysPlan[i].filter(([,v,,when])=>(typeof v==='string'||has(v))&&(!when||when(has)))
 if(i===4&&stops.some(x=>x.id===65))entries[entries.findIndex(x=>x[1]==='Mittagspause an der Südküste')]=['12:30','Mittagspause in Vík']
 if(i===5&&stops.some(x=>x.id===68))entries.splice(entries.findIndex(x=>x[1]==='Gletscherlehrpfad S1'),1)
 if(i===9&&trip.days[8].hotel!==h[11][0])entries.splice(0,2,['03:00','Abfahrt zum Flughafen','Abfahrtszeit je nach Hotel und Rückgabe anpassen'])
 if(i===8&&day.hotel===h[8][0]){
  const k=entries.findIndex(x=>['Fahrt nach Keflavík','Volltanken und am Hotel parken'].includes(x[1]))
  entries.splice(k,entries.findIndex(x=>x[1]==='Hotel')-k+1,[has(75)||has(76)?'18:30':'18:00','Hotel'])
 }
 const extra=stops.filter(x=>x.id===undefined)
 const list=entries.map(([time,v,info])=>{
 const title=typeof v==='number'?a[v][0]:v==='Hotel'?'Check-in / Rückkehr · '+day.hotel:v==='Start'?'Abfahrt · '+trip.days[i-1].hotel:v
 return timelineItem(i,day,time,v,title,info)
 }).join('')+extra.map(x=>'<li><time>offen</time><div class="moment"><section><strong>'+safe(x.name)+'</strong><span class="origin">Eigene Ergänzung · noch einzuplanen</span>'+(x.price?'<b class="cost">'+money(x.price)+' für zwei</b>':'')+'<span class="itemlinks">'+gm('Karte',placeURL(x.name))+'</span></section></div></li>').join('')
 $('list'+i).innerHTML=list
 const options=day.stops.map((x,j)=>[x,j]).filter(([x])=>x.off)
 $('options'+i).innerHTML=options.length?'<strong>Optional an diesem Tag</strong>'+options.map(([x,j])=>'<button onclick="toggleStop('+i+','+j+')">+ '+safe(x.name.split(' · ')[0])+(x.price?' · '+money(x.price):'')+'</button>').join(''):''
 $('noted'+i).textContent=day.note?'Notiz: '+day.note:''
}

function showComparison(blog){
 for(const name of ['own','blog']){
 const selected=(name==='blog')===blog
 document.getElementById(name).hidden=!selected
 document.getElementById(name+'Button').setAttribute('aria-pressed',String(selected))
 }
}
document.getElementById('blogButton').onclick=()=>{location.hash='blog';showComparison(true)}
document.getElementById('ownButton').onclick=()=>{history.replaceState(null,'',location.pathname+location.search);showComparison(false)}
window.addEventListener('hashchange',()=>showComparison(location.hash==='#blog'))
showComparison(location.hash==='#blog')
const decisions=[
 [4,65,21,'Katla-Eishöhle','Gletscherblick & Küste','Einblick ins Eis mit Guide oder freie Zeiteinteilung am Aussichtspunkt.'],
 [5,68,7,'Geführte Eistour','Svartifoss & Lehrpfad S1','Aufs Eis nur mit Guide. Die Wanderwege bieten Blick auf den Gletscher.'],
 [8,67,69,'Walbeobachtung','Hafen & Reykjanes','Die Bootsfahrt bietet eine Chance auf Wale und ersetzt Gunnuhver und die Kontinentalbrücke. Auf eigene Faust seid ihr rund 1¾ Std. früher im Hotel.']
]
// Diese Stopps passen zeitlich nicht in denselben Tag.
const conflicts=[[65,72],[67,75],[67,76],[62,75],[62,76],[62,67]]
function clash(day,id){
 for(const pair of conflicts)if(pair.includes(id))for(const s of day.stops)if(s.id!==id&&pair.includes(s.id))s.off=true
}
function chooseTrip(k,paid){
 const [i,tour,solo]=decisions[k]
 for(const s of trip.days[i].stops){
  if(s.id===tour)s.off=!paid
  if(s.id===solo)s.off=paid
 }
 if(paid)clash(trip.days[i],tour)
 else if(i===8&&!trip.days[i].stops.some(s=>s.id===62&&!s.off))for(const s of trip.days[i].stops)if(s.id===75||s.id===76)s.off=false
 render()
 changed()
}
function drawChoices(){
 let sum=0,extra=0
 $('choices').innerHTML=decisions.map(([i,tour,solo,left,right,why],k)=>{
 const stop=id=>trip.days[i].stops.find(x=>x.id===id)
 const paid=stop(tour),self=stop(solo)
 if(!paid||!self)return ''
 sum+=paid.price-self.price
 extra+=(paid.off?0:paid.price)-(self.off?self.price:0)
 const option=(s,label,yes)=>'<button aria-pressed="'+!s.off+'" onclick="chooseTrip('+k+','+yes+')"><small>'+(yes?'Blog · Tour':'Auf eigene Faust')+'</small><strong>'+label+'</strong><span>'+(!s.off?'✓ ':'')+money(s.price)+'</span></button>'
 return '<div class="decision"><b>Tag '+(i+1)+' · '+money(paid.price-self.price)+' Unterschied</b><div>'+option(paid,left,true)+option(self,right,false)+'</div><p>'+why+'</p></div>'
 }).join('')
 $('saving').textContent=money(sum-extra)+' weniger als mit allen drei Touren · für zwei'
}
