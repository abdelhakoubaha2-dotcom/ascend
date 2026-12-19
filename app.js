/* Icons: Lucide (ISC licence, lucide.dev) */
const ICONS={"star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />","mountain":"<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\" />","calendar-days":"<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" />","repeat":"<path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />","notebook-pen":"<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /> <path d=\"M2 6h4\" /> <path d=\"M2 10h4\" /> <path d=\"M2 14h4\" /> <path d=\"M2 18h4\" /> <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />","user-round":"<circle cx=\"12\" cy=\"8\" r=\"5\" /> <path d=\"M20 21a8 8 0 0 0-16 0\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","plus":"<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />","minus":"<path d=\"M5 12h14\" />","chevron-up":"<path d=\"m18 15-6-6-6 6\" />","x":"<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />","bell":"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" />","download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <polyline points=\"7 10 12 15 17 10\" /> <line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />","upload":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <polyline points=\"17 8 12 3 7 8\" /> <line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\" />","droplet":"<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\" />","bed":"<path d=\"M2 4v16\" /> <path d=\"M2 8h18a2 2 0 0 1 2 2v10\" /> <path d=\"M2 17h20\" /> <path d=\"M6 8v9\" />","book-open":"<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","dumbbell":"<path d=\"M14.4 14.4 9.6 9.6\" /> <path d=\"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z\" /> <path d=\"m21.5 21.5-1.4-1.4\" /> <path d=\"M3.9 3.9 2.5 2.5\" /> <path d=\"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z\" />","footprints":"<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\" /> <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\" /> <path d=\"M16 17h4\" /> <path d=\"M4 13h4\" />","leaf":"<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\" /> <path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\" />","apple":"<path d=\"M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z\" /> <path d=\"M10 2c1 .5 2 2 2 5\" />","timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" />","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />","languages":"<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />","briefcase":"<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />","piggy-bank":"<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\" /> <path d=\"M2 9v1c0 1.1.9 2 2 2h1\" /> <path d=\"M16 11h.01\" />","brain":"<path d=\"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z\" /> <path d=\"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z\" /> <path d=\"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4\" /> <path d=\"M17.599 6.5a3 3 0 0 0 .399-1.375\" /> <path d=\"M6.003 5.125A3 3 0 0 0 6.401 6.5\" /> <path d=\"M3.477 10.896a4 4 0 0 1 .585-.396\" /> <path d=\"M19.938 10.5a4 4 0 0 1 .585.396\" /> <path d=\"M6 18a4 4 0 0 1-1.967-.516\" /> <path d=\"M19.967 17.484A4 4 0 0 1 18 18\" />","heart":"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />","smartphone":"<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />","phone":"<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />","hand-heart":"<path d=\"M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\" /> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\" /> <path d=\"m2 15 6 6\" /> <path d=\"M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z\" />","sunrise":"<path d=\"M12 2v8\" /> <path d=\"m4.93 10.93 1.41 1.41\" /> <path d=\"M2 18h2\" /> <path d=\"M20 18h2\" /> <path d=\"m19.07 10.93-1.41 1.41\" /> <path d=\"M22 22H2\" /> <path d=\"m8 6 4-4 4 4\" /> <path d=\"M16 18a4 4 0 0 0-8 0\" />","moon-star":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" />","moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />","graduation-cap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />","bike":"<circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\" /> <circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\" /> <circle cx=\"15\" cy=\"5\" r=\"1\" /> <path d=\"M12 17.5V14l-3-3 4-3 2 3h2\" />","salad":"<path d=\"M7 21h10\" /> <path d=\"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z\" /> <path d=\"M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1\" /> <path d=\"m13 12 4-4\" /> <path d=\"M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2\" />","coffee":"<path d=\"M10 2v2\" /> <path d=\"M14 2v2\" /> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" /> <path d=\"M6 2v2\" />","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />","music":"<path d=\"M9 18V5l12-2v13\" /> <circle cx=\"6\" cy=\"18\" r=\"3\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" />","target":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"12\" r=\"6\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />","sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" /> <path d=\"M4 17v2\" /> <path d=\"M5 18H3\" />","frown":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M16 16s-1.5-2-4-2-4 2-4 2\" /> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" />","annoyed":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M8 15h8\" /> <path d=\"M8 9h2\" /> <path d=\"M14 9h2\" />","meh":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <line x1=\"8\" x2=\"16\" y1=\"15\" y2=\"15\" /> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" />","smile":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M8 14s1.5 2 4 2 4-2 4-2\" /> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" />","laugh":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z\" /> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" />","cloud-sun":"<path d=\"M12 2v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"M20 12h2\" /> <path d=\"m19.07 4.93-1.41 1.41\" /> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\" /> <path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z\" />","sunset":"<path d=\"M12 10V2\" /> <path d=\"m4.93 10.93 1.41 1.41\" /> <path d=\"M2 18h2\" /> <path d=\"M20 18h2\" /> <path d=\"m19.07 10.93-1.41 1.41\" /> <path d=\"M22 22H2\" /> <path d=\"m16 6-4 4-4-4\" /> <path d=\"M16 18a4 4 0 0 0-8 0\" />"};
'use strict';
{
const VERSION='1.0.0';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||ICONS.star}</svg>`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const num=(v,d)=>{const n=parseFloat(v);return Number.isFinite(n)?n:d};
const fmt=n=>(Math.round(n*100)/100).toLocaleString('en');

/* ---------- storage: every record is one small document, kept on this device.
   Inside Claude the same records are also kept in the viewer's private store. */
const S=new Map(),PRE='ascend:';
let cloud=null,dirty=new Set(),resetAt=0,writing=new Set(),timers={},fullWarned=false;
const ls={get(k){try{return localStorage.getItem(PRE+k)}catch{return null}},set(k,v){try{localStorage.setItem(PRE+k,v);return true}catch{return false}},del(k){try{localStorage.removeItem(PRE+k)}catch{}}};
function loadLocal(){
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k.startsWith(PRE)||k===PRE+'_dirty')continue;try{S.set(k.slice(PRE.length),JSON.parse(localStorage.getItem(k)))}catch{}}}catch{}
  try{dirty=new Set(JSON.parse(ls.get('_dirty')||'[]'))}catch{}
  resetAt=S.get('meta')?.reset||0;
}
const get=k=>{const v=S.get(k);return v&&!v.del&&(v.u||0)>=resetAt?v:undefined};
const all=p=>[...S.keys()].filter(k=>k.startsWith(p)&&get(k)).map(k=>[k,get(k)]);
const markDirty=()=>ls.set('_dirty',JSON.stringify([...dirty]));
function put(k,v){
  v={...v,u:Date.now()};S.set(k,v);
  if(!ls.set(k,JSON.stringify(v))&&!cloud&&!fullWarned){fullWarned=true;toast('This browser is not saving your data. Save a backup from the You tab.')}
  if(window.claude){dirty.add(k);markDirty();push(k)}
}
const del=k=>put(k,{del:true});
function putSoon(k,fn){clearTimeout(timers[k]?.t);timers[k]={fn,t:setTimeout(()=>{delete timers[k];fn()},500)}}
function flush(){for(const k in timers){clearTimeout(timers[k].t);const f=timers[k].fn;delete timers[k];f()}}
async function push(k){
  if(!cloud||writing.has(k))return;writing.add(k);
  let fails=0;
  while(dirty.has(k)&&cloud){
    const v=S.get(k);if(!v){dirty.delete(k);break}
    try{await cloud.doc(k).set(JSON.parse(JSON.stringify(v)));if(S.get(k)?.u===v.u)dirty.delete(k);markDirty()}
    catch(e){if(++fails>2||e?.code==='invalid_argument'||e?.code==='quota_exceeded')break;await new Promise(r=>setTimeout(r,900+Math.random()*900))}
  }
  writing.delete(k);
}
function merge(id,v){
  const cur=S.get(id);if(cur&&(cur.u||0)>=(v.u||0))return false;
  S.set(id,v);ls.set(id,JSON.stringify(v));if(id==='meta')resetAt=v.reset||0;return true;
}
async function connect(){
  const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
  const id=await user?.id?.();
  if(!db||!id)return boot();
  cloud=db.collection('data/users/'+id);
  const slow=setTimeout(()=>{if(!booted)splash("Can't reach your saved plan yet. Still trying.")},10000);
  cloud.onSnapshot(s=>{
    let ch=false;for(const d of s.docs)ch=merge(d.id,d.data())||ch;
    if(!s.metadata.fromCache){clearTimeout(slow);if(!booted){boot();for(const k of dirty)push(k);return}}
    if(booted&&ch){look();later()}
  },()=>{clearTimeout(slow);cloud=null;boot()});
}

/* ---------- dates ---------- */
const pad=n=>String(n).padStart(2,'0');
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const date=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,(m||1)-1,d||1,12)};
const plus=(k,n)=>{const d=date(k);d.setDate(d.getDate()+n);return key(d)};
const today=()=>{const d=new Date();d.setHours(d.getHours()-(cfg().dayEnd||0));return key(d)};
const say=(k,o)=>date(k).toLocaleDateString('en-GB',o);
const weekOf=k=>plus(k,-((date(k).getDay()-cfg().weekStart+7)%7));
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
/* a period is a scope plus the first day it covers */
const startOf=(sc,k)=>sc==='week'?weekOf(k):sc==='month'?k.slice(0,7)+'-01':sc==='year'?k.slice(0,4)+'-01-01':k;
const shift=(sc,k,n)=>{if(sc==='day')return plus(k,n);if(sc==='week')return plus(k,7*n);const d=date(k);sc==='month'?d.setMonth(d.getMonth()+n):d.setFullYear(d.getFullYear()+n);return key(d)};
function pname(sc,k){
  const t=startOf(sc,today());
  if(sc==='day')return k===t?'Today':k===plus(t,1)?'Tomorrow':say(k,{weekday:'long',day:'numeric',month:'long'});
  if(sc==='week')return k===t?'This week':k===plus(t,7)?'Next week':'Week of '+say(k,{day:'numeric',month:'short'});
  if(sc==='month')return say(k,{month:'long',...(k.slice(0,4)!==t.slice(0,4)&&{year:'numeric'})});
  return k.slice(0,4);
}

/* ---------- settings and templates ---------- */
const SECT={focus:'One thing that matters',prayers:'Prayers',habits:'Habits',tasks:'Tasks',goals:'Goals this week',reflect:'Reflection'};
const DEF={name:'',scene:'shore',look:'auto',weekStart:1,dayEnd:0,history:false,order:Object.keys(SECT),hide:[],prompts:{day:['What went well today?','What did I learn?','What matters tomorrow?'],week:['What moved forward this week?','What got in the way?','What is the focus for next week?'],month:['What am I proud of this month?','What do I want to change?'],year:['What defined this year?','Who do I want to be next year?']}};
const cfg=()=>{const s=get('settings');return s?{...DEF,...s,prompts:{...DEF.prompts,...s.prompts}}:DEF};
const setCfg=o=>put('settings',{...cfg(),...o});
const T=(id,name,icon,o={})=>({id,name,icon,...o});
const PACKS=[
 {id:'basics',name:'Everyday basics',icon:'sun',about:'Water, sleep, reading',h:[T('water','Drink water','droplet',{target:8,unit:'glasses',pick:1}),T('sleep','In bed on time','bed',{time:'23:00',pick:1}),T('read','Read','book-open',{target:20,unit:'min',step:10}),T('tidy','Tidy for ten minutes','house')]},
 {id:'fitness',name:'Fitness',icon:'dumbbell',about:'Training, steps, food',h:[T('train','Workout','dumbbell',{perWeek:3,pick:1}),T('walk','Walk','footprints',{target:30,unit:'min',step:10,pick:1}),T('stretch','Stretch','leaf'),T('protein','Eat a proper breakfast','apple')]},
 {id:'study',name:'Study',icon:'graduation-cap',about:'Focus blocks, review, languages',h:[T('focus','Focus block','timer',{target:2,unit:'blocks',pick:1}),T('review','Review my notes','pencil',{pick:1}),T('lang','Practise a language','languages',{target:15,unit:'min',step:5})]},
 {id:'money',name:'Money',icon:'wallet',about:'Spending, saving, side income',h:[T('spend','Write down what I spent','wallet',{pick:1}),T('income','Work on my own income','briefcase',{pick:1}),T('nospend','No-spend day','piggy-bank',{perWeek:2})]},
 {id:'mind',name:'Calm mind',icon:'brain',about:'Stillness, gratitude, less phone',h:[T('still','Ten quiet minutes','brain',{pick:1}),T('thanks','Three good things','heart'),T('phone','One hour without my phone','smartphone',{pick:1}),T('call','Call someone I love','phone',{perWeek:1})]},
 {id:'muslim',name:'Muslim daily',icon:'moon-star',faith:1,about:'Five prayers, Qur’an, adhkar',h:[...[['fajr','Fajr','sunrise'],['dhuhr','Dhuhr','sun'],['asr','Asr','cloud-sun'],['maghrib','Maghrib','sunset'],['isha','Isha','moon']].map(([i,n,c])=>T(i,n,c,{group:'prayer',pick:1})),T('quran','Read Qur’an','book-open',{target:2,unit:'pages',pick:1}),T('adhkar','Morning and evening adhkar','hand-heart',{target:2,unit:'times'})]},
 {id:'ramadan',name:'Ramadan',icon:'moon',faith:1,about:'Fasting, taraweeh, one juz a day',h:[T('fast','Fast','sunrise',{pick:1}),T('taraweeh','Taraweeh','moon-star',{pick:1}),T('juz','Read one juz','book-open',{pick:1}),T('charity','Give charity','hand-heart')]}];
const HICONS=['star','droplet','bed','moon','sun','sunrise','book-open','pencil','graduation-cap','languages','timer','dumbbell','footprints','bike','leaf','apple','salad','coffee','brain','heart','hand-heart','moon-star','phone','smartphone','users','wallet','piggy-bank','briefcase','music','house','target','sparkles'];
const MOODS=[['Rough','frown'],['Low','annoyed'],['Okay','meh'],['Good','smile'],['Great','laugh']];
const PEAKS=[['Table Mountain',1085],['Mount Fuji',3776],['Toubkal',4167],['Mont Blanc',4806],['Kilimanjaro',5895],['Aconcagua',6961],['Everest',8849]];
const SCENES=[['shore','Shore'],['lagoon','Lagoon'],['pine','Pine'],['dune','Dune']];

/* ---------- reading the plan ---------- */
const dayDoc=k=>({checks:{},tasks:[],focus:'',...get('d_'+k)});
const setDay=(k,o)=>put('d_'+k,{...dayDoc(k),...o});
const habits=()=>all('h_').map(([k,h])=>({...h,id:k.slice(2)})).sort((a,b)=>(a.order||0)-(b.order||0));
const live=()=>habits().filter(h=>!h.off);
const count=(h,k)=>dayDoc(k).checks[h.id]||0;
const isDone=(h,k)=>count(h,k)>=(h.target||1);
function weekCount(h,k){const w=weekOf(k);let n=0;for(let i=0;i<7;i++){const d=plus(w,i);if(d!==k&&isDone(h,d))n++}return n}
function due(h,k){
  if(h.off||(h.pause&&k<=h.pause))return false;
  if(h.perWeek)return isDone(h,k)||weekCount(h,k)<h.perWeek;
  return !h.days||h.days.includes(date(k).getDay());
}
const goals=()=>all('g_').map(([k,g])=>({...g,id:k.slice(2)})).sort((a,b)=>(a.order||0)-(b.order||0));
const goalsIn=(sc,k)=>goals().filter(g=>g.scope===sc&&startOf(sc,g.start)===startOf(sc,k));
function part(g){if(g.done)return 1;if(g.target)return Math.min(1,(g.value||0)/g.target);const s=g.steps||[];return s.length?s.filter(x=>x.done).length/s.length:0}
const loose=()=>get('later')?.tasks||[];
/* unfinished things from earlier days surface only here, without dates or blame */
function laterTasks(){const t=today();return [...loose().map(x=>({...x,from:''})),...all('d_').filter(([k])=>k.slice(2)<t).flatMap(([k,d])=>(d.tasks||[]).filter(x=>!x.done).map(x=>({...x,from:k.slice(2)})))]}
const laterGoals=()=>goals().filter(g=>!g.done&&startOf(g.scope,g.start)<startOf(g.scope,today()));
function score(k){
  const hs=live().filter(h=>due(h,k)),d=dayDoc(k);
  const total=hs.length+d.tasks.length+(d.focus?1:0);
  return {total,done:hs.filter(h=>isDone(h,k)).length+d.tasks.filter(t=>t.done).length+(d.focus&&d.focusDone?1:0)};
}
const rkey=(sc,k)=>{const s=startOf(sc,k);if(sc==='week'){const f=all('r_week_').find(([x])=>weekOf(x.slice(7))===s);if(f)return f[0]}return `r_${sc}_${s}`};
const hasText=r=>!!(r&&(r.text?.trim()||r.qa?.some(x=>x.a?.trim())||r.mood!=null));
function climb(){
  const hs=Object.fromEntries(habits().map(h=>[h.id,h]));let m=0,ticks=0,days=0;
  for(const [,d] of all('d_')){let n=0;
    for(const [id,c] of Object.entries(d.checks||{}))if(c>=(hs[id]?.target||1))n++;
    n+=(d.tasks||[]).filter(t=>t.done).length;ticks+=n;m+=n*10;if(d.focus&&d.focusDone){m+=20;n++}if(n)days++}
  const refl=all('r_').filter(([,r])=>hasText(r)).length;m+=refl*10;
  const gd=goals().filter(g=>g.done);for(const g of gd)m+={week:50,month:150,year:500}[g.scope]||50;
  return {m,ticks,days,refl,goals:gd.length};
}

/* ---------- screen ---------- */
const TABS=[['today','Today','mountain'],['plan','Plan','calendar-days'],['habits','Habits','repeat'],['journal','Journal','notebook-pen'],['you','You','user-round']];
let tab='today',booted=false,shownDay='',ui={scope:'day',at:{},jscope:'day',q:'',wel:null};
const view=$('#view'),sheet=$('#sheet');
function look(){const c=cfg(),r=document.documentElement;r.dataset.scene=c.scene;r.style.colorScheme=c.look==='auto'?'':c.look;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle($('#scene')).backgroundColor}
function splash(t){$('#title').textContent='Ascend';$('#sub').textContent=t}
const trail=$('#trailDone'),LEN=trail.getTotalLength();trail.style.strokeDasharray=LEN;
function scene(f){f=Math.max(0,Math.min(1,f));const p=trail.getPointAtLength(LEN*f);trail.style.strokeDashoffset=LEN*(1-f);$('#climber').style.transform=`translate(${p.x}px,${p.y}px)`}
function head(){
  $('#scene').className=tab==='today'?'full':'';
  if(tab==='today'){
    const t=today(),s=score(t),h=new Date().getHours(),n=cfg().name;
    $('#title').textContent=say(t,{weekday:'long',day:'numeric',month:'short'});
    const hi=h<5?'Good night':h<12?'Good morning':h<18?'Good afternoon':'Good evening';
    $('#sub').textContent=!s.total?`${hi}${n?', '+n:''}`:s.done===s.total?`You reached the top today${n?', '+n:''}`:`${hi}${n?', '+n:''}. ${s.done} of ${s.total} done`;
    scene(s.total?s.done/s.total:0);
  }else{$('#title').textContent=TABS.find(x=>x[0]===tab)[1];$('#sub').textContent={plan:'Days, weeks, months and the year ahead',habits:'What you repeat',journal:'A few lines are enough',you:'Your climb and your settings'}[tab]}
}
const tick=(id,on,label,a,data='',cls='',icon='check')=>`<button class="tick ${cls} ${on?'on':''}" id="${id}" ${cls?'':`aria-pressed="${!!on}"`} aria-label="${esc(label)}" data-a="${a}" ${data}><i>${ic(on&&cls?'check':icon)}</i></button>`;
function habitRow(h,k){
  const c=count(h,k),t=h.target||1,on=c>=t;
  const bits=[h.time,t>1?`${fmt(c)} of ${fmt(t)} ${h.unit||''}`:'',h.perWeek?`${weekCount(h,k)+(on?1:0)} of ${h.perWeek} this week`:''].filter(Boolean);
  return `<li><div class="row ${on?'done':''}"><span class="ic">${ic(h.icon)}</span><span class="tx" dir="auto"><b>${esc(h.name)}</b>${bits.length?`<small>${esc(bits.join(' · '))}</small>`:''}</span>${t>1?`${c?`<button class="mini" id="m_${h.id}" data-a="less" data-id="${h.id}" aria-label="One less: ${esc(h.name)}">${ic('minus')}</button>`:''}${tick('p_'+h.id,on,'Add to '+h.name,'more',`data-id="${h.id}"`,'plus','plus')}`:tick('c_'+h.id,on,h.name,'check',`data-id="${h.id}"`)}</div></li>`;
}
const taskRow=(t,k)=>`<li><div class="row ${t.done?'done':''}"><button class="tx" data-a="editTask" data-id="${t.id}" data-day="${k}" dir="auto"><b>${esc(t.t)}</b></button>${tick('t_'+t.id,t.done,t.t,'task',`data-id="${t.id}" data-day="${k}"`)}</div></li>`;
const addForm=(id,ph,f,data='')=>`<form class="add" data-f="${f}" ${data}><label class="sr" for="${id}">${ph}</label><input id="${id}" name="t" placeholder="${ph}" maxlength="200" autocomplete="off" enterkeyhint="done" dir="auto"><button class="btn" aria-label="Add">${ic('plus')}</button></form>`;
function focusBox(k){const d=dayDoc(k);return `<div class="focusbox"><label class="sr" for="focus_${k}">One thing that matters</label><input id="focus_${k}" data-i="focus" data-day="${k}" value="${esc(d.focus)}" placeholder="If only one thing gets done…" maxlength="160" autocomplete="off" dir="auto">${tick('fd_'+k,d.focusDone,'Done','focusDone',`data-day="${k}"`)}</div>`}
function tasksBlock(k,id){const d=dayDoc(k);return `${d.tasks.length?`<ul class="list">${d.tasks.map(t=>taskRow(t,k)).join('')}</ul>`:''}${addForm(id,'Add a task','addTask',`data-day="${k}"`)}`}
function goalCard(g){
  const p=part(g),st=g.steps||[],par=g.parent&&goals().find(x=>x.id===g.parent);
  const sub=[g.target?`${fmt(g.value||0)} of ${fmt(g.target)} ${g.unit||''}`:'',par?'Part of '+par.title:''].filter(Boolean).join(' · ');
  return `<div class="goal"><div class="row ${g.done?'done':''}"><button class="tx" data-a="editGoal" data-id="${g.id}" dir="auto"><b>${esc(g.title)}</b>${sub?`<small>${esc(sub)}</small>`:''}</button>${g.target&&!g.done?`<button class="btn alt sm" data-a="goalAdd" data-id="${g.id}" aria-label="Update ${esc(g.title)}">Update</button>`:''}${tick('g_'+g.id,g.done,g.title,'goalDone',`data-id="${g.id}"`)}</div>${(g.target||st.length)?`<div class="bar"><i style="width:${Math.round(p*100)}%"></i></div>`:''}${st.length&&!g.done?`<ul>${st.map((s,i)=>`<li>${tick(`s_${g.id}_${i}`,s.done,s.t,'step',`data-id="${g.id}" data-n="${i}"`)}<span dir="auto" class="${s.done?'note':''}">${esc(s.t)}</span></li>`).join('')}</ul>`:''}</div>`;
}
const sec=(title,right,body)=>`<section><div class="sh"><h2>${title}</h2>${right||''}</div>${body}</section>`;

const V={
today(){
  const k=today(),c=cfg(),hs=live().filter(h=>due(h,k)),pr=hs.filter(h=>h.group==='prayer'),hb=hs.filter(h=>h.group!=='prayer').sort((a,b)=>(a.time||'99').localeCompare(b.time||'99')||a.order-b.order),gs=goalsIn('week',k),r=get(rkey('day',k));
  const n=a=>`<span>${a.filter(h=>isDone(h,k)).length} of ${a.length}</span>`;
  const B={
    focus:()=>sec('One thing that matters','',focusBox(k)),
    prayers:()=>pr.length?sec('Prayers',n(pr),`<div class="pray">${pr.map(h=>`<button id="c_${h.id}" aria-pressed="${isDone(h,k)}" data-a="check" data-id="${h.id}"><i>${ic(isDone(h,k)?'check':h.icon)}</i>${esc(h.name)}</button>`).join('')}</div>`):'',
    habits:()=>sec('Habits',hb.length?n(hb):'',hb.length?`<ul class="list">${hb.map(h=>habitRow(h,k)).join('')}</ul>`:`<div class="empty">${live().length?'No habits planned for today.':'No habits yet. Start with one or two.'}<br><button class="link" data-a="packs">Choose habits</button></div>`),
    tasks:()=>{const t=dayDoc(k).tasks;return sec('Tasks',t.length?`<span>${t.filter(x=>x.done).length} of ${t.length}</span>`:'',tasksBlock(k,'addToday'))},
    goals:()=>sec('Goals this week','',`${gs.map(goalCard).join('')}<button class="link" data-a="newGoal" data-scope="week">${ic('plus')}Add a goal</button>`),
    reflect:()=>sec('Reflection','',`${moodRow(r?.mood,k)}<button class="link" data-a="go" data-to="journal">${ic('notebook-pen')}${r&&(r.text||r.qa?.some(x=>x.a))?'Continue writing':'Write a few lines'}</button>`)
  };
  return `<div class="cols">${[...c.order,...Object.keys(SECT).filter(x=>!c.order.includes(x))].filter(x=>!c.hide.includes(x)&&B[x]).map(x=>B[x]()).join('')}</div>`;
},
plan(){
  const sc=ui.scope,t=today(),base=startOf(sc,t);let at=ui.at[sc];if(!at||at<base)at=base;
  const seg=`<div class="seg" role="tablist">${[['day','Day'],['week','Week'],['month','Month'],['year','Year'],['later','Later']].map(([x,n])=>`<button role="tab" id="sc_${x}" aria-selected="${sc===x}" data-a="scope" data-v="${x}">${n}</button>`).join('')}</div>`;
  if(sc==='later'){
    const ts=laterTasks(),gs=laterGoals();
    return `${seg}<p class="note" style="margin-bottom:14px">Ideas without a day, and anything left open before. Pick it up when you want it, or let it go.</p>
    ${ts.length?`<ul class="list">${ts.map(x=>`<li><div class="row"><button class="tx" dir="auto" data-a="editTask" data-id="${x.id}" data-day="${x.from}"><b>${esc(x.t)}</b></button><button class="btn alt sm" data-a="toToday" data-id="${x.id}" data-day="${x.from}">Today</button><button class="mini" data-a="dropTask" data-id="${x.id}" data-day="${x.from}" aria-label="Let go: ${esc(x.t)}">${ic('x')}</button></div></li>`).join('')}</ul>`:`<div class="empty">Nothing waiting here.</div>`}
    ${addForm('addLater','Add something for later','addTask','data-day=""')}
    ${gs.length?`<h2 style="margin:28px 0 10px">Open goals</h2><ul class="list">${gs.map(g=>`<li><div class="row"><button class="tx" dir="auto" data-a="editGoal" data-id="${g.id}"><b>${esc(g.title)}</b></button><button class="btn alt sm" data-a="renewGoal" data-id="${g.id}">This ${g.scope}</button><button class="mini" data-a="dropGoal" data-id="${g.id}" aria-label="Let go: ${esc(g.title)}">${ic('x')}</button></div></li>`).join('')}</ul>`:''}`;
  }
  if(sc==='day'){
    const strip=[...Array(21)].map((_,i)=>{const k=plus(t,i),d=dayDoc(k);return `<button class="chip day" id="dy_${k}" aria-pressed="${k===at}" data-a="at" data-v="${k}" aria-label="${say(k,{weekday:'long',day:'numeric',month:'long'})}"><small>${DOW[date(k).getDay()]}</small><b>${date(k).getDate()}</b><i class="${d.tasks.length||d.focus?'has':''}"></i></button>`}).join('');
    const hs=live().filter(h=>due(h,at));
    return `${seg}<div class="scroll" id="strip" style="margin-bottom:22px">${strip}</div><div class="cols">${sec(pname('day',at),'',focusBox(at))}${sec('Tasks','',tasksBlock(at,'addPlan'))}${at!==t&&hs.length?sec('Habits that day','',`<p class="note" dir="auto">${esc(hs.map(h=>h.name).join(', '))}</p>`):''}</div>`;
  }
  const chips=[...Array({week:5,month:12,year:3}[sc])].map((_,i)=>{const k=shift(sc,base,i);return `<button class="chip" id="pr_${k}" aria-pressed="${k===at}" data-a="at" data-v="${k}">${pname(sc,k)}</button>`}).join('');
  const gs=goalsIn(sc,at);
  return `${seg}<div class="scroll" id="strip" style="margin-bottom:22px">${chips}</div>${sec(sc==='week'?pname(sc,at):pname(sc,at)+' goals',gs.length?`<span>${gs.filter(g=>g.done).length} of ${gs.length}</span>`:'',`${gs.map(goalCard).join('')||`<div class="empty">No goals set here yet. One to three is plenty.</div>`}<button class="btn" style="margin-top:12px" data-a="newGoal" data-scope="${sc}" data-at="${at}">${ic('plus')}New goal</button>`)}`;
},
habits(){
  const hs=live(),off=habits().filter(h=>h.off),t=today(),mo=t.slice(0,7),ds=all('d_').map(([k])=>k.slice(2)),c=cfg();
  const when=h=>h.pause&&t<=h.pause?(h.pause>='9'?'Paused':`Paused until ${say(plus(h.pause,1),{weekday:'short',day:'numeric',month:'short'})}`):h.perWeek?`${h.perWeek} times a week`:h.days?h.days.slice().sort((a,b)=>(a-c.weekStart+7)%7-(b-c.weekStart+7)%7).map(d=>DOW[d]).join(', '):'Every day';
  const row=(h,i)=>{const n=ds.filter(k=>isDone(h,k)),m=n.filter(k=>k.startsWith(mo)).length;
    return `<li><div class="row"><span class="ic">${ic(h.icon)}</span><button class="tx" data-a="editHabit" data-id="${h.id}" dir="auto"><b>${esc(h.name)}</b><small>${esc([when(h),h.time].filter(Boolean).join(' · '))}${n.length?`<br>Done ${m} ${m===1?'time':'times'} this month, ${n.length} in all`:''}</small></button><button class="mini" data-a="up" data-n="${i}" ${i?'':'disabled'} aria-label="Move ${esc(h.name)} up">${ic('chevron-up')}</button></div>${c.history?`<div class="grid28" style="margin-left:14px" aria-hidden="true">${[...Array(28)].map((_,j)=>`<i class="${isDone(h,plus(t,j-27))?'y':''}"></i>`).join('')}</div>`:''}</li>`};
  return `<div class="chips" style="margin-bottom:18px"><button class="btn" data-a="newHabit">${ic('plus')}New habit</button><button class="btn alt" data-a="packs">Habit packs</button></div>
  ${hs.length?`<ul class="list">${hs.map(row).join('')}</ul>`:`<div class="empty">No habits yet. A pack gives you a quick start, or make your own.</div>`}
  ${hs.some(h=>h.time)?`<section style="margin-top:26px"><h2>Reminders on your phone</h2><p class="note" style="margin:6px 0 12px">Save your habit times as a calendar file, then open it. Your phone calendar will alert you, even with Ascend closed.</p><button class="btn alt" data-a="ics">${ic('bell')}Save calendar file</button></section>`:hs.length?`<p class="note" style="margin-top:16px">Give a habit a time and you can send it to your phone calendar as a reminder.</p>`:''}
  ${off.length?`<section style="margin-top:26px"><h2 style="margin-bottom:10px">Removed habits</h2><ul class="list">${off.map(h=>`<li><div class="row"><span class="tx" dir="auto"><b>${esc(h.name)}</b></span><button class="btn alt sm" data-a="restore" data-id="${h.id}">Bring back</button></div></li>`).join('')}</ul></section>`:''}`;
},
journal(){
  const sc=ui.jscope,t=today(),k=rkey(sc,t),r=get(k)||{},ps=cfg().prompts[sc];
  const ans=q=>r.qa?.find(x=>x.q===q)?.a||'';
  return `<div class="seg" role="tablist">${[['day','Today'],['week','Week'],['month','Month'],['year','Year']].map(([x,n])=>`<button role="tab" id="js_${x}" aria-selected="${sc===x}" data-a="jscope" data-v="${x}">${n}</button>`).join('')}</div>
  <div class="cols"><section>${sc==='day'?`<h2 style="margin-bottom:10px">How was today?</h2>${moodRow(r.mood,t)}<div style="height:20px"></div>`:''}
  ${ps.map((q,i)=>`<label class="f"><span dir="auto">${esc(q)}</span><textarea id="qa_${sc}_${i}" data-i="qa" data-k="${k}" data-q="${esc(q)}" dir="auto">${esc(ans(q))}</textarea></label>`).join('')}
  <label class="f"><span>Anything else</span><textarea id="jt_${sc}" data-i="jtext" data-k="${k}" style="min-height:150px" dir="auto">${esc(r.text||'')}</textarea></label>
  <button class="link" data-a="prompts">Change these questions</button></section>
  <section><h2 style="margin-bottom:10px">Earlier entries</h2><label class="sr" for="jq">Search entries</label><input id="jq" type="search" data-i="jq" placeholder="Search your journal" value="${esc(ui.q)}" autocomplete="off"><div id="jlist" style="margin-top:12px">${jlist()}</div></section></div>`;
},
you(){
  const c=cfg(),m=climb(),lap=Math.floor(m.m/8849),rest=m.m-lap*8849,next=PEAKS.find(p=>p[1]>rest)||PEAKS.at(-1),past=lap?`Everest climbed ${lap===1?'once':lap+' times'}. `:PEAKS.filter(p=>p[1]<=m.m).at(-1)?`You have passed ${PEAKS.filter(p=>p[1]<=m.m).at(-1)[0]}. `:'';
  const sw=(id,on,name,sub,a,d='')=>`<li><div class="row"><label class="tx" for="${id}"><b>${name}</b>${sub?`<small>${sub}</small>`:''}</label><span class="switch"><input type="checkbox" id="${id}" data-c="${a}" ${d} ${on?'checked':''}><i></i></span></div></li>`;
  const order=[...c.order,...Object.keys(SECT).filter(x=>!c.order.includes(x))];
  return `<div class="cols"><section class="peak"><p class="big">${fmt(m.m)} m</p><p class="note">climbed so far. ${past}Next is ${next[0]}, ${fmt(next[1])} m.</p><div class="bar"><i style="width:${Math.max(2,rest/next[1]*100)}%"></i></div><p class="note">Every habit and task is worth 10 m. A day off never takes any away.</p>
  <div class="stats"><div><b>${fmt(m.ticks)}</b><span>habits and tasks</span></div><div><b>${fmt(m.days)}</b><span>${m.days===1?'day':'days'} on the trail</span></div><div><b>${fmt(m.goals)}</b><span>${m.goals===1?'goal':'goals'} reached</span></div></div></section>
  ${sec('Look','',`<div class="looks">${SCENES.map(([x,n])=>`<button id="sn_${x}" aria-pressed="${c.scene===x}" data-a="scene" data-v="${x}"><i data-swatch="${x}"></i>${n}</button>`).join('')}</div><div class="seg" style="margin:16px 0 0">${[['auto','Automatic'],['light','Light'],['dark','Dark']].map(([x,n])=>`<button id="lk_${x}" aria-selected="${c.look===x}" role="tab" data-a="look" data-v="${x}">${n}</button>`).join('')}</div>`)}
  ${sec('Today screen','',`<ul class="list">${order.map((x,i)=>`<li><div class="row"><label class="tx" for="sh_${x}"><b>${SECT[x]}</b></label><button class="mini" id="mv_${x}" data-a="secUp" data-n="${i}" ${i?'':'disabled'} aria-label="Move ${SECT[x]} up">${ic('chevron-up')}</button><span class="switch"><input type="checkbox" id="sh_${x}" data-c="sect" data-v="${x}" ${c.hide.includes(x)?'':'checked'}><i></i></span></div></li>`).join('')}</ul>`)}
  ${sec('Preferences','',`<label class="f"><span>Your name</span><input id="nm" data-i="name" value="${esc(c.name)}" maxlength="40" autocomplete="off" dir="auto"></label>
  <div class="two"><label class="f"><span>Week starts</span><select id="ws" data-c="weekStart">${[[1,'Monday'],[0,'Sunday'],[6,'Saturday']].map(([v,n])=>`<option value="${v}" ${c.weekStart===v?'selected':''}>${n}</option>`).join('')}</select></label><label class="f"><span>Day ends at</span><select id="de" data-c="dayEnd">${[0,1,2,3,4].map(v=>`<option value="${v}" ${c.dayEnd===v?'selected':''}>${v?v+':00 am':'Midnight'}</option>`).join('')}</select></label></div>
  <ul class="list">${sw('hist',c.history,'Show habit history','The last four weeks, blank days included','history')}</ul>`)}
  ${sec('Your data','',`<p class="note" style="margin-bottom:12px">${cloud?'Your plan is saved to your private space in this page. Other people who open it see only their own.':'Your plan stays in this browser on this device. It is never sent anywhere, so save a backup now and then.'}</p><div class="chips"><button class="btn alt" data-a="backup">${ic('download')}Save a backup</button><button class="btn alt" data-a="pickFile">${ic('upload')}Restore a backup</button><input type="file" id="file" accept=".json,application/json" hidden></div><button class="btn bad" style="padding-inline:0" data-a="wipe">Delete everything</button>`)}</div>
  <p class="note">Ascend ${VERSION}</p>`;
}};
function moodRow(m,k){return `<div class="moods" role="group" aria-label="Mood">${MOODS.map(([n,i],x)=>`<button id="md_${x}" aria-pressed="${m===x}" data-a="mood" data-n="${x}">${ic(i)}${n}</button>`).join('')}</div>`}
function jlist(){
  const t=today(),q=ui.q.trim().toLowerCase();
  const es=all('r_').map(([k,r])=>{const [,sc,s]=k.split('_');return {k,sc,s,r}}).filter(e=>hasText(e.r)&&startOf(e.sc,e.s)!==startOf(e.sc,t)&&(!q||[e.r.text,...(e.r.qa||[]).map(x=>x.a)].join(' ').toLowerCase().includes(q))).sort((a,b)=>b.s.localeCompare(a.s));
  if(!es.length)return `<p class="note">${q?'No entry matches that.':'What you write today will be here tomorrow.'}</p>`;
  return es.slice(0,60).map(e=>`<article class="entry"><h3>${e.sc==='day'?say(e.s,{weekday:'short',day:'numeric',month:'long',year:'numeric'}):e.sc==='week'?'Week of '+say(e.s,{day:'numeric',month:'long',year:'numeric'}):e.sc==='month'?say(e.s,{month:'long',year:'numeric'}):e.s.slice(0,4)}${e.r.mood!=null?`<span>${MOODS[e.r.mood]?.[0]||''}</span>`:''}</h3>${(e.r.qa||[]).filter(x=>x.a?.trim()).map(x=>`<p dir="auto"><b>${esc(x.q)}</b>${esc(x.a)}</p>`).join('')}${e.r.text?`<p dir="auto">${esc(e.r.text)}</p>`:''}</article>`).join('')+(es.length>60?'<p class="note">Showing the latest 60. Search to find older ones.</p>':'');
}

let queued=0;
const busy=()=>sheet.open||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'');
function later(){clearTimeout(queued);queued=setTimeout(()=>busy()?later():render(),250)}
function render(){
  if(!booted)return;
  if(!get('settings'))return welcome();
  shownDay=today();
  const f=document.activeElement?.id,sx=$('#strip')?.scrollLeft;
  $('#tabs').hidden=false;
  $('#tabs').innerHTML=TABS.map(([x,n,i])=>`<button id="tab_${x}" data-a="go" data-to="${x}" ${x===tab?'aria-current="page"':''}>${ic(i)}${n}</button>`).join('');
  head();view.innerHTML=V[tab]();
  if(tab==='you')paintSwatches();
  if(sx&&$('#strip'))$('#strip').scrollLeft=sx;
  if(f)document.getElementById(f)?.focus({preventScroll:true});
}
/* each swatch shows its own scene's colours */
function paintSwatches(){const r=document.documentElement,now=r.dataset.scene,cs=getComputedStyle(r);for(const el of document.querySelectorAll('[data-swatch]')){r.dataset.scene=el.dataset.swatch;for(const v of ['--sky1','--sky2','--lit'])el.style.setProperty(v,cs.getPropertyValue(v))}r.dataset.scene=now}
function go(x){flush();if(!TABS.some(t=>t[0]===x))x='today';tab=x;try{if(location.hash.slice(1)!==x)history.pushState(null,'','#'+x)}catch{}render();scrollTo(0,0)}
let toastT;
function toast(msg,undo){const t=$('#toast');t.innerHTML=`<span></span>${undo?'<button>Undo</button>':''}`;t.firstChild.textContent=msg;t.hidden=false;if(undo)t.lastChild.onclick=()=>{undo();t.hidden=true;render()};clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,undo?6000:3500)}

/* ---------- first run ---------- */
function welcome(){
  const w=ui.wel||={step:0,name:'',packs:new Set(['basics']),h:null};
  $('#tabs').hidden=true;$('#scene').className='full';$('#title').textContent='Ascend';$('#sub').textContent='One step at a time';scene([.06,.4,.75][w.step]);
  const H=[()=>`<h2>Plan your days. Keep your habits. See how far you have come.</h2><p class="note">It takes about a minute to set up, and you can change everything later.</p><form data-f="welName"><label class="f"><span>What should we call you?</span><input id="wn" name="t" value="${esc(w.name)}" maxlength="40" autocomplete="off" placeholder="Optional" dir="auto"></label><button class="btn" style="width:100%">Start</button></form><p style="text-align:center;margin-top:8px"><button class="link" data-a="pickFile">Restore a backup</button><input type="file" id="file" accept=".json,application/json" hidden></p>`,
  ()=>`<h2>What do you want to work on?</h2><p class="note">Choose any packs that fit you. Each one suggests a few habits.</p>${[0,1].map(f=>`${f?'<h3 style="margin-bottom:10px">Faith, only if you want it</h3>':''}<div class="packs">${PACKS.filter(p=>!!p.faith===!!f).map(p=>`<label class="pack">${ic(p.icon)}<span class="tx"><b>${p.name}</b><small>${p.about}</small></span><span class="switch"><input type="checkbox" id="wp_${p.id}" data-c="welPack" data-v="${p.id}" ${w.packs.has(p.id)?'checked':''}><i></i></span></label>`).join('')}</div>`).join('')}<div class="acts"><button class="btn alt" data-a="wel" data-n="0">Back</button><button class="btn" data-a="wel" data-n="2">Next</button></div>`,
  ()=>{const ps=PACKS.filter(p=>w.packs.has(p.id));return `<h2>Pick your first habits</h2><p class="note">Fewer is easier to keep. You can add more any day.</p>${ps.map(p=>`<section style="margin-bottom:20px"><h3 style="margin-bottom:8px">${p.name}</h3><ul class="list">${p.h.map(h=>`<li><div class="row"><span class="ic">${ic(h.icon)}</span><label class="tx" for="wh_${h.id}"><b>${h.name}</b>${h.target||h.perWeek?`<small>${h.perWeek?h.perWeek+' a week':h.target+' '+h.unit}</small>`:''}</label><span class="switch"><input type="checkbox" id="wh_${h.id}" data-c="welHabit" data-v="${h.id}" ${w.h.has(h.id)?'checked':''}><i></i></span></div></li>`).join('')}</ul></section>`).join('')||'<div class="empty">No packs chosen. You can make your own habits once you are in.</div><br>'}<div class="acts"><button class="btn alt" data-a="wel" data-n="1">Back</button><button class="btn" data-a="welDone">Open my plan</button></div>`}];
  view.innerHTML=`<div class="wel">${H[w.step]()}</div>`;
}
const fromTpl=(t,p,order)=>({name:t.name,icon:t.icon,tpl:t.id,pack:p.id,order,...(t.target&&{target:t.target,unit:t.unit,step:t.step||1}),...(t.perWeek&&{perWeek:t.perWeek}),...(t.time&&{time:t.time}),...(t.group&&{group:t.group})});
const nextOrder=()=>Math.max(0,...habits().map(h=>h.order||0))+1;

/* ---------- sheets ---------- */
let draft=null;
function open(title,body){sheet.innerHTML=`<div class="in"><header><h2 id="sheetTitle">${title}</h2><button class="mini" data-a="close" aria-label="Close">${ic('x')}</button></header>${body}</div>`;if(!sheet.open)sheet.showModal();sheet.scrollTop=0}
const close=()=>{if(sheet.open)sheet.close()};
sheet.addEventListener('close',()=>{draft=null;render()});
sheet.addEventListener('click',e=>{if(e.target===sheet)close()});
function habitSheet(id){
  const h=id?{...habits().find(x=>x.id===id)}:{name:'',icon:'star',target:1,unit:'',step:1};
  draft={id,icon:h.icon,mode:h.perWeek?'week':h.days?'days':'all',days:new Set(h.days||[1,2,3,4,5])};
  const t=today(),paused=h.pause&&t<=h.pause;
  open(id?'Edit habit':'New habit',`<form data-f="habit" style="padding:0"><label class="f"><span>Name</span><input id="hn" name="name" required maxlength="60" value="${esc(h.name)}" autocomplete="off" dir="auto"></label>
  <fieldset class="f"><legend>How often</legend><div class="chips">${[['all','Every day'],['days','Certain days'],['week','Times a week']].map(([x,n])=>`<button type="button" class="chip" data-a="mode" data-v="${x}" aria-pressed="${draft.mode===x}">${n}</button>`).join('')}</div>
  <div class="dow" id="dow" style="margin-top:10px" ${draft.mode==='days'?'':'hidden'}>${[...Array(7)].map((_,i)=>(i+cfg().weekStart)%7).map(d=>`<button type="button" data-a="dow" data-n="${d}" aria-pressed="${draft.days.has(d)}">${DOW[d]}</button>`).join('')}</div>
  <label id="pw" style="display:block;margin-top:10px" ${draft.mode==='week'?'':'hidden'}><span class="sr">Times a week</span><select name="perWeek">${[1,2,3,4,5,6].map(n=>`<option ${n===(h.perWeek||3)?'selected':''}>${n}</option>`).join('')}</select></label></fieldset>
  <div class="two"><label class="f"><span>Daily amount</span><input id="ht" name="target" type="number" inputmode="decimal" min="1" step="any" value="${h.target||1}"></label><label class="f"><span>Counted in</span><input name="unit" maxlength="16" value="${esc(h.unit||'')}" placeholder="pages, min…" autocomplete="off" dir="auto"></label></div>
  <div class="two"><label class="f"><span>Each tap adds</span><input name="step" type="number" inputmode="decimal" min="0" step="any" value="${h.step||1}"></label><label class="f"><span>Time of day</span><input name="time" type="time" value="${esc(h.time||'')}"></label></div>
  <fieldset class="f"><legend>Icon</legend><div class="icons">${HICONS.map(i=>`<button type="button" data-a="icon" data-v="${i}" aria-label="${i.replace(/-/g,' ')}" aria-pressed="${i===draft.icon}">${ic(i)}</button>`).join('')}</div></fieldset>
  ${id?`<label class="f"><span>Take a break</span><select name="pause"><option value="">No break</option>${paused?`<option value="keep" selected>${h.pause>='9'?'Paused until I return':'Paused for now'}</option>`:''}<option value="0">Today only</option><option value="2">3 days</option><option value="6">A week</option><option value="x">Until I return</option></select></label>`:''}
  <div class="acts">${id?`<button type="button" class="btn bad" data-a="offHabit" data-id="${id}">Remove</button>`:''}<button class="btn">Save habit</button></div></form>`);
}
function packSheet(){
  const on=new Set(live().map(h=>h.tpl));
  open('Habit packs',PACKS.map(p=>`<section style="margin-bottom:20px"><h3 style="margin-bottom:8px">${p.name}</h3><ul class="list">${p.h.map(h=>`<li><div class="row"><span class="ic">${ic(h.icon)}</span><label class="tx" for="pk_${h.id}"><b>${h.name}</b></label><span class="switch"><input type="checkbox" id="pk_${h.id}" data-c="tpl" data-v="${h.id}" data-p="${p.id}" ${on.has(h.id)?'checked':''}><i></i></span></div></li>`).join('')}</ul></section>`).join('')+`<button class="btn" style="width:100%" data-a="close">Done</button>`);
}
function taskSheet(id,from){
  const x=(from?dayDoc(from).tasks:loose()).find(t=>t.id===id);if(!x)return;
  const t=today();
  open('Edit task',`<form data-f="task" data-id="${id}" data-day="${from}" style="padding:0"><label class="f"><span>Task</span><input id="tn" name="t" required maxlength="200" value="${esc(x.t)}" autocomplete="off" dir="auto"></label><label class="f"><span>Day (empty keeps it in Later)</span><input id="td" name="day" type="date" min="${t}" value="${from>=t?from:''}"></label><div class="acts"><button type="button" class="btn bad" data-a="dropTask" data-id="${id}" data-day="${from}">Delete</button><button class="btn">Save task</button></div></form>`);
}
function goalSheet(id,scope,at){
  const g=id?goals().find(x=>x.id===id):{title:'',scope,start:at||startOf(scope,today()),steps:[]};if(!g)return;
  const big={week:['month','year'],month:['year'],year:[]}[g.scope],t=today(),ps=goals().filter(x=>big.includes(x.scope)&&(!x.done||x.id===g.parent)&&startOf(x.scope,x.start)>=startOf(x.scope,t)||x.id===g.parent);
  draft={id,scope:g.scope,start:g.start,steps:(g.steps||[]).map(s=>({...s}))};
  open(id?'Edit goal':`New goal for ${g.scope==='week'?pname('week',startOf('week',g.start)).toLowerCase():pname(g.scope,startOf(g.scope,g.start))}`,`<form data-f="goal" style="padding:0"><label class="f"><span>Goal</span><input id="gn" name="title" required maxlength="120" value="${esc(g.title)}" autocomplete="off" dir="auto"></label>
  <fieldset class="f"><legend>Steps</legend><ul class="steps" id="steps"></ul><button type="button" class="link" data-a="addStep">${ic('plus')}Add a step</button></fieldset>
  <fieldset class="f"><legend>Or count towards a number</legend><div class="two"><input name="target" type="number" inputmode="decimal" min="0" step="any" aria-label="Number to reach" placeholder="e.g. 12" value="${g.target||''}"><input name="unit" maxlength="16" aria-label="Counted in" placeholder="books, km…" value="${esc(g.unit||'')}" dir="auto"></div></fieldset>
  ${ps.length?`<label class="f"><span>Part of a bigger goal</span><select name="parent"><option value="">No</option>${ps.map(p=>`<option value="${p.id}" ${p.id===g.parent?'selected':''}>${esc(p.title)}</option>`).join('')}</select></label>`:''}
  <div class="acts">${id?`<button type="button" class="btn bad" data-a="dropGoal" data-id="${id}">Delete</button>`:''}<button class="btn">Save goal</button></div></form>`);drawSteps();
}
function drawSteps(){$('#steps').innerHTML=draft.steps.map((s,i)=>`<li><input id="st_${i}" data-i="stepText" data-n="${i}" value="${esc(s.t)}" maxlength="120" aria-label="Step ${i+1}" autocomplete="off" dir="auto"><button type="button" class="mini" data-a="cutStep" data-n="${i}" aria-label="Remove step ${i+1}">${ic('x')}</button></li>`).join('')}
function confirmSheet(title,text,label,fn){open(title,`<p class="note" style="margin-bottom:16px">${text}</p><div class="acts"><button class="btn alt" data-a="close">Keep it</button><button class="btn" data-a="yes">${label}</button></div>`);draft={yes:fn}}

/* ---------- files ---------- */
async function save(filename,data,type){
  if(window.claude){const d=await claude.use('downloads');if(!d)return toast('Saving files is not available here.');
    try{await d.save({filename,data})}catch(e){if(e?.code!=='declined')toast('That file could not be saved here. Try again in a browser.')}return}
  const file=new File([data],filename,{type});
  if(matchMedia('(display-mode: standalone)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
}
function ics(){
  const t=today(),D=['SU','MO','TU','WE','TH','FR','SA'],e=s=>s.replace(/[\\;,]/g,'\\$&').replace(/\r?\n/g,' ');
  const fold=l=>{let o='',n=0;for(const ch of l){const b=new TextEncoder().encode(ch).length;if(n+b>74){o+='\r\n ';n=1}o+=ch;n+=b}return o};
  const now=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ascend//Planner//EN','CALSCALE:GREGORIAN'];
  for(const h of live().filter(h=>h.time)){
    let k=t;if(h.days?.length)while(!h.days.includes(date(k).getDay()))k=plus(k,1);
    L.push('BEGIN:VEVENT',`UID:${h.id}@ascend`,`DTSTAMP:${now}`,`DTSTART:${k.replace(/-/g,'')}T${h.time.replace(':','')}00`,'DURATION:PT10M',`RRULE:${h.days?.length?'FREQ=WEEKLY;BYDAY='+h.days.map(d=>D[d]).join(','):'FREQ=DAILY'}`,`SUMMARY:${e(h.name)}`,'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${e(h.name)}`,'TRIGGER:PT0M','END:VALARM','END:VEVENT');
  }
  L.push('END:VCALENDAR');return L.map(fold).join('\r\n')+'\r\n';
}
const backup=()=>JSON.stringify({app:'ascend',version:VERSION,saved:new Date().toISOString(),data:Object.fromEntries([...S.keys()].filter(k=>k!=='meta'&&get(k)).map(k=>[k,get(k)]))});
/* a backup can come from anywhere, so ids and numbers are forced into shape before use */
const NUMS=/^(target|value|step|perWeek|order|weekStart|dayEnd|mood|u)$/;
function clean(v,k){if(Array.isArray(v))return v.map(x=>clean(x));if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).filter(([n])=>/^[\w-]{1,60}$/.test(n)).map(([n,x])=>[n,clean(x,n)]));if(k==='id')return String(v).replace(/[^\w-]/g,'');if(k==='scope')return ['week','month','year'].includes(v)?v:'week';if(k==='start')return /^\d{4}-\d\d-\d\d$/.test(v)?v:today();if(NUMS.test(k))return v==null?null:num(v,0);return v}
async function restoreFile(f){
  let j;try{j=JSON.parse(await f.text())}catch{}
  const ok=j?.app==='ascend'&&j.data&&typeof j.data==='object';
  const rec=ok?Object.entries(j.data).filter(([k,v])=>/^(settings|later|[dhgr]_[\w-]+)$/.test(k)&&v&&typeof v==='object'&&!Array.isArray(v)):[];
  if(!rec.length)return toast('That is not an Ascend backup file.');
  const run=()=>{clearAll();for(const [k,v] of rec)put(k,clean(v));ui.wel=null;close();look();render();toast('Backup restored')};
  get('settings')?confirmSheet('Restore this backup?','It replaces everything in Ascend now.','Restore',run):run();
}
function clearAll(){for(const k in timers){clearTimeout(timers[k].t);delete timers[k]}for(const k of [...S.keys()])if(k!=='meta'){S.delete(k);ls.del(k);dirty.delete(k);if(cloud)cloud.doc(k).delete().catch(()=>{})}resetAt=Date.now();put('meta',{reset:resetAt})}

/* ---------- actions ---------- */
const setHabit=(id,o)=>{const {id:_,...h}=habits().find(x=>x.id===id);put('h_'+id,{...h,...o})};
const setGoal=(id,o)=>{const {id:_,...g}=goals().find(x=>x.id===id);put('g_'+id,{...g,...o})};
function takeTask(id,from){const list=from?dayDoc(from).tasks:loose(),x=list.find(t=>t.id===id),rest=list.filter(t=>t.id!==id);from?setDay(from,{tasks:rest}):put('later',{tasks:rest});return x}
function giveTask(x,to){to?setDay(to,{tasks:[...dayDoc(to).tasks,x]}):put('later',{tasks:[...loose(),x]})}
function bump(id,dir){const h=habits().find(x=>x.id===id),k=today(),c=count(h,k),s=h.step||1;let n=Math.max(0,c+dir*s);n=Math.round(n*1000)/1000;setDay(k,{checks:{...dayDoc(k).checks,[id]:n}})}
const A={
  go:d=>go(d.to),
  check:d=>{const h=habits().find(x=>x.id===d.id),k=today();setDay(k,{checks:{...dayDoc(k).checks,[d.id]:isDone(h,k)?0:(h.target||1)}})},
  more:d=>{bump(d.id,1)},less:d=>{bump(d.id,-1)},
  task:d=>setDay(d.day,{tasks:dayDoc(d.day).tasks.map(t=>t.id===d.id?{...t,done:!t.done}:t)}),
  focusDone:d=>{const x=dayDoc(d.day);if(x.focus)setDay(d.day,{focusDone:!x.focusDone});else $('#focus_'+CSS.escape(d.day))?.focus()},
  editTask:d=>{taskSheet(d.id,d.day);return 1},
  toToday:d=>{const x=takeTask(d.id,d.day);giveTask({...x,done:false},today());toast('Added to today')},
  dropTask:d=>{const x=takeTask(d.id,d.day);close();toast('Task removed',()=>giveTask(x,d.day))},
  scope:d=>{ui.scope=d.v},at:d=>{ui.at[ui.scope]=d.v},jscope:d=>{ui.jscope=d.v},
  newGoal:d=>{goalSheet(null,d.scope,d.at);return 1},editGoal:d=>{goalSheet(d.id);return 1},
  goalDone:d=>{const g=goals().find(x=>x.id===d.id);setGoal(d.id,{done:!g.done});if(!g.done)toast('Goal reached. Well climbed.')},
  step:d=>{const g=goals().find(x=>x.id===d.id);setGoal(d.id,{steps:g.steps.map((s,i)=>i==d.n?{...s,done:!s.done}:s)})},
  goalAdd:d=>{const g=goals().find(x=>x.id===d.id);open(esc(g.title),`<form data-f="goalVal" data-id="${d.id}" style="padding:0"><label class="f"><span>Where are you now?${g.unit?` (${esc(g.unit)})`:''}</span><input id="gv" name="v" type="number" inputmode="decimal" step="any" value="${g.value||0}"></label><p class="note" style="margin-bottom:12px">The goal is ${fmt(g.target)} ${esc(g.unit||'')}.</p><button class="btn" style="width:100%">Save</button></form>`);$('#gv').select();return 1},
  renewGoal:d=>{const g=goals().find(x=>x.id===d.id);setGoal(d.id,{start:startOf(g.scope,today())});toast(`Moved to this ${g.scope}`)},
  dropGoal:d=>{const g=get('g_'+d.id);del('g_'+d.id);close();toast('Goal removed',()=>put('g_'+d.id,g))},
  addStep:()=>{draft.steps.push({t:'',done:false});drawSteps();$('#st_'+(draft.steps.length-1)).focus();return 1},
  cutStep:d=>{draft.steps.splice(+d.n,1);drawSteps();return 1},
  newHabit:()=>{habitSheet();return 1},editHabit:d=>{habitSheet(d.id);return 1},packs:()=>{packSheet();return 1},
  up:d=>{const hs=live(),i=+d.n;[hs[i-1],hs[i]]=[hs[i],hs[i-1]];hs.forEach((h,n)=>{if(h.order!==n+1)setHabit(h.id,{order:n+1})})},
  offHabit:d=>{setHabit(d.id,{off:true});close();toast('Habit removed. Your past days still count.',()=>setHabit(d.id,{off:false}))},
  restore:d=>setHabit(d.id,{off:false}),
  mode:(d,b)=>{draft.mode=d.v;press(b);$('#dow').hidden=d.v!=='days';$('#pw').hidden=d.v!=='week';return 1},
  dow:(d,b)=>{const n=+d.n;draft.days.has(n)?draft.days.delete(n):draft.days.add(n);b.setAttribute('aria-pressed',draft.days.has(n));return 1},
  icon:(d,b)=>{draft.icon=d.v;press(b);return 1},
  mood:d=>{const k=rkey('day',today()),r=get(k)||{},n=+d.n;put(k,{...r,mood:r.mood===n?null:n})},
  prompts:()=>{const sc=ui.jscope;open('Your questions',`<form data-f="prompts" style="padding:0"><label class="f"><span>One question per line</span><textarea id="pq" name="t" style="min-height:170px" dir="auto">${esc(cfg().prompts[sc].join('\n'))}</textarea></label><div class="acts"><button type="button" class="btn alt" data-a="promptReset">Use the originals</button><button class="btn">Save questions</button></div></form>`);return 1},
  promptReset:()=>{setCfg({prompts:{...cfg().prompts,[ui.jscope]:DEF.prompts[ui.jscope]}});close()},
  scene:d=>{setCfg({scene:d.v});look()},look:d=>{setCfg({look:d.v});look()},
  secUp:d=>{const c=cfg(),o=[...c.order,...Object.keys(SECT).filter(x=>!c.order.includes(x))],i=+d.n;[o[i-1],o[i]]=[o[i],o[i-1]];setCfg({order:o})},
  ics:()=>{save('ascend-reminders.ics',ics(),'text/calendar');return 1},
  backup:()=>{save(`ascend-backup-${today()}.json`,backup(),'application/json');return 1},
  pickFile:()=>{$('#file').click();return 1},
  wipe:()=>{confirmSheet('Delete everything?','Habits, goals, tasks and journal will be gone for good. Save a backup first if you might want them.','Delete everything',()=>{clearAll();ui.wel=null;tab='today';close();look();render()});return 1},
  yes:()=>{draft.yes();return 1},close:()=>{close();return 1},
  wel:d=>{const w=ui.wel;w.step=+d.n;if(w.step===2&&!w.h||w.step===2&&w.dirty){w.h=new Set(PACKS.filter(p=>w.packs.has(p.id)).flatMap(p=>p.h.filter(h=>h.pick).map(h=>h.id)));w.dirty=false}scrollTo(0,0)},
  welDone:()=>{const w=ui.wel;let n=1;for(const p of PACKS)if(w.packs.has(p.id))for(const h of p.h)if(w.h.has(h.id))put('h_'+h.id,fromTpl(h,p,n++));setCfg({name:w.name});ui.wel=null;navigator.storage?.persist?.().catch(()=>{});scrollTo(0,0)}
};
const press=b=>{for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b.dataset.a!=='addStep'&&b.dataset.a!=='cutStep')flush();if(!A[b.dataset.a](b.dataset,b))render()});

const F={
  addTask(f,v){const t=v.t.trim();if(!t)return;giveTask({id:uid(),t,done:false},f.dataset.day);render()},
  welName(f,v){ui.wel.name=v.t.trim();ui.wel.step=1;render();scrollTo(0,0)},
  habit(f,v){
    if(draft.mode==='days'&&!draft.days.size)return toast('Choose at least one day.');
    const old=draft.id?get('h_'+draft.id):{order:nextOrder()},t=today(),target=Math.max(num(v.target,1),0)||1;
    const o={...old,name:v.name.trim(),icon:draft.icon,target,unit:v.unit.trim(),step:Math.max(num(v.step,1),0)||1,time:v.time};
    delete o.days;delete o.perWeek;if(draft.mode==='days'&&draft.days.size<7)o.days=[...draft.days].sort();if(draft.mode==='week')o.perWeek=+v.perWeek;
    if(v.pause!=='keep'){delete o.pause;if(v.pause==='x')o.pause='9999-12-31';else if(v.pause)o.pause=plus(t,+v.pause)}
    if(!o.name)return;put('h_'+(draft.id||uid()),o);close()},
  task(f,v){const x=takeTask(f.dataset.id,f.dataset.day),from=f.dataset.day,y={...x,t:v.t.trim()||x.t};
    if(v.day===from){const d=dayDoc(from).tasks;setDay(from,{tasks:[...d,y]})}else giveTask(y,v.day);close()},
  goal(f,v){const old=draft.id?get('g_'+draft.id):{value:0,done:false,order:Date.now()};
    const o={...old,title:v.title.trim(),scope:draft.scope,start:draft.start,steps:draft.steps.filter(s=>s.t.trim()).map(s=>({t:s.t.trim(),done:!!s.done})),target:Math.max(0,num(v.target,0))||null,unit:(v.unit||'').trim(),parent:v.parent||null};
    if(!o.title)return;put('g_'+(draft.id||uid()),o);close()},
  goalVal(f,v){const g=goals().find(x=>x.id===f.dataset.id),n=Math.max(0,num(v.v,0)),hit=n>=g.target;setGoal(g.id,{value:n,done:hit});close();if(hit)toast('Goal reached. Well climbed.')},
  prompts(f,v){const q=[...new Set(v.t.split('\n').map(s=>s.trim().slice(0,140)).filter(Boolean))].slice(0,10);setCfg({prompts:{...cfg().prompts,[ui.jscope]:q}});close()}
};
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;flush();F[f.dataset.f]?.(f,Object.fromEntries(new FormData(f)))});

const I={
  focus(el){const k=el.dataset.day,v=el.value;putSoon('focus'+k,()=>{setDay(k,{focus:v.trim(),...(!v.trim()&&{focusDone:false})});if(tab==='today')head()})},
  qa(el){const {k,q}=el.dataset,a=el.value;putSoon('qa'+k+q,()=>{const r=get(k)||{};put(k,{...r,qa:[...(r.qa||[]).filter(x=>x.q!==q),{q,a}]})})},
  jtext(el){const {k}=el.dataset,text=el.value;putSoon('jt'+k,()=>put(k,{...get(k),text}))},
  jq(el){ui.q=el.value;$('#jlist').innerHTML=jlist()},
  name(el){const name=el.value;putSoon('name',()=>setCfg({name:name.trim()}))},
  stepText(el){draft.steps[+el.dataset.n].t=el.value}
};
document.addEventListener('input',e=>I[e.target.dataset?.i]?.(e.target));
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset?.i==='stepText'){e.preventDefault();A.addStep()}else if(e.key==='Enter'&&['focus','name'].includes(e.target.dataset?.i))e.target.blur()});
const C={
  weekStart:el=>setCfg({weekStart:+el.value}),dayEnd:el=>setCfg({dayEnd:+el.value}),history:el=>setCfg({history:el.checked}),
  sect:el=>{const h=new Set(cfg().hide);el.checked?h.delete(el.dataset.v):h.add(el.dataset.v);setCfg({hide:[...h]})},
  tpl:el=>{const {v,p}=el.dataset,old=habits().find(h=>h.tpl===v);if(old)setHabit(old.id,{off:!el.checked});else if(el.checked){const P=PACKS.find(x=>x.id===p);put('h_'+v,fromTpl(P.h.find(h=>h.id===v),P,nextOrder()))}return 1},
  welPack:el=>{const w=ui.wel;el.checked?w.packs.add(el.dataset.v):w.packs.delete(el.dataset.v);w.dirty=true;return 1},
  welHabit:el=>{const w=ui.wel;el.checked?w.h.add(el.dataset.v):w.h.delete(el.dataset.v);return 1}
};
document.addEventListener('change',e=>{if(e.target.id==='file'){const f=e.target.files[0];e.target.value='';if(f)restoreFile(f);return}const c=C[e.target.dataset?.c];if(c&&!c(e.target))render()});

/* ---------- start ---------- */
function boot(){if(booted)return;booted=true;look();const h=location.hash.slice(1);if(TABS.some(t=>t[0]===h))tab=h;render()}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(booted&&get('settings')&&TABS.some(t=>t[0]===h)&&h!==tab){flush();tab=h;render()}});
addEventListener('popstate',()=>{const h=location.hash.slice(1)||'today';if(booted&&get('settings')&&TABS.some(t=>t[0]===h)&&h!==tab){flush();close();tab=h;render()}});
addEventListener('pagehide',flush);
const tickDay=()=>{if(booted&&get('settings')&&today()!==shownDay)later()};
document.addEventListener('visibilitychange',()=>{document.hidden?flush():tickDay()});
setInterval(tickDay,30000);
addEventListener('storage',e=>{if(e.key?.startsWith(PRE)&&e.newValue&&e.key!==PRE+'_dirty'){try{S.set(e.key.slice(PRE.length),JSON.parse(e.newValue));resetAt=S.get('meta')?.reset||0;later()}catch{}}});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>booted&&look());
loadLocal();look();scene(0);splash('Opening your plan');
if(window.claude?.use)connect().catch(()=>{cloud=null;boot()});else boot();
}

if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
