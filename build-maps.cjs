// Erstellt Island-2027.kml und Tag-1.kml bis Tag-10.kml aus dem Reiseplan: node build-maps.cjs
const fs=require('fs')
const plan=files=>Function('document','window','$','location',files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+';return {a,h,d,routes,via,media,placeURL,hotelImages,variants,eat,meals,eatTags,eatURL,optional,extras,bnbs,stopPrices,extraPrices,altHotelPrices,altHotelDays,hotelNotes,chf}')
const {a,h,d,routes,via,media,placeURL,hotelImages,variants,eat,meals,eatTags,eatURL,optional,extras,bnbs,stopPrices:prices,extraPrices,altHotelPrices,altHotelDays,hotelNotes,chf}=plan(['data.js','media.js','airbnb.js','routes.js','day4.js','food.js'])({}, {}, ()=>({}), {})
const isOptional=(i,id)=>optional.includes(id)||i===8&&id===66
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;')
const hm=m=>Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min'
const range='21. bis 30. Juli 2027'
const mark=(name,text,style,lon,lat)=>`<Placemark><name>${esc(name)}</name><description>${esc(text)}</description><styleUrl>#${style}</styleUrl><Point><coordinates>${lon},${lat},0</coordinates></Point></Placemark>`
const icon=(id,color)=>`<Style id="${id}"><IconStyle><color>${color}</color><Icon><href>https://maps.google.com/mapfiles/kml/pushpin/wht-pushpin.png</href></Icon></IconStyle></Style>`
const styles=icon('stop','ff917309')+icon('hotel','ff233ac2')+icon('bnb','ff5f1ce3')+icon('wish','ff0000e6')+icon('extra','ff9d4281')+icon('food','ff2a9a4c')+icon('coffee','ff214a7a')+icon('airport','ff533825')+'<Style id="road"><LineStyle><color>ff687b08</color><width>5</width></LineStyle></Style>'
const doc=(name,body)=>`<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${esc(name)}</name>${styles}${body}</Document></kml>\n`
const nights={}
d.slice(0,9).forEach((x,i)=>{if(x[4])(nights[x[4]]??=[]).push(i)})
const hotel=(k,text)=>{const n=nights[k]||[],stays=n.filter(x=>!n.includes(x-1)).map(x=>{let e=x;while(n.includes(e+1))e++;return `${21+x}.–${22+e}.07.`}).join(' und ');return mark(h[k][0]+' · '+chf(n.length?d[n[0]][5]:altHotelPrices[k])+'/Nacht',(text||`${stays} · ca. CHF ${d[n[0]][5]} pro Doppelzimmer und Nacht`)+'\n'+(media[hotelImages[k]]?.[1]||'')+'\n'+placeURL(h[k][0]),'hotel',h[k][2],h[k][1])}
const alt=k=>hotel(+k,`Hotelalternative · ca. ${chf(altHotelPrices[k])} pro Doppelzimmer und Nacht`+(hotelNotes[k]?'\n'+hotelNotes[k]:''))
const airport=mark(h[0][0],'21.07. Landung 16:00 Uhr · 29.07. Hertz-Rückgabe ca. 21:30 Uhr · 30.07. Abflug 01:05 Uhr\n'+placeURL('Keflavík Airport'),'airport',h[0][2],h[0][1])
const bnb=x=>mark(x.name+' · '+chf(x.night)+'/Nacht'+(x.busy?' (belegt)':''),`${x.busy?x.busy+'\nPreis an freien Tagen\n':''}${21+x.stay[0]}.–${21+x.stay[0]+x.stay[1]}.07. · CHF ${x.price} gesamt · Gäste-Favorit ★ ${x.rating} (${x.reviews})\n${x.text}\n${x.way}\nPosition ungefähr\n${x.url}`,x.wish?'wish':'bnb',x.lon,x.lat)
const bnbFolder=list=>[['Eure Airbnb-Wunschliste',list.filter(x=>x.wish)],['Weitere Airbnbs',list.filter(x=>!x.wish)]].map(([n,l])=>l.length?folder(n,l.map(bnb).join('')):'').join('')
function content(i,v){
 if(i===3&&!v)return variants.map(x=>content(3,x)).join('')
 const [,,from,,to]=d[i],time=v?v.time:d[i][1],ids=v?v.ids:d[i][3],tip=v?v.tip:d[i][6],r=v?v.route:routes[i],way=v?v.via:via[i]
 const stops=ids.map(id=>mark(`T${i+1} · ${a[id][0]}${v&&v!==variants[0]?' (Variante)':''}${isOptional(i,id)?' (optional)':''}${prices[id]?' · '+chf(prices[id]):''}`,[`${21+i}.07.2027 · ${time}`,prices[id]?'Richtwert für zwei CHF '+prices[id]:'Eintritt frei, Parken kann extra kosten',tip,media[id]?.[1]||'',placeURL(a[id][0],id)].filter(Boolean).join('\n'),isOptional(i,id)||v&&v!==variants[0]?'extra':'stop',a[id][2],a[id][1])).join('')
 const line=r?`<Placemark><name>Tag ${i+1}${v?' · '+v.title:''} · ${r.km} km · ca. ${hm(r.min)}</name><description>${esc([h[from][0],...(v||way.includes('→')?[way]:[]),h[to][0]].join(' → '))} · Reine Fahrzeit ohne Pausen. OSRM / © OpenStreetMap-Mitwirkende</description><styleUrl>#road</styleUrl><LineString><tessellate>1</tessellate><coordinates>${r.coords.map(c=>c.join(',')).join(' ')}</coordinates></LineString></Placemark>`:''
 return stops+line
}
const folder=(name,body)=>`<Folder><name>${esc(name)}</name>${body}</Folder>`
const food=keys=>keys.length?folder('Vegan essen und Kaffee',[...new Set(keys)].map(k=>{const x=eat[k];return mark((x.tag==='kaffee'?'☕ ':'🌱 ')+x.n,[eatTags[x.tag],x.text,x.time,x.site,eatURL(x)].join('\n'),x.tag==='kaffee'?'coffee':'food',x.lon,x.lat)}).join('')):''
for(let i=0;i<10;i++){
 const [title,,from,,to]=d[i],r=routes[i]
 const ends=[...new Set([from,to])].map(k=>k?hotel(k):airport).join('')+Object.keys(altHotelDays).filter(k=>altHotelDays[k].includes(i)).map(alt).join('')
 fs.writeFileSync(`Tag-${i+1}.kml`,doc(`Tag ${i+1} · ${r?r.km+' km · ca. '+hm(r.min):d[i][1]} · ${21+i}. Juli 2027`,folder(`Tag ${i+1} · ${i===3?'Fünf Varianten':title}`,content(i)+ends)+bnbFolder(bnbs.filter(x=>i>=x.stay[0]&&i<x.stay[0]+x.stay[1]))+food(Object.values(meals[i]).flat())))
}
fs.writeFileSync('Island-2027.kml',doc('Südisland · '+range,d.map((x,i)=>content(i)&&folder(`Tag ${i+1} · ${i===3?'Fünf Varianten':x[0]}`,content(i))).join('')+folder('Hotels und Flughafen',Object.keys(nights).map(k=>hotel(+k)).join('')+Object.keys(altHotelDays).map(alt).join('')+airport)+bnbFolder(bnbs)+food(Object.keys(eat))+folder('Weitere Ideen',extras.map(([n,t,x,y])=>mark(n+(extraPrices[n]?' · '+chf(extraPrices[n]):''),t+(extraPrices[n]?'\nRichtwert für zwei':'\nEintritt frei, Parken kann extra kosten')+'\n'+placeURL(n),'extra',x,y)).join(''))))
