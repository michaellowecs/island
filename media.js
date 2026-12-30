const media = {
  "17": [
    "https://res.cloudinary.com/itb-database/image/upload/s--IYdPkmFr--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/rrfeuwueonvfsviz2osp?v=1798193814",
    "https://www.south.is/en/place/kvernufoss-waterfall"
  ],
  "21": [
    "https://res.cloudinary.com/itb-database/image/upload/s--4RSz7q6a--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/sttydcclppjcevl9vubd?v=1798193814",
    "https://www.south.is/en/place/solheimajokull"
  ],
  "26": [
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Idyllic_landscape_with_a_waterfall_%28Unsplash%29.jpg/3840px-Idyllic_landscape_with_a_waterfall_%28Unsplash%29.jpg",
    "https://en.wikipedia.org/wiki/Seljalandsfoss"
  ],
  "28": [
    "https://upload.wikimedia.org/wikipedia/commons/8/87/Fjalls%C3%A1rl%C3%B3n_Iceland_2016_06.jpg",
    "https://en.wikipedia.org/wiki/Fjalls%C3%A1rl%C3%B3n"
  ],
  "30": [
    "https://upload.wikimedia.org/wikipedia/commons/2/2b/Iceland_2008-05-27_%282684049831%29.jpg",
    "https://en.wikipedia.org/wiki/Fja%C3%B0r%C3%A1rglj%C3%BAfur"
  ],
  "31": [
    "https://res.cloudinary.com/itb-database/image/upload/s--WPy3sByi--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/dzmx9j2db7tlhmx5udps?v=1798193814",
    "https://www.south.is/en/place/dyrholaey"
  ],
  "41": [
    "https://res.cloudinary.com/itb-database/image/upload/s--h8piHvVv--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/ee50e1a2040f97c0f763fd34cfaa81db?v=1798193814",
    "https://www.south.is/en/place/geysir-geothermal-area"
  ],
  "44": [
    "https://res.cloudinary.com/itb-database/image/upload/s--QHcmgL9B--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/c049890f0c22abd14093e9c134cb9f8e?v=1798193814",
    "https://www.south.is/en/place/thingvellir"
  ],
  "52": [
    "https://res.cloudinary.com/itb-database/image/upload/s--06Sjw79P--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/boxdqvtcfduw4j6mofgo?v=1798193814",
    "https://www.south.is/en/place/breidamerkursandur"
  ],
  "57": [
    "https://res.cloudinary.com/itb-database/image/upload/s--U65vLf-G--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/d18f25349010b6bbed728c02762bffa8?v=1798193814",
    "https://www.south.is/en/place/skaftafell"
  ],
  "61": [
    "https://cdn.sanity.io/images/ieq3wokz/production/ca0cc454a0f3d0204e2ef2af329533a4bf4df3fb-1600x1222.jpg?w=1200&q=80&fm=jpg&fit=max",
    "https://www.harpa.is/en"
  ],
  "62": [
    "https://www.skylagoon.com/getContentAsset/e1d36e14-3acb-4735-9b2a-f23153b19030/dfc3d011-8f63-43f6-9ed8-4b444333a1d0/OG-Together-in-Sauna-Big-Window.jpg%3Flanguage=en-CA",
    "https://www.skylagoon.com/"
  ],
  "63": [
    "https://res.cloudinary.com/itb-database/image/upload/s--r7a_HqQI--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/p7qrqorqnlebenr6hkia?v=1798193814",
    "https://www.south.is/en/place/gljufrabui"
  ],
  "land": [
    "https://landhotel.is/wp-content/uploads/2025/11/LandHotel_Aurora-5.jpg",
    "https://landhotel.is/"
  ],
  "foss": [
    "https://www.islandshotel.is/media/x1ulrvxl/fh-glacier-lagoon-external.jpg?width=1200&height=630&mode=crop",
    "https://www.islandshotel.is/hotels-in-iceland/fosshotel-glacier-lagoon"
  ],
  "sand": [
    "https://images.prismic.io/keahotels/ZkyZUiol0Zci9UaS_B_32047-2-.jpg?auto=format%2Ccompress&fit=max&w=800",
    "https://www.keahotels.is/sand-hotel"
  ],
  "kria": [
    "https://static.wixstatic.com/media/66ea2d_6053fd94256d46e89c7efb6165e25e4d~mv2.jpg",
    "https://www.hotelkria.is/"
  ]
}
const dailyImages={60:0,43:1,27:2,39:3,55:4,7:5,53:6,45:7,71:10,74:11,79:12,77:13,80:14,82:15,83:16,84:17,85:18,88:19,87:2}
const hotelImages={1:'land',2:'kria',3:'foss',8:'sand',9:'south',10:'katla',11:'aurora',12:'alda',13:'mid',14:'skuggi'}
Object.assign(media,{skuggi:['https://images.prismic.io/keahotels/ZgKaWscYqOFdyFOj_KEA-Skuggi-5-1--2-.jpg?auto=format,compress&fit=max&w=900','https://www.keahotels.is/skuggi-hotel'],alda:['https://www.icelandhotelcollectionbyberjaya.com/static/extras/images/lg/alda-hotel-deluxe-room-01848.jpg','https://www.icelandhotelcollectionbyberjaya.com/en/hotels/reykjavik/hotel-alda-reykjavik'],mid:['https://1953339473.rsc.cdn77.org/storage/app/media/1.%20SEO%20myndir/1.%20Hotels/Mi%C3%B0gar%C3%B0ur/Rooms/midgardur-centerhotels-reykjavik-deluxe-room-overview_1120x700.jpg','https://www.centerhotels.com/en/hotel-midgardur-reykjavik']})
function placePreview(name,id,hotel=false){
 const maps=placeURL(name,id)
 const locationIndex=dailyImages[id]
 const local=locationIndex!==undefined
 const src=local?'images/'+locationIndex+'.jpg':media[id]?.[0]
 const url=local&&locationIndex<8?'https://en.wikipedia.org/wiki/'+encodeURIComponent(['Hallgrímskirkja','Gullfoss','Landmannalaugar','Skógafoss','Reynisfjara','Svartifoss','Jökulsárlón','Vík_í_Mýrdal'][locationIndex]):media[id]?.[1]
 const author={26:'Robert Lukeman · CC0',28:'Unukorno · CC BY 4.0',30:'Guillaume Baviere · CC BY 2.0'}[id]
 let credit=''
 if(author)credit='<small><a target="_blank" href="https://commons.wikimedia.org/wiki/File:'+src.split('/').pop()+'">'+author.split(' · ')[0]+'</a> · <a href="https://creativecommons.org/'+({26:'publicdomain/zero/1.0',28:'licenses/by/4.0',30:'licenses/by/2.0'}[id])+'/">'+author.split(' · ')[1]+'</a></small>'
 if(locationIndex>9)credit='<small><a target="_blank" href="https://commons.wikimedia.org/wiki/File:'+photos[locationIndex][1]+'">'+photos[locationIndex][2]+'</a> · '+licenseText(photos[locationIndex][3])+'</small>'
 return '<div class="place">'+(src?'<a href="'+url+'" target="_blank"><img loading="lazy" referrerpolicy="no-referrer" alt="'+safe(name)+'" src="'+safe(src)+'"></a>':'')+'<div><strong>'+safe(name)+'</strong><br><a target="_blank" href="'+maps+'">Ort in Maps ↗</a>'+(url?' · <a target="_blank" href="'+url+'">'+(isBnb(name)?'Airbnb':hotel?'Hotelwebsite':'Ortsinfo')+' ↗</a>':'')+credit+'</div></div>'
}
function hotelPreview(i){
 const day=trip.days[i],idx=h.findIndex(x=>x[0]===day.hotel)
 return placePreview(day.hotel,idx>=0?hotelImages[idx]:undefined,true)
}

Object.assign(media,{"64":["https://res.cloudinary.com/itb-database/image/upload/s--Ubj-P9tB--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/ServiceProviders/3cf220ffb40bdfe10895d8e1eace8830?v=1798355986","https://www.visitreykjanes.is/en/service/the-blue-lagoon"],"65":["https://katlatrack.is/wp-content/uploads/2018/10/katlatrack3.jpg","https://katlatrack.is/project/fasttrack-ice-cave-tour/"],"66":["https://res.cloudinary.com/itb-database/image/upload/s--fPIc76AG--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/eacca7210f1754e9535af2b1e33f5670?v=1798359465","https://www.south.is/en/place/reykjadalur-valley"],"67":["https://elding.is/sites/default/files/styles/landscape_large/public/activity_photos/7579804.jpg?h=56d0ca2e&itok=g6Eq4kHD","https://elding.is/reykjavik-classic-whale-watching"],"68":["https://adventures.is/media/238442/m-glacier-wonders.jpg","https://adventures.is/iceland/day-tours/glacier-tours/glacier-tours-on-vatnajokull/glacier-wonders/"],"south":["https://hotelsouthcoast.is/wp-content/uploads/2019/04/sbt-600x380.jpg","https://hotelsouthcoast.is/"],"katla":["https://images.prismic.io/keahotels/Zov_2x5LeNNTw6Gy_DSCF5705.jpg?auto=format%2Ccompress&fit=max&w=800","https://www.keahotels.is/hotel-katla"]})

function placeURL(name,id){
 const q=({44:'Þingvellir National Park',41:'Geysir Haukadalur',55:'Reynisfjara Beach',52:'Diamond Beach Jökulsárlón',65:'Katlatrack Vík',66:'Reykjadalur Hot Spring Thermal River',67:'Elding Whale Watching Reykjavík',68:'Skaftafell Visitor Centre',70:'Kerid Crater',71:'Skogar Museum',72:'Solheimasandur Plane Wreck Parking',73:'Eldhraun Lava Field',74:'Viking Cafe Stokksnes',75:'Bridge Between Continents',76:'Gunnuhver',77:'Sun Voyager',78:'Perlan',79:'Rainbow Street Reykjavik',80:'Heimaey',81:'Eldfell',82:'Storhofdi Puffin Lookout',84:'Gjain',86:'Secret Lagoon Fludir',87:'Landmannalaugar',88:'Hveradalir Kerlingarfjoll'})[id]||name
 return 'https://www.google.com/maps/search/?api=1&query='+mapsPlace(q)
}
function listPlaces(){
 const link=(name,id)=>'<a target="_blank" rel="noopener" href="'+placeURL(name,id)+'">'+safe(name)+' ↗</a>'
 const hotels=[...new Set(trip.days.slice(0,9).map(x=>x.hotel.trim()).filter(x=>x&&x!==noHotel))]
 const options=[1,2,3,8,9,10,12,13,14].map(i=>h[i][0]).filter(x=>!hotels.includes(x))
 let list='<h3>Unterkünfte im Plan</h3>'+hotels.map(x=>link(x)).join('')
 list+='<h3>Eure Airbnb-Wunschliste</h3>'+bnbs.filter(x=>x.wish&&!hotels.includes(x.name)).map(x=>link(x.name+(x.busy?' (belegt)':'')).replace(/href="[^"]*"/,'href="'+placeURL(x.name)+'"')).join('')
 list+='<h3>Weitere Airbnbs</h3>'+bnbs.filter(x=>!x.wish&&!hotels.includes(x.name)).map(x=>link(x.name)).join('')
 if(options.length)list+='<h3>Hotelalternativen</h3>'+options.map(x=>link(x)).join('')
 trip.days.forEach((day,i)=>{
 if(!day.stops.length)return
 list+='<h3>Tag '+(i+1)+' · '+d[i][0]+'</h3>'+day.stops.map(x=>link(x.name+(x.off?' (optional)':''),x.id).replace(encodeURIComponent(' (optional), Iceland'),encodeURIComponent(', Iceland'))).join('')
 })
 const out=$('savedPlaces')
 if(out.dataset.last!==list){out.innerHTML=list;out.dataset.last=list}
}

media.aurora=['https://cdn.sanity.io/images/zabp9mt6/production/6f68f16c1f95fe339d77a4e0bbe52cf6e86adb11-2812x2088.jpg?w=800','https://www.aurorahotel.is/']

media[69]=['images/8.jpg','https://www.google.com/maps/search/?api=1&query=Old+Harbour+Reykjavik']
Object.assign(media,{"70":["https://res.cloudinary.com/itb-database/image/upload/s--ODaVhb6J--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/pvik0gjvd6zz9xouhxwx","https://www.south.is/en/place/kerid-crater"],"71":["images/10.jpg","https://www.skogasafn.is/"],"72":["https://res.cloudinary.com/itb-database/image/upload/s--BYFQuzB---/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/aigb50kxvjr5qkt8t8yh","https://www.south.is/en/place/solheimasandur"],"73":["https://res.cloudinary.com/itb-database/image/upload/s--VHXj0Cl9--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/efvhat4kgofhaor5ldf6","https://www.south.is/en/place/skaftareldahraun-lava-field"],"74":["images/11.jpg","https://www.visiticeland.com/things-to-do/viking-cafe-guesthouse/"],"75":["https://res.cloudinary.com/itb-database/image/upload/s--cQaNXiUl--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/pvvvntjzbn0rpsxmqybo","https://www.visitreykjanes.is/en/place/bridge-between-continents"],"76":["https://res.cloudinary.com/itb-database/image/upload/s--aDv2d21B--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/euzq7oum3bhgsspqqtfd","https://www.visitreykjanes.is/en/place/gunnuhver"]})
Object.assign(media,{77:['images/13.jpg','https://en.wikipedia.org/wiki/Sun_Voyager'],78:['https://hosted.blobify.io/perlan/spaces/main/assets/media/ast_6gZR4hVpQYMru-SUMCRgDg.jpg','https://perlan.is/'],79:['images/12.jpg','https://visitreykjavik.is/']})
function licenseText(x){return x==='pd'?'Public Domain':'<a target="_blank" href="https://creativecommons.org/licenses/'+x+'/">CC '+x.toUpperCase().replace('/',' ')+'</a>'}
Object.assign(media,{80:['images/14.jpg','https://en.wikipedia.org/wiki/Heimaey'],81:['https://res.cloudinary.com/itb-database/image/upload/s--0rUvnsWp--/c_fill,dpr_auto,f_auto,h_600,q_auto:eco,w_800/v1/Places/g8nqf1zqfvjpkajvme4b','https://www.south.is/en/place/eldfell'],82:['images/15.jpg','https://herjolfur.is/en'],83:['images/16.jpg','https://en.wikipedia.org/wiki/Hj%C3%A1lparfoss'],84:['images/17.jpg','https://en.wikipedia.org/wiki/Gj%C3%A1in'],85:['images/18.jpg','https://www.icelandia.com/inspiration/visit-haifoss-waterfall'],86:['https://secretlagoon.is/wp-content/uploads/2021/01/v0a0746.jpg','https://secretlagoon.is/'],87:['images/2.jpg','https://parka.is/parking/landmannalaugar/'],88:['images/19.jpg','https://en.wikipedia.org/wiki/Kerlingarfj%C3%B6ll']})
