let chosen=0
const daysPlan=[
[['16:00','Landung in Keflavík','Gepäck und Hertz RAV4 übernehmen'],['17:15','Abfahrt zum Hotel','Etwa 51 Minuten ohne Zwischenstopp'],['17:40',64,'Optional · danach den Abend nach hinten verschieben'],['18:15','Hotel'],['19:00','Abendessen'],['20:15',60,'Spaziergang'],['20:45',61,'Am Hafen ausklingen lassen']],
[['08:30','Start'],['09:30',44,'Rundweg und Öxarárfoss · 90 Min.'],['12:15','Mittagspause im Geysirgebiet'],['13:00',41,'Geysirgebiet · 45 Min.'],['14:00',43,'Beide Aussichtsebenen · 1 Std.'],['15:15','Weiterfahrt nach Süden'],['16:45','Hotel']],
[['08:30','Frühstück und Lunch einpacken'],['09:30','TREX ab Landhotel','Fahrplan für 2027 prüfen'],['11:20',27,'Selbstständig durch das Lavafeld Laugahraun'],['13:45','Picknick'],['14:30','Heiße Quelle und Zeit zum Wandern'],['17:30','Zum Bus zurückgehen'],['18:00','Bus nach Hella'],['19:45','Hotel']],
[['08:30','Start'],['09:30',26,'30 Min.'],['10:10',63,'Zu Fuss vom gleichen Parkplatz'],['11:30',39,'Aussichtstreppe · 1 Std.'],['12:30','Mittagspause in Skógar'],['13:45',17,'Ab Museum hin und zurück · 60 Min.'],['15:00','Weiter nach Vík'],['15:45','Hotel']],
[['08:30','Start'],['09:00',65,'Geführte Tour · rund 3 Std.'],['09:15',21,'Zu Fuss zum Aussichtspunkt · kein Betreten des Eises'],['11:45','Mittagspause an der Südküste'],['14:00',31,'Klippen und Aussicht · 1 Std.'],['15:45',55,'Strandwarnungen beachten'],['17:15','Hotel']],
[['08:00','Start'],['09:00',30,'Aussichtspunkte · 1 Std.'],['11:30',57,'Picknick am Besucherzentrum'],['12:30',7,'Wanderung ab Besucherzentrum · 2 Std.'],['13:00',68,'Geführte Tour · 3–4 Std.'],['15:00','Gletscherlehrpfad S1','Optional · 4,1 km ab Besucherzentrum'],['17:45','Hotel']],
[['09:00','Start'],['09:30',28,'Lagune · 1 Std.'],['11:00',53,'Zeit für eine Bootsfahrt'],['13:00','Mittagspause'],['14:00',52,'Strand auf der anderen Seite der Brücke'],['16:00','Hotel']],
[['09:00','Start'],['10:45','Pause in Kirkjubæjarklaustur'],['12:30',45,'Mittagessen und Aussicht von der Kirche'],['14:00','Weiterfahrt nach Selfoss','Zeit für wetterbedingte Nachholstopps'],['17:00','Hotel']],
[['07:30','Start'],['08:00',66,'Hinweg, Baden und Rückweg · 3 Std.'],['11:15','Weiterfahrt nach Reykjavík'],['12:15','Mittagessen am alten Hafen'],['13:00',69,'Hafen, Altstadt und Uferpromenade auf eigene Faust'],['14:00',67,'Tourvorschlag · 2½–3½ Std.'],['14:00',62,'Alternative zur Bootstour'],['17:45','Fahrt nach Keflavík','Etwa 1 Std.'],['19:00','Volltanken und am Hotel parken','Rückgabestation und Schlüsselabgabe für morgen prüfen'],['20:00','Hotel'],['20:30','Abendessen und Gepäck vorbereiten']],
[['03:30','Aufstehen und auschecken'],['03:55','Zur Rückgabestation fahren','Nur bei kurzer Anfahrt. Bei externem Depot früher losfahren.'],['04:00','Mietwagen zurückgeben','Hertz KEF · ausserhalb der Öffnungszeiten Schlüsselbox nutzen.'],['04:30','Abflughalle Keflavík','Gepäck abgeben und Sicherheitskontrolle'],['07:20','Rückflug nach Zürich','Abflugzeit · Ortszeit']]
]

const blogUrl='https://www.dasfreiheitsgefuhl.de/island/blog/8-tage-rundreise-suedisland/'
const blogStops={60:'8',61:'8',64:'1',44:'2–3',41:'2–3',43:'2–3',65:'4',45:'4',57:'5',68:'5',7:'5',53:'6',52:'6',66:'2–3',67:'8'}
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
 const credit=local!==undefined?photos[local][2]+' · CC '+photos[local][3].toUpperCase():({26:'Robert Lukeman · CC0',28:'Unukorno · CC BY 4.0',30:'Guillaume Baviere · CC BY 2.0'})[id]
 const pic=src?'<a class="snapshot" target="_blank" rel="noopener" href="'+safe(link)+'"><img loading="lazy" alt="'+safe(hotel?hotelName:title)+'" src="'+safe(src)+'" onerror="this.parentElement.hidden=true"></a>':''
 const chapter=stop?blogStops[v]:blogHotels[idx]
 const badge=chapter?'<a class="origin blog" target="_blank" rel="noopener" href="'+blogUrl+'">Im Blog · Tag '+chapter+'</a>':'<span class="origin">'+(airport?'Eure Flugzeit':stop||hotel||i===2?'Eigene Ergänzung':'Eigener Ablauf')+'</span>'
 const note=({41:'Im Blog wird Strokkur im selben Geysirgebiet empfohlen.',55:'Der Blog nennt die schwarzen Strände bei Vík allgemein.',67:'Der Blog empfiehlt Walbeobachtung. Elding ist unsere Auswahl.'})[v]
 return '<li><time>'+time+'</time><div class="moment">'+pic+'<section><strong>'+safe(title)+'</strong>'+badge+(info?'<small>'+info+'</small>':'')+(note?'<small>'+note+'</small>':'')+(credit?'<small class="credit">'+credit+'</small>':'')+'</section></div></li>'
}
function drawTimeline(){
 const i=chosen,day=trip.days[i],stops=active(day)
 const entries=daysPlan[i].filter(([,v])=>typeof v==='string'||stops.some(x=>x.id===v))
 if(i===4&&stops.some(x=>x.id===65))entries[entries.findIndex(x=>x[1]==='Mittagspause an der Südküste')]=['12:30','Mittagspause in Vík']
 if(i===5&&stops.some(x=>x.id===68))entries.splice(entries.findIndex(x=>x[1]==='Gletscherlehrpfad S1'),1)
 if(i===9&&trip.days[8].hotel!==h[11][0])entries.splice(0,2,['03:00','Abfahrt zum Flughafen','Abfahrtszeit je nach Hotel und Rückgabe anpassen'])
 if(i===8&&day.hotel===h[8][0])entries.splice(entries.findIndex(x=>x[0]==='17:45'),3,['18:00','Hotel'])
 const extra=stops.filter(x=>x.id===undefined)
 $('pick').innerHTML=d.map((_,j)=>'<button aria-pressed="'+(i===j)+'" onclick="chosen='+j+';drawTimeline()">Tag '+(j+1)+'</button>').join('')
 $('timeline').innerHTML='<h3>'+(i<4?28+i+'. Juli':i-3+'. August')+' · '+d[i][0]+'</h3><ol>'+entries.map(([time,v,info])=>{
 const title=typeof v==='number'?a[v][0]:v==='Hotel'?'Check-in / Rückkehr · '+day.hotel:v==='Start'?'Abfahrt · '+trip.days[i-1].hotel:v
 return timelineItem(i,day,time,v,title,info)
 }).join('')+'</ol>'+(extra.length?'<p>Eigene Ergänzung · noch einzuplanen · '+safe(extra.map(x=>x.name).join(', '))+'</p>':'')+'<div class="navlinks">'+route(i)+' <button onclick="document.getElementById(\'day'+i+'\').open=true;document.getElementById(\'day'+i+'\').scrollIntoView()">Tagesdetails ↓</button></div>'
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
 [8,67,69,'Walbeobachtung','Hafen & Altstadt','Die Bootsfahrt bietet eine Chance auf Wale. Der Stadtbummel lässt euch mehr Zeit vor dem Frühflug.']
]
function chooseTrip(k,paid){
 const [i,tour,solo]=decisions[k]
 for(const s of trip.days[i].stops){
  if(s.id===tour)s.off=!paid
  if(s.id===solo)s.off=paid
 }
 chosen=i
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
