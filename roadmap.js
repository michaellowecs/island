(()=>{
 const map=L.map('roadMap',{scrollWheelZoom:false,preferCanvas:true})
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
  maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
 }).addTo(map)
 const layer=L.layerGroup().addTo(map)
 const names=[
 [],[],['Þingvellir','Geysir','Gullfoss','Kerið'],[],
 ['Seljalandsfoss und Gljúfrabúi','Skógafoss','Skógar · Torfhäuser und Kvernufoss','Sólheimajökull'],
 ['Reynisfjara','Dyrhólaey','Eldhraun','Fjaðrárgljúfur','Skaftafell · Svartifoss'],
 ['Fjallsárlón','Jökulsárlón','Diamond Beach','Vestrahorn'],['Vík','Reykjadalur'],['Gunnuhver','Brücke zwischen den Kontinenten'],[]
 ]
 let current=-1
 const reverse=([x,y])=>[y,x]
 function info(){
 $('mapInfo').innerHTML=current<0?'Wähle einen Tag für die Stopps und die Navigation.':
 '<strong>Tag '+(current+1)+' · '+d[current][0]+'</strong><br>'+h[d[current][2]][0]+' → '+via[current]+' → '+h[d[current][4]][0]+'<div class="navlinks">'+route(current)+'</div>'
 }
 // Preis zum Namen: Unterkunft pro Nacht, Aktivität für zwei.
 const priceTag=title=>{
 const stay=isBnb(title),day=d.find(x=>x[4]&&h[x[4]][0]===title)
 if(stay)return ' · '+chf(stay.night)+'/Nacht'
 if(day)return ' · '+chf(day[5])+'/Nacht'
 const id=title.startsWith('Skógar')?71:title.startsWith('Fährhafen')?80:Object.keys(stopPrices).find(k=>a[k][0].startsWith(title))
 return id?' · '+chf(stopPrices[id])+' für zwei':''
 }
 window.refreshRoadLinks=info
 function show(i){
 current=i;layer.clearLayers()
 const bounds=L.latLngBounds([]),markers=new Map()
 function mark(p,title,hotel,j){
 const key=p.join(',')
 if(!markers.has(key))markers.set(key,{p,title,hotel,days:new Set()})
 markers.get(key).days.add(j)
 bounds.extend(reverse(p))
 }
 routes.forEach((r,j)=>{
 if(i!==-1&&i!==j)return
 if(j===9){mark([-22.624,63.996],'KEF · Abflug 01:05 Uhr',false,j);return}
 if(j===1){mark(routes[0].points.at(-1),h[8][0],true,j);for(const id of [60,79,77,61,69])mark([a[id][2],a[id][1]],a[id][0],false,j);return}
 if(j===3&&!r){mark(routes[2].points.at(-1),'Landhotel · TREX',true,j);mark([-19.067,63.983],'Landmannalaugar · Bus',false,j);return}
 const path=r.coords.map(reverse)
 const line=L.polyline(path,{color:j>=7?'#1659ba':'#087b68',weight:j>=7?3:6,opacity:.88}).addTo(layer)
 line.bindTooltip('Tag '+(j+1)+' · '+r.km+' km').on('click',()=>show(j))
 bounds.extend(line.getBounds())
 r.points.forEach((p,k)=>{
 const endpoint=k===0||k===r.points.length-1
 const title=endpoint?h[k===0?d[j][2]:d[j][4]][0]:(j===3?variant().names:names[j])[k-1]
 mark(p,title,endpoint,j)
 })
 })
 // Gewählte Airbnbs zusätzlich zeigen, die Linien bleiben die Ausgangsroute.
 for(const x of bnbs)trip.days.forEach((day,j)=>{if(day.hotel===x.name&&(i===-1||i===j||i===j+1))mark([x.lon,x.lat],x.name,true,j)})
 routes.forEach((_,j)=>{
 if(i!==-1&&i!==j)return
 for(const k of dayFood(j)){
 const x=eat[k]
 L.circleMarker([x.lat,x.lon],{radius:6,color:'white',weight:2,fillColor:x.tag==='kaffee'?'#7a4a21':'#4c9a2a',fillOpacity:1}).addTo(layer).bindTooltip((x.tag==='kaffee'?'☕ ':'🌱 ')+x.n).bindPopup('<strong>'+safe(x.n)+'</strong><br>'+safe(x.text)+'<br>'+gm('Google Maps',eatURL(x)))
 if(i!==-1)bounds.extend([x.lat,x.lon])
 }
 })
 for(const {p,title,hotel,days} of markers.values()){
 const pos=reverse(p)
 const marker=L.circleMarker(pos,{radius:hotel?8:6,color:'white',weight:2,fillColor:hotel?'#c65a17':'#113e54',fillOpacity:1}).addTo(layer)
 marker.bindTooltip(title+priceTag(title))
 marker.bindPopup('<strong>'+title+priceTag(title)+'</strong><br>'+gm('Ort in Google Maps','https://www.google.com/maps/search/?api=1&query='+pos.join(','))+'<br>'+[...days].map(j=>'Tag '+(j+1)+' · '+route(j,true)).join('<br>'))
 }
 map.invalidateSize().fitBounds(bounds,{padding:[24,24],maxZoom:14,animate:false})
 Array.from($('mapDays').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i+1))
 info()
 }
 for(let i=-1;i<10;i++){
 const b=document.createElement('button')
 b.textContent=i<0?'Alle':'Tag '+(i+1)
 b.onclick=()=>show(i)
 $('mapDays').append(b)
 }
 $('map').addEventListener('toggle',()=>{if($('map').open)show(current)})
 window.redrawRoad=()=>show(current)
 window.showRoadDay=i=>{$('map').open=true;show(i);$('map').scrollIntoView()}
 show(-1)
})()
