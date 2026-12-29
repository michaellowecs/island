// Gesamtkarte: alle Orte aus data.js, day4.js und food.js mit Legende.
const $=id=>document.getElementById(id)
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const gm=(label,url)=>'<a target="_blank" rel="noopener" href="'+safe(url)+'">'+label+' ↗</a>'
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.body.append(s)})
load('media.js?v=bnb1').then(()=>load('airbnb.js?v=bnb1')).then(()=>load('food.js?v=bnb1')).then(()=>{
 const kinds=[
  ['ort','3','Sehenswürdigkeit im Plan'],['option','3','Optional oder Variante'],
  ['hotel','H','Hotel im Plan'],['hotelalt','H','Hotelalternative'],['bnb','A','Airbnb · Gäste-Favorit'],
  ['essen','🌱','Vegan oder laktosefrei essen'],['kaffee','☕','Guter Kaffee'],
  ['praktisch','🧭','Flughafen, Mietauto, Fähre, Einkauf'],['idee','★','Weitere Idee']
 ]
 const colors=['#0b7a75','#0b7a75','#2563eb','#c026d3','#ea580c','#059669','#b91c1c','#4338ca','#a16207','#475569']
 const weekday=['Mi','Do','Fr','Sa','So','Mo','Di','Mi','Do','Fr']
 const shown=new Set(kinds.map(x=>x[0]))
 let only=null
 const places=new Map()
 function add(kind,name,lat,lon,days,text,links,img,sign){
  const id=kind+name
  if(places.has(id)){for(const x of days)places.get(id).days.add(x);return}
  places.set(id,{kind,name,lat,lon,days:new Set(days),text,links,img,sign})
 }
 const picture=id=>dailyImages[id]!==undefined?'images/'+dailyImages[id]+'.jpg':media[id]?.[0]
 d.forEach((x,i)=>x[3].forEach(id=>{
  const variant=i===3&&variants.find(v=>v.ids.includes(id))
  const isOption=optional.includes(id)||i===8&&id===66||variant&&variant!==variants[0]
  const [name,lat,lon]=a[id]
  if([...places.values()].some(p=>p.name===name)){for(const p of places.values())if(p.name===name)p.days.add(i);return}
  add(isOption?'option':'ort',name,lat,lon,[i],variant?'Variante: '+variant.name:'',gm('Google Maps',placeURL(name,id))+(media[id]?.[1]?gm('Infos',media[id][1]):''),picture(id))
 }))
 const nights={}
 d.slice(0,8).forEach((x,i)=>(nights[x[4]]??=[]).push(i))
 for(const k in nights)add('hotel',h[k][0],h[k][1],h[k][2],[...nights[k],...nights[k].map(i=>i+1)],nights[k].map(i=>(21+i)+'.–'+(22+i)+'. Juli').join(', '),gm('Google Maps',placeURL(h[k][0]))+gm('Website',media[hotelImages[k]][1]),media[hotelImages[k]][0],'H')
 for(const [k,i] of [[9,2],[10,4]])add('hotelalt',h[k][0],h[k][1],h[k][2],[i],'Alternative, nicht im Plan',gm('Google Maps',placeURL(h[k][0]))+gm('Website',media[hotelImages[k]][1]),media[hotelImages[k]][0],'H')
 for(const x of bnbs)add('bnb',x.name,x.lat,x.lon,Array.from({length:x.stay[1]+1},(_,j)=>x.stay[0]+j),'★ '+x.rating+' ('+x.reviews+') · CHF '+x.price+' für '+x.stay[1]+(x.stay[1]>1?' Nächte':' Nacht')+'<br>'+x.text+'<br>Position ungefähr',gm('Airbnb',x.url)+gm('Google Maps',placeURL(x.name)),media['bnb'+x.id][0],'A')
 meals.forEach((rows,i)=>Object.values(rows).flat().forEach(k=>{
  const x=eat[k],coffee=x.tag==='kaffee'
  add(coffee?'kaffee':'essen',x.n,x.lat,x.lon,[i],'<b>'+eatTags[x.tag]+'</b><br>'+safe(x.text)+'<br>🕒 '+safe(x.time),gm('Google Maps',eatURL(x))+gm('Infos',x.site),x.img,coffee?'☕':'🌱')
 }))
 const useful=(sign,name,lat,lon,days,text)=>add('praktisch',name,lat,lon,days,text,gm('Google Maps','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name+', Iceland')),'',sign)
 useful('✈️','Keflavík Airport',63.996,-22.624,[0,8,9],'Ankunft 21. Juli um 16:00 Uhr, Abflug 30. Juli um 01:05 Uhr')
 useful('🚗','Hertz Keflavík Airport',63.9977,-22.63,[0,8],'RAV4 abholen und am 29. Juli gegen 21:30 Uhr zurückgeben')
 useful('🛒','Krónan Selfoss',63.9377,-21.0018,[2],'Picknick für Tag 4 und 5 einkaufen')
 useful('🛒','Bónus Selfoss',63.9381,-20.9737,[2],'Picknick für Tag 4 und 5 einkaufen')
 useful('⛴️','Fährhafen Landeyjahöfn',63.5309,-20.117,[3],'Fähre nach Heimaey, rund 40 Minuten')
 useful('⛴️','Fährhafen Vestmannaeyjar',63.4441,-20.2738,[3],'Ankunft und Rückfahrt auf Heimaey')
 for(const [name,text,lon,lat] of extras){
  const day=text.match(/Tag (\d+)/)
  add('idee',name,lat,lon,day?[day[1]-1]:[],safe(text),gm('Google Maps',placeURL(name)),'','★')
 }

 const map=L.map('big',{zoomControl:false,zoomSnap:.25})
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
   L.marker(pos,{icon:L.divIcon({className:'',html:'<div class="pin '+p.kind+'">'+sign+'</div>',iconSize:[26,26]}),alt:p.name,riseOnHover:true,zIndexOffset:p.kind==='hotel'?400:p.kind==='ort'?200:0}).addTo(layer)
    .bindTooltip(safe(p.name),{permanent:true,direction:'right',offset:[13,0],className:p.kind==='ort'||p.kind==='hotel'?'name first':'name'})
    .bindPopup((p.img?'<img alt="" src="'+safe(p.img)+'" onerror="this.remove()">':'')+'<strong>'+safe(p.name)+'</strong><span>'+(days.length?'Tag '+days.map(x=>x+1).join(', '):'')+'</span><span>'+p.text+'</span>'+p.links,{maxWidth:270,minWidth:210})
  }
  if(fit&&bounds.isValid())map.fitBounds(bounds,{padding:[28,28],paddingBottomRight:innerWidth<=760&&!$('legend').classList.contains('closed')?[28,innerHeight*.52+20]:[28,28],maxZoom:15,animate:false})
  tidy()
  document.querySelectorAll('#routes button').forEach((b,j)=>b.setAttribute('aria-pressed',String(only===null?j===0:j===only+1)))
 }
 // Namen nur zeigen, wo sie weder einen Punkt noch einen anderen Namen verdecken.
 function tidy(){
  const pins=[...document.querySelectorAll('#big .pin')].map(x=>x.getBoundingClientRect()),used=[]
  const hit=(x,y)=>x.left<y.right&&x.right>y.left&&x.top<y.bottom&&x.bottom>y.top
  const names=[...document.querySelectorAll('#big .name')].sort((x,y)=>y.classList.contains('first')-x.classList.contains('first'))
  for(const n of names){
   const box=n.getBoundingClientRect(),free=!pins.some(p=>hit(p,box))&&!used.some(u=>hit(u,box))
   n.style.visibility=free?'visible':'hidden'
   if(free)used.push(box)
  }
 }
 map.on('zoomend moveend',tidy)
 for(const [kind,sign,label] of kinds){
  const n=[...places.values()].filter(p=>p.kind===kind).length
  const row=document.createElement('label')
  row.innerHTML='<span class="pin '+kind+'">'+sign+'</span><span>'+label+' ('+n+')</span><input type="checkbox" checked>'
  row.querySelector('input').onchange=e=>{e.target.checked?shown.add(kind):shown.delete(kind);draw()}
  $('kinds').append(row)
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
