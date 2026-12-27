let chosen=0
const daysPlan=[
[['16:00','Landung in Keflavík','Gepäck und Mietwagen übernehmen'],['17:15','Abfahrt zum Hotel','Etwa 51 Minuten ohne Zwischenstopp'],['17:40',64,'Optional · danach den Abend nach hinten verschieben'],['18:15','Hotel'],['19:00','Abendessen'],['20:15',60,'Spaziergang'],['20:45',61,'Am Hafen ausklingen lassen']],
[['08:30','Start'],['09:30',44,'Rundweg und Öxarárfoss · 90 Min.'],['12:15','Mittagspause im Geysirgebiet'],['13:00',41,'Strokkur · 45 Min.'],['14:00',43,'Beide Aussichtsebenen · 1 Std.'],['15:15','Weiterfahrt nach Süden'],['16:45','Hotel']],
[['08:30','Frühstück und Lunch einpacken'],['09:30','TREX ab Landhotel','Fahrplan für 2027 prüfen'],['11:20',27,'Wanderung im Lavafeld Laugahraun'],['13:45','Picknick'],['14:30','Heiße Quelle und Zeit zum Wandern'],['17:30','Zum Bus zurückgehen'],['18:00','Bus nach Hella'],['19:45','Hotel']],
[['08:30','Start'],['09:30',26,'30 Min.'],['10:10',63,'Zu Fuss vom gleichen Parkplatz'],['11:30',39,'Aussichtstreppe · 1 Std.'],['12:30','Mittagspause in Skógar'],['13:45',17,'Ab Museum hin und zurück · 60 Min.'],['15:00','Weiter nach Vík'],['15:45','Hotel']],
[['08:30','Start'],['09:00',65,'Geführte Tour · rund 3 Std.'],['12:30','Mittagessen in Vík'],['13:30',21,'Optional · danach mehr Zeit einplanen'],['14:00',31,'Klippen und Aussicht · 1 Std.'],['15:45',55,'Strandwarnungen beachten'],['17:15','Hotel']],
[['08:00','Start'],['09:00',30,'Aussichtspunkte · 1 Std.'],['11:30',57,'Mittagspause und Treffpunkt prüfen'],['12:30',7,'Alternative zur Gletschertour · 2 Std.'],['13:00',68,'Geführte Tour · 3–4 Std.'],['17:45','Hotel']],
[['09:00','Start'],['09:30',28,'Lagune · 1 Std.'],['11:00',53,'Zeit für eine Bootsfahrt'],['13:00','Mittagspause'],['14:00',52,'Strand auf der anderen Seite der Brücke'],['16:00','Hotel']],
[['09:00','Start'],['10:45','Pause in Kirkjubæjarklaustur'],['12:30',45,'Mittagessen und Aussicht von der Kirche'],['14:00','Weiterfahrt nach Selfoss','Zeit für wetterbedingte Nachholstopps'],['17:00','Hotel']],
[['07:30','Start'],['08:00',66,'Hinweg, Baden und Rückweg · 3 Std.'],['11:15','Weiterfahrt nach Reykjavík'],['12:15','Mittagessen am alten Hafen'],['13:30','Check-in am Hafen'],['14:00',67,'Tourvorschlag · 2½–3½ Std.'],['14:00',62,'Alternative zur Bootstour'],['17:45','Fahrt nach Keflavík','Etwa 1 Std.'],['19:00','Tanken und Mietwagen zurückgeben','Rückgabezeit und Shuttle beim Vermieter prüfen'],['20:00','Hotel'],['20:30','Abendessen und Gepäck vorbereiten']],
[['03:55','Aufstehen und auschecken'],['04:20','Zu Fuss zum Terminal','Ca. 150 m vom Aurora Hotel'],['04:30','Abflughalle Keflavík','Gepäck abgeben und Sicherheitskontrolle'],['07:20','Rückflug nach Zürich','Abflugzeit · Ortszeit']]
]
function drawTimeline(){
 const i=chosen,day=trip.days[i],stops=active(day)
 const entries=daysPlan[i].filter(([,v])=>typeof v==='string'||stops.some(x=>x.id===v))
 if(i===9&&trip.days[8].hotel!==h[11][0])entries.splice(0,2,['03:00','Abfahrt zum Flughafen','Abfahrtszeit je nach Hotel und Rückgabe anpassen'])
 if(i===8&&day.hotel===h[8][0])entries.splice(entries.findIndex(x=>x[0]==='17:45'),3,['18:00','Hotel'])
 const extra=stops.filter(x=>x.id===undefined)
 $('pick').innerHTML=d.map((_,j)=>'<button aria-pressed="'+(i===j)+'" onclick="chosen='+j+';drawTimeline()">Tag '+(j+1)+'</button>').join('')
 $('timeline').innerHTML='<h3>'+(i<4?28+i+'. Juli':i-3+'. August')+' · '+d[i][0]+'</h3><ol>'+entries.map(([time,v,info])=>{
 const title=typeof v==='number'?a[v][0]:v==='Hotel'?'Check-in / Rückkehr · '+day.hotel:v==='Start'?'Abfahrt · '+trip.days[i-1].hotel:v
 return '<li><time>'+time+'</time><div><strong>'+safe(title)+'</strong>'+(info?'<small>'+info+'</small>':'')+'</div></li>'
 }).join('')+'</ol>'+(extra.length?'<p>Noch einzuplanen · '+safe(extra.map(x=>x.name).join(', '))+'</p>':'')+'<div class="navlinks">'+route(i)+' <button onclick="document.getElementById(\'day'+i+'\').open=true;document.getElementById(\'day'+i+'\').scrollIntoView()">Tagesdetails ↓</button></div>'
}
