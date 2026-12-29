// Airbnb-Alternativen: alle mit dem Label „Gäste-Favorit“, Preise für zwei Erwachsene aus der Airbnb-Suche vom 29.12.2026.
// Aufenthalt = [erster Tag, Nächte], price = Gesamtpreis des Aufenthalts in CHF. Der erste Eintrag je Aufenthalt ist die Empfehlung.
const im='https://a0.muscache.com/im/pictures/'
const bnbs=[
{stay:[0,2],id:'53727993',name:'Airbnb Best View · Reykjavík',price:664,rating:'4.91',reviews:401,lat:64.14123,lon:-21.91247,img:'miso/Hosting-53727993/original/51983265-7af7-4840-9134-69039170751b.jpeg',text:'Helle, moderne Wohnung mit Blick über die Stadt. Küche, Nespresso, Waschmaschine, Lift und Gratisparkplatz.',way:'Rund 10 Min. zu Fuss zur Hallgrímskirkja'},
{stay:[0,2],id:'1252067263042797686',name:'Airbnb Central Apartment · Reykjavík',price:702,rating:'5.0',reviews:31,lat:64.1423,lon:-21.9124,img:'hosting/Hosting-1252067263042797686/original/410771e9-b8b8-4ea9-b4be-c4c09617e7fb.jpeg',text:'Stilvolle Wohnung in dunklen Tönen mit Kingsize-Bett. Küche, Waschmaschine, Lift und laut Titel ein Parkplatz.',way:'Rund 10 Min. zu Fuss zur Hallgrímskirkja'},
{stay:[2,2],id:'49260212',name:'Airbnb Afternoon Cottage 6 · Hekla',price:649,rating:'4.94',reviews:184,lat:63.95102,lon:-19.99744,img:'miso/Hosting-49260212/original/f4140d08-0d90-44e3-9a0d-285020523362.jpeg',text:'Schwarzes Häuschen allein in der Weite, mit grossen Fenstern, Küche und Kaffeemaschine.',way:'Tag 3 rund 20 Min. länger als zum Landhotel, zur Fähre an Tag 4 gleich weit. Zum TREX-Bus beim Landhotel 28 Min.'},
{stay:[2,2],id:'44288675',name:'Airbnb Urriðafoss Waterfall Lodge 1',price:803,rating:'4.98',reviews:312,lat:63.92384,lon:-20.67396,img:'590dbb93-b826-411e-9fc0-bacf2a744db4.jpg',text:'Modernes Tiny House mit Glasfront, Küche und privatem Hot Tub beim Wasserfall Urriðafoss.',way:'Ab Selfoss nur 18 Min. Zur Fähre 56 Min., zum TREX-Bus 26 Min.'},
{stay:[2,2],id:'42164367',name:'Airbnb Modern Glass Cottage Blár · Hella',price:1200,rating:'4.97',reviews:604,lat:63.84182,lon:-20.35011,img:'miso/Hosting-42164367/original/260091e1-dc9c-4025-b13f-98a4e5fa74ff.jpeg',text:'Glashaus im Lavafeld mit privatem Hot Tub und Küche. Das Highlight, aber fast doppelt so teuer wie das Landhotel.',way:'Zur Fähre an Tag 4 nur 39 Min., also rund 20 Min. kürzer'},
{stay:[4,1],id:'808479191010331679',name:'Airbnb Black Beach Suites Superior · Vík',price:611,rating:'4.93',reviews:105,lat:63.4361,lon:-19.0616,img:'miso/Hosting-808479191010331679/original/c5851279-f606-48c0-9338-43efe0b8265f.jpeg',text:'Neue Design-Suite mit Balkon, Meerblick und Küche.',way:'5 Min. bis Reynisfjara, 8 Min. bis Vík'},
{stay:[4,1],id:'659998540653999229',name:'Airbnb Mountainside Apartment · Rauðafell',price:227,rating:'4.93',reviews:343,lat:63.54309,lon:-19.59973,img:'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NjU5OTk4NTQwNjUzOTk5MjI5/original/672de330-4366-47c4-b080-44955d4bfc1f.jpeg',text:'Schlichte, renovierte Wohnung mit Küche und neuem Bad auf einem Hof bei Skógar. Der Spartipp.',way:'36 Min. vor Vík, an Tag 6 also entsprechend früher losfahren'},
{stay:[5,2],id:'586933044671977123',name:'Airbnb Private Cottage · Öræfi',price:748,rating:'4.95',reviews:98,lat:63.90569,lon:-16.72724,img:'5b806e56-f2d9-472f-a43f-239cc993d103.jpg',text:'Neues Holzhaus unter dem Gletscher mit Terrasse und grossen Fenstern. Nur Kochnische, zwei Einzelbetten zusammengeschoben.',way:'10 Min. vom Fosshotel entfernt, näher bei Skaftafell'},
{stay:[5,2],id:'1660037108056755336',name:'Airbnb Skaftafell Lodge',price:1551,rating:'4.89',reviews:57,lat:64.00465,lon:-16.96649,img:'hosting/Hosting-1660037108056755336/original/43d641b3-4dd1-4c17-ba3e-df2022f1b09e.jpeg',text:'Designhaus mit Gletscherblick, Kochnische und zwei Bädern. Sehr schön, aber deutlich teurer als das Fosshotel.',way:'Direkt bei Skaftafell. Zur Jökulsárlón an Tag 7 rund 25 Min. länger'},
{stay:[7,1],id:'779435540796380804',name:'Airbnb Center Apartments Esja · Reykjavík',price:324,rating:'4.99',reviews:243,lat:64.14074,lon:-21.90542,img:'miso/Hosting-779435540796380804/original/60b77850-af3b-4f95-851a-2cdce62e466f.jpeg',text:'Neubauwohnung mit Küche, Nespresso, Waschmaschine, Lift und Gratisparkplatz.',way:'Rund 15 Min. zu Fuss zur Hallgrímskirkja'},
{stay:[7,1],id:'816564120071580428',name:'Airbnb B20 Apartments Eldlilja · Reykjavík',price:474,rating:'4.98',reviews:86,lat:64.14104,lon:-21.90667,img:'miso/Hosting-816564120071580428/original/6a361e41-d524-4c73-9914-00582f6c18d9.jpeg',text:'Grosse helle Neubauwohnung mit Küche, Geschirrspüler, Lift und Gratisparkplatz.',way:'Rund 15 Min. zu Fuss zur Hallgrímskirkja'}
]
const stayDate=i=>'2027-07-'+(21+i)
for(const x of bnbs){
 x.url='https://www.airbnb.ch/rooms/'+x.id+'?adults=2&check_in='+stayDate(x.stay[0])+'&check_out='+stayDate(x.stay[0]+x.stay[1])
 x.night=x.price/x.stay[1]
 x.idx=h.push([x.name,x.lat,x.lon])-1
 hotelImages[x.idx]='bnb'+x.id
 media['bnb'+x.id]=[im+x.img+'?im_w=720',x.url]
}
const bnbTop=bnbs.filter((x,i)=>i===0||x.stay[0]!==bnbs[i-1].stay[0])
function isBnb(name){return bnbs.find(x=>x.name===name)}
// Google Maps kennt die Airbnb-Namen nicht, deshalb dort die ungefähre Position verwenden.
function mapsPlace(name){const x=isBnb(name);return encodeURIComponent(x?x.lat+','+x.lon:/^\d/.test(name)?name:name+', Iceland')}
