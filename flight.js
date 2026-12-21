/* Flugkarte: Flüge stehen in config.js → fluege. Fehlende Daten kommen von AeroDataBox (RapidAPI). */
(()=>{
const box=document.getElementById("flug"),KEY="adb_key",H=36e5;
const prev=new URLSearchParams(location.search).has("vorschau"),off=prev?Date.parse("2026-12-20T15:33:16Z")-Date.now():0;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t=s=>s?Date.parse(String(s).replace(" ","T")):NaN;
const hm=(ms,z)=>new Intl.DateTimeFormat("de-DE",{hour:"2-digit",minute:"2-digit",timeZone:z||"Europe/Berlin"}).format(ms);
const dur=ms=>{const s=Math.max(0,Math.floor(ms/1e3)),d=Math.floor(s/86400);return (d?d+" T ":"")+Math.floor(s%86400/3600)+":"+String(Math.floor(s%3600/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const id=f=>"flug_"+f.nummer.replace(/\s/g,"")+"_"+f.datum;
let error="",busy={};

async function load(f){
 const key=get(KEY),k=id(f),c=JSON.parse(get(k)||"null");
 if(!key||f.ab&&f.an||busy[k])return;
 const near=Math.abs(Date.parse(f.datum)-Date.now())<48*H;
 if(Date.now()-Math.max(c?.stand||0,+get(k+"_try")||0)<(near?H/6:12*H))return;
 busy[k]=1;put(k+"_try",Date.now());
 try{
  const r=await fetch(`https://aerodatabox.p.rapidapi.com/flights/number/${encodeURIComponent(f.nummer.replace(/\s/g,""))}/${f.datum}?dateLocalRole=Departure`,{headers:{"X-RapidAPI-Key":key,"X-RapidAPI-Host":"aerodatabox.p.rapidapi.com"}});
  if(!r.ok||r.status===204)throw Error(r.status);
  const x=(await r.json())[0],side=s=>({code:s.airport.iata,ort:s.airport.municipalityName||s.airport.name,zone:s.airport.timeZone,plan:s.scheduledTime?.utc,ist:(s.runwayTime||s.revisedTime||s.predictedTime||s.scheduledTime)?.utc});
  const a=side(x.departure),b=side(x.arrival);
  put(k,JSON.stringify({stand:Date.now(),airline:x.airline?.name,von:a,nach:b,ab:a.ist,an:b.ist,abPlan:a.plan,anPlan:b.plan}));error="";
 }catch(e){error=`${f.nummer}: keine Daten (${e.message}). Flugnummer, Datum und Schlüssel prüfen.`}
 busy[k]=0}

const legs=()=>(window.REISE.fluege||[]).filter(f=>f.nummer&&f.datum).map(f=>{
 const c=JSON.parse(get(id(f))||"{}"),own=Object.fromEntries(Object.entries(f).filter(([,v])=>v));
 const l={...c,...own,von:{...c.von,...f.von},nach:{...c.nach,...f.nach}};
 l.d=t(l.ab);l.a=t(l.an);return l});

const PLANE='<path d="M22 0C22-2 19-3 16-3H6L-4-17H-9L-4-3H-14L-19-9H-22L-20 0L-22 9H-19L-14 3H-4L-9 17H-4L6 3H16C19 3 22 2 22 0Z"/>';
function card(l,now,wait,since){
 const p=Math.min(1,Math.max(0,(now-l.d)/(l.a-l.d))),x=20+360*p,y=56-104*p*(1-p),r=Math.atan(-104*(1-2*p)/360)*180/Math.PI;
 const old=(plan,ist,z)=>plan&&Math.abs(t(plan)-ist)>=6e4?`<s>${hm(t(plan),z)}</s>`:"";
 const state=now>=l.a?["Gelandet","Angekommen in "+esc(l.nach.ort),""]:now>=l.d?["Abgeflogen",`Ankunft in <b>${dur(l.a-now)}</b>`,`Unterwegs seit ${dur(now-l.d)}`]:wait?["Umstieg",`Weiterflug in <b>${dur(l.d-now)}</b>`,`Wartezeit in ${esc(l.von.ort)} seit ${dur(now-since)}`]:["Geplant",`Abflug in <b>${dur(l.d-now)}</b>`,""];
 return `<div class="fc"><div class="fc-top"><span>${esc(l.airline)}</span><span>${esc(l.nummer)}</span></div>
 <svg viewBox="0 0 400 80" aria-hidden="true"><path class="arc" d="M20 56Q200 4 380 56"/><g transform="translate(${x} ${y}) rotate(${r})"><g class="pl">${PLANE}</g></g></svg>
 <div class="fc-ap"><div><b>${esc(l.von.code)}</b> <span>${hm(l.d,l.von.zone)}</span><small>${esc(l.von.ort)} · ${state[0]} ${old(l.abPlan,l.d,l.von.zone)}</small></div>
 <div><span>${hm(l.a,l.nach.zone)}</span> <b>${esc(l.nach.code)}</b><small>${esc(l.nach.ort)} ${old(l.anPlan,l.a,l.nach.zone)}</small></div></div>
 <div class="fc-bot"><p>${state[1]}</p><small>${state[2]}</small></div></div>`}

let last="";
function tick(){
 const now=Date.now()+off,all=legs();all.forEach(load);
 const ok=all.filter(l=>l.d&&l.a).sort((a,b)=>a.d-b.d),trips=[];
 ok.forEach(l=>{const g=trips.at(-1);g&&l.d-g.at(-1).a<24*H?g.push(l):trips.push([l])});
 const trip=trips.find(g=>now>=g[0].d-24*H&&now<g.at(-1).a+12*H);
 let html="";
 if(trip){
  let i=trip.findIndex(l=>now<l.a);if(i<0)i=trip.length-1;
  html=card(trip[i],now,i>0,trip[i-1]?.a);
  if(trip.length>1)html+='<ol class="fc-list">'+trip.map((l,n)=>(n?`<li class="w">${dur(l.d-trip[n-1].a).slice(0,-3)} Std Aufenthalt in ${esc(l.von.ort)}</li>`:"")+`<li class="${now>=l.a?"done":n===i?"cur":""}"><span>${esc(l.von.code)} ${hm(l.d,l.von.zone)}</span><span>${esc(l.nummer)}</span><span>${hm(l.a,l.nach.zone)} ${esc(l.nach.code)}</span></li>`).join("")+"</ol>";
 }
 const open=all.filter(l=>!(l.d&&l.a));
 if(open.length&&!get(KEY))html+='<p class="fc-key">Für die Flugdaten fehlt der API-Schlüssel. <button type="button" class="btn" id="fkey">Schlüssel eintragen</button></p>';
 else if(open.length&&error)html+=`<p class="fc-key">${esc(error)}</p>`;
 if(html!==last){box.innerHTML=last=html;const b=document.getElementById("fkey");if(b){b.onclick=()=>{box.dataset.ask=1;const d=document.createElement("input");d.placeholder="RapidAPI-Schlüssel, dann Enter";d.onchange=()=>{put(KEY,d.value.trim());location.reload()};b.replaceWith(d);d.focus();clearInterval(timer)}}}
}
const timer=setInterval(tick,1000);tick();
})();
