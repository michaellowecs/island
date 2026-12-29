const daysPlan=[
[['14:00','Abflug in Zürich','Icelandair FI569 · Direktflug · 4 Std.'],['16:00','Landung in Keflavík','Gepäck und Hertz RAV4 übernehmen'],['17:15','Abfahrt zum Hotel','Etwa 51 Minuten ohne Zwischenstopp'],['17:40',64,'Optional · danach den Abend nach hinten verschieben'],['18:15','Hotel'],['19:00','Abendessen'],['20:30','Erster Spaziergang durch die Altstadt','Bis etwa 23 Uhr ist es hell']],
[['09:15','Frühstück und Kaffee'],['10:15',60,'Kirche und Turm mit Aussicht · 45 Min.'],['11:15',79,'Bunte Häuser, Läden und Cafés · 45 Min.'],['12:00',77,'Skulptur Sólfar am Wasser · 20 Min.'],['12:30',61,'Konzerthaus mit Glasfassade · 30 Min.'],['13:00','Mittagessen'],['14:00',67,'Tourvorschlag · 2½–3½ Std.'],['14:00',69,'Hafen und Quartier Grandi auf eigene Faust'],['15:30','Kaffeepause in Grandi','',s=>s(69)],['16:00',78,'Ausstellung und Aussichtsplattform · 2 Std. · mit Auto oder Bus'],['16:30',62,'Baden mit Meerblick · 2–3 Std. · mit dem Auto'],['18:00','Pause im Hotel','Koffer für die Abfahrt am Morgen packen',s=>!s(62)],['19:00','Abendessen in Reykjavík','',s=>!s(62)],['19:30','Abendessen in Reykjavík','Küche schliesst um 20:30 Uhr, direkt hinfahren',s=>s(62)]],
[['08:00','Kaffee zum Mitnehmen'],['08:30','Start'],['09:30',44,'Rundweg und Öxarárfoss · 90 Min.'],['12:00',41,'Geysirgebiet · 45 Min. · kleiner Snack für unterwegs'],['13:00',43,'Beide Aussichtsebenen · 1 Std.'],['14:30','Mittagessen im Gewächshaus','Direkt an der Route · Tisch für 14:30 Uhr reservieren'],['16:05',70,'Kraterrand und Seeufer · 45 Min.'],['17:05','Einkauf in Selfoss','Krónan oder Bónus · veganes Picknick für Tag 4 und 5',s=>s(70)],['16:20','Einkauf in Selfoss','Krónan oder Bónus · veganes Picknick für Tag 4 und 5',s=>!s(70)],['18:25','Hotel','',s=>s(70)],['17:40','Hotel','',s=>!s(70)],['19:30','Abendessen im Hotel']],
[],
[['08:00','Start'],['09:00',26,'30 Min.'],['09:40',63,'Zu Fuss vom gleichen Parkplatz'],['11:00',39,'Aussichtstreppe · 1 Std.'],['12:00','Mittagspause in Skógar','Picknick mitnehmen · hier haben wir kein klar veganes Gericht gefunden'],['12:50',71,'Freilichtmuseum · 1 Std. · im Sommer 2026 bis 18 Uhr geöffnet'],['12:50',72,'Wanderung ab Parkplatz · 7–8 km · 2½ Std.'],['14:00',17,'Ab Museum hin und zurück · 60 Min.'],['15:20',21,'Zu Fuss zum Aussichtspunkt · 1 Std. · kein Betreten des Eises',s=>!s(72)],['15:45',21,'Zu Fuss zum Aussichtspunkt · 1 Std. · kein Betreten des Eises',s=>s(72)],['16:50','Weiter nach Vík'],['17:30','Hotel'],['19:00','Abendessen in Vík']],
[['08:00','Start','',s=>!s(65)],['08:20',55,'Vor den Reisebussen · Strandwarnungen beachten · 45 Min.',s=>!s(65)],['09:20',31,'Klippen, Aussicht und Papageientaucher · 1 Std.'],['10:40','Kaffeepause in Vík','15 Min. · Kaffee und Gebäck zum Mitnehmen',s=>!s(65)],['10:55','Fahrt nach Osten','Rund 45 Min. auf der Ringstrasse',s=>!s(65)],['11:40',73,'Fotostopp am Parkplatz · 20 Min. · Moos nicht betreten',s=>!s(65)],['12:10',30,'Aussichtspunkte · 1 Std.',s=>!s(65)],['13:20','Mittagessen in Kirkjubæjarklaustur','10 Min. vom Canyon',s=>!s(65)],['14:55',57,'Besucherzentrum und Ausgangspunkt',s=>!s(65)],['15:00',7,'Wanderung ab Besucherzentrum · 2 Std.'],['15:00',68,'Geführte Tour · 3–4 Std. · Startzeit prüfen'],['17:00','Gletscherlehrpfad S1','Optional · 4,1 km ab Besucherzentrum',s=>s(7)],['08:30','Start','',s=>s(65)],['09:00',65,'Geführte Tour · rund 3 Std.'],['12:15','Mittagspause in Vík','',s=>s(65)],['13:15',55,'Strandwarnungen beachten · 45 Min.',s=>s(65)],['15:10',73,'Fotostopp am Parkplatz · 20 Min. · Moos nicht betreten',s=>s(65)],['15:40',30,'Aussichtspunkte · 1 Std.',s=>s(65)],['17:50',57,'Kurzer Halt mit Gletscherblick',s=>s(65)],['18:45','Hotel','',s=>!s(68)],['19:30','Hotel','',s=>s(68)],['19:30','Abendessen im Hotel','',s=>!s(68)],['19:45','Abendessen im Hotel','',s=>s(68)]],
[['08:30','Start','',s=>s(74)],['09:00',28,'Lagune · 45 Min.',s=>s(74)],['10:00',53,'Spaziergang am Ufer · 1 Std.',s=>s(74)],['11:10',52,'Strand auf der anderen Seite der Brücke',s=>s(74)],['12:00','Fahrt nach Höfn','Wetter prüfen. Bei tiefen Wolken Vestrahorn unter „Tag 7 bearbeiten“ streichen.',s=>s(74)],['13:15','Mittagessen in Höfn','',s=>s(74)],['14:30',74,'Dünen, Strand und Bergblick · 1½ Std.'],['16:00','Rückfahrt zum Hotel','Gut 1½ Std. ohne Pause',s=>s(74)],['18:00','Hotel','',s=>s(74)],['09:00','Start','',s=>!s(74)],['09:30',28,'Lagune · 1 Std.',s=>!s(74)],['11:00',53,'Zeit für eine Bootsfahrt',s=>!s(74)],['13:00','Mittagspause','Picknick mitnehmen oder bei den Imbisswagen nach Veganem fragen',s=>!s(74)],['14:00',52,'Strand auf der anderen Seite der Brücke',s=>!s(74)],['16:00','Hotel','',s=>!s(74)],['19:00','Abendessen im Hotel']],
[['08:00','Start'],['09:15','Kurze Pause in Kirkjubæjarklaustur'],['10:35',45,'Aussicht von der Kirche'],['10:50','Frühes Mittagessen in Vík'],['11:45','Weiterfahrt nach Westen','Gut 2 Std. auf der Ringstrasse'],['14:00',66,'Hinweg, Baden und Rückweg · 3 Std.'],['17:10','Frühes Abendessen in Hveragerði','10 Min. vom Parkplatz',s=>s(66)],['18:15','Fahrt nach Reykjavík','Rund 45 Min.',s=>s(66)],['19:00','Hotel','',s=>s(66)],['15:30','Hotel','',s=>!s(66)],['19:00','Abendessen in Reykjavík','',s=>!s(66)]],
[['09:00','Ausschlafen und Frühstück','',s=>!s(66)],['10:00','Freier Vormittag in Reykjavík','Bummeln, Museum oder Café',s=>!s(66)&&!s(62)],['10:30',62,'Baden mit Meerblick · 2 Std.'],['08:15','Fahrt zum Reykjadalur','Rund 50 Min.',s=>s(66)],['09:05',66,'Hinweg, Baden und Rückweg · 3 Std.'],['13:00','Mittagessen'],['14:00','Fahrt auf die Halbinsel Reykjanes','Rund 1 Std. 20 Min. ab Reykjavík über Strasse 41 und Hafnir · vorher safetravel.is prüfen',s=>s(75)||s(76)],['15:00','Fahrt nach Keflavík','Etwa 50 Min.',s=>!s(75)&&!s(76)],['15:45',76,'Dampfquellen, Küste und Leuchtturm · 45 Min.'],['16:45',75,'Kurzer Rundgang · 30 Min.'],['18:00',64,'Baden und essen · Eintritt vorab buchen · grosses Gepäck kann vor Ort eingelagert werden'],['18:30','Abendessen in Keflavík','Danach Zeit für einen Spaziergang am Meer',s=>!s(64)],['21:15','Volltanken und Gepäck umpacken','Snacks für den Nachtflug bereits am Nachmittag einkaufen'],['21:30','Mietwagen zurückgeben','Hertz KEF · Rückgabe bei der Abholung bestätigen lassen'],['22:00','Abflughalle Keflavík','Gepäck abgeben und Sicherheitskontrolle · 3 Std. vor Abflug']],
[['00:15','Zum Gate gehen','Boardingzeit gemäss Bordkarte'],['01:05','Abflug mit Icelandair FI570','Direktflug · 3 Std. 45 Min.'],['06:50','Landung in Zürich','Schweizer Zeit · Freitag, 30. Juli']]
]

const blogUrl='https://www.dasfreiheitsgefuhl.de/island/blog/8-tage-rundreise-suedisland/'
const blogStops={60:'8',61:'8',64:'1',44:'2–3',41:'2–3',43:'2–3',65:'4',45:'4',57:'5',68:'5',7:'5',53:'6',52:'6',66:'2–3',67:'8',78:'8'}
const videoUrl='https://youtu.be/xBZ11ITBRvE'
const videoAt={70:2929,71:3831,72:1706,73:4059,74:1621,75:79,76:79,80:2256,88:930}
const clock=t=>(t>=3600?Math.floor(t/3600)+':':'')+String(Math.floor(t/60)%60).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
const blogHotels={3:'5',9:'2–3',10:'4'}
function timelineItem(i,day,time,v,title,info){
 const stop=typeof v==='number'
 const hotel=v==='Hotel'||v==='Start'
 const hotelName=v==='Start'?trip.days[i-1].hotel:day.hotel
 const idx=hotel?h.findIndex(p=>p[0]===hotelName):-1
 const id=hotel?hotelImages[idx]:v
 const airport=(i===0&&['14:00','16:00'].includes(time))||(i===9&&time!=='00:15')
 const local=airport&&(time==='16:00'||time==='01:05')?9:dailyImages[id]
 const src=local!==undefined?'images/'+local+'.jpg':media[id]?.[0]
 const link=local!==undefined?'https://commons.wikimedia.org/wiki/File:'+photos[local][1]:media[id]?.[1]
 const planned=stop&&day.stops.find(x=>x.id===v)
 const cost=v==='Hotel'?money(day.cost)+(isBnb(day.hotel)?' · Airbnb pro Nacht':' · Doppelzimmer pro Nacht'):planned?.price?money(planned.price)+' für zwei':''
 const site=hotel?media[id]?.[1]:stop?(dailyImages[v]<8?'':media[v]?.[1]):''
 const links=stop||v==='Hotel'?'<span class="itemlinks">'+gm('Karte',placeURL(hotel?hotelName:title,stop?v:undefined))+(site&&!site.includes('google.com/maps')?gm(hotel?isBnb(hotelName)?'Airbnb':'Hotelwebsite':'Infos',site):'')+'</span>':''
 const credit=local!==undefined?photos[local][2]+' · '+licenseText(photos[local][3]):({26:'Robert Lukeman · CC0',28:'Unukorno · CC BY 4.0',30:'Guillaume Baviere · CC BY 2.0'})[id]
 const pic=src&&v!=='Start'?'<a class="snapshot" target="_blank" rel="noopener" href="'+safe(link)+'"><img loading="lazy" alt="'+safe(hotel?hotelName:title)+'" src="'+safe(src)+'" onerror="this.parentElement.hidden=true"></a>':''
 const chapter=stop?blogStops[v]:blogHotels[idx]
 const badge=chapter?'<a class="origin blog" target="_blank" rel="noopener" href="'+blogUrl+'">Im Blog · Tag '+chapter+'</a>':videoAt[v]&&stop?'<a class="origin video" target="_blank" rel="noopener" href="'+videoUrl+'?t='+videoAt[v]+'">'+([75,76].includes(v)?'Region im Video':'Im Video')+' · '+clock(videoAt[v])+'</a>':'<span class="origin">'+(airport?'Eure Flugzeit':stop||hotel||i===3?'Eigene Ergänzung':'Eigener Ablauf')+'</span>'
 const note=({41:'Im Blog wird Strokkur im selben Geysirgebiet empfohlen.',55:'Der Blog nennt die schwarzen Strände bei Vík allgemein.',71:'Das Video zeigt Torfhäuser. Skógar ist unsere Auswahl direkt an der Route.',67:'Der Blog empfiehlt Walbeobachtung. Elding ist unsere Auswahl.'})[v]
 return '<li><time>'+time+'</time><div class="moment">'+pic+'<section><strong>'+safe(title)+'</strong>'+badge+(cost?'<b class="cost">'+cost+'</b>':'')+(info?'<small>'+info+'</small>':'')+(note?'<small>'+note+'</small>':'')+links+(meals[i][v]||[]).map(eatCard).join('')+(credit&&pic?'<small class="credit">'+credit+'</small>':'')+'</section></div></li>'
}
function drawTimeline(){
 for(let i=0;i<10;i++)drawDay(i)
 drawFood()
 const step=(label,title,text,cost,links='')=>'<li><time>'+label+'</time><div class="moment"><section><strong>'+title+'</strong>'+(cost?'<b class="cost">'+cost+'</b>':'')+'<small>'+text+'</small>'+(links?'<span class="itemlinks">'+links+'</span>':'')+'</section></div></li>'
 const rooms=trip.days.reduce((n,x)=>n+x.cost,0),paid=trip.days.flatMap(active).filter(x=>x.price)
 const nights=[],vegan=[1,2,3].map(k=>h[k][0]).filter(x=>trip.days.some(y=>y.hotel===x))
 trip.days.slice(0,9).filter(x=>x.hotel!==noHotel).forEach(x=>{const last=nights.at(-1);if(last?.[0]===x.hotel)last[1]++;else nights.push([x.hotel,1])})
 $('before').innerHTML=step('Buchen','Icelandair Zürich ⇄ Keflavík','Hinflug FI569 am Mi, 21.07., 14:00–16:00 Uhr. Rückflug FI570 am Fr, 30.07., 01:05–06:50 Uhr. Direktflüge in Economy Standard. Angebot vom 27.12.2026: EUR 1’175.86',money(trip.base[0])+' für zwei',gm('Icelandair','https://www.icelandair.com/'))
 +step('Buchen','Hertz Toyota RAV4','Übernahme am 21.07. nach der Landung, Rückgabe am 29.07. gegen 21:30 Uhr in Keflavík',money(trip.base[1]),gm('Mietbedingungen','https://www.hertz.is/rental-requirements/')+gm('Schlüsselbox','https://www.hertz.is/faqs/'))
 +step('Buchen',nights.reduce((n,x)=>n+x[1],0)+' Nächte in '+nights.length+' Aufenthalten',safe(nights.map(x=>x[0]+(x[1]>1?' ('+x[1]+' Nächte)':'')).join(' → ')),money(rooms),'<a href="#hotels" onclick="document.getElementById(\'hotels\').open=true">Hotels und Airbnb vergleichen ↓</a>')
 +(paid.length?step('Planen','Eintritte, Bus und Aktivitäten',safe(paid.map(x=>x.name.split(' · ')[0]+' '+money(x.price)).join(' · ')),money(paid.reduce((n,x)=>n+x.price,0))+' für zwei',paid.some(x=>x.id===27)?gm('TREX-Hochlandbus','https://trex.is/tour/landmannalaugar/'):paid.some(x=>x.id===80)?gm('Fähre reservieren','https://herjolfur.is/en'):''):'')
 +step('Reservieren','Vegan und laktosefrei essen','Tisch im Gewächshaus Friðheimar für Tag 3 um 14:30 Uhr buchen. '+(vegan.length?'Vegane Verpflegung für Frühstück und Abendessen anmelden: '+vegan.join(', ')+'. ':'')+(vegan.length<3?'Für die Airbnbs auf dem Land in Selfoss Vorräte zum Kochen einkaufen.':''),'',gm('Friðheimar','https://fridheimar.is/')+'<a href="#food" onclick="document.getElementById(\'food\').open=true">Alle Lokale ↓</a>')
 +step('Packen','Kleidung und Ausrüstung','Regenjacke, warme Schichten, Wanderschuhe, Badesachen, Handtuch, Schlafmaske und Trinkflasche')
 +step('Täglich','Wetter und Strassen prüfen','Vor jeder Abfahrt, besonders vor Tag 7 und vor Reykjanes an Tag 9','',gm('Strassen','https://umferdin.is/en')+gm('Wetter','https://en.vedur.is/')+gm('Sicherheit','https://safetravel.is/'))
 const total=rooms+paid.reduce((n,x)=>n+x.price,0)+trip.base.reduce((a,b)=>a+b,0)
 $('after').innerHTML=step('Total','Die ganze Reise für zwei','Flüge '+money(trip.base[0])+' · Mietwagen '+money(trip.base[1])+' · Treibstoff und Parken '+money(trip.base[2])+' · Verpflegung '+money(trip.base[3])+' · Unterkünfte '+money(rooms)+' · Aktivitäten '+money(paid.reduce((n,x)=>n+x.price,0)),money(total)+' · '+money(total/2)+' pro Person','<a href="#budget">Budget anpassen ↓</a>')
}
function dayRows(i){
 const stops=active(trip.days[i]),has=id=>stops.some(x=>x.id===id)
 return (i===3?variant().rows:daysPlan[i]).filter(([,v,,when])=>(typeof v==='string'||has(v))&&(!when||when(has))).sort((x,y)=>x[0].localeCompare(y[0])).map(x=>bnbRow(i,x))
}
// Im Airbnb gibt es kein Hotelrestaurant, dafür eine Küche.
function bnbRow(i,[time,v,info,when]){
 if(!isBnb(trip.days[i].hotel)||typeof v!=='string')return [time,v,info,when]
 if(v==='Abendessen im Hotel')return [time,'Selbst kochen im Airbnb',i<4?'Vegane Vorräte aus Selfoss von Tag 3':'Vegane Vorräte vorher einkaufen, letzter grosser Supermarkt ist Krónan in Vík']
 if(v==='TREX ab Landhotel')info='Vom Airbnb zuerst zum Landhotel fahren · Fahrplan für 2027 prüfen'
 return [time,v.replace('im Hotel','im Airbnb').replace('zum Hotel','zum Airbnb'),info,when]
}
function drawDay(i){
 const day=trip.days[i],stops=active(day)
 const entries=dayRows(i)
 const extra=stops.filter(x=>x.id===undefined)
 const list=entries.map(([time,v,info])=>{
 const title=typeof v==='number'?a[v][0]:v==='Hotel'?'Check-in / Rückkehr · '+day.hotel:v==='Start'?'Abfahrt · '+trip.days[i-1].hotel:v
 return timelineItem(i,day,time,v,title,info)
 }).join('')+extra.map(x=>'<li><time>offen</time><div class="moment"><section><strong>'+safe(x.name)+'</strong><span class="origin">Eigene Ergänzung · noch einzuplanen</span>'+(x.price?'<b class="cost">'+money(x.price)+' für zwei</b>':'')+'<span class="itemlinks">'+gm('Karte',placeURL(x.name))+'</span></section></div></li>').join('')
 $('list'+i).innerHTML=list
 const options=day.stops.map((x,j)=>[x,j]).filter(([x])=>x.off&&!hiddenStop(i,x))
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
 [1,67,69,'Walbeobachtung','Alter Hafen','Die Bootsfahrt bietet eine Chance auf Wale. Ohne Tour bleibt der Nachmittag in Reykjavík frei.'],
 [5,65,7,'Katla-Eishöhle','Dyrhólaey & Svartifoss','Die Eishöhle braucht den ganzen Vormittag. Dafür entfallen Dyrhólaey und die Wanderung zum Svartifoss.',[31]],
 [5,68,7,'Geführte Eistour','Svartifoss & Lehrpfad S1','Aufs Eis nur mit Guide. Die Wanderwege bieten Blick auf den Gletscher.']
]
// Diese Stopps passen zeitlich nicht in denselben Tag.
const conflicts=[[66,62],[72,71],[72,17],[65,68],[65,7],[65,31],[68,7],[67,69],[62,67],[62,78],[67,78]]
function clash(day,id){
 for(const pair of conflicts)if(pair.includes(id))for(const s of day.stops)if(s.id!==id&&pair.includes(s.id))s.off=true
}
function chooseTrip(k,paid){
 const [i,tour,solo,,,,also=[]]=decisions[k]
 for(const s of trip.days[i].stops){
  if(s.id===tour)s.off=!paid
  if(s.id===solo)s.off=paid
 }
 if(!paid)for(const s of trip.days[i].stops)if(also.includes(s.id))s.off=false
 clash(trip.days[i],paid?tour:solo)
 render()
 changed()
}
function drawChoices(){
 let extra=0
 $('choices').innerHTML='<div class="decision"><b>Tag 4 · Fünf Varianten</b><p>Aktuell: <strong>'+variant().name+'</strong></p><a href="#tag4" onclick="showComparison(false)">Alle Varianten vergleichen und wählen ↗</a></div>'+decisions.map(([i,tour,solo,left,right,why],k)=>{
 const stop=id=>trip.days[i].stops.find(x=>x.id===id)
 const paid=stop(tour),self=stop(solo)
 if(!paid||!self)return ''
 extra+=paid.off?0:paid.price
 const option=(s,label,yes)=>'<button aria-pressed="'+!s.off+'" onclick="chooseTrip('+k+','+yes+')"><small>'+(yes?'Blog · Tour':'Auf eigene Faust')+'</small><strong>'+label+'</strong><span>'+(!s.off?'✓ ':'')+money(s.price)+'</span></button>'
 return '<div class="decision"><b>Tag '+(i+1)+' · '+money(paid.price-self.price)+' Unterschied</b><div>'+option(paid,left,true)+option(self,right,false)+'</div><p>'+why+'</p></div>'
 }).join('')
 $('saving').textContent=extra?'Gewählte Touren: '+money(extra)+' für zwei':'Aktuell ist keine geführte Tour eingeplant'
}
