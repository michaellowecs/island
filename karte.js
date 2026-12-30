// Gesamtkarte: alle Orte aus data.js, day4.js und food.js mit Legende.
const $=id=>document.getElementById(id)
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const gm=(label,url)=>'<a target="_blank" rel="noopener" href="'+safe(url)+'">'+label+' ↗</a>'
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.body.append(s)})
load('media.js?v=hotel3').then(()=>load('airbnb.js?v=hotel3')).then(()=>load('food.js?v=hotel3')).then(()=>{
 const kinds=[
  ['ort','3','Sehenswürdigkeit im Plan'],['option','3','Optional oder Variante'],
  ['hotel','H','Hotel im Plan'],['hotelalt','H','Hotelalternative'],['wunsch','A','Eure Airbnb-Wunschliste · frei'],['belegt','A','Eure Wunschliste · an euren Daten belegt'],['bnb','A','Weitere Airbnbs · Gäste-Favorit'],
  ['essen','🌱','Vegan oder laktosefrei essen'],['kaffee','☕','Guter Kaffee'],
  ['praktisch','🧭','Flughafen, Mietauto, Fähre, Einkauf'],['idee','★','Weitere Idee']
 ]
 const colors=['#0b7a75','#0b7a75','#2563eb','#c026d3','#ea580c','#059669','#b91c1c','#4338ca','#a16207','#475569']
 const weekday=['Mi','Do','Fr','Sa','So','Mo','Di','Mi','Do','Fr']
 const shown=new Set(kinds.map(x=>x[0]))
 let only=null
 const places=new Map()
 function add(kind,name,lat,lon,days,text,links,img,sign,price){
  const id=kind+name
  if(places.has(id)){for(const x of days)places.get(id).days.add(x);return}
  places.set(id,{kind,name,lat,lon,days:new Set(days),text,links,img,sign,price})
 }
 const picture=id=>dailyImages[id]!==undefined?'images/'+dailyImages[id]+'.jpg':media[id]?.[0]
 d.forEach((x,i)=>x[3].forEach(id=>{
  const variant=i===3&&variants.find(v=>v.ids.includes(id))
  const isOption=optional.includes(id)||i===8&&id===66||variant&&variant!==variants[0]
  const [name,lat,lon]=a[id]
  if([...places.values()].some(p=>p.name===name)){for(const p of places.values())if(p.name===name)p.days.add(i);return}
  add(isOption?'option':'ort',name,lat,lon,[i],(stopPrices[id]?'<b>'+chf(stopPrices[id])+' für zwei</b>':'<b>Eintritt frei</b> · Parken kann extra kosten')+(variant?'<br>Variante: '+variant.name:''),gm('Google Maps',placeURL(name,id))+(media[id]?.[1]?gm('Infos',media[id][1]):''),picture(id),'',stopPrices[id]?chf(stopPrices[id]):'')
 }))
 const nights={}
 d.slice(0,8).forEach((x,i)=>(nights[x[4]]??=[]).push(i))
 for(const k in nights)add('hotel',h[k][0],h[k][1],h[k][2],[...nights[k],...nights[k].map(i=>i+1)],'<b>ca. '+chf(d[nights[k][0]][5])+' pro Nacht</b> · '+chf(nights[k].reduce((n,i)=>n+d[i][5],0))+' für '+nights[k].length+(nights[k].length>1?' Nächte':' Nacht')+'<br>'+nights[k].map(i=>(21+i)+'.–'+(22+i)+'. Juli').join(', '),gm('Google Maps',placeURL(h[k][0]))+gm('Website',media[hotelImages[k]][1]),media[hotelImages[k]][0],'H',chf(d[nights[k][0]][5])+'/Nacht')
 for(const k in altHotelDays)add('hotelalt',h[k][0],h[k][1],h[k][2],altHotelDays[k],'<b>ca. '+chf(altHotelPrices[k])+' pro Nacht</b><br>Alternative, nicht im Plan'+(hotelNotes[k]?'<br>'+hotelNotes[k]:''),gm('Google Maps',placeURL(h[k][0]))+gm('Website',media[hotelImages[k]][1]),media[hotelImages[k]][0],'H',chf(altHotelPrices[k])+'/Nacht')
 for(const x of bnbs)add(x.busy?'belegt':x.wish?'wunsch':'bnb',x.name,x.lat,x.lon,Array.from({length:x.stay[1]+1},(_,j)=>x.stay[0]+j),(x.busy?'<b>✕ '+x.busy+'</b><br>':'')+'★ '+x.rating+' ('+x.reviews+') · '+(x.busy?'an freien Tagen ':'')+'<b>'+chf(x.night)+' pro Nacht</b> · '+chf(x.price)+' für '+x.stay[1]+(x.stay[1]>1?' Nächte':' Nacht')+'<br>'+x.text+'<br>📍 '+x.way+'<br>Position ungefähr',gm('Airbnb',x.url)+gm('Google Maps',placeURL(x.name)),media['bnb'+x.id][0],'A',chf(x.night)+'/Nacht')
 meals.forEach((rows,i)=>Object.values(rows).flat().forEach(k=>{
  const x=eat[k],coffee=x.tag==='kaffee'
  add(coffee?'kaffee':'essen',x.n,x.lat,x.lon,[i],'<b>'+eatTags[x.tag]+'</b><br>'+safe(x.text)+'<br>🕒 '+safe(x.time),gm('Google Maps',eatURL(x))+gm('Infos',x.site),x.img,coffee?'☕':'🌱')
 }))
 const useful=(sign,name,lat,lon,days,text,price)=>add('praktisch',name,lat,lon,days,text,gm('Google Maps','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name+', Iceland')),'',sign,price)
 useful('✈️','Keflavík Airport',63.996,-22.624,[0,8,9],'Ankunft 21. Juli um 16:00 Uhr, Abflug 30. Juli um 01:05 Uhr')
 useful('🚗','Hertz Keflavík Airport',63.9977,-22.63,[0,8],'<b>ca. CHF 1’000 für die ganze Miete</b><br>RAV4 abholen und am 29. Juli gegen 21:30 Uhr zurückgeben','CHF 1’000')
 useful('🛒','Krónan Selfoss',63.9377,-21.0018,[2],'Picknick für Tag 4 und 5 einkaufen')
 useful('🛒','Bónus Selfoss',63.9381,-20.9737,[2],'Picknick für Tag 4 und 5 einkaufen')
 useful('⛴️','Fährhafen Landeyjahöfn',63.5309,-20.117,[3],'Fähre nach Heimaey, rund 40 Minuten. Richtpreis für Heimaey mit Fähre: '+chf(stopPrices[80])+' für zwei')
 useful('⛴️','Fährhafen Vestmannaeyjar',63.4441,-20.2738,[3],'Ankunft und Rückfahrt auf Heimaey')
 for(const [name,text,lon,lat] of extras){
  const day=text.match(/Tag (\d+)/)
  add('idee',name,lat,lon,day?[day[1]-1]:[],(extraPrices[name]?'<b>ca. '+chf(extraPrices[name])+' für zwei</b>':'<b>Eintritt frei</b> · Parken kann extra kosten')+'<br>'+safe(text),gm('Google Maps',placeURL(name)),'','★',extraPrices[name]?chf(extraPrices[name]):'')
 }

 const map=L.map('big',{fadeAnimation:false,zoomControl:false,zoomSnap:.25})
 L.control.zoom({position:'topleft'}).addTo(map);L.control.scale({imperial:false}).addTo(map)
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map)
 const layer=L.layerGroup().addTo(map)
 const lines=[]
 routes.forEach((r,i)=>{
  if(i===3){for(const v of variants)if(v.route)lines.push([i,v.route,v===variants[0]?'':'2 9','Tag 4 · '+v.name]);return}
  if(r)lines.push([i,r,i===7?'14 9':'','Tag '+(i+1)+' · '+d[i][0]])
 })
 function draw(fit){
  layer.clearLayers()
  const bounds=L.latLngBounds([])
  for(const [i,r,dash,label] of lines){
   if(only!==null&&only!==i)continue
   const line=L.polyline(r.coords.map(([x,y])=>[y,x]),{color:colors[i],weight:dash?4:5,opacity:.85,dashArray:dash||null}).addTo(layer)
   line.bindTooltip(label+' · '+r.km+' km',{sticky:true});bounds.extend(line.getBounds())
  }
  if(only===null||only===3)L.polyline([[63.5309,-20.117],[63.4441,-20.2738]],{color:colors[3],weight:3,dashArray:'3 7'}).bindTooltip('Fähre · rund 40 Min.',{sticky:true}).addTo(layer)
  for(const p of places.values()){
   if(!shown.has(p.kind)||only!==null&&!p.days.has(only))continue
   const days=[...p.days].sort((x,y)=>x-y)
   const sign=p.sign||String((only??days[0])+1)
   const pos=[p.lat,p.lon];if(p.kind!=='option'||only===3)bounds.extend(pos)
   p.marker=L.marker(pos,{icon:L.divIcon({className:'',html:'<div class="pin '+p.kind+'">'+sign+'</div>',iconSize:[26,26]}),alt:p.name,riseOnHover:true,zIndexOffset:p.kind==='wunsch'||p.kind==='belegt'?600:p.kind==='hotel'?400:p.kind==='ort'?200:0}).addTo(layer)
    .bindTooltip('<span>'+safe(p.name)+'</span>'+(p.price?' <b>'+p.price+'</b>':''),{permanent:true,direction:'right',offset:[13,0],className:p.kind==='wunsch'||p.kind==='belegt'?'name first wish':p.kind==='ort'||p.kind==='hotel'?'name first':'name'})
    .bindPopup((p.img?'<img alt="" src="'+safe(p.img)+'" onerror="this.remove()">':'')+'<strong>'+safe(p.name)+'</strong><span>'+(days.length?'Tag '+days.map(x=>x+1).join(', '):'')+'</span><span>'+p.text+'</span>'+p.links,{maxWidth:270,minWidth:210})
  }
  if(fit&&bounds.isValid())map.fitBounds(bounds,{padding:[28,28],paddingBottomRight:innerWidth<=760&&!$('legend').classList.contains('closed')?[28,innerHeight*.52+20]:[innerWidth>760?120:28,28],maxZoom:15,animate:false})
  tidy()
  document.querySelectorAll('#routes button').forEach((b,j)=>b.setAttribute('aria-pressed',String(only===null?j===0:j===only+1)))
 }
 // Beschriftungen nur zeigen, wo sie nichts verdecken: zuerst alle Preise, dann die Namen.
 function tidy(){
  const pins=[...document.querySelectorAll('#big .pin')].map(x=>x.getBoundingClientRect()),used=new Map(),edge=$('big').getBoundingClientRect().right
  const hit=(x,y)=>x.left<y.right&&x.right>y.left&&x.top<y.bottom&&x.bottom>y.top
  const rank=x=>x.classList.contains('wish')?0:x.classList.contains('first')?1:2
  const names=[...document.querySelectorAll('#big .name')].sort((x,y)=>rank(x)-rank(y)),priced=names.filter(n=>n.querySelector('b'))
  const place=(n,short)=>{
   n.classList.toggle('short',short)
   const box=n.getBoundingClientRect(),free=box.right<=edge&&!pins.some(p=>hit(p,box))&&![...used].some(([m,u])=>m!==n&&hit(u,box))
   if(free)used.set(n,box)
   return free
  }
  for(const n of priced)place(n,true)
  for(const n of names)if(!n.querySelector('b'))place(n,false);else if(used.has(n)&&!place(n,false))n.classList.add('short')
  for(const n of names)n.style.visibility=used.has(n)?'visible':'hidden'
 }
 map.on('zoomend moveend',tidy)
 for(const [kind,sign,label] of kinds){
  const n=[...places.values()].filter(p=>p.kind===kind).length
  const row=document.createElement('label')
  row.innerHTML='<span class="pin '+kind+'">'+sign+'</span><span>'+label+' ('+n+')</span><input type="checkbox" checked>'
  row.querySelector('input').onchange=e=>{e.target.checked?shown.add(kind):shown.delete(kind);draw()}
  $('kinds').append(row)
 }
 // Preisliste in der Legende: antippen zeigt den Ort auf der Karte.
 for(const [title,group] of [['Hotels',['hotel','hotelalt']],['Eure Airbnb-Wunschliste',['wunsch','belegt']],['Weitere Airbnbs',['bnb']],['Aktivitäten · für zwei',['ort','option','idee']]]){
  const box=document.createElement('details'),head=document.createElement('summary');head.textContent=title;box.append(head)
  for(const p of [...places.values()].filter(p=>group.includes(p.kind)&&p.price).sort((x,y)=>Math.min(...x.days)-Math.min(...y.days))){
   const b=document.createElement('button')
   b.innerHTML='<span>'+safe(p.name.replace('Airbnb ',''))+(p.kind==='belegt'?' <i>belegt</i>':'')+'</span><small>'+p.price+'</small>'
   b.onclick=()=>{
    if(only!==null&&!p.days.has(only))only=null
    if(!shown.has(p.kind)){shown.add(p.kind);document.querySelectorAll('#kinds input')[kinds.findIndex(k=>k[0]===p.kind)].checked=true}
    if(innerWidth<=760)fold(true)
    draw();map.setView([p.lat,p.lon],13,{animate:false});p.marker.openPopup()
   }
   box.append(b)
  }
  $('prices').append(box)
 }
 const choice=(i,html)=>{
  const b=document.createElement('button');b.innerHTML=html
  b.onclick=()=>{only=only===i?null:i;draw(true)}
  $('routes').append(b)
 }
 choice(null,'<span>🗺️</span><span>Alle Tage</span>')
 d.forEach((x,i)=>{
  const r=i===3?variants[0].route:routes[i]
  choice(i,(r?'<span class="line'+(i===7?' dash':'')+'" style="border-color:'+colors[i]+'"></span>':'<span style="width:28px;text-align:center">'+(i===1?'🚶':'✈️')+'</span>')+'<span>Tag '+(i+1)+' · '+weekday[i]+' · '+(i===3?'Fünf Varianten':x[0])+'</span><small>'+(i===3?'':r?r.km+' km':i===1?'zu Fuss':'')+'</small>')
 })
 const fold=closed=>{$('legend').classList.toggle('closed',closed);$('fold').textContent=closed?'Legende zeigen':'Legende ausblenden';$('fold').setAttribute('aria-expanded',String(!closed))}
 $('fold').onclick=()=>fold(!$('legend').classList.contains('closed'))
 if(innerWidth<=760)fold(true)
 draw(true)
 window.karte={places,map,choose:i=>{only=i;draw(true)}}
})
