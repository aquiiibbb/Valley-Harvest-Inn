// Saari photos ke links yahin hain. Photo badalni ho to us line ka `id` (Unsplash photo ID) badal do.
// `fb` = backup photo (public/images/<fb>.jpg), jo link na chalne par dikhegi.
const BASE = 'https://images.unsplash.com/photo-'
export const remote = (name, w = 1200) => `${BASE}${IMG[name].id}?auto=format&fit=crop&w=${w}&q=75`

export const IMG = {
  hero:      { id: '1566073771259-6a8506099945', fb: 'hero' },       // home banner: hotel + pool
  courtyard: { id: '1551882547-ff40c63fe5fa', fb: 'g1' },           // courtyard / exterior
  pool:      { id: '1520250497591-112f2f40a3f4', fb: 'offers-hero' }, // pool terrace
  pool2:     { id: '1571896349842-33c89424de2d', fb: 'slide4' },    // pool
  pool3:     { id: '1540541338287-41700207dee6', fb: 'g3' },        // pool loungers
  lobby:     { id: '1455587734955-081b22074882', fb: 'g2' },        // lobby / reception
  resort:    { id: '1445019980597-93fa8acb246c', fb: 'g1' },        // hotel exterior
  exterior2: { id: '1564501049412-61c2a3083791', fb: 'g2' },        // hotel exterior
  exterior3: { id: '1496417263034-38ec4f0b665a', fb: 'g6' },        // hotel building
  facade:    { id: '1542314831-068cd1dbfeeb', fb: 'g1' },           // hotel front (contact banner)
  room1:     { id: '1590490360182-c33d57733427', fb: 'room1' },     // Deluxe room
  room2:     { id: '1631049307264-da0ec9d70304', fb: 'room2' },     // King room
  room3:     { id: '1578683010236-d716f9a3f461', fb: 'room3' },     // Twin room
  room4:     { id: '1584132967334-10e028bd69f7', fb: 'room4' },     // Accessible room
  bed1:      { id: '1582719478250-c89cae4dc85b', fb: 'slide1' },    // bedroom (Rooms banner)
  bed2:      { id: '1618773928121-c32242e63f39', fb: 'slide2' },    // bedroom
  bed3:      { id: '1611892440504-42a792e24d32', fb: 'slide3' },    // bedroom
  gym:       { id: '1534438327276-14e5300c3a48', fb: 'g3' },        // fitness center
  meeting:   { id: '1431540015161-0bf868a2d407', fb: 'g2' },        // meeting room
}

// CSS background ke liye: pehle online photo, na chale to local backup
export const bg = (name, w = 1900) => `url(${remote(name, w)}), url(/images/${IMG[name].fb}.jpg)`
// <img> ke liye: link toote to local backup dikhao
export const onImgErr = name => e => {
  const el = e.currentTarget
  if (el.dataset.fb) return
  el.dataset.fb = '1'
  el.removeAttribute('srcset')
  el.src = `/images/${IMG[name].fb}.jpg`
}
