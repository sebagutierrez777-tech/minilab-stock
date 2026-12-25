{
'use strict';
/* ========== utilidades ========== */
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const R=(x,d=3)=>{const p=10**d;const v=Number(x);return Math.round((v+Math.sign(v)*Number.EPSILON*Math.max(1,Math.abs(v)))*p)/p};
const num=v=>{if(v===''||v==null)return NaN;return Number(String(v).replace(/\s/g,'').replace(',','.'))};
const nf=(n,d=0)=>Number.isFinite(n)?new Intl.NumberFormat('es-CL',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n):'—';
const nfx=(n,d=2)=>Number.isFinite(n)?new Intl.NumberFormat('es-CL',{maximumFractionDigits:d}).format(n):'—';
const clp=n=>Number.isFinite(n)?'$'+new Intl.NumberFormat('es-CL',{maximumFractionDigits:0}).format(Math.round(n)):'—';
const today=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const nowTime=()=>new Date().toTimeString().slice(0,8);
const addMonths=(iso,n)=>{const d=new Date(iso+'T12:00:00');const w=Math.floor(Number(n)||0),fr=(Number(n)||0)-w;const dd=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+w);d.setDate(Math.min(dd,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));if(fr)d.setDate(d.getDate()+Math.round(fr*30));return d.toISOString().slice(0,10)};
const vidaMes=p=>p.vidaMeses>0?Number(p.vidaMeses):Math.max(1,Math.round(Number(p.vidaUtil||30)/30));
const addDays=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+Number(n||0));return d.toISOString().slice(0,10)};
const fdate=iso=>{if(!iso)return '—';const d=new Date(iso.length>10?iso:iso+'T12:00:00');return isNaN(d)?'—':d.toLocaleDateString('es-CL',{day:'2-digit',month:'short',year:'numeric'})};
const daysTo=iso=>iso?Math.round((new Date(iso+'T12:00:00')-new Date(today()+'T12:00:00'))/864e5):Infinity;
const color=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#0e7c86';
const short=n=>n>=1e6?nfx(n/1e6,1)+' M':n>=1e4?nfx(n/1e3,0)+' mil':nf(n);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9.,\s]/g,' ').replace(/\s+/g,' ').trim();
const plural=(f,n)=>{f=(f||'unidad').toLowerCase();const sp=f.indexOf(' ');if(sp>0&&n!==1)return plural(f.slice(0,sp),n)+f.slice(sp);return n===1?f:(/[aeiou]$/.test(f)?f+'s':f+'es')};
const ICON={
home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
dish:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.6"/><circle cx="14.5" cy="13.5" r="2"/><circle cx="10" cy="15.7" r="1"/>',
box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
flask:'<path d="M9 3h6M10 3v6L4.6 18.4A2 2 0 0 0 6.3 21.5h11.4a2 2 0 0 0 1.7-3.1L14 9V3"/><path d="M7.2 15h9.6"/>',
cart:'<path d="M3 4h2l2.3 11a1 1 0 0 0 1 .8h9.3a1 1 0 0 0 1-.8L20 8H6.1"/><circle cx="9" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
down:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
bellx:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="M3 3l18 18"/>',
spk:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
adj:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;
const DEFLOGO='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="28" fill="#ffffff"/><circle cx="60" cy="60" r="40" fill="#e8f7f6" stroke="#0a2540" stroke-width="7"/><circle cx="60" cy="60" r="29" fill="none" stroke="#1b9aaa" stroke-opacity=".35" stroke-width="2"/><circle cx="47" cy="52" r="8" fill="#1b9aaa"/><circle cx="71" cy="66" r="10" fill="#4fd1c5"/><circle cx="55" cy="76" r="4.5" fill="#0a2540"/><circle cx="73" cy="45" r="4" fill="#1b9aaa"/></svg>');

/* ========== estado y almacenamiento ========== */
const DEFP={nombre:'Verena',cargo:'Responsable de producción',empresa:'Minilab TNT Osorno',rut:'',direccion:'',ciudad:'Osorno',telefono:'',email:'',voz:'airy',vel:1,merma:5};
const S={productos:[],insumos:[],lotes:[],movs:[],perfil:{...DEFP},logo:null,labcfg:{}};
const COLS=['productos','insumos','lotes','movs'];
let DICT=null,TTS=null,DL={save:fileSave},LASTFILE=null,INSTALL=null;
const LKEY='minilabStock.v1';
const CKEY='minilab.cache';let cacheT=null;
function saveCacheSoon(){clearTimeout(cacheT);cacheT=setTimeout(()=>{try{localStorage.setItem(CKEY,JSON.stringify({productos:S.productos,insumos:S.insumos,lotes:S.lotes,movs:S.movs.slice().sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).slice(0,400),perfil:S.perfil,logo:S.logo}))}catch(e){}},900)}
function readCache(){try{return JSON.parse(localStorage.getItem(CKEY)||'null')}catch(e){return null}}
const Store={mode:'cargando',db:null,chains:{},ready:null,_ok:null,labId:null,lab:null,rol:null,labReady:null,_lab:null,
 unsubs:[],user:null,
 async init(){
  DICT=webDict();wireDict();vUI();
  this.ready=new Promise(r=>{this._ok=r});
  const cfg=window.FIREBASE_CONFIG;
  const cc=cfg&&cfg.apiKey?readCache():null;if(cc){COLS.forEach(c=>S[c]=Array.isArray(cc[c])?cc[c]:[]);S.perfil={...DEFP,...(cc.perfil||{})};S.logo=cc.logo||null;this.mode='cache';applyLogo();render()}
  if(!cfg||!cfg.apiKey){this.mode='local';this.loadLocal();setSync('local');this._ok();render();return}
  setSync('');
  try{
   const B='https://www.gstatic.com/firebasejs/10.12.2/';
   const[fa,ff,fu]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-firestore.js'),import(B+'firebase-auth.js')]);
   const app=fa.initializeApp(cfg);let db;
   try{db=ff.initializeFirestore(app,{experimentalAutoDetectLongPolling:true,localCache:ff.persistentLocalCache({tabManager:ff.persistentMultipleTabManager()})})}catch(e){db=ff.getFirestore(app)}
   this.fs=ff;this.fsdb=db;this.fu=fu;this.auth=fu.getAuth(app);
   fu.onAuthStateChanged(this.auth,u=>{this.unsubs.forEach(f=>f());this.unsubs=[];
    if(!u){this.user=null;this.mode='login';try{localStorage.removeItem(CKEY)}catch(e){}COLS.forEach(c=>S[c]=[]);this.labId=null;this.lab=null;this.rol=null;S.labcfg={};LGNEW=false;setSync('');this._ok();render();return}
    this.user=u;this.mode='nube';this._ok();this.boot(u)});
  }catch(e){if(this.mode!=='cache'){this.mode='local';this.loadLocal()}else this.mode='nube-off';this._ok();setSync('err');toast('No se pudo conectar con la nube. Usando los datos del teléfono.','bad');render()}
 },
subscribe(uid,labId){const fs=this.fs,db=this.fsdb;let first=true;const timer=setTimeout(()=>setSync('lento'),20000);
  COLS.forEach(c=>this.unsubs.push(fs.onSnapshot(fs.collection(db,'labs',labId,c),{includeMetadataChanges:true},s=>{S[c]=s.docs.map(d=>({...d.data(),id:d.id}));
   if(!s.metadata.fromCache){clearTimeout(timer);setSync('ok');AUTO.listo(c,labId);if(c==='productos'&&first){first=false;this.offerMigrate()}}schedule()},()=>{clearTimeout(timer);setSync('err')})));
  this.unsubs.push(fs.onSnapshot(fs.collection(db,'labs',labId,'cfg'),s=>{s.docs.forEach(d=>{const v=d.data();if(d.id==='lab')S.labcfg=v;if(d.id==='logo')S.logo=typeof v.data==='string'&&v.data.startsWith('data:image/')?v.data:null});applyLogo();schedule()},()=>{}));
  this.unsubs.push(fs.onSnapshot(fs.doc(db,'u',uid,'cfg','perfil'),s=>{if(s.exists())S.perfil={...DEFP,...s.data()};applyLogo();schedule()},()=>{}));
  this.unsubs.push(fs.onSnapshot(fs.doc(db,'labs',labId),s=>{if(!s.exists())return;this.lab={id:labId,...s.data()};const me=(this.lab.miembros||{})[uid];this.rol=me?me.rol:null;
   if(!me)modal('Sin acceso','<p>Tu usuario ya no tiene acceso a este laboratorio. Pide a quien lo administra que te invite de nuevo.</p>','<button class="btn" data-act="logout">Cerrar sesión</button>');schedule()},()=>{}));
  render()},
 async boot(u){const fs=this.fs,db=this.fsdb;this.labReady=new Promise(r=>{this._lab=r});let id=null,off=false;
  try{const s=await fs.getDoc(fs.doc(db,'usuarios',u.uid));id=s.exists()?s.data().labId:null}catch(e){off=true;try{const c=JSON.parse(localStorage.getItem('minilab.lab')||'null');if(c&&c.uid===u.uid)id=c.labId}catch(_){}}
  if(!id&&off){setSync('err');toast('Sin conexión: no pude abrir el laboratorio. Intenta de nuevo con señal.','bad');return}
  if(!id){await this.joinOrSetup(u);return}
  this.attach(u,id)},
 attach(u,id){this.labId=id;try{localStorage.setItem('minilab.lab',JSON.stringify({uid:u.uid,labId:id}))}catch(e){}this._lab&&this._lab();this.subscribe(u.uid,id)},
 async joinOrSetup(u){const fs=this.fs,db=this.fsdb,email=(u.email||'').toLowerCase();
  try{const inv=await fs.getDoc(fs.doc(db,'invitaciones',email));
   if(inv.exists()){const v=inv.data();
    await fs.updateDoc(fs.doc(db,'labs',v.labId),{['miembros.'+u.uid]:{rol:v.rol,email,nombre:v.nombre||email}});
    await fs.setDoc(fs.doc(db,'usuarios',u.uid),{labId:v.labId});
    const ps=await fs.getDoc(fs.doc(db,'u',u.uid,'cfg','perfil'));
    if(!ps.exists()){const lb=await fs.getDoc(fs.doc(db,'labs',v.labId));const d=(lb.exists()&&lb.data().datos)||{};await fs.setDoc(fs.doc(db,'u',u.uid,'cfg','perfil'),{...DEFP,...d,nombre:v.nombre||email,cargo:'Equipo del laboratorio',email:''})}
    fs.deleteDoc(fs.doc(db,'invitaciones',email)).catch(()=>{});
    this.attach(u,v.labId);toast('Ya eres parte del laboratorio');return}
  }catch(e){console.warn('join',e)}
  let n=0;try{n=(await fs.getDocs(fs.collection(db,'u',u.uid,'productos'))).size}catch(e){}
  this.setupModal(u,n)},
 setupModal(u,n){if(n>0)modal('Laboratorio compartido',`<p>Tienes <b>${n}</b> productos guardados. Los convierto en el laboratorio compartido: tus datos pasan tal cual y desde Perfil podrás invitar a otras personas. Tu stock actual no se borra.</p>`,`<button class="btn" data-act="lab-create">Crear laboratorio con mis datos</button>`);
  else modal('Sin laboratorio',`<p>Tu correo <b>${esc(u.email||'')}</b> todavía no tiene un laboratorio asignado. Pide que te inviten con ese correo y toca «Revisar de nuevo».</p>`,`<button class="btn ghost" data-act="logout">Cerrar sesión</button><button class="btn" data-act="lab-retry">Revisar de nuevo</button>`)},
 async createLab(){const u=this.user,fs=this.fs,db=this.fsdb,id=uid(),email=(u.email||'').toLowerCase();
  let p={...DEFP};try{const ps=await fs.getDoc(fs.doc(db,'u',u.uid,'cfg','perfil'));if(ps.exists())p={...DEFP,...ps.data()}}catch(e){}
  const datos={empresa:p.empresa||'Minilab TNT Osorno',rut:p.rut||'',direccion:p.direccion||'',ciudad:p.ciudad||'',telefono:p.telefono||'',email:p.email||''};
  await fs.setDoc(fs.doc(db,'labs',id),{nombre:datos.empresa,creadoPor:u.uid,miembros:{[u.uid]:{rol:'admin',email,nombre:p.nombre||email}},invitados:[],datos});
  await fs.setDoc(fs.doc(db,'usuarios',u.uid),{labId:id});
  for(const c of COLS){const q=await fs.getDocs(fs.collection(db,'u',u.uid,c));let b=fs.writeBatch(db),k=0;for(const d of q.docs){b.set(fs.doc(db,'labs',id,c,d.id),d.data());if(++k%400===0){await b.commit();b=fs.writeBatch(db)}}await b.commit()}
  try{const lg=await fs.getDoc(fs.doc(db,'u',u.uid,'cfg','logo'));if(lg.exists())await fs.setDoc(fs.doc(db,'labs',id,'cfg','logo'),lg.data())}catch(e){}
  if(Array.isArray(p.clientes))await fs.setDoc(fs.doc(db,'labs',id,'cfg','lab'),{clientes:p.clientes});
  closeModal();this.attach(u,id);toast('Laboratorio creado')},
 async invite(nombre,email,rol){email=email.trim().toLowerCase();const fs=this.fs,db=this.fsdb;
  await fs.setDoc(fs.doc(db,'invitaciones',email),{labId:this.labId,rol,nombre,por:S.perfil.nombre||''});
  const inv=(this.lab.invitados||[]).filter(x=>x.email!==email).concat([{email,nombre,rol}]);
  await fs.updateDoc(fs.doc(db,'labs',this.labId),{invitados:inv})},
 async revoke(email){const fs=this.fs,db=this.fsdb;await fs.deleteDoc(fs.doc(db,'invitaciones',email)).catch(()=>{});
  await fs.updateDoc(fs.doc(db,'labs',this.labId),{invitados:(this.lab.invitados||[]).filter(x=>x.email!==email)})},
 setRol(id,rol){return this.fs.updateDoc(this.fs.doc(this.fsdb,'labs',this.labId),{['miembros.'+id+'.rol']:rol})},
 removeMember(id){return this.fs.updateDoc(this.fs.doc(this.fsdb,'labs',this.labId),{['miembros.'+id]:this.fs.deleteField()})},
 syncDatos(){if(this.rol!=='admin'||!this.fs||!this.labId)return;const p=S.perfil;this.fs.updateDoc(this.fs.doc(this.fsdb,'labs',this.labId),{datos:{empresa:p.empresa||'',rut:p.rut||'',direccion:p.direccion||'',ciudad:p.ciudad||'',telefono:p.telefono||'',email:p.email||''}}).catch(()=>{})},
  offerMigrate(){let j=null;try{j=JSON.parse(localStorage.getItem(LKEY)||'null')}catch(e){}if(!j||!(j.productos||[]).length||S.productos.length)return;
  confirmBox('Subir datos del teléfono',`<p>Este teléfono tiene <b>${j.productos.length}</b> productos, <b>${(j.lotes||[]).length}</b> lotes y <b>${(j.movs||[]).length}</b> movimientos guardados antes de activar la nube. ¿Los subo a tu cuenta?</p>`,'Subir a la nube',async()=>{for(const c of COLS)for(const o of j[c]||[])if(o&&typeof o.id==='string')await Store.put(c,o);if(j.perfil)await Store.cfg('perfil',{...DEFP,...j.perfil});if(j.logo)await Store.cfg('logo',{data:j.logo});toast('Datos subidos a la nube');render()})},
 loadLocal(){try{const j=JSON.parse(localStorage.getItem(LKEY)||'null');if(j){COLS.forEach(c=>S[c]=Array.isArray(j[c])?j[c]:[]);S.perfil={...DEFP,...(j.perfil||{})};S.logo=j.logo||null}}catch(e){}applyLogo()},
 saveLocal(){try{localStorage.setItem(LKEY,JSON.stringify({productos:S.productos,insumos:S.insumos,lotes:S.lotes,movs:S.movs,perfil:S.perfil,logo:S.logo}))}catch(e){toast('No se pudo guardar en este navegador','bad')}},
 q(key,fn){const p=(this.chains[key]||Promise.resolve()).then(fn).catch(e=>{toast(e&&e.code==='quota_exceeded'?'La base de datos está llena: exporta y elimina registros antiguos.':'No se pudo guardar ('+(e&&e.code||'error')+')','bad')});this.chains[key]=p;return p},
put(col,obj){if(this.mode==='cache')return this.ready.then(()=>this.put(col,obj));
  if(this.mode==='nube'&&!this.labId)return this.labReady.then(()=>this.put(col,obj));
  if(this.rol==='ver'){toast('Tu usuario solo puede ver y exportar.','bad');return Promise.reject(new Error('ro'))}
  logoPulse();const o=JSON.parse(JSON.stringify(obj));if(this.mode==='nube'){if(!o.por)o.por=S.perfil.nombre||'';o.mod=S.perfil.nombre||''}
  const a=S[col].slice();const i=a.findIndex(x=>x.id===o.id);if(i>=0)a[i]=o;else a.push(o);S[col]=a;
  if(this.mode!=='nube'){this.saveLocal();return Promise.resolve()}
  const {id,...body}=o;this.fs.setDoc(this.fs.doc(this.fsdb,'labs',this.labId,col,id),body).catch(e=>toast('No se pudo guardar en la nube ('+(e&&e.code||'error')+')','bad'));return Promise.resolve()},
 del(col,id){if(this.mode==='cache')return this.ready.then(()=>this.del(col,id));
  if(this.mode==='nube'&&!this.labId)return this.labReady.then(()=>this.del(col,id));
  if(this.rol==='ver'){toast('Tu usuario solo puede ver y exportar.','bad');return Promise.reject(new Error('ro'))}
  logoPulse();S[col]=S[col].filter(x=>x.id!==id);if(this.mode!=='nube'){this.saveLocal();return Promise.resolve()}this.fs.deleteDoc(this.fs.doc(this.fsdb,'labs',this.labId,col,id)).catch(()=>toast('No se pudo borrar en la nube','bad'));return Promise.resolve()},
 cfg(id,body){if(this.mode==='cache')return this.ready.then(()=>this.cfg(id,body));
  if(this.mode==='nube'&&id!=='perfil'){if(!this.labId)return this.labReady.then(()=>this.cfg(id,body));if(this.rol==='ver'){toast('Tu usuario solo puede ver y exportar.','bad');return Promise.reject(new Error('ro'))}}
  if(id==='perfil')S.perfil={...DEFP,...body};if(id==='logo')S.logo=body.data||null;if(id==='lab')S.labcfg=body;applyLogo();
  if(this.mode!=='nube'){this.saveLocal();return Promise.resolve()}
  const ref=id==='perfil'?this.fs.doc(this.fsdb,'u',this.user.uid,'cfg','perfil'):this.fs.doc(this.fsdb,'labs',this.labId,'cfg',id);
  this.fs.setDoc(ref,body).catch(e=>toast('No se pudo guardar en la nube ('+(e&&e.code||'error')+')','bad'));return Promise.resolve()}
};
let fxOk=false;function logoState(m){const w=$('.lgw');if(!w)return;w.classList.toggle('sync',m===''||m==='lento');w.classList.toggle('done',m==='ok'||m==='local');w.classList.toggle('err',m==='err')}
function logoPulse(){const w=$('.lgw');if(!w)return;w.classList.add('pulse');clearTimeout(logoPulse.t);logoPulse.t=setTimeout(()=>w.classList.remove('pulse'),1000)}
function setSync(m){logoState(m);if(m==='ok'&&!fxOk){fxOk=true}const el=$('#sync');el.className='sync'+(m==='ok'?' ok':m==='err'?' err':'');el.querySelector('span').textContent={ok:'Guardado en la nube',local:'Guardado en el teléfono',lento:'Sin señal: sincroniza después',err:'Sin conexión con la nube'}[m]||'Conectando…'}
const THEMES=[
 {id:'lab',n:'Laboratorio',c:'#0e7c86',l:'#0a5f67',d:'#5cc4cc',s:'#eef7f6',sd:'#16292b'},
 {id:'azul',n:'Azul clínico',c:'#1f6fb5',l:'#164f85',d:'#7fb8ee',s:'#eef4fb',sd:'#15222f'},
 {id:'violeta',n:'Violeta',c:'#6b4fbb',l:'#4f3a96',d:'#b7a2f5',s:'#f3f0fb',sd:'#1e1a2e'},
 {id:'rosaclaro',n:'Rosado claro',c:'#e4678f',l:'#b83b66',d:'#f7a8c2',s:'#fdeff4',sd:'#2d1a22'},
 {id:'fucsia',n:'Fucsia',c:'#c2188a',l:'#9a1070',d:'#f27ac9',s:'#fbeef7',sd:'#2c1527'},
 {id:'rosa',n:'Rosa MacConkey',c:'#c93a73',l:'#9c2756',d:'#f08ab3',s:'#fbeff4',sd:'#2b1822'},
 {id:'verde',n:'Verde agar',c:'#2e8b57',l:'#1f6a41',d:'#7fd6a1',s:'#edf7f1',sd:'#15271c'},
 {id:'naranja',n:'Naranja',c:'#c9650f',l:'#9a4c08',d:'#f6b26b',s:'#fdf3e8',sd:'#2a2014'},
 {id:'grafito',n:'Grafito',c:'#3b4a54',l:'#2b373f',d:'#a9bac4',s:'#f0f3f5',sd:'#1c2328'}];
const FONTS=[
 {id:'moderna',n:'Moderna',h:'Outfit',b:'Inter'},
 {id:'redonda',n:'Redondeada',h:'Nunito',b:'Nunito'},
 {id:'suave',n:'Suave',h:'Quicksand',b:'Quicksand'},
 {id:'elegante',n:'Elegante',h:'Playfair Display',b:'Inter'},
 {id:'clasica',n:'Clásica',h:'Lora',b:'Lora'},
 {id:'pop',n:'Poppins',h:'Poppins',b:'Poppins'}];
function hexRGB(h){const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
const TC=()=>hexRGB((THEMES.find(x=>x.id===S.perfil.tema)||THEMES[0]).c);
function applyTheme(){const t=THEMES.find(x=>x.id===S.perfil.tema)||THEMES[0],r=document.documentElement;
 r.style.setProperty('--teal',t.c);r.style.setProperty('--teal2',`light-dark(${t.l},${t.d})`);r.style.setProperty('--soft',`light-dark(${t.s},${t.sd})`);
 const fo=FONTS.find(x=>x.id===S.perfil.fuente)||FONTS[0];r.style.setProperty('--fh',`'${fo.h}',system-ui,sans-serif`);r.style.setProperty('--fb',`'${fo.b}',system-ui,sans-serif`);
 const m=S.perfil.modo;if(m==='claro')r.dataset.theme='light';else if(m==='oscuro')r.dataset.theme='dark';else r.removeAttribute('data-theme');
 const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=t.c;try{localStorage.setItem('minilab.look',JSON.stringify({c:t.c,l:t.l,d:t.d,s:t.s,sd:t.sd,fh:`'${fo.h}',system-ui,sans-serif`,fb:`'${fo.b}',system-ui,sans-serif`,m:S.perfil.modo||''}))}catch(e){}}
function clientesHTML(){const l=clientes();return`<section class="card" style="margin-top:16px"><h2>Clientes frecuentes</h2><p class="muted">Se usan al despachar para no escribirlos cada vez. Los que despachas se agregan solos.</p>
 <div class="row" style="margin-bottom:12px"><input id="cli-new" placeholder="Nombre del cliente" style="flex:1 1 200px;max-width:340px" aria-label="Nuevo cliente"><button class="btn" data-act="cli-add">${ic('plus')} Agregar</button></div>
 ${l.length?`<ul class="list">${l.map(c=>`<li><span class="grow"><b>${esc(c)}</b></span><button class="icb" data-act="cli-del" data-v="${esc(c)}" aria-label="Quitar ${esc(c)}" title="Quitar">×</button></li>`).join('')}</ul>`:'<p class="muted">Aún no hay clientes guardados.</p>'}</section>`}
function coloresHTML(){const p=S.perfil,tid=(THEMES.find(x=>x.id===p.tema)||THEMES[0]).id,fid=(FONTS.find(x=>x.id===p.fuente)||FONTS[0]).id;
 return`<section class="card" style="margin-top:16px"><h2>Colores</h2><p class="muted">Elige el diseño de la app. También cambia el color de los informes en PDF.</p>
 <div class="swatches">${THEMES.map(t=>`<button class="swb${t.id===tid?' on':''}" data-act="theme" data-id="${t.id}" aria-label="${esc(t.n)}"><span class="sw" style="--c:${t.c}"></span><small>${esc(t.n)}</small></button>`).join('')}</div>
 <h3 style="margin:20px 0 8px">Tipo de letra</h3><div class="fontsel">${FONTS.map(f=>`<button class="fnb${f.id===fid?' on':''}" data-act="fuente" data-id="${f.id}"><b style="font-family:'${f.h}',serif">${esc(f.n)}</b><small style="font-family:'${f.b}',sans-serif">Agar sangre 20 mL</small></button>`).join('')}</div>
 <h3 style="margin:20px 0 8px">Apariencia</h3><div class="seg">${[['auto','Automática'],['claro','Clara'],['oscuro','Oscura']].map(([v,l])=>`<button data-act="modo" data-v="${v}" class="${(p.modo||'auto')===v?'on':''}">${l}</button>`).join('')}</div></section>`}
function voiceSearch(key,btn){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('La búsqueda por voz no está disponible en este navegador','bad');return}
 const[g,k]=key.split('.');const rec=new SR();rec.lang='es-CL';rec.interimResults=false;rec.maxAlternatives=1;btn.classList.add('rec');
 rec.onresult=e=>{const t=e.results[0][0].transcript.replace(/[.,;!?]+$/,'').trim();F[g][k]=t;render()};
 rec.onerror=e=>{btn.classList.remove('rec');if(e.error==='not-allowed'||e.error==='service-not-allowed')toast('Permite el micrófono en Chrome para buscar por voz','bad')};
 rec.onend=()=>btn.classList.remove('rec');try{rec.start()}catch(x){btn.classList.remove('rec')}}
function applyLogo(){applyTheme();$('#hlogo').src=S.logo||DEFLOGO;$('#hsub').textContent=(S.perfil.empresa||'Minilab TNT Osorno')+' · '+(S.perfil.nombre||'')}

/* ========== datos derivados ========== */
const P=id=>S.productos.find(p=>p.id===id);
const I=id=>S.insumos.find(x=>x.id===id);
const lotesDe=pid=>S.lotes.filter(l=>l.productoId===pid&&Number(l.restante)>0).sort((a,b)=>(a.vence||'9999').localeCompare(b.vence||'9999')||(a.fecha||'').localeCompare(b.fecha||''));
const stockDe=pid=>R(lotesDe(pid).reduce((s,l)=>s+Number(l.restante||0),0),2);
const prods=()=>S.productos.slice().sort((a,b)=>(a.nombre||'').localeCompare(b.nombre||''));
const iname=x=>x?(x.marca?`${x.nombre} · ${x.marca}`:x.nombre):'Insumo eliminado';
const BRANDS=['Merck','BD (Becton Dickinson)','Oxoid','Britania','Liofilchem','HiMedia','Biokar','Neogen','Laboratorios Condalab'];
const marcas=()=>[...new Set([...S.insumos.map(x=>(x.marca||'').trim()).filter(Boolean),...BRANDS])].sort((a,b)=>a.localeCompare(b));
const marcasDe=p=>[...new Set((p.receta||[]).map(r=>I(r.insumoId)).filter(x=>x&&x.marca&&x.tipo==='Medio deshidratado').map(x=>x.marca))];
/* inventario: 5 subcategorías. Los tipos antiguos se traducen al leer, sin tocar los datos guardados */
const SUBS=['Medios','Suplementos','Empaque primario','Empaque secundario','Consumibles'];
const SUB1={Medios:'medio',Suplementos:'suplemento','Empaque primario':'empaque primario','Empaque secundario':'empaque secundario',Consumibles:'consumible'};
const subOf=x=>{const t=x.tipo||'';if(SUBS.includes(t))return t;if(t==='Medio deshidratado')return'Medios';if(t==='Suplemento'||t==='Reactivo')return'Suplementos';
 if(t==='Material'){const n=norm(x.nombre);if(/etiqueta|cinta|caja|carton|embalaje/.test(n))return'Empaque secundario';if(/placa|tubo|frasco|botella|bolsa|doypack|tapa/.test(n))return'Empaque primario'}return'Consumibles'};
/* lotes recibidos de cada insumo: el que vence primero manda en lote y vencimiento */
const recsOf=x=>Array.isArray(x.recs)&&x.recs.length?x.recs:x.lote||x.vence||x.recepcion||x.notas?[{lote:x.lote||'',vence:x.vence||'',recep:x.recepcion||'',nota:x.notas||''}]:[];
const conRecs=(x,rs)=>{const l=rs.filter(r=>r.lote||r.vence||r.recep||r.nota).sort((a,b)=>(a.vence||'9999').localeCompare(b.vence||'9999')),p=l[0]||{};return{...x,recs:l,lote:p.lote||'',vence:p.vence||'',recepcion:p.recep||'',notas:p.nota||''}};
const sumaRec=(x,r)=>{const l=Number(x.cantidad||0)>0?recsOf(x).slice():[],i=l.findIndex(y=>r.lote&&y.lote===r.lote&&(!r.vence||!y.vence||y.vence===r.vence));if(i>=0)l[i]={...l[i],...Object.fromEntries(Object.entries(r).filter(([,v])=>v))};else l.push(r);return conRecs(x,l)};
const insums=()=>S.insumos.slice().sort((a,b)=>(a.nombre||'').localeCompare(b.nombre||'','es',{numeric:true}));
const movsOk=()=>S.movs.filter(m=>!m.anulado);
function estado(st,min){if(st<=0)return['bad','Agotado'];if(st<Number(min||0))return['warn','Bajo mínimo'];return['ok','Disponible']}
function proxVence(pid){const l=lotesDe(pid)[0];return l?l.vence:''}
function alertas(){const a=[];
 prods().forEach(p=>{const s=stockF(p.id);if(s<=0)a.push({t:'bad',k:'a'+p.id,go:'stock',txt:`${nomV(p)}: agotado`,voz:`${p.nombre} está agotado`});else if(s<Number(p.minimo||0))a.push({t:'warn',k:'m'+p.id,go:'stock',txt:`${nomV(p)}: ${nf(s)} de mínimo ${nf(p.minimo)}`,voz:`${p.nombre} está bajo el mínimo, quedan ${nf(s)}`})});
 S.lotes.filter(l=>Number(l.restante)>0&&l.vence).forEach(l=>{const d=daysTo(l.vence),p=P(l.productoId);if(!p)return;if(d<0)a.push({t:'bad',k:'v'+l.id,go:'stock',txt:`Lote ${l.codigo} de ${p.nombre} vencido (${nf(l.restante)} u)`,voz:`El lote ${l.codigo} de ${p.nombre} está vencido`});else if(d<=7)a.push({t:'warn',k:'x'+l.id,go:'stock',txt:`Lote ${l.codigo} de ${p.nombre} vence en ${d} día${d===1?'':'s'}`,voz:`El lote de ${p.nombre} vence en ${d} días`})});
 S.movs.filter(m=>m.tipo==='reserva'&&m.estado==='reservado'&&!m.anulado).forEach(m=>a.push({t:'warn',k:'r'+m.id,go:'historial',txt:`Pedido reservado: ${nf(m.cantidad)} u de ${m.producto} para ${m.cliente}`,voz:`Hay un pedido reservado para ${m.cliente}`}));
 insums().forEach(x=>{if(Number(x.cantidad)<Number(x.minimo||0))a.push({t:'warn',k:'i'+x.id,go:'insumos',txt:`Insumo ${x.nombre}: ${nfx(Number(x.cantidad))} ${x.unidad} (mín. ${nfx(Number(x.minimo))})`,voz:`Queda poco ${x.nombre}`})});
 return a}
function months6(){const out=[];const d=new Date();for(let i=5;i>=0;i--){const m=new Date(d.getFullYear(),d.getMonth()-i,1);const k=m.getFullYear()+'-'+String(m.getMonth()+1).padStart(2,'0');out.push({k,lab:m.toLocaleDateString('es-CL',{month:'short'}).replace('.',''),ventas:0,prod:0})}
 movsOk().forEach(m=>{const o=out.find(x=>x.k===(m.fecha||'').slice(0,7));if(!o)return;if(m.tipo==='venta')o.ventas+=Number(m.monto||0);if(m.tipo==='elaboracion')o.prod+=Number(m.cantidad||0)});return out}
const mesKey=(o=0)=>{const d=new Date();const m=new Date(d.getFullYear(),d.getMonth()+o,1);return m.getFullYear()+'-'+String(m.getMonth()+1).padStart(2,'0')};
const valorStock=()=>prods().reduce((s,p)=>s+stockDe(p.id)*Number(p.precio||0),0);

/* ========== cálculos de elaboración y venta ========== */
function calcElab(f){
 const p=P(f.pid);if(!p)return null;
 const n=num(f.n),v=num(f.vol),m=0,env=f.env&&f.envp===p.id?f.env:p.formato,otro=envK(env)!==envK(p.formato);
 if(!(n>0)||!(v>0))return{p,err:'Ingresa la cantidad de unidades y el volumen por unidad.'};
 const Vml=R(n*v*(1+m/100),3),VL=Vml/1000;
 let rec=p.receta||[];if(otro){const mat=r=>{const i=I(r.insumoId);return r.base==='u'&&i&&subOf(i)==='Empaque primario'};rec=rec.filter(r=>!mat(r));const w=[/placa/i,/tubo/i,/frasco/i,/botella/i,/bolsa|doy/i][envK(env)],m2=S.insumos.find(i=>subOf(i)==='Empaque primario'&&w.test(i.nombre));if(m2)rec=rec.concat({insumoId:m2.id,cant:1,base:'u'})}
 const items=rec.map(r=>{const ins=I(r.insumoId),c=num(r.cant);
  const porU=r.base==='u';const q=porU?R(c*n,3):R(c*VL,3);
  const unidad=porU?(ins?ins.unidad:'unid'):(r.base==='mL/L'?'mL':'g');
  const formula=porU?`${nfx(c,3)} por unidad × ${nf(n)} u`:`${nfx(c,3)} ${r.base} × ${nfx(VL,4)} L`;
  const disp=ins?Number(ins.cantidad||0):0;const perU=porU?c:c*v*(1+m/100)/1000;
  return{r,ins,c,q,unidad,formula,disp,despues:R(disp-q,3),costo:ins?q*Number(ins.costo||0):0,perU}});
 const costo=items.reduce((s,x)=>s+x.costo,0);
 let max=items.length?Infinity:NaN;items.forEach(x=>{if(!x.ins){max=0;return}if(x.perU>0)max=Math.min(max,Math.floor(x.disp/x.perU+1e-9))});
 const liq=items.filter(x=>x.unidad==='mL'&&x.r.base!=='u').reduce((s,x)=>s+x.q,0);
 return{p,n,v,m,env,Vml,VL,items,costo,costoU:costo/n,falta:items.filter(x=>!x.ins||x.despues<0),max,agua:R(Vml-liq,1)}}
function codLote(p,fecha){const f=(fecha||today());const base=f.slice(8,10)+f.slice(5,7)+f.slice(2,4);const n=S.lotes.filter(l=>l.productoId===p.id&&(l.codigo||'').split('-')[0]===base).length;return n?base+'-'+(n+1):base}
function planFIFO(pid,q,env){const plan=[];let rest=q;for(const l of lotesDe(pid)){if(env&&envK(fmtL(l))!==envK(env))continue;if(rest<=0)break;const t=Math.min(Number(l.restante),rest);plan.push({loteId:l.id,cod:l.codigo,vence:l.vence,cant:R(t,2)});rest=R(rest-t,2)}return{plan,falta:rest}}
async function doElab(f,forzar){
 const c=calcElab(f);if(!c||c.err){toast(c?c.err:'Elige un producto','bad');return false}
 if(c.falta.length&&!forzar){confirmBox('Falta insumo',`<p>No alcanza el stock de: <b>${c.falta.map(x=>esc(x.ins?x.ins.nombre:'insumo eliminado')).join(', ')}</b>. Si registras igual, el stock de ese insumo quedará negativo.</p>`,'Registrar igual',()=>doElab(f,true));return false}
 const fecha=f.fecha||today();const lote={id:uid(),productoId:c.p.id,codigo:(f.lote||'').trim()||codLote(c.p,fecha),fecha,vence:f.vence||addMonths(fecha,vidaMes(c.p)),cantidad:c.n,restante:c.n,costoUnit:R(c.costoU,2),marcas:marcasDe(c.p).join(', '),formato:c.env,vol:c.v};
 const consumo=[];
 for(const x of c.items){if(!x.ins)continue;const ins={...x.ins,cantidad:R(Number(x.ins.cantidad||0)-x.q,3)};consumo.push({insumoId:ins.id,nombre:iname(ins),cant:x.q,unidad:x.unidad});await Store.put('insumos',ins)}
 await Store.put('lotes',lote);
 await Store.put('movs',{id:uid(),tipo:'elaboracion',fecha:fecha+'T'+nowTime(),productoId:c.p.id,producto:c.p.nombre,cantidad:c.n,loteId:lote.id,loteCod:lote.codigo,formato:c.env,volumen:c.Vml,costo:R(c.costo,0),consumo,detalle:f.nota||'',usuario:S.perfil.nombre});
 toast(`Lote ${lote.codigo} registrado: ${nf(c.n)} ${plural(c.env||c.p.formato,c.n)}`);
 speakIf(`Listo. Registré ${nf(c.n)} ${plural(c.env||c.p.formato,c.n)} de ${c.p.nombre}, lote ${lote.codigo}.`);
 F.elab={...F.elab,n:'',nota:'',lote:'',vence:''};return true}
function calcVenta(f){const p=P(f.pid);if(!p)return null;const q=num(f.q),pr=num(f.precio);const disp=stockDe(p.id);
 if(!(q>0))return{p,disp,err:'Ingresa la cantidad a vender.'};const{plan,falta}=planFIFO(p.id,q);
 return{p,q,pr:Number.isFinite(pr)?pr:0,total:R(q*(Number.isFinite(pr)?pr:0),0),disp,plan,falta,despues:R(disp-q,2)}}
async function doVenta(f){const c=calcVenta(f);if(!c||c.err){toast(c?c.err:'Elige un producto','bad');return false}
 if(c.falta>0){toast(`Solo hay ${nf(c.disp)} disponibles de ${c.p.nombre}`,'bad');speakIf(`No alcanza. Solo hay ${nf(c.disp)} de ${c.p.nombre}.`);return false}
 for(const x of c.plan){const l=S.lotes.find(y=>y.id===x.loteId);await Store.put('lotes',{...l,restante:R(Number(l.restante)-x.cant,2)})}
 await Store.put('movs',{id:uid(),tipo:'venta',fecha:(f.fecha||today())+'T'+nowTime(),productoId:c.p.id,producto:c.p.nombre,cantidad:c.q,precio:c.pr,monto:c.total,cliente:(f.cliente||'').trim(),lotes:c.plan,detalle:f.nota||'',usuario:S.perfil.nombre});
 toast(`Venta registrada: ${nf(c.q)} ${plural(c.p.formato,c.q)} · ${clp(c.total)}`);
 speakIf(`Venta registrada. Quedan ${nf(stockDe(c.p.id))} ${plural(c.p.formato,stockDe(c.p.id))} de ${c.p.nombre}.`);
 F.venta={...F.venta,q:'',cliente:'',nota:''};return true}
async function anular(id){const m=S.movs.find(x=>x.id===id);if(!m||m.anulado)return;
 if(m.tipo==='elaboracion'){const l=S.lotes.find(x=>x.id===m.loteId);if(l&&Number(l.restante)<Number(l.cantidad)){toast('Este lote ya tiene unidades vendidas o descartadas. Anula esos movimientos primero.','bad');return}
  for(const c of m.consumo||[]){const ins=I(c.insumoId);if(ins)await Store.put('insumos',{...ins,cantidad:R(Number(ins.cantidad)+Number(c.cant),3)})}if(l)await Store.del('lotes',l.id)}
 if(m.tipo==='venta'||m.tipo==='despacho'||m.tipo==='merma'||(m.tipo==='ajuste'&&m.lotes)){for(const x of m.lotes||[]){const l=S.lotes.find(y=>y.id===x.loteId);if(l)await Store.put('lotes',{...l,restante:R(Number(l.restante)+Number(x.cant),2)})}}
 if(m.tipo==='ajuste'&&m.loteId){const l=S.lotes.find(x=>x.id===m.loteId);if(l){if(Number(l.restante)<Number(l.cantidad)){toast('Ese ajuste ya fue usado en ventas.','bad');return}await Store.del('lotes',l.id)}}
 if((m.tipo==='compra'||m.tipo==='ajuste')&&m.insumoId){const ins=I(m.insumoId);if(ins){const o={...ins,cantidad:R(Number(ins.cantidad)-Number(m.delta??m.cantidad),3)};await Store.put('insumos',(ins.recs||[]).some(r=>r.mov===m.id)?conRecs(o,ins.recs.filter(r=>r.mov!==m.id)):o)}}
 await Store.put('movs',{...m,anulado:true});toast('Movimiento anulado y stock restituido')}

/* ========== router y render ========== */
const NAV=[['inicio','Inicio','home'],['stock','Stock','dish'],['elaborar','Elaborar','flask'],['insumos','Inventario','box'],['historial','Historial','clock'],['calculadora','Calculadora','calc'],['exportar','Exportar','down'],['perfil','Perfil','user']];
let cur='inicio';
const UI='nueva';
const DISP='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h12v10H2zM14 10h4l4 3.5V16h-8z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/></svg>';
/* envases: cada lote guarda el suyo; el dibujo lleva siempre el color completo */
const ENV=[['Placa','Placa',20],['Tubo','Tubo',10],['Frasco de conserva','Frasco de conserva',250],['Botella de vidrio','Botella de vidrio',500],['Bolsa doypack','Bolsa doypack',225]];
const envK=f=>/placa/i.test(f)?0:/tubo|vial/i.test(f)?1:/bote/i.test(f)?3:/bolsa|doy/i.test(f)?4:/frasco/i.test(f)?2:0;
const fmtL=l=>l.formato||(P(l.productoId)||{}).formato||'Placa';
const stockF=(pid,f)=>R(lotesDe(pid).filter(l=>envK(fmtL(l))===envK(f||(P(pid)||{}).formato)).reduce((s,l)=>s+Number(l.restante||0),0),2);
const envases=pid=>{const o={};lotesDe(pid).forEach(l=>{const k=envK(fmtL(l));o[k]=R((o[k]||0)+Number(l.restante),2)});return Object.entries(o).map(([k,n])=>({f:ENV[k][0],n}))};
function envase(f,col,z=1){const c=color(col),k=envK(f),D=[
 [60,60,`<circle class="vb" cx="30" cy="30" r="28.5"/><circle cx="30" cy="30" r="24" fill="${c}"/><circle cx="30" cy="30" r="23" fill="none" stroke="#000" stroke-opacity=".14" stroke-width="2"/><circle class="vo" cx="30" cy="30" r="28.5"/><path class="vl" d="M13.5 25A17.5 17.5 0 0 1 25 13.5"/>`],
 [30,76,`<path d="M5 16H25V62A10 10 0 0 1 5 62Z" fill="${c}"/><path class="vo" d="M5 14H25V62A10 10 0 0 1 5 62Z"/><path class="vl" d="M10 24V58"/><rect class="vc" x="2.5" y="2" width="25" height="14" rx="2.5"/><path class="vr" d="M8 5V13M12.7 5V13M17.3 5V13M22 5V13"/>`],
 [58,72,`<path d="M10 16H48Q54 20 54 27V60Q54 69 45 69H13Q4 69 4 60V27Q4 20 10 16Z" fill="${c}"/><path class="vo" d="M10 16H48Q54 20 54 27V60Q54 69 45 69H13Q4 69 4 60V27Q4 20 10 16Z"/><rect class="vt" x="16" y="34" width="26" height="19" rx="3"/><path class="vl" d="M10.5 29V58"/><rect class="vc" x="7" y="3" width="44" height="12" rx="3"/><path class="vr" d="M9 9H49"/>`],
 [36,86,`<path d="M8.5 12H27.5C28 21 33 26 33 38V77Q33 83 27 83H9Q3 83 3 77V38C3 26 8 21 8.5 12Z" fill="${c}"/><path d="M3 74Q18 79 33 74V77Q33 83 27 83H9Q3 83 3 77Z" fill="#000" fill-opacity=".12"/><path class="vo" d="M8.5 12H27.5C28 21 33 26 33 38V77Q33 83 27 83H9Q3 83 3 77V38C3 26 8 21 8.5 12Z"/><path class="vr" d="M9 15H27"/><path class="vl" d="M12.5 21C11.5 27 8.5 31 8.5 39V70"/><rect class="vc" x="5.5" y="2.5" width="25" height="9" rx="2.5"/>`],
 [54,88,`<path class="vb" d="M22 12H32V23H22Z"/><path class="vo" d="M22.5 12V21M31.5 12V21M19.5 16.5H34.5"/><rect x="3" y="21" width="48" height="65" rx="4.5" fill="${c}"/><path d="M3 73H51V81.5Q51 86 46.5 86H7.5Q3 86 3 81.5Z" fill="#000" fill-opacity=".13"/><rect class="vm" x="7.5" y="25.5" width="39" height="56" rx="2" stroke-opacity=".6"/><path class="vm" d="M7.5 73H46.5" stroke-opacity=".6"/><path class="vl" d="M24 30L20.5 38M30 30L34 37"/><path class="vl" d="M13 34V62"/><rect class="vo" x="3" y="21" width="48" height="65" rx="4.5"/><rect class="vc" x="20" y="2" width="14" height="11.5" rx="2"/><path class="vr" d="M23.5 4.5V11M27 4.5V11M30.5 4.5V11"/>`]][k];
 return`<svg class="ves" width="${D[0]*z}" height="${D[1]*z}" viewBox="0 0 ${D[0]} ${D[1]}" aria-hidden="true">${D[2]}</svg>`}
/* mL por envase: salen de los lotes con stock; si no hay, del producto */
const ml=v=>Number(v)>0?nfx(Number(v),1)+'\u00a0mL':'';
function volsF(p,f){const o=new Map();lotesDe(p.id).filter(l=>envK(fmtL(l))===envK(f)).forEach(l=>{const v=Number(l.vol||p.volUnidad||0);o.set(v,(o.get(v)||0)+Number(l.restante||0))});return[...o].filter(x=>x[0]>0)}
function mlF(p,f){const v=volsF(p,f);return v.length>1?v.map(([x,n])=>ml(x)+'\u00a0('+nf(n)+')').join(', '):v.length?ml(v[0][0]):envK(f)===envK(p.formato)?ml(p.volUnidad):''}
const nomV=p=>p.nombre+(ml(p.volUnidad)?' · '+ml(p.volUnidad):'');
const repe=p=>S.productos.some(q=>q.id!==p.id&&norm(q.nombre).trim()===norm(p.nombre).trim());
const desg=p=>envases(p.id).map(e=>nf(e.n)+' '+plural(e.f,e.n)).join(', ')||'0 '+plural(p.formato,0);
const envM=m=>{const p=P(m.productoId);return m.formato&&(!p||envK(m.formato)!==envK(p.formato))?m.formato:''};
/* agrega el envase si no es el habitual, y los mL si hay otro producto con el mismo nombre */
function sufM(m){const p=P(m.productoId),x=[];if(envM(m))x.push(envM(m).toLowerCase());if(p){const id=m.loteId||(m.lotes&&m.lotes[0]||{}).loteId,l=S.lotes.find(y=>y.id===id),v=l&&l.vol||p.volUnidad;if(ml(v)&&(repe(p)||Number(v)!==Number(p.volUnidad||0)))x.push(ml(v))}return x.length?' ('+x.join(', ')+')':''}
const conEnv=m=>(m.producto||'')+(m.producto?sufM(m):'');
const envDe=t=>/\bplaca/.test(t)?'Placa':/\btubo/.test(t)?'Tubo':/\bfrasco/.test(t)?'Frasco de conserva':/\bbotella/.test(t)?'Botella de vidrio':/\bbolsa|doypack/.test(t)?'Bolsa doypack':'';
const filasStock=()=>prods().flatMap(p=>{const l=envases(p.id).filter(e=>envK(e.f)!==envK(p.formato)),v=f=>{const x=lotesDe(p.id).find(y=>envK(fmtL(y))===envK(f));return x?x.vence:''},vol=f=>{const x=lotesDe(p.id).find(y=>envK(fmtL(y))===envK(f));return Number(x&&x.vol||p.volUnidad||0)};const s=stockF(p.id);
 return[{p,f:p.formato,vol:Number(p.volUnidad||0),s,min:Number(p.minimo||0),e:estado(s,p.minimo),v:v(p.formato)},...l.map(e=>({p,f:e.f,vol:vol(e.f),s:e.n,min:null,e:['ok','Disponible'],v:v(e.f)}))]});
const vessel=p=>envase(p.formato,p.color);
/* gama clásica de medios de cultivo: color, nombre y ejemplo de referencia */
const GAMA=[['#dfe9ea','Transparente','Agua, solución salina'],['#f1e6c8','Crema','Recuento en placa'],['#f3e3a1','Amarillo claro','Peptonada, nutritivo'],['#e8cf86','Paja','Mueller Hinton'],['#e9b94a','Amarillo','Sabouraud'],['#e0ad55','Miel','BHI, soya tripticasa'],['#c98a2b','Ámbar','Caldos'],['#9c5f1e','Ámbar oscuro','Bilis esculina'],['#6b3f25','Café','Chocolate'],['#e07f35','Naranjo',''],['#d1492e','Rojo naranja','XLD, TSI'],['#b5303f','Rojo cereza',''],['#8f1822','Rojo sangre','Sangre'],['#dc97a4','Rosado','MacConkey'],['#c9587c','Rosado fuerte',''],['#94609d','Violeta','VRBA'],['#5f3b76','Morado','EMB'],['#a9c98a','Verde claro',''],['#6f7d3a','Verde musgo',''],['#3f7d55','Verde','TCBS'],['#1f5a48','Verde botella','Hektoen'],['#6fb0a0','Verde azulado','CLED'],['#3f6f9f','Azul',''],['#2f2d2b','Negro','Carbón']];
/* barrita más claro / más oscuro sobre el color elegido */
function matiz(c,v){const n=[1,3,5].map(i=>parseInt(color(c).slice(i,i+2),16)),k=Math.abs(v)/100;return'#'+n.map(x=>Math.round(v<0?x+(255-x)*k*.85:x*(1-k*.7))).map(x=>Math.max(0,Math.min(255,x)).toString(16).padStart(2,'0')).join('')}
let TONO={pid:'',base:'',v:0,open:false};
const tonoBg=c=>`linear-gradient(90deg,${matiz(c,-100)},${matiz(c,-50)},${color(c)},${matiz(c,50)},${matiz(c,100)})`;
function tono(base,v,f){const c=matiz(base,v);return`<div class="tono" data-base="${color(base)}" data-env="${esc(f)}"><span class="tv">${envase(f,c,.62)}</span><label><span class="tl"><span>Más claro</span><span>Más oscuro</span></span><input type="range" class="tr" min="-100" max="100" step="2" value="${v}" aria-label="Más claro o más oscuro" style="--g:${tonoBg(base)}"></label></div>`}
/* muestra el tono en vivo; con base nueva la barrita vuelve al centro */
function tonoSet(box,base,v){if(!box)return'';if(base){box.dataset.base=color(base);const r=box.querySelector('.tr');r.value=v;r.style.setProperty('--g',tonoBg(base))}const c=matiz(box.dataset.base,v);box.querySelector('.tv').innerHTML=envase(box.dataset.env,c,.62);return c}
function tonoMarca(sc,c){sc.querySelectorAll('.gama button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===c))}
document.addEventListener('input',e=>{const el=e.target;
 if(el.classList.contains('tr')){const box=el.closest('.tono'),c=tonoSet(box,'',Number(el.value)),pf=el.closest('#pf');if(pf)pf.querySelector('[name=color]').value=c;tonoMarca(pf||el.closest('.gdet'),c)}
 else if(el.name==='color'&&el.closest('#pf')){tonoSet($('#pf .tono'),el.value,0);tonoMarca($('#pf'),el.value)}
 else if(el.name==='formato'&&el.closest('#pf')){const b=$('#pf .tono');b.dataset.env=el.value;tonoSet(b,'',Number(b.querySelector('.tr').value))}});
document.addEventListener('change',e=>{const el=e.target;if(el.name==='tipo'&&el.closest('#if')&&!$('#if [name=nombre]').value)$('#if [name=unidad]').value=uniSub(el.value)});
document.addEventListener('change',e=>{const el=e.target;if(!el.classList.contains('tr')||!el.closest('.gdet'))return;const p=P(F.elab.pid);if(!p)return;const base=el.closest('.tono').dataset.base,v=Number(el.value);TONO={pid:p.id,base,v,open:true};Store.put('productos',{...p,color:matiz(base,v)});render()});
document.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('gdet')){if(TONO.pid!==F.elab.pid)TONO={pid:F.elab.pid,base:'',v:0,open:false};TONO.open=e.target.open}},true);
function gama(sel,act){const s=color(sel).toLowerCase(),fijos=new Set(GAMA.map(x=>x[0])),mios=[...new Set(S.productos.map(p=>color(p.color).toLowerCase()))].filter(c=>!fijos.has(c)).slice(0,12);
 const b=([c,n,e])=>`<button type="button" data-act="${act}" data-v="${c}" aria-pressed="${c===s}"><i style="background:${c}"></i><span>${n}${e?`<small>${e}</small>`:''}</span></button>`;
 return`<div class="gama">${GAMA.map(b).join('')}</div>${mios.length?`<p class="envh gm">Los que ya usas</p><div class="gama mios">${mios.map(c=>`<button type="button" data-act="${act}" data-v="${c}" aria-pressed="${c===s}" aria-label="Color que ya usas ${c}"><i style="background:${c}"></i></button>`).join('')}</div>`:''}`}
function volEnv(p,f){if(envK(p.formato)===envK(f))return String(p.volUnidad||'');const l=S.lotes.filter(x=>x.productoId===p.id&&x.vol&&envK(fmtL(x))===envK(f)).pop();return String(l?l.vol:ENV[envK(f)][2])}
function envPick(p,sel,act){return`<div class="env" role="group" aria-label="Envase">${ENV.map(([f,t])=>{const o=envK(sel)===envK(f);return`<button type="button" data-act="${act}" data-v="${f}" aria-pressed="${o}">${envase(f,p?p.color:'#5aa9a0',.62)}<span>${t}</span></button>`}).join('')}</div>`}
const sugiere=p=>Math.max(10,Math.ceil((Number(p.minimo||10)*2-stockF(p.id))/10)*10);
function avisoBtn(a){const id=a.k.slice(1),b=(act,t,x='')=>`<button class="btn sm ghost" data-act="${act}" data-id="${esc(id)}"${x}>${t}</button>`;
 switch(a.k[0]){case'a':case'm':{const p=P(id);if(!p)return'';const n=sugiere(p);return b('repo-go','Elaborar '+n,` data-q="${n}"`)}case'v':case'x':return b('lote-ver','Ver lote');case'r':return b('res-desp','Despachar');case'i':return b('ins-in','Ingresar')}return''}
function openPick(){const l=prods().filter(p=>stockDe(p.id)>0);modal('¿Qué vas a despachar?',l.length?`<div class="pick">${l.map(p=>`<button data-act="prod-desp" data-id="${esc(p.id)}"><span><b>${esc(p.nombre)}</b><small>${esc([envases(p.id).map(e=>mlF(p,e.f)).filter(Boolean).join(' / '),marcasDe(p).join(', ')||catOf(p)].filter(Boolean).join(' · '))}</small></span><em>${esc(desg(p))}</em></button>`).join('')}</div>`:'<p>No hay productos con stock para despachar.</p>','<button class="btn ghost" data-act="mclose">Cancelar</button>')}
function accesos(){const A=[['#elaborar','Elaborar',ic('flask'),1],['desp-pick','Despachar',DISP,1],['#stock','Stock',ic('dish')],['#insumos','Inventario',ic('box')],['#historial','Historial',ic('clock')],['#calculadora','Calcular',ic('calc')],['#exportar','Exportar',ic('down')],['speak-resumen','Escuchar',ic('spk')]];
 return`<nav class="acc" aria-label="Accesos">${A.map(([k,l,i,p])=>k[0]==='#'?`<a href="${k}" class="${p?'p':''}">${i}<span>${l}</span></a>`:`<button data-act="${k}" class="${p?'p':''}">${i}<span>${l}</span></button>`).join('')}</nav>`}
const F={desp:{},elab:{pid:'',n:'',vol:'',merma:'',fecha:today(),lote:'',vence:'',nota:''},venta:{pid:'',q:'',precio:'',cliente:'',fecha:today(),nota:''},hist:{tipo:'',mes:'',q:''},stock:{q:'',cat:'',lot:'xv'},ins:{q:'',sub:'Medios'},calc:{c_conc:'',c_vol:'',u_vol:'',u_vu:'20',u_m:'5',d_c1:'',d_v1:'',d_c2:'',d_v2:'',r_g:'500',r_conc:'',r_vu:'20'},exp:{mes:mesKey()}};
let chartMode='p',pending=false,chartRO=null;
function navHTML(mobile){const items=mobile?[...NAV.slice(0,4),['mas','Más','grid']]:NAV;const more=['historial','calculadora','exportar','perfil','mas'];
 return items.map(([k,l,i])=>`<a href="#${k}" class="${cur===k||(mobile&&k==='mas'&&more.includes(cur))?'on':''}">${ic(i)}<span>${l}</span></a>`).join('')}
function schedule(){clearTimeout(schT);schT=setTimeout(()=>{const a=document.activeElement;if(a&&$('#main').contains(a)&&a.matches('input,select,textarea')){pending=true;return}render()},90)}
document.addEventListener('focusout',()=>setTimeout(()=>{if(pending){const a=document.activeElement;if(!(a&&$('#main').contains(a)&&a.matches('input,select,textarea'))){pending=false;render()}}},150));
function render(){if(Store.mode==='nube')saveCacheSoon();pending=false;document.body.classList.toggle('nolog',Store.mode==='login');if(Store.mode==='login'){$('#main').innerHTML=loginHTML();return}$('#side').innerHTML=navHTML(false);$('#bnav').innerHTML=navHTML(true);
 const v=VIEWS[cur]||VIEWS.inicio;const h=v(),mm=$('#main');if(h===lastHTML&&mm.firstChild){return}lastHTML=h;if(!forceAnim)mm.classList.remove('enter');forceAnim=false;mm.innerHTML=h;after()}
let lastHTML='',forceAnim=false,schT=0;

const APPV='42';
function openMenu(){const est=($('#sync span')||{}).textContent||'';const u=Store.user&&Store.user.email||'';const rol={admin:'Administración',editor:'Puede editar',ver:'Solo ver'}[Store.rol]||'';const lab=Store.lab&&Store.lab.nombre||'';
 modal('Minilab Stock',`<div class="mnu"><div class="mnh"><div class="mnl"></div><div><b>Minilab Stock</b><span>Minilab TNT Osorno</span></div></div>
 <div class="mnr"><span>Estado</span><b>${esc(est)}</b></div>${u?`<div class="mnr"><span>Sesión</span><b>${esc(u)}</b></div>`:''}${rol?`<div class="mnr"><span>Permiso</span><b>${esc(rol)}</b></div>`:''}${lab?`<div class="mnr"><span>Laboratorio</span><b>${esc(lab)}</b></div>`:''}<div class="mnr"><span>Versión</span><b>${APPV}</b></div></div>`,
 `${INSTALL?'<button class="btn ghost" data-act="install">Instalar app</button>':''}<button class="btn ghost" data-act="refresh">Actualizar app</button><button class="btn" data-act="goinicio">Ir al inicio</button>`);
 const l=$('.mnl');if(l)l.style.backgroundImage=`url("${S.logo||DEFLOGO}")`}
async function doRefresh(){toast('Buscando una versión nueva…');try{if('serviceWorker' in navigator){const rg=await navigator.serviceWorker.getRegistration();if(rg)await rg.update()}}catch(e){}setTimeout(()=>location.reload(),900)}
const PHR=['¿En qué quedamos? Retomemos donde lo dejaste.','¿Te puedo ayudar en algo?','Retomemos el trabajo cuando quieras.','Revisemos juntos el stock de hoy.','¿Empezamos con una elaboración o un despacho?','Un buen registro hoy ahorra tiempo mañana.','Cada lote bien registrado es trazabilidad asegurada.','Orden y precisión: así se trabaja mejor.','¿Hay algo pendiente por despachar?','Aquí estoy para lo que necesites.'];
let phrI=Math.floor(Math.random()*PHR.length);
function isDark(){const m=S.perfil.modo;return m==='oscuro'||(m!=='claro'&&matchMedia('(prefers-color-scheme: dark)').matches)}
function updTheme(){const b=$('#themeb');if(!b)return;b.hidden=Store.mode==='login';const d=isDark();b.title=d?'Cambiar a modo claro':'Cambiar a modo oscuro';b.setAttribute('aria-label',b.title);b.innerHTML=d?'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>':'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'}

let routed=false;
function route(){const h=(location.hash||'').slice(1);const dm=/^(lote|mov)-(.+)$/.exec(h);const go=(anim)=>{cur=dm?(dm[1]==='lote'?'stock':'historial'):VIEWS[h]?h:'inicio';lastHTML='';forceAnim=!!anim;if(anim&&(VIEWS[h]?h:'inicio')==='inicio')phrI++;render();window.scrollTo(0,0);const m=$('#main');m.classList.remove('enter');if(anim){void m.offsetWidth;m.classList.add('enter')}FX.run(m);if(dm)deepOpen(dm[1],dm[2])};
 if(routed&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches){try{document.startViewTransition(()=>go(false))}catch(e){go(true)}}else go(true);routed=true}
window.addEventListener('hashchange',route);
function after(){updateBell();updTheme();if(cur==='exportar')autoLista();if(FX.want){FX.want=false;FX.run($('#main'))}const on=document.querySelector('.chips .on');if(on){const c=on.parentElement;c.style.scrollBehavior='auto';c.scrollLeft=on.offsetLeft-(c.clientWidth-on.offsetWidth)/2;c.style.scrollBehavior=''}if(chartRO){chartRO.disconnect();chartRO=null}const box=$('#chart');if(box){chartRO=new ResizeObserver(drawChart);chartRO.observe(box)}}
const opt=(v,l,sel)=>`<option value="${esc(v)}"${String(v)===String(sel)?' selected':''}>${esc(l)}</option>`;
const fld=(lab,html,cls='')=>`<label class="f ${cls}">${lab}${html}</label>`;
const inp=(f,val,attrs='')=>`<input data-f="${f}" value="${esc(val)}" ${attrs}>`;

/* ---- v21: reposición, despachos del mes, actividad, QR, etiquetas y guías ---- */
const PAL=['#0a2540','#1b9aaa','#4fd1c5','#9fd6e6'];
function outflows(){return movsOk().filter(m=>m.tipo==='despacho'||m.tipo==='venta'||m.tipo==='reserva')}
function repos(){const out=outflows(),now=Date.now(),lim=now-56*864e5,res=[];
 prods().forEach(p=>{const w=out.filter(m=>m.productoId===p.id&&!envM(m)&&new Date(m.fecha).getTime()>=lim);if(!w.length)return;
  const first=Math.min(...w.map(m=>new Date(m.fecha).getTime())),dias=Math.min(56,Math.max(14,Math.ceil((now-first)/864e5)));
  const tot=w.reduce((a,m)=>a+Number(m.cantidad||0),0),sem=tot/dias*7;if(!(sem>0))return;
  const st=stockF(p.id),cob=Math.floor(st/sem*7);let sug=Math.max(0,Math.ceil((sem/7*30-st)/10)*10);if(cob<=30&&sug<10)sug=10;
  res.push({p,s:st,sem,cob,sug,t:cob<=14?'bad':cob<=30?'warn':'ok',tx:cob<=14?'Elaborar ya':cob<=30?'Pronto':'Al día'})});
 return res.sort((a,b)=>a.cob-b.cob)}
function reposHTML(){const r=repos();if(!r.length)return'<p class="muted">Cuando registres despachos, aquí verás cuántos días de stock te quedan y cuánto conviene elaborar.</p>';
 return`<div class="rp">${r.slice(0,5).map(x=>`<div class="rpi"><b>${esc(nomV(x.p))}</b><span class="chip ${x.t}">${x.tx}</span><div class="rbar"><i style="width:${Math.max(4,Math.min(100,x.cob/60*100))}%;background:var(--${x.t})"></i></div><small class="muted">Quedan ${nf(x.s)} u · salen unas ${nfx(x.sem,1)} por semana · alcanza para ${x.cob>365?'más de un año':x.cob+' días'}.${x.sug?` Sugerido: elaborar ${x.sug} u.`:''}</small>${x.sug?`<button class="btn sm ghost" data-act="repo-go" data-id="${esc(x.p.id)}" data-q="${x.sug}">Elaborar ${x.sug} u</button>`:''}</div>`).join('')}</div><p class="small muted">Se calcula con los despachos y reservas de las últimas semanas.</p>`}
function despMesHTML(){const ms=outflows().filter(m=>(m.fecha||'').startsWith(mesKey()));if(!ms.length)return'<p class="muted">Aún no hay despachos este mes.</p>';
 const bp={},bc={};ms.forEach(m=>{const q=Number(m.cantidad||0);bp[m.productoId]=(bp[m.productoId]||0)+q;const c=(m.cliente||'').trim()||'Sin cliente';bc[c]=(bc[c]||0)+q});
 const pa=Object.entries(bp).sort((a,b)=>b[1]-a[1]).slice(0,5),mx=pa[0][1]||1,tot=Object.values(bc).reduce((a,b)=>a+b,0)||1;
 let ca=Object.entries(bc).sort((a,b)=>b[1]-a[1]);if(ca.length>4){const o=ca.slice(3).reduce((a,x)=>a+x[1],0);ca=ca.slice(0,3).concat([['Otros',o]])}
 let acc=0;const seg=ca.map(([n,q],i)=>{const a=acc/tot*100;acc+=q;return`${PAL[i]} ${a}% ${acc/tot*100}%`}).join(',');
 return`${pa.map(([id,q])=>{const p=P(id);return`<div class="hbar" style="--c:var(--teal)"><span>${esc(p?p.nombre:'Producto eliminado')}</span><b>${nf(q)}</b><div class="tr"><i style="width:${Math.max(4,q/mx*100)}%"></i></div></div>`}).join('')}
 <h3 class="sh">Por cliente</h3><div class="dn"><div class="ring" style="background:conic-gradient(${seg})"><span>${nf(tot)}<small>unidades</small></span></div><ul>${ca.map(([n,q],i)=>`<li style="--c:${PAL[i]}">${esc(n)} · ${Math.round(q/tot*100)}%</li>`).join('')}</ul></div>`}
function avCol(n){let h=0;for(const c of String(n||'?'))h=(h*31+c.charCodeAt(0))%360;return`hsl(${h} 45% 36%)`}
function ago(iso){const t=new Date(iso).getTime();if(!t)return'';const m=Math.round((Date.now()-t)/6e4);if(m<1)return'ahora';if(m<60)return`hace ${m} min`;const h=Math.round(m/60);if(h<24)return`hace ${h} h`;const d=Math.round(h/24);return d===1?'ayer':`hace ${d} días`}
function actHTML(){const V={elaboracion:'elaboró',despacho:'despachó',venta:'vendió',reserva:'reservó',compra:'ingresó',ajuste:'ajustó',merma:'descartó'};
 const l=S.movs.filter(m=>!m.anulado).slice().sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).slice(0,6);if(!l.length)return'<p class="muted">Sin movimientos todavía.</p>';
 return`<div class="fd">${l.map(m=>{const u=m.usuario||'—',p=P(m.productoId),ins=m.insumoId?I(m.insumoId):null,nom=p?p.nombre:ins?ins.nombre:m.producto||m.insumo||'',q=Math.abs(Number(m.cantidad??m.delta??0));
  return`<div class="fi"><div class="av" style="background:${avCol(u)}">${esc(u.slice(0,1).toUpperCase())}</div><div><b>${esc(u)}</b> ${V[m.tipo]||esc(m.tipo)} ${p?nf(q)+' u de ':''}${esc(nom)}<small class="muted">${m.cliente?esc(m.cliente):m.loteCod?'Lote '+esc(m.loteCod):''}</small></div><time>${ago(m.fecha)}</time></div>`}).join('')}</div>`}
/* QR */
const baseURL=()=>location.origin+location.pathname,loteURL=id=>baseURL()+'#lote-'+id,movURL=id=>baseURL()+'#mov-'+id;
async function qrMod(text){await load('qr.js');const q=qrcode(0,'M');q.addData(text);q.make();return q}
function qrPDF(doc,q,x,y,size){const n=q.getModuleCount(),c=size/n;doc.setFillColor(10,37,64);for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))doc.rect(x+k*c,y+r*c,c+.02,c+.02,'F')}
let deepT=0;
function deepOpen(k,id){clearTimeout(deepT);let n=0;const t=()=>{const ok=Store.mode!=='login'&&(k==='lote'?openLoteInfo(id):openMovInfo(id));if(ok){try{history.replaceState(null,'',location.pathname+location.search+'#'+(k==='lote'?'stock':'historial'))}catch(e){}return}if(++n<30)deepT=setTimeout(t,700);else toast(k==='lote'?'No encontré ese lote':'No encontré ese movimiento','bad')};t()}
function openLoteInfo(id){const l=S.lotes.find(x=>x.id===id);if(!l)return false;const p=P(l.productoId),d=daysTo(l.vence),r=Number(l.restante||0);
 const ms=S.movs.filter(m=>!m.anulado&&((m.tipo==='elaboracion'&&m.loteCod===l.codigo&&m.productoId===l.productoId)||(m.lotes||[]).some(x=>x.loteId===l.id))).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
 modal('Lote '+esc(l.codigo),`<p><b>${esc(p?p.nombre:'Producto eliminado')}</b><br><span class="small muted">${esc(fmtL(l))}</span></p><p class="small">Elaborado: <b>${fdate(l.fecha)}</b> · Vence: <b>${fdate(l.vence)}</b> ${r>0&&d<0?'<span class="chip bad">Vencido</span>':r>0&&d<=30?`<span class="chip warn">vence en ${d} d</span>`:''}</p><p>Disponible: <b style="font-size:20px">${nf(r)}</b> de ${nf(l.cantidad)}</p>${ms.length?`<h3 class="sh">Movimientos</h3><ul class="list">${ms.map(movLi).join('')}</ul>`:''}`,
  `<button class="btn ghost" data-act="mclose">Cerrar</button><button class="btn" data-act="lote-etq" data-id="${esc(l.id)}">Imprimir etiquetas</button>`);return true}
function openMovInfo(id){const m=S.movs.find(x=>x.id===id);if(!m)return false;
 modal('Detalle del movimiento',`<ul class="list">${movLi(m)}</ul><div class="small" style="display:grid;gap:4px;margin-top:10px"><span>Fecha: <b>${fdate((m.fecha||'').slice(0,10))} ${esc((m.fecha||'').slice(11,16))}</b></span>${m.usuario?`<span>Registrado por: <b>${esc(m.usuario)}</b></span>`:''}${m.cliente?`<span>Cliente: <b>${esc(m.cliente)}</b></span>`:''}${(m.lotes||[]).length?`<span>Lotes: <b>${esc(m.lotes.map(x=>x.cod+' ('+nf(Number(x.cant))+')').join(', '))}</b></span>`:''}${m.tipo==='reserva'&&!m.anulado?'<span>Estado: <b>Reservado, pendiente de despacho</b></span>':m.estado==='cancelado'?'<span>Estado: <b>Cancelado</b></span>':m.anulado?'<span>Estado: <b>Anulado</b></span>':''}${m.nro?`<span>Guía N° <b>${nroTxt(m.nro)}</b></span>`:''}${m.detalle?`<span>Nota: ${esc(m.detalle)}</span>`:''}</div>`,
  `<button class="btn ghost" data-act="mclose">Cerrar</button>${(m.tipo==='despacho'||m.tipo==='reserva')&&!m.anulado?`<button class="btn" data-act="guia-open" data-id="${esc(m.id)}">Guía de despacho</button>`:''}`);return true}
/* Etiquetas */
function openEtiq(id){const l=S.lotes.find(x=>x.id===id);if(!l)return;const p=P(l.productoId);
 modal('Etiquetas del lote '+esc(l.codigo),`<p>${esc(p?p.nombre:'')} · vence ${fdate(l.vence)}. Se genera un PDF con etiquetas de 95 × 52 mm (10 por hoja A4) para imprimir y pegar. Al escanear el QR se abre este lote en la app.</p><form id="ef" class="fgrid">${fld('Cantidad de etiquetas','<input name="n" value="10" inputmode="numeric">')}${fld('Almacenamiento (texto de la etiqueta)',`<input name="alm" value="${esc(S.perfil.etqAlm||'2 a 8 °C')}">`)}</form>`,
  `<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="etq-go" data-id="${esc(l.id)}">${ic('down')} Descargar PDF</button>`)}
async function pdfEtiq(id,n,alm){const l=S.lotes.find(x=>x.id===id);if(!l)return;toast('Preparando etiquetas…');try{await pdfLibs();await load('qr.js')}catch(e){toast('No se pudo cargar el generador de PDF. Revisa tu conexión.','bad');return}
 const{jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4'});const logo=await logoPNG(),p=P(l.productoId),pf=S.perfil,q=await qrMod(loteURL(l.id));
 const W=95,H=52,mx=10,my=8.5;
 for(let i=0;i<n;i++){if(i&&i%10===0)doc.addPage();const k=i%10,x=mx+(k%2)*W,y=my+Math.floor(k/2)*H,bx=x+2,by=y+2,bw=W-4,bh=H-4;
  doc.setDrawColor(10,37,64);doc.setLineWidth(.4);doc.roundedRect(bx,by,bw,bh,2.5,2.5);
  if(logo){const r=Math.min(7/logo.w,7/logo.h);doc.addImage(logo.data,'PNG',bx+3,by+3,logo.w*r,logo.h*r)}
  doc.setTextColor(10,37,64);doc.setFont('helvetica','bold');doc.setFontSize(7.5);doc.text(pt((pf.empresa||'Minilab TNT Osorno').toUpperCase()),bx+11.5,by+7.6);
  const nm=pt(p?p.nombre:'');let fs=12.5;doc.setFontSize(fs);while(doc.getTextWidth(nm)>bw-34&&fs>7){fs-=.5;doc.setFontSize(fs)}doc.text(nm,bx+3,by+16);
  doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(90,106,109);doc.text('Lote',bx+3,by+22);
  doc.setFont('helvetica','bold');doc.setFontSize(17);doc.setTextColor(27,154,170);doc.text(pt(l.codigo),bx+3,by+30);
  doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(23,40,42);doc.text(pt(`Elab. ${fdate(l.fecha)}  |  Vence ${fdate(l.vence)}`),bx+3,by+35.5);
  qrPDF(doc,q,bx+bw-26,by+9,23);
  doc.setDrawColor(214,223,232);doc.setLineWidth(.2);doc.line(bx+3,by+bh-9,bx+bw-3,by+bh-9);
  doc.setFontSize(7);doc.setTextColor(90,106,109);doc.text(pt(p?`${fmtL(l)} ${nfx(Number(l.vol||p.volUnidad||0),1)} mL`:''),bx+3,by+bh-4.2);doc.text(pt(alm),bx+bw-3,by+bh-4.2,{align:'right'})}
 await save(`Etiquetas_${String(l.codigo).replace(/[^A-Za-z0-9]+/g,'_')}.pdf`,doc.output('blob'))}
/* Guía de despacho */
const nroTxt=n=>String(n).padStart(4,'0');
function openGuia(id){const m=S.movs.find(x=>x.id===id);if(!m)return;const dia=(m.fecha||'').slice(0,10),cli=(m.cliente||'').trim().toLowerCase();
 const same=S.movs.filter(x=>!x.anulado&&(x.tipo==='despacho'||x.tipo==='reserva')&&(x.fecha||'').slice(0,10)===dia&&(x.cliente||'').trim().toLowerCase()===cli).sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||''));
 modal('Guía de despacho',`<p>Cliente: <b>${esc(m.cliente||'—')}</b> · ${fdate(dia)}. Marca los productos que van en la misma guía.</p><form id="gf">${same.map(x=>`<label class="gck"><input type="checkbox" name="g" value="${esc(x.id)}"${x.id===id?' checked':''}><span>${esc(conEnv(x))} · ${nf(Number(x.cantidad))} u${x.tipo==='reserva'?' <span class="chip warn">Reservado</span>':''}</span></label>`).join('')}</form>`,
  `<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="guia-go">${ic('down')} Descargar PDF</button>`)}
async function pdfGuia(ids){const ms=ids.map(i=>S.movs.find(x=>x.id===i)).filter(Boolean);if(!ms.length)return;toast('Preparando guía…');try{await pdfLibs();await load('qr.js')}catch(e){toast('No se pudo cargar el generador de PDF. Revisa tu conexión.','bad');return}
 let nro=ms.map(m=>m.nro).find(Boolean);if(!nro)nro=Math.max(0,...S.movs.map(m=>Number(m.nro)||0))+1;
 if(Store.rol!=='ver')for(const m of ms)if(m.nro!==nro)await Store.put('movs',{...m,nro});
 const{jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4'});const logo=await logoPNG(),m0=ms[0],pend=ms.some(m=>m.tipo==='reserva'),q=await qrMod(movURL(m0.id));
 const rows=[];let tot=0;ms.forEach(m=>{(m.lotes&&m.lotes.length?m.lotes:[{cod:'-',cant:m.cantidad}]).forEach(x=>{const l=S.lotes.find(y=>y.id===x.loteId);rows.push([pt(conEnv(m)),pt(x.cod||'-'),fdate((l&&l.vence)||x.vence),nf(Number(x.cant))+' u']);tot+=Number(x.cant)||0})});
 const rv=ms.find(m=>m.fechaReserva),us=[...new Set(ms.map(m=>m.usuario).filter(Boolean))].join(', ');
 const info=[['Cliente',m0.cliente||'-'],['Fecha',fdate((m0.fecha||'').slice(0,10))],['Registrado por',us||'-'],['Estado',pend?'Reservado, pendiente de despacho':'Despachado']];if(rv)info.push(['Reservado el',fdate((rv.fechaReserva||'').slice(0,10))]);
 info.forEach(([a,b],i)=>{const x=14+(i%2)*92,yy=42+Math.floor(i/2)*12;doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(90,106,109);doc.text(pt(a.toUpperCase()),x,yy);doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.setTextColor(13,31,34);doc.text(pt(b),x,yy+5.2,{maxWidth:86})});
 const y0=42+Math.ceil(info.length/2)*12+4;
 doc.autoTable({...TBL,startY:y0,head:[['Producto','Lote','Vence','Cantidad']],body:rows,foot:[['Total','','',nf(tot)+' u']],columnStyles:{3:{halign:'right'}},didParseCell:d=>{if(d.column.index===3&&d.section!=='body')d.cell.styles.halign='right'}});
 let y=doc.lastAutoTable.finalY;const notas=ms.map(m=>(m.detalle||'').trim()).filter(Boolean);if(notas.length){doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(23,40,42);doc.text(pt('Notas: '+notas.join(' | ')),14,y+7,{maxWidth:182});y+=10}
 y+=30;if(y>240){doc.addPage();y=60}
 doc.setDrawColor(23,40,42);doc.setLineWidth(.3);doc.line(14,y,80,y);doc.line(92,y,158,y);doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(90,106,109);doc.text('Entrega',47,y+5,{align:'center'});doc.text('Recibe (nombre y firma)',125,y+5,{align:'center'});
 qrPDF(doc,q,172,y-19,24);doc.setFontSize(6.5);doc.text('Detalle en la app',184,y+8,{align:'center'});
 doc.setFontSize(7.5);doc.setTextColor(122,136,150);doc.text('Documento interno de control de stock. No reemplaza una guía de despacho tributaria.',14,y+16);
 pdfFrame(doc,'Guía de despacho N° '+nroTxt(nro),'Cliente: '+(m0.cliente||'-'),logo);
 await save(`Guia_${nroTxt(nro)}_${String(m0.cliente||'cliente').replace(/[^A-Za-z0-9]+/g,'_').slice(0,24)}.pdf`,doc.output('blob'))}
const VIEWS={
inicio(){
 const al=alertas(),m6=months6(),mv=m6[5],mp=m6[4];const units=prods().reduce((s,p)=>s+stockDe(p.id),0);const nl=S.lotes.filter(l=>Number(l.restante)>0).length;
 const ch=mp.prod?Math.round((mv.prod-mp.prod)/mp.prod*100):null;
 const top={};movsOk().filter(m=>m.tipo==='elaboracion'&&(m.fecha||'').startsWith(mesKey())).forEach(m=>{top[m.productoId]=(top[m.productoId]||0)+Number(m.cantidad)});
 const topA=Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5);const tmax=topA.length?topA[0][1]:1;
 const last=S.movs.slice().sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).slice(0,6);
 const hoy=new Date().toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long'});const fr=PHR[phrI%PHR.length];
 if(!S.productos.length)return`<div class="hello"><div><p class="muted">${esc(hoy)}</p><h1>Hola, ${esc(S.perfil.nombre)}</h1></div></div>
 <div class="card empty"><div class="dish" style="--c:#e0457b;margin:0 auto 14px;width:72px;height:72px"></div><h2>Tu laboratorio está listo para empezar</h2><p>Carga el catálogo base con los agares, caldos y aguas peptonadas más usados y ajusta las cantidades según la etiqueta de tus marcas, o crea tus productos desde cero.</p>
 <div class="row" style="justify-content:center"><button class="btn" data-act="seed">Cargar catálogo base</button><button class="btn ghost" data-act="prod-new">Crear producto</button></div></div>`;
 const nv=UI==='nueva';
 return`<section class="hello"><div class="row" style="flex-wrap:nowrap;align-items:center;gap:14px">${avatarHTML('sm')}<div><p class="muted">${esc(hoy)}</p><h1>Hola, ${esc(S.perfil.nombre)}</h1><p>${al.length?`<b>${al.length} ${al.length===1?'aviso necesita':'avisos necesitan'} tu atención.</b>`:'Todo el stock está sobre el mínimo.'} Tienes ${nf(units)} unidades en stock.</p><p class="frase">${esc(fr)}</p></div></div>
 ${nv?'':`<div class="row"><button class="btn ghost" data-act="speak-resumen">${ic('spk')} Escuchar resumen</button><a class="btn" href="#elaborar">${ic('flask')} Elaborar</a></div>`}</section>
 ${nv?accesos():''}
 <div class="kpis">
  <div class="kpi hero"><span>Elaborado en ${esc(mv.lab)}</span><b>${nf(mv.prod)}</b><small>${ch===null?'unidades · primer mes con producción':'unidades · '+(ch>=0?'▲ ':'▼ ')+Math.abs(ch)+'% vs. '+esc(mp.lab)}</small></div>
  <div class="kpi"><span>Unidades en stock</span><b>${nf(units)}</b><small>${S.productos.length} productos</small></div>
  <div class="kpi"><span>Lotes activos</span><b>${nf(nl)}</b><small>con unidades disponibles</small></div>
  <div class="kpi ${al.length?'al':''}"><span>Avisos</span><b>${al.length}</b><small>stock bajo y vencimientos</small></div>
 </div>
 ${nv?`<div class="grid2 rv"><section class="card rev"><div class="card-h"><h2>Para revisar hoy</h2>${al.length?`<button class="btn sm ghost" data-act="speak-alertas">${ic('spk')} Escuchar</button>`:''}</div>${al.length?`<ul class="list">${al.slice(0,6).map(a=>`<li><i class="pt ${a.t}"></i><span class="grow">${esc(a.txt)}</span>${avisoBtn(a)}</li>`).join('')}</ul>${al.length>6?`<p class="small muted">y ${al.length-6} más en la campana</p>`:''}`:'<p class="alert ok">Sin avisos. Buen trabajo.</p>'}</section><section class="card"><div class="card-h"><h2>Elaboración de los últimos 6 meses</h2></div><div class="fig" id="chart"><svg role="img" aria-label="Unidades elaboradas por mes"></svg></div></section></div>`:`<div class="grid2"><section class="card"><div class="card-h"><h2>Elaboración de los últimos 6 meses</h2></div><div class="fig" id="chart"><svg role="img" aria-label="Unidades elaboradas por mes"></svg></div></section><section class="card"><div class="card-h"><h2>Avisos</h2>${al.length?`<button class="btn sm ghost" data-act="speak-alertas">${ic('spk')} Escuchar</button>`:''}</div>
 ${al.length?`<ul class="list">${al.slice(0,8).map(a=>`<li><span class="chip ${a.t}">${a.t==='bad'?'Urgente':'Revisar'}</span><span class="grow">${esc(a.txt)}</span></li>`).join('')}</ul>${al.length>8?`<p class="small muted">y ${al.length-8} más</p>`:''}`:'<p class="alert ok">Sin avisos. Buen trabajo.</p>'}</section></div>`}
 <div class="grid2 eq"><section class="card"><div class="card-h"><h2>Reposición sugerida</h2></div>${reposHTML()}</section><section class="card"><div class="card-h"><h2>Despachos del mes</h2></div>${despMesHTML()}</section></div>
 <div class="grid2 eq"><section class="card"><h2 style="margin-bottom:6px">Más elaborados este mes</h2>${topA.length?topA.map(([id,q])=>{const p=P(id);return`<div class="hbar" style="--c:${color(p&&p.color)}"><span>${esc(p?p.nombre:'Producto eliminado')}</span><b>${nf(q)}</b><div class="tr"><i style="width:${Math.max(4,q/tmax*100)}%"></i></div></div>`}).join(''):'<p class="muted">Aún no hay elaboraciones este mes.</p>'}</section>
 <section class="card"><div class="card-h"><h2>${Store.mode==='nube'&&Store.lab?'Actividad del equipo':'Últimos movimientos'}</h2><a href="#historial" class="small">Ver todo</a></div>${Store.mode==='nube'&&Store.lab?actHTML():last.length?`<ul class="list">${last.map(movLi).join('')}</ul>`:'<p class="muted">Sin movimientos todavía.</p>'}</section></div>`},
stock(){
 const f=F.stock;
 const list=prods().filter(p=>(!f.cat||catOf(p)===f.cat)&&(!f.q||norm(p.nombre+' '+p.codigo+(UI==='nueva'?' '+marcasDe(p).join(' '):'')).includes(norm(f.q))));
 if(UI==='nueva')list.sort((x,y)=>(stockF(y.id)<Number(y.minimo||0))-(stockF(x.id)<Number(x.minimo||0)));
 const act=S.lotes.filter(l=>Number(l.restante)>0),xv=act.filter(l=>{const d=daysTo(l.vence);return d>=0&&d<=30}),vv=act.filter(l=>daysTo(l.vence)<0),lf=f.lot==='v'?'v':'xv';
 const lotes=(lf==='v'?vv:xv).slice().sort((a,b)=>(a.vence||'').localeCompare(b.vence||''));
 return`<div class="vh"><div><h1>Stock de productos</h1><p>${nf(prods().reduce((s,p)=>s+stockDe(p.id),0))} unidades en ${S.productos.length} productos</p></div>
 <div class="row"><button class="btn ghost" data-act="speak-stock">${ic('spk')} Escuchar stock</button><button class="btn" data-act="prod-new">${ic('plus')} Producto</button></div></div>
 <div class="row" style="margin-bottom:16px">${sbox('stock.q',f.q,'Buscar producto o código')}<div class="chips">${[['','Todos'],...CATS.map(c=>[c,c])].map(([v,l])=>`<button data-act="scat" data-v="${esc(v)}" class="${f.cat===v?'on':''}">${esc(l)}</button>`).join('')}</div></div>
 ${list.length?`<div class="pgrid">${list.map(pcard).join('')}</div>`:`<div class="card empty"><h2>${S.productos.length?'Sin resultados':'Aún no tienes productos'}</h2><p>${S.productos.length?'Prueba con otra búsqueda o categoría.':'Carga el catálogo base o crea tu primer producto.'}</p>${S.productos.length?'':'<button class="btn" data-act="seed">Cargar catálogo base</button>'}</div>`}
 <section class="card" style="margin-top:18px"><div class="card-h"><h2>Lotes</h2><span class="muted small">ordenados por vencimiento</span></div>
 <div class="chips sm" style="margin-bottom:10px">${[['xv','Por vencer',xv.length],['v','Vencidos',vv.length]].map(([v,l,n])=>`<button data-act="slot" data-v="${v}" class="${lf===v?'on':''}">${l} · ${n}</button>`).join('')}</div>
 ${lotes.length?`<table class="stack"><thead><tr><th>Lote</th><th>Producto</th><th>Elaborado</th><th>Vence</th><th class="n">Inicial</th><th class="n">Disponible</th><th></th></tr></thead><tbody>${lotes.map(l=>{const p=P(l.productoId),d=daysTo(l.vence);return`<tr><td><b>${esc(l.codigo)}</b></td><td>${esc(p?p.nombre:'—')}${p&&envK(fmtL(l))!==envK(p.formato)?`<div class="small">${esc(fmtL(l))}</div>`:''}${l.marcas?`<div class="small muted">${esc(l.marcas)}</div>`:''}</td><td>${fdate(l.fecha)}</td><td>${fdate(l.vence)} ${d<0?`<span class="chip bad">Vencido hace ${-d} d</span>`:d<=30?`<span class="chip warn">Vence en ${d} d</span>`:''}</td><td class="n">${nf(l.cantidad)}</td><td class="n"><b>${nf(l.restante)}</b></td><td><button class="btn sm ghost" data-act="lote-edit" data-id="${esc(l.id)}">Editar</button> <button class="btn sm ghost" data-act="lote-etq" data-id="${esc(l.id)}">Etiquetas</button> <button class="btn sm danger" data-act="merma" data-id="${esc(l.id)}">Descartar</button></td></tr>`}).join('')}</tbody></table>`:`<p class="muted">${lf==='v'?'No hay lotes vencidos. Todo en orden.':'No hay lotes por vencer en los próximos 30 días.'}</p>`}</section>`},
insumos(){
 const f=F.ins,q=norm(f.q),todos=insums(),list=todos.filter(x=>q?norm([x.nombre,subOf(x),x.marca,x.proveedor,...recsOf(x).map(r=>r.lote+' '+r.nota)].join(' ')).includes(q):subOf(x)===f.sub);
 const lot=(x,r)=>{const d=daysTo(r.vence);return`<div class="lr"><div><span>Lote</span><b>${esc(r.lote||'—')}</b></div><div><span>Vence</span><b class="${r.vence&&d<0?'bad':''}">${r.vence?fdate(r.vence):'—'}</b>${r.vence&&d<0?'<span class="chip bad">Vencido</span>':r.vence&&d<=30?'<span class="chip warn">Pronto</span>':''}</div><div><span>Recepción</span><b>${r.recep?fdate(r.recep):'—'}</b></div>${r.nota?`<p>${esc(r.nota)}</p>`:''}</div>`};
 return`<div class="vh"><div><h1>Inventario</h1><p>Lo que recibes y usas para elaborar, ordenado por tipo.</p></div><div class="row"><button class="btn ghost" data-act="ins-scan">Escanear etiqueta</button><button class="btn ghost" data-act="inv-exp">${ic('down')} Exportar</button><button class="btn" data-act="ins-new">${ic('plus')} Agregar ${SUB1[f.sub]}</button></div></div>
 <div class="subs" role="group" aria-label="Subcategorías">${SUBS.map(s=>`<button data-act="ins-sub" data-v="${s}" aria-pressed="${!q&&s===f.sub}"><span>${s}</span><b>${todos.filter(x=>subOf(x)===s).length}</b></button>`).join('')}</div>
 <div style="margin-bottom:16px">${sbox('ins.q',f.q,'Buscar en todo el inventario')}</div>
 ${list.length?`<div class="inv">${list.map(x=>{const n=Number(x.cantidad||0),[c,t]=estado(n,x.minimo),rs=recsOf(x);return`<article class="ic1"><div class="ih"><div><h3>${esc(x.nombre)}</h3>${x.marca?`<p class="mk">Marca <b>${esc(x.marca)}</b></p>`:''}${q?`<p class="muted small">${subOf(x)}</p>`:''}${Number(x.contenido)>0?`<p class="muted small">${esc(x.envase||'Envase')} de ${nf(x.contenido)} ${esc(x.unidad)}${x.apertura?` · abierto el ${fdate(x.apertura)}`:''}</p>`:''}<span class="chip ${c}">${t}</span></div><p class="iq${c==='ok'?'':' lo'}"><b>${nfx(n,2)}</b>${x.unidad==='unid'?(n===1?'unidad':'unidades'):esc(x.unidad)}${Number(x.minimo)>0?`<br>mín. ${nfx(Number(x.minimo),2)}`:''}</p></div>
 ${rs.map(r=>lot(x,r)).join('')||'<p class="muted small">Sin lote ni vencimiento registrados.</p>'}
 <div class="ia"><button class="btn" data-act="ins-in" data-id="${esc(x.id)}">${ic('plus')} Ingreso</button><button class="icb" data-act="ins-adj" data-id="${esc(x.id)}" title="Ajustar cantidad" aria-label="Ajustar cantidad">${ic('adj')}</button><button class="icb" data-act="ins-edit" data-id="${esc(x.id)}" title="Editar" aria-label="Editar">${ic('edit')}</button></div></article>`}).join('')}</div>`
 :q?'<section class="card"><p class="muted">No encontré nada con ese nombre, marca o lote.</p></section>':`<div class="empty"><h2>${f.sub}: aún no hay nada</h2><p>${{Medios:'Polvos deshidratados, en gramos.',Suplementos:'Sangre, antibióticos y otros aditivos.','Empaque primario':'Lo que toca el medio: placas, tubos, frascos, botellas y bolsas.','Empaque secundario':'Cajas, etiquetas, cintas y embalaje.',Consumibles:'Guantes, alcohol, papel, puntas y lo de uso diario.'}[f.sub]}</p><button class="btn" data-act="ins-new">Agregar ${SUB1[f.sub]}</button></div>`}`},
elaborar(){
 const f=F.elab;const p=P(f.pid);
 return`<div class="vh"><div><h1>Elaborar</h1><p>Calcula exactamente cuánto pesar, registra el lote y descuenta los insumos.</p></div></div>
 <div class="work"><section class="card"><div class="fgrid">
 ${fld('Producto',`<select data-f="elab.pid">${opt('','Elige un medio o caldo',f.pid)}${prods().map(p=>opt(p.id,nomV(p),f.pid)).join('')}</select>`,'')}
 ${UI==='nueva'?'</div><p class="envh">¿En qué envase?</p>'+envPick(p,p&&f.envp===p.id&&f.env||(p?p.formato:'Placa'),'elab-env')+(p?(()=>{const t=TONO.pid===p.id&&TONO.base&&matiz(TONO.base,TONO.v)===color(p.color).toLowerCase(),fe=f.envp===p.id&&f.env||p.formato;return`<details class="gdet"${TONO.pid===p.id&&TONO.open?' open':''}><summary><i style="background:${color(p.color)}"></i>Color del medio<span>Cambiar</span></summary>${gama(p.color,'elab-col')}${tono(t?TONO.base:p.color,t?TONO.v:0,fe)}</details>`})():'')+'<div class="fgrid">':''}
 ${fld('Unidades a preparar',inp('elab.n',f.n,'inputmode="decimal" placeholder="Ej: 40"'))}
 ${fld('mL por unidad',inp('elab.vol',f.vol,'inputmode="decimal"'))}
 ${fld('Fecha',inp('elab.fecha',f.fecha,'type="date"'))}
 ${fld('Lote (automático)',inp('elab.lote',f.lote||(p?codLote(p,f.fecha):''),'readonly'))}
 ${fld('Vence',inp('elab.vence',f.vence||(p?addMonths(f.fecha||today(),vidaMes(p)):''),'type="date"'))}
 </div>${fld('Nota (opcional)',`<textarea data-f="elab.nota" placeholder="pH, observaciones del autoclave, etc.">${esc(f.nota)}</textarea>`,'')}
 <div class="row" style="margin-top:14px"><button class="btn" data-act="elab-go">${ic('flask')} Registrar elaboración</button><button class="btn ghost" data-act="speak-elab">${ic('spk')} Escuchar receta</button>${p?`<button class="btn ghost" data-act="prod-edit" data-id="${esc(p.id)}">Editar receta</button>`:''}</div></section>
 <section class="res" id="elabRes">${elabRes()}</section></div>`},
historial(){
 const f=F.hist;const T={elaboracion:'Elaboración',venta:'Venta',despacho:'Despacho',reserva:'Reservado',compra:'Ingreso insumo',ajuste:'Ajuste',merma:'Descarte'};
 const list=S.movs.filter(m=>(!f.tipo||m.tipo===f.tipo)&&(!f.mes||(m.fecha||'').startsWith(f.mes))&&(!f.q||norm([m.producto,m.insumo,m.cliente,m.loteCod,m.detalle].join(' ')).includes(norm(f.q)))).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
 const tot=list.filter(m=>!m.anulado&&m.tipo==='venta').reduce((s,m)=>s+Number(m.monto||0),0);
 return`<div class="vh"><div><h1>Historial</h1><p>${list.length} movimientos${tot?` · ventas ${clp(tot)}`:''}</p></div></div>
 <div class="row" style="margin-bottom:16px"><select data-f="hist.tipo" style="max-width:200px" aria-label="Tipo">${opt('','Todos los tipos',f.tipo)}${Object.entries(T).map(([k,v])=>opt(k,v,f.tipo)).join('')}</select><input type="month" data-f="hist.mes" value="${esc(f.mes)}" style="max-width:190px" aria-label="Mes">${sbox('hist.q',f.q,'Buscar lote, producto o insumo')}</div>
 <section class="card">${list.length?`<table class="stack"><thead><tr><th>Fecha</th><th>Tipo</th><th>Detalle</th><th class="n">Cantidad</th><th class="n">Monto</th><th></th></tr></thead><tbody>${list.slice(0,300).map(m=>`<tr class="${m.anulado?'anul':''}"><td>${fdate((m.fecha||'').slice(0,10))} <span class="small muted">${esc((m.fecha||'').slice(11,16))}</span></td><td><span class="chip ${(m.tipo==='venta'||m.tipo==='despacho'||m.tipo==='reserva')?'warn':m.tipo==='elaboracion'?'ok':m.tipo==='merma'?'bad':'n'}">${T[m.tipo]||esc(m.tipo)}</span>${m.usuario?`<div class="small muted">${esc(m.usuario)}</div>`:''}</td><td>${movTxt(m)}</td><td class="n">${movQty(m)}</td><td class="n">${m.monto?clp(Number(m.monto)):m.costo?`<span class="muted">${clp(Number(m.costo))}</span>`:''}</td><td>${m.estado==='cancelado'?'<span class="small muted">Cancelado</span>':m.anulado?'<span class="small muted">Anulado</span>':m.tipo==='reserva'?`<div class="row" style="gap:6px"><button class="btn sm" data-act="res-desp" data-id="${esc(m.id)}">Despachar</button><button class="btn sm ghost" data-act="res-cancel" data-id="${esc(m.id)}">Cancelar</button><button class="btn sm ghost" data-act="guia-open" data-id="${esc(m.id)}">Guía</button></div>`:`<div class="row" style="gap:6px"><button class="btn sm ghost" data-act="anular" data-id="${esc(m.id)}">Anular</button>${m.tipo==='despacho'?`<button class="btn sm ghost" data-act="guia-open" data-id="${esc(m.id)}">Guía</button>`:''}</div>`}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">No hay movimientos con esos filtros.</p>'}</section>`},
calculadora(){const c=F.calc;
 return`<div class="vh"><div><h1>Calculadora de laboratorio</h1><p>Fórmulas exactas, con el detalle de cada cálculo.</p></div></div><div class="cgrid">
 <section class="card"><h2>Masa a pesar</h2><p class="small muted">g = concentración (g/L) × volumen (L)</p><div class="fgrid">${fld('Concentración g/L',inp('calc.c_conc',c.c_conc,'inputmode="decimal" placeholder="Ej: 38"'))}${fld('Volumen mL',inp('calc.c_vol',c.c_vol,'inputmode="decimal" placeholder="Ej: 500"'))}</div><div class="cres" id="cr1"></div></section>
 <section class="card"><h2>Unidades que salen</h2><p class="small muted">u = volumen ÷ mL por unidad</p><div class="fgrid">${fld('Volumen total mL',inp('calc.u_vol',c.u_vol,'inputmode="decimal"'))}${fld('mL por unidad',inp('calc.u_vu',c.u_vu,'inputmode="decimal"'))}</div><div class="cres" id="cr2"></div></section>
 <section class="card"><h2>Dilución C₁·V₁ = C₂·V₂</h2><p class="small muted">Deja vacío el valor que quieres calcular (mismas unidades en C y en V).</p><div class="fgrid">${fld('C₁ inicial',inp('calc.d_c1',c.d_c1,'inputmode="decimal"'))}${fld('V₁ a tomar',inp('calc.d_v1',c.d_v1,'inputmode="decimal"'))}${fld('C₂ final',inp('calc.d_c2',c.d_c2,'inputmode="decimal"'))}${fld('V₂ final',inp('calc.d_v2',c.d_v2,'inputmode="decimal"'))}</div><div class="cres" id="cr3"></div></section>
 <section class="card"><h2>Rendimiento de un envase</h2><p class="small muted">L = gramos del envase ÷ g/L</p><div class="fgrid">${fld('Gramos del envase',inp('calc.r_g',c.r_g,'inputmode="decimal"'))}${fld('Concentración g/L',inp('calc.r_conc',c.r_conc,'inputmode="decimal"'))}${fld('mL por unidad',inp('calc.r_vu',c.r_vu,'inputmode="decimal"'))}</div><div class="cres" id="cr4"></div></section>
 </div>`},
exportar(){const mes=F.exp.mes;
 return`<div class="vh"><div><h1>Exportar</h1><p>Informes con el logo de ${esc(S.perfil.empresa)}, listos para enviar o imprimir.</p></div></div>
 
 <div class="cgrid">
 <section class="card"><h2>Informe de stock</h2><p class="muted">PDF con productos, lotes activos, inventario, estado y vencimientos. Incluye firma de responsable.</p><button class="btn" data-act="pdf-stock">${ic('down')} Descargar PDF</button></section>
 <section class="card"><h2>Informe mensual</h2><p class="muted">PDF con las elaboraciones, despachos y ajustes del mes, con sus notas.</p><div class="row"><input type="month" data-f="exp.mes" value="${esc(mes)}" style="max-width:190px" aria-label="Mes"><button class="btn" data-act="pdf-mes">${ic('down')} PDF</button></div></section>
 <section class="card"><h2>Libro Excel</h2><p class="muted">Un .xlsx con hojas de Productos, Lotes, Inventario y Movimientos.</p><button class="btn ghost" data-act="xlsx">${ic('down')} Descargar Excel</button></section>
 <section class="card"><h2>Respaldo automático</h2><div id="autol"><p class="muted">Revisando…</p></div><details class="amas"><summary>Más opciones</summary><p class="muted small">Un archivo para guardar aparte, por ejemplo en Drive o en un correo.</p><div class="row"><button class="btn ghost" data-act="backup">${ic('down')} Descargar archivo</button><label class="btn ghost">Abrir archivo<input type="file" accept=".json,application/json" id="restore" hidden></label></div></details></section>
 </div>
 <h2 style="margin:26px 0 12px">Vista previa del informe de stock</h2>${preview()}`},
perfil(){const p=S.perfil;
 return`<div class="vh"><div><h1>Perfil</h1><p>Estos datos y el logo aparecen en los informes exportados.</p></div></div>
 <div class="grid2"><section class="card"><div class="row" style="margin-bottom:16px">${avatarHTML()}<div><h2>${esc(p.nombre)}</h2><p class="muted" style="margin:4px 0 8px">${esc(p.cargo)} · ${esc(p.empresa)}</p><div class="row"><label class="btn sm ghost">${ic('plus')} ${p.foto?'Cambiar foto':'Subir foto'}<input type="file" accept="image/*" id="fotoin" hidden></label>${p.foto?'<button class="btn sm ghost" data-act="foto-del">Quitar</button>':''}</div></div></div>
 <form id="pform"><div class="fgrid">
 ${['nombre:Nombre','cargo:Cargo','empresa:Laboratorio','rut:RUT','direccion:Dirección','ciudad:Ciudad','telefono:Teléfono','email:Correo'].map(s=>{const[k,l]=s.split(':');return fld(l,`<input name="${k}" value="${esc(p[k])}">`)}).join('')}
 
 ${fld('Voz',`<select name="voz">${[['airy','Suave'],['buttery','Cálida'],['glassy','Clara'],['rounded','Redonda']].map(([v,l])=>opt(v,l,p.voz)).join('')}</select>`)}
 ${fld('Velocidad de voz',`<select name="vel">${[['0.85','Pausada'],['1','Normal'],['1.15','Rápida']].map(([v,l])=>opt(v,l,String(p.vel))).join('')}</select>`)}
 ${fld('Sonido de inicio',`<select name="sonido">${[['si','Activado'],['no','Silenciado']].map(([v,l])=>opt(v,l,p.sonido==='no'?'no':'si')).join('')}</select>`)}
 ${fld('Vibración al confirmar',`<select name="vibra">${[['si','Activada'],['no','Desactivada']].map(([v,l])=>opt(v,l,p.vibra==='no'?'no':'si')).join('')}</select>`)}
 </div><div class="row" style="margin-top:14px"><button class="btn" type="submit">Guardar perfil</button><button class="btn ghost" type="button" data-act="test-voice">${ic('spk')} Probar voz</button></div></form></section>
 <section class="card"><h2>Logo para informes</h2><p class="muted">Sube el logo de Minilab TNT Osorno (PNG o JPG). Se ajusta automáticamente.</p>
 <div style="display:grid;place-items:center;background:var(--soft);border-radius:14px;padding:18px;margin:12px 0"><img src="${esc(S.logo||DEFLOGO)}" alt="Logo actual" style="max-width:180px;max-height:120px;object-fit:contain"></div>
 <div class="row"><label class="btn">Subir logo<input type="file" accept="image/*" id="logoin" hidden></label>${S.logo?'<button class="btn ghost" data-act="logo-reset">Usar logo genérico</button>':''}</div>
 <h2 style="margin-top:24px">Datos</h2><p class="muted small">${Store.mode==='nube'?'Sesión: <b>'+esc(Store.user&&Store.user.email)+'</b>. Los datos se guardan en la nube, funcionan sin señal y se sincronizan solos.':'Los datos se guardan solo en este teléfono. Exporta un respaldo de vez en cuando desde Exportar.'}</p>
 <div class="row"><button class="btn ghost" data-act="seed">Cargar catálogo base</button>${Store.mode==='nube'?'<button class="btn danger" data-act="logout">Cerrar sesión</button>':''}</div>
 ${equipoHTML()}
 <h2 style="margin-top:24px">Instalar en el teléfono</h2><p class="muted small">${matchMedia('(display-mode: standalone)').matches?'La app ya está instalada en este dispositivo.':INSTALL?'Toca el botón para instalar Minilab Stock como app.':'En Chrome: menú ⋮ › «Instalar app» o «Agregar a la pantalla principal».'}</p>${INSTALL&&!matchMedia('(display-mode: standalone)').matches?'<button class="btn amber" data-act="install">Instalar app</button>':''}</section></div>${clientesHTML()}${coloresHTML()}`},
mas(){return`<div class="vh"><div><h1>Más</h1></div></div><div class="morel">${NAV.slice(4).map(([k,l,i])=>`<a href="#${k}">${ic(i)}${l}</a>`).join('')}</div>`}
};
function sbox(key,val,ph){return`<div class="sbox"><input data-f="${key}" value="${esc(val)}" placeholder="${esc(ph)}" aria-label="${esc(ph)}"><button class="icb" data-act="vsearch" data-key="${key}" title="Buscar por voz" aria-label="Buscar por voz">${ic('mic')}</button></div>`}
function pcard(p){const s=stockDe(p.id),[c,t]=estado(s,p.minimo),pv=proxVence(p.id),d=daysTo(pv);const w=Math.min(100,s/Math.max(1,Number(p.minimo||1)*2)*100);
 if(UI==='nueva'){const s=stockF(p.id),[c,t]=estado(s,p.minimo),ot=envases(p.id).filter(e=>envK(e.f)!==envK(p.formato)),lo=s<Number(p.minimo||0),bt=(act,i,t)=>`<button class="icb" data-act="${act}" data-id="${esc(p.id)}" title="${t}" aria-label="${t}">${ic(i)}</button>`;
  return`<article class="pcard n2"><div class="vs">${vessel(p)}</div><div><h3>${esc(p.nombre)}</h3><p class="mk">${marcasDe(p).length?`Marca <b>${esc(marcasDe(p).join(', '))}</b>`:'Sin marca'}</p><p class="vol">${esc(p.formato)}${mlF(p,p.formato)?` · <b>${esc(mlF(p,p.formato))}</b>`:' · sin mL'}</p><p class="muted">${pv?(d<0?'Vencido el ':'Vence ')+fdate(pv):'Sin lotes'}</p><span class="chip ${c}">${t}</span></div><div class="pc-stock${lo?' lo':''}"><b>${nf(s)}</b><span>${esc(plural(p.formato,s).split(' ')[0])}<br>mín. ${nf(Number(p.minimo||0))}</span></div>${ot.length?`<div class="otros">${ot.map(e=>`<span>${envase(e.f,p.color,.42)}<span style="padding:0"><b>${nf(e.n)}</b> ${esc(plural(e.f,e.n))}${mlF(p,e.f)?' · <b>'+esc(mlF(p,e.f))+'</b>':''}</span></span>`).join('')}</div>`:''}
 <div class="pc-act"><button class="btn" data-act="go-elab" data-id="${esc(p.id)}">Elaborar</button><button class="btn ghost" data-act="prod-desp" data-id="${esc(p.id)}">Despachar</button><div class="pc-ic">${bt('prod-fechas','clock','Ver fechas')}${bt('prod-adj','adj','Ajustar stock')}${bt('prod-edit','edit','Editar')}${bt('speak-prod','spk','Escuchar')}</div></div></article>`}
 return`<article class="pcard" style="--c:${color(p.color)}"><div class="dish"></div><div><h3>${esc(p.nombre)}</h3><p class="muted">${esc(p.codigo)} · ${esc(p.formato)} ${nfx(Number(p.volUnidad||0),1)} mL</p></div><div class="pc-stock"><b>${nf(s)}</b><span>${esc(plural(p.formato,s))}</span></div><div><p class="muted">${esc(catOf(p))}</p>${marcasDe(p).length?`<p class="small" style="margin:2px 0 0">Elaborado con: <b>${esc(marcasDe(p).join(', '))}</b></p>`:''}</div>
 <div class="meter"><i style="width:${w}%"></i></div>
 <div class="pc-meta"><span class="chip ${c}">${t}</span><span>Mín. ${nf(Number(p.minimo||0))}</span><span>${pv?'Vence '+fdate(pv)+(d<0?' (vencido)':''):'Sin lotes'}</span></div>
 <div class="pc-act"><button class="btn sm" data-act="go-elab" data-id="${esc(p.id)}">Elaborar</button><button class="btn sm ghost" data-act="prod-desp" data-id="${esc(p.id)}">Despachar</button><div class="pc-ic"><button class="icb" data-act="prod-fechas" data-id="${esc(p.id)}" title="Ver fechas" aria-label="Ver fechas">${ic('clock')}</button><button class="icb" data-act="prod-adj" data-id="${esc(p.id)}" title="Ajustar stock" aria-label="Ajustar stock">${ic('adj')}</button><button class="icb" data-act="prod-edit" data-id="${esc(p.id)}" title="Editar" aria-label="Editar">${ic('edit')}</button><button class="icb" data-act="speak-prod" data-id="${esc(p.id)}" title="Escuchar" aria-label="Escuchar">${ic('spk')}</button></div></div></article>`}
function movTxt(m){const p=P(m.productoId);const n=esc((p?p.nombre:m.producto||m.insumo||'')+sufM(m));
 if(m.tipo==='venta'||m.tipo==='despacho'||m.tipo==='reserva')return`${n}${m.cliente?` → <b>${esc(m.cliente)}</b>`:''}<div class="small muted">${(m.lotes||[]).map(l=>esc(l.cod)+' ('+nf(l.cant)+')').join(', ')}</div>`;
 if(m.tipo==='elaboracion')return`${n} · lote <b>${esc(m.loteCod)}</b><div class="small muted">${nfx(Number(m.volumen||0),1)} mL · ${(m.consumo||[]).map(c=>esc(c.nombre)+' '+nfx(Number(c.cant),2)+' '+esc(c.unidad)).join(', ')}</div>${m.detalle?`<div class="small">${esc(m.detalle)}</div>`:''}`;
 const ins=m.insumoId?I(m.insumoId):null;return`${esc(ins?ins.nombre:m.insumo||(p?p.nombre:m.producto)||'')}${m.detalle?`<div class="small muted">${esc(m.detalle)}</div>`:''}`}
function movQty(m){const ins=m.insumoId?I(m.insumoId):null;const u=m.insumoId?(ins?ins.unidad:m.unidad||''):'u';const q=Number(m.delta??m.cantidad??0);return`${m.tipo==='venta'||m.tipo==='despacho'||m.tipo==='merma'||m.tipo==='reserva'?'−':q>0&&m.tipo!=='elaboracion'?'+':''}${nfx(Math.abs(q),2)} ${esc(u)}`}
function openFechas(id){const p=P(id);if(!p)return;
 const ls=S.lotes.filter(l=>l.productoId===id).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')||(b.codigo||'').localeCompare(a.codigo||''));
 const ms=S.movs.filter(m=>m.productoId===id).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
 const hora=m=>(m.fecha||'').length>10?' · '+m.fecha.slice(11,16):'';
 const s=stockDe(id),pv=proxVence(id);
 modal(`${esc(p.nombre)}: fechas`,`<div class="kpis" style="grid-template-columns:repeat(2,1fr);margin-bottom:14px"><div class="kpi"><span>Disponible</span><b>${nf(s)}</b><small>${esc(desg(p))}</small></div><div class="kpi"><span>Próximo vencimiento</span><b style="font-size:22px">${pv?fdate(pv):'—'}</b><small>${pv?(daysTo(pv)<0?'vencido':'en '+daysTo(pv)+' días'):'sin lotes'}</small></div></div>
 <h3 style="margin:0 0 8px">Lotes ingresados</h3>
 ${ls.length?`<ul class="list">${ls.map(l=>{const d=daysTo(l.vence),r=Number(l.restante||0);return`<li class="${r<=0?'muted':''}" style="align-items:flex-start"><span class="grow"><b>${esc(l.codigo)}</b>${r>0&&d<0?' <span class="chip bad">Vencido</span>':r>0&&d<=30?` <span class="chip warn">vence en ${d} d</span>`:''}${l.marcas?`<div class="small muted">${esc(l.marcas)}</div>`:''}<div class="small">${esc(fmtL(l))}${l.vol||p.volUnidad?' de '+nfx(Number(l.vol||p.volUnidad),1)+' mL':''}</div><div class="small">Ingresó: <b>${fdate(l.fecha)}</b></div><div class="small">Vence: <b>${fdate(l.vence)}</b></div></span><span style="text-align:right;white-space:nowrap"><b style="font-size:20px">${nf(r)}</b><div class="small muted">de ${nf(l.cantidad)}</div><button class="btn sm ghost" data-act="lote-edit" data-id="${esc(l.id)}" style="margin-top:6px">Editar</button> <button class="btn sm ghost" data-act="lote-etq" data-id="${esc(l.id)}" style="margin-top:6px">Etiquetas</button></span></li>`}).join('')}</ul>`:'<p class="muted">Todavía no hay lotes de este producto.</p>'}
 <h3 style="margin:18px 0 8px">Movimientos</h3>
 ${ms.length?`<ul class="list">${ms.map(m=>{const T={elaboracion:['ok','Elaboró'],despacho:['warn','Despachó'],compra:['n','Ingreso'],ajuste:['n','Ajuste'],merma:['bad','Descarte']}[m.tipo]||['n',m.tipo];return`<li class="${m.anulado?'muted':''}"><span class="chip ${T[0]}">${esc(T[1])}</span><span class="grow">${fdate((m.fecha||'').slice(0,10))}${hora(m)}${m.cliente?`<div class="small">a <b>${esc(m.cliente)}</b>${m.anulado?' · anulado':''}</div>`:''}${m.loteCod?`<div class="small muted">Lote ${esc(m.loteCod)}${m.anulado?' · anulado':''}</div>`:m.anulado&&!m.cliente?'<div class="small muted">anulado</div>':''}</span><b style="white-space:nowrap">${movQty(m)}</b></li>`}).join('')}</ul>`:'<p class="muted">Sin movimientos todavía.</p>'}`,
 `<button class="btn" data-act="mclose">Cerrar</button>`)}
function movLi(m){const T={elaboracion:['ok','Elaboró'],venta:['warn','Venta'],despacho:['warn','Despacho'],reserva:['warn','Reservado'],compra:['n','Ingreso'],ajuste:['n','Ajuste'],merma:['bad','Descarte']}[m.tipo]||['n',m.tipo];const p=P(m.productoId);const ins=m.insumoId?I(m.insumoId):null;
 return`<li class="${m.anulado?'muted':''}"><span class="chip ${T[0]}">${esc(T[1])}</span><span class="grow">${esc((p?p.nombre:ins?ins.nombre:m.producto||m.insumo||'')+sufM(m))}${m.cliente?' · '+esc(m.cliente):''}<div class="small muted">${fdate((m.fecha||'').slice(0,10))}${m.anulado?' · anulado':''}</div></span><b style="white-space:nowrap">${movQty(m)}</b></li>`}
function elabRes(){const c=calcElab(F.elab);
 if(!c)return`<div class="big"><span>Volumen total a preparar</span><b>— L</b><small>Elige un producto para ver la receta</small></div><p class="muted">El cálculo usa la receta de cada producto: concentración en g/L o mL/L sobre el volumen total, o cantidad fija por unidad (placas, tubos).</p>`;
 if(c.err)return`<div class="big"><span>${esc(c.p.nombre)}</span><b>— L</b><small>${esc(c.err)}</small></div>`;
 const fmtq=x=>x.unidad==='unid'?nf(x.q):nfx(x.q,2);
 return`<div class="big"><span>Volumen total · ${esc(c.p.nombre)}</span><b>${nfx(c.Vml/1000,3)} L</b><small>${nf(c.n)} × ${nfx(c.v,2)} mL = ${nfx(c.Vml,2)} mL</small></div>
 ${c.items.length?`<div class="scroll"><table class="weigh"><thead><tr><th>Insumo</th><th class="n">Pesar / medir</th><th class="n">Stock después</th></tr></thead><tbody>${c.items.map(x=>`<tr><td><b style="font:600 15px Inter">${esc(iname(x.ins))}</b><div class="formula">${esc(x.formula)}</div></td><td class="n"><b>${fmtq(x)}</b> ${esc(x.unidad)}</td><td class="n ${x.despues<0?'down':''}">${nfx(x.despues,2)} ${esc(x.unidad)}<div class="formula">hay ${nfx(x.disp,2)}</div></td></tr>`).join('')}<tr><td><b style="font:600 15px Inter">Agua destilada</b><div class="formula">volumen total − líquidos agregados</div></td><td class="n"><b>${nfx(c.agua,1)}</b> mL</td><td></td></tr></tbody></table></div>`:'<p class="alert warn">Este producto no tiene receta. Agrégala con «Editar receta» para calcular lo que debes pesar.</p>'}
 <div class="minis"><div class="mini"><span>Costo de insumos</span><b>${clp(c.costo)}</b></div><div class="mini"><span>Costo por unidad</span><b>${clp(c.costoU)}</b></div><div class="mini"><span>Máximo con tu stock</span><b>${Number.isFinite(c.max)?nf(c.max)+' u':'—'}</b></div></div>
 ${c.falta.length?`<p class="alert bad">Falta stock de ${c.falta.map(x=>esc(x.ins?x.ins.nombre:'insumo eliminado')).join(', ')}.</p>`:c.items.length?'<p class="alert ok">Hay insumos suficientes para esta elaboración.</p>':''}`}
function ventaRes(){const c=calcVenta(F.venta);
 if(!c)return`<div class="big amb"><span>Total de la venta</span><b>$0</b><small>Elige un producto</small></div>`;
 if(c.err)return`<div class="big amb"><span>${esc(c.p.nombre)} · disponible ${nf(c.disp)}</span><b>$0</b><small>${esc(c.err)}</small></div>`;
 return`<div class="big amb"><span>Total · ${esc(c.p.nombre)}</span><b>${clp(c.total)}</b><small>${nfx(c.q,2)} × ${clp(c.pr)} = ${clp(c.total)}</small></div>
 <div class="minis"><div class="mini"><span>Disponible ahora</span><b>${nf(c.disp)}</b></div><div class="mini"><span>Quedará</span><b class="${c.despues<0?'down':''}">${nf(c.despues)}</b></div></div>
 ${c.plan.length?`<h3 style="margin:16px 0 6px">Lotes que se descuentan</h3><ul class="list">${c.plan.map(x=>`<li><span class="grow"><b>${esc(x.cod)}</b><div class="small muted">vence ${fdate(x.vence)}</div></span><b>−${nf(x.cant)}</b></li>`).join('')}</ul>`:''}
 ${c.falta>0?`<p class="alert bad">Faltan ${nf(c.falta)} unidades. Elabora más antes de despachar.</p>`:''}
 ${Number(c.p.minimo)&&c.despues<Number(c.p.minimo)&&c.falta<=0?`<p class="alert warn">Después de esta venta quedarás bajo el mínimo (${nf(c.p.minimo)}).</p>`:''}`}
function calcRes(){const c=F.calc,g=k=>num(c[k]);const o=[];
 {const a=g('c_conc'),b=g('c_vol');const r=a*b/1000;o.push(a>0&&b>0?`<b>${nfx(R(r,3),3)} g</b><span class="formula">${nfx(a,3)} g/L × ${nfx(b/1000,4)} L${r<1?' = '+nfx(R(r*1000,1),1)+' mg':''}</span>`:'<span class="muted">Ingresa concentración y volumen</span>')}
 {const v=g('u_vol'),u=g('u_vu'),m=0;const per=u*(1+m/100);o.push(v>0&&u>0?`<b>${nf(Math.floor(v/per+1e-9))} unidades</b><span class="formula">${nfx(v,2)} ÷ ${nfx(u,2)} = ${nfx(v/per,2)} · sobran ${nfx(R(v-Math.floor(v/per+1e-9)*per,2),2)} mL</span>`:'<span class="muted">Ingresa volumen y mL por unidad</span>')}
 {const k=['d_c1','d_v1','d_c2','d_v2'],vals=k.map(g),empty=vals.map(x=>!Number.isFinite(x));let s;
  if(empty.filter(Boolean).length!==1)s='<span class="muted">Completa tres valores y deja uno vacío</span>';else{const[c1,v1,c2,v2]=vals;const i=empty.indexOf(true);let r,l;
   if(i===0){r=c2*v2/v1;l='C₁'}if(i===1){r=c2*v2/c1;l='V₁'}if(i===2){r=c1*v1/v2;l='C₂'}if(i===3){r=c1*v1/c2;l='V₂'}
   if(!Number.isFinite(r)||r<=0)s='<span class="muted">Revisa los valores (no pueden ser cero)</span>';else{s=`<b>${l} = ${nfx(R(r,4),4)}</b>`;if(i===1){const vv2=v2;s+=`<span class="formula">Toma ${nfx(R(r,3),3)} de la solución madre y completa con ${nfx(R(vv2-r,3),3)} de diluyente hasta ${nfx(vv2,3)}.</span>`}if(i===1&&r>v2)s='<span class="alert bad" style="display:block">La concentración final es mayor que la inicial: no es posible diluir.</span>'}}o.push(s)}
 {const gr=g('r_g'),cc=g('r_conc'),vu=g('r_vu');o.push(gr>0&&cc>0?`<b>${nfx(R(gr/cc,3),3)} L</b><span class="formula">${nfx(gr,2)} g ÷ ${nfx(cc,3)} g/L${vu>0?` → ${nf(Math.floor(gr/cc*1000/vu+1e-9))} unidades de ${nfx(vu,2)} mL`:''}</span>`:'<span class="muted">Ingresa gramos y concentración</span>')}
 o.forEach((h,i)=>{const el=$('#cr'+(i+1));if(el)el.innerHTML=h})}
function preview(){const pf=S.perfil;const ps=prods();
 return`<div class="paper"><div class="ph"><img src="${esc(S.logo||DEFLOGO)}" alt=""><div><b style="font:700 20px Outfit">Informe de stock</b><div style="font-size:13px;opacity:.9">${esc(pf.empresa)} · ${new Date().toLocaleDateString('es-CL',{day:'2-digit',month:'long',year:'numeric'})} · Responsable: ${esc(pf.nombre)}</div></div></div>
 <div class="pb scroll">${ps.length?`<table><thead><tr><th>Producto</th><th>Formato</th><th class="n">Stock</th><th class="n">Mínimo</th><th>Estado</th><th>Próx. vence</th></tr></thead><tbody>${filasStock().map(x=>`<tr><td>${esc(x.p.nombre)}</td><td>${esc(x.f)} ${nfx(x.vol,1)} mL</td><td class="n"><b>${nf(x.s)}</b></td><td class="n">${x.min===null?'—':nf(x.min)}</td><td><span class="chip ${x.e[0]}">${x.e[1]}</span></td><td>${fdate(x.v)}</td></tr>`).join('')}</tbody></table>`:'<p>Sin productos.</p>'}</div></div>`}

/* ========== gráfico ========== */
function drawChart(){const box=$('#chart');if(!box)return;const s=box.querySelector('svg');const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;
 const d=months6(),vals=d.map(x=>chartMode==='v'?x.ventas:x.prod);let mx=Math.max(...vals,1);const pw=10**Math.floor(Math.log10(mx));mx=Math.ceil(mx/pw)*pw;
 const narrow=W<520,L=narrow?6:58,B=30,T=22,Rr=8,iw=W-L-Rr,ih=H-T-B,slot=iw/6,bw=Math.min(54,slot*.58);
 const lab=v=>chartMode==='v'?'$'+short(v):short(v);let g='';
 if(!narrow)for(let i=0;i<=4;i++){const y=T+ih-ih*i/4;g+=`<line x1="${L}" x2="${W-Rr}" y1="${y}" y2="${y}" stroke="currentColor" stroke-opacity=".12"/><text x="${L-8}" y="${y+4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".6">${esc(lab(mx*i/4))}</text>`}
 d.forEach((x,i)=>{const v=vals[i],h=ih*v/mx,cx=L+slot*i+slot/2,y=T+ih-h;const last=i===5;
  g+=`<rect x="${cx-bw/2}" y="${y}" width="${bw}" height="${Math.max(h,1)}" rx="6" style="fill:${last?'var(--rose)':'var(--teal)'}"/>`;
  if(v>0)g+=`<text x="${cx}" y="${y-6}" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">${esc(lab(v))}</text>`;
  g+=`<text x="${cx}" y="${H-10}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".7">${esc(x.lab)}</text>`});
 s.innerHTML=g}

/* ========== modales ========== */
let MOK=null;
function modal(title,body,actions){$('#modal').innerHTML=`<div class="mbox" role="dialog" aria-modal="true"><div class="mh"><h2>${title}</h2><button class="icb" data-act="mclose" aria-label="Cerrar">×</button></div><div class="mb">${body}</div><div class="mf">${actions}</div></div>`;$('#modal').hidden=false;const f=$('#modal input,#modal select');if(f)f.focus()}
function closeModal(){if(RAIN.on)RAIN.stop();$('#modal').hidden=true;$('#modal').innerHTML='';MOK=null}
function confirmBox(title,html,ok,fn){modal(esc(title),html,`<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="mok">${esc(ok)}</button>`);MOK=fn}
const CATS=['Agares','Caldos','Aguas peptonadas'];
const catOf=p=>CATS.includes(p.categoria)?p.categoria:/pepton/i.test(p.nombre||'')?'Aguas peptonadas':/caldo/i.test(p.nombre||'')?'Caldos':'Agares';
const FORMS=['Placa','Tubo','Frasco de conserva','Botella de vidrio','Bolsa doypack','Vial'];
function recRow(r={}){return`<div class="rec"><select class="r-ins" aria-label="Insumo">${opt('','Insumo…',r.insumoId)}${insums().map(x=>opt(x.id,`${iname(x)} (${x.unidad})`,r.insumoId)).join('')}</select><input class="r-cant" inputmode="decimal" placeholder="Cantidad" value="${esc(r.cant??'')}" aria-label="Cantidad"><select class="r-base" aria-label="Base">${opt('g/L','g por litro',r.base)}${opt('mL/L','mL por litro',r.base)}${opt('u','por unidad',r.base)}</select><button type="button" class="icb" data-act="rec-del" aria-label="Quitar">×</button></div>`}
function openProd(id){const p=id?P(id):{nombre:'',codigo:'',categoria:'Agares',formato:'Placa',volUnidad:20,minimo:20,precio:'',vidaMeses:1,color:'#e0457b',receta:[],notas:''};if(!p)return;
 modal(id?'Editar producto':'Nuevo producto',`<form id="pf"><div class="fgrid">
 ${fld('Nombre',`<input name="nombre" required value="${esc(p.nombre)}" placeholder="Agar Sangre">`)}${fld('Código de lote',`<input name="codigo" maxlength="5" value="${esc(p.codigo)}" placeholder="AS">`)}
 ${fld('Categoría',`<select name="categoria">${CATS.map(c=>opt(c,c,catOf(p))).join('')}</select>`)}${fld('Formato',`<select name="formato">${(FORMS.includes(p.formato)?FORMS:FORMS.concat(p.formato)).map(c=>opt(c,c,p.formato)).join('')}</select>`)}
 ${fld('mL por unidad',`<input name="volUnidad" inputmode="decimal" value="${esc(p.volUnidad)}">`)}${fld('Stock mínimo',`<input name="minimo" inputmode="decimal" value="${esc(p.minimo)}">`)}
 ${fld('Vida útil (meses)',`<input name="vidaMeses" inputmode="decimal" value="${esc(vidaMes(p))}">`)}
 </div><div class="gbox"><p class="envh gm">Color del medio</p>${gama(p.color,'col-pick')}${tono(p.color,0,p.formato||'Placa')}<label class="gotro"><input type="color" name="color" value="${color(p.color)}"><span>Otro color</span></label></div>
 <h3 style="margin:18px 0 4px">Receta</h3><p class="small muted" style="margin:0 0 10px">Según la etiqueta del fabricante. Ej: Mueller Hinton 38 g/L · sangre de cordero 50 mL/L (5%) · placa Petri 1 por unidad.</p>
 <div id="recRows">${(p.receta||[]).map(recRow).join('')||recRow()}</div><button type="button" class="btn sm ghost" data-act="rec-add">${ic('plus')} Agregar insumo</button>
 ${S.insumos.length?'':'<p class="alert warn">Primero crea tus insumos en Inventario para poder armar la receta.</p>'}
 ${fld('Notas',`<textarea name="notas">${esc(p.notas)}</textarea>`)}</form>`,
 `${id?`<button class="btn danger" data-act="prod-del" data-id="${esc(id)}">Eliminar</button>`:''}<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="prod-save" data-id="${esc(id||'')}">Guardar</button>`)}
function saveProd(id){const f=$('#pf');const d=Object.fromEntries(new FormData(f));if(!d.nombre.trim()){toast('Escribe el nombre','bad');return}
 const receta=[...f.querySelectorAll('.rec')].map(r=>({insumoId:r.querySelector('.r-ins').value,cant:num(r.querySelector('.r-cant').value),base:r.querySelector('.r-base').value})).filter(r=>r.insumoId&&r.cant>0);
 const old=id?P(id):{};const o={...old,id:id||uid(),nombre:d.nombre.trim(),codigo:(d.codigo||d.nombre.split(/\s+/).map(w=>w[0]).join('').slice(0,3)).toUpperCase(),categoria:d.categoria,formato:d.formato,volUnidad:num(d.volUnidad)||0,minimo:num(d.minimo)||0,precio:num(d.precio)||0,vidaMeses:num(d.vidaMeses)>0?num(d.vidaMeses):1,vidaUtil:null,color:color(d.color),receta,notas:d.notas||''};
 Store.put('productos',o);closeModal();toast('Producto guardado');render()}
const lotForm=(r,varios)=>`<div class="lf1" data-mov="${esc(r.mov||'')}"><div class="fgrid">${fld('Fecha de vencimiento',`<input type="date" class="l-v" value="${esc(r.vence||'')}">`)}${fld('Lote',`<input class="l-l" autocomplete="off" value="${esc(r.lote||'')}">`)}${fld('Fecha de recepción',`<input type="date" class="l-r" value="${esc(r.recep||'')}">`)}${fld('Notas',`<textarea class="l-n" rows="2" placeholder="Opcional">${esc(r.nota||'')}</textarea>`)}</div>${varios?'<button type="button" class="btn sm ghost" data-act="lot-quitar">Quitar este lote (se terminó)</button>':''}</div>`;
const uniSub=s=>s==='Medios'?'g':s==='Suplementos'?'mL':'unid';
function openIns(id){const x=id?I(id):{nombre:'',tipo:F.ins.sub,unidad:uniSub(F.ins.sub),cantidad:'',minimo:'',costo:'',proveedor:'',recs:[{recep:today()}]};if(!x)return;const s=subOf(x),rs=recsOf(x);
 modal(id?'Editar '+esc(x.nombre):'Agregar al inventario',`<form id="if"><div class="fgrid">${fld('Subcategoría',`<select name="tipo">${SUBS.map(c=>opt(c,c,s)).join('')}</select>`,'full')}
 ${fld('Nombre',`<input name="nombre" autocomplete="off" value="${esc(x.nombre)}" placeholder="${{Medios:'Ej: Agar Mueller Hinton',Suplementos:'Ej: Sangre de cordero','Empaque primario':'Ej: Placas Petri 90 mm','Empaque secundario':'Ej: Cajas de cartón',Consumibles:'Ej: Guantes de nitrilo'}[s]}">`)}
 ${id?'':fld('Cantidad',`<input name="cantidad" inputmode="decimal" placeholder="Ej: 500">`)}
 ${fld('Unidad',`<select name="unidad">${opt('g','gramos (g)',x.unidad)}${opt('mL','mililitros (mL)',x.unidad)}${opt('unid','unidades',x.unidad)}</select>`)}
 ${fld('Marca (opcional)',`<input name="marca" list="dl-marcas" autocomplete="off" value="${esc(x.marca||'')}" placeholder="Ej: Merck"><datalist id="dl-marcas">${marcas().map(m=>`<option value="${esc(m)}">`).join('')}</datalist>`)}</div>
 ${id?`<p class="small muted" style="margin-bottom:12px">Tienes ${nfx(Number(x.cantidad||0),2)} ${esc(x.unidad)}. Para cambiar la cantidad usa «Ingreso» o «Ajustar».</p>`:''}
 ${(rs.length?rs:[{}]).map(r=>lotForm(r,rs.length>1)).join('')}
 <details class="amas"><summary>Más datos (opcional)</summary><div class="fgrid">${fld('Stock mínimo para avisar',`<input name="minimo" inputmode="decimal" value="${esc(x.minimo||'')}">`)}
 ${fld('Presentación (envase)',`<input name="envase" list="dl-env" autocomplete="off" value="${esc(x.envase||'')}" placeholder="Ej: Frasco, Bolsa, Caja"><datalist id="dl-env">${['Frasco','Bolsa','Caja','Botella','Sobre','Pack'].map(v=>`<option value="${v}">`).join('')}</datalist>`)}${fld('Contenido de cada envase',`<input name="contenido" inputmode="decimal" value="${esc(x.contenido||'')}" placeholder="Ej: 1000 (en g, mL o unidades)">`)}
 ${fld('Proveedor',`<input name="proveedor" value="${esc(x.proveedor||'')}">`)}${fld('Costo $ por g, mL o unidad',`<input name="costo" inputmode="decimal" value="${esc(x.costo||'')}">`)}</div></details></form>`,
 `${id?`<button class="btn danger" data-act="ins-del" data-id="${esc(id)}">Eliminar</button>`:''}<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="ins-save" data-id="${esc(id||'')}">Guardar</button>`)}
async function saveIns(id){const d=Object.fromEntries(new FormData($('#if')));if(!d.nombre.trim()){toast('Escribe el nombre','bad');return}const old=id?I(id):{},q=id?Number(old.cantidad||0):num(d.cantidad)||0;if(q<0&&!id){toast('La cantidad no puede ser negativa','bad');return}
 const mid=!id&&q>0?uid():'',rs=[...document.querySelectorAll('#if .lf1')].map(b=>{const v=c=>b.querySelector(c).value.trim(),r={lote:v('.l-l'),vence:v('.l-v'),recep:v('.l-r'),nota:v('.l-n')},m=b.dataset.mov||mid;if(m)r.mov=m;return r});
 const o=conRecs({...old,id:id||uid(),nombre:d.nombre.trim(),marca:(d.marca||'').trim(),envase:(d.envase||'').trim(),contenido:num(d.contenido)||0,tipo:d.tipo,unidad:d.unidad,cantidad:q,minimo:num(d.minimo)||0,costo:num(d.costo)||0,proveedor:d.proveedor||''},rs);
 F.ins.sub=d.tipo;F.ins.q='';closeModal();await Store.put('insumos',o);
 if(mid)await Store.put('movs',{id:mid,tipo:'compra',fecha:(rs[0]&&rs[0].recep||today())+'T'+nowTime(),insumoId:o.id,insumo:o.nombre,unidad:o.unidad,cantidad:q,delta:q,monto:0,detalle:['Primer ingreso',rs[0]&&rs[0].lote&&'lote '+rs[0].lote].filter(Boolean).join(' · '),usuario:S.perfil.nombre});
 toast('Guardado en '+d.tipo);render()}
function openIngreso(id){const x=I(id);if(!x)return;const ce=Number(x.contenido)>0;modal('Ingreso de '+esc(x.nombre),`<form id="gf"><div class="fgrid">${ce?fld(esc(x.envase||'Envases')+' que ingresan (cada uno trae '+nf(x.contenido)+' '+esc(x.unidad)+')','<input name="env" inputmode="decimal" autofocus placeholder="Ej: 2">'):''}${fld((ce?'O la cantidad total':'Cantidad')+' ('+esc(x.unidad==='unid'?'unidades':x.unidad)+')','<input name="cant" inputmode="decimal" placeholder="Ej: 500">')}${fld('Fecha de vencimiento','<input type="date" name="vence">')}${fld('Lote','<input name="lote" autocomplete="off">')}${fld('Fecha de recepción',`<input type="date" name="fecha" value="${today()}">`)}${fld('Notas','<textarea name="nota" rows="2" placeholder="Opcional"></textarea>')}</div><details class="amas"><summary>Más datos (opcional)</summary><div class="fgrid">${fld('Proveedor',`<input name="proveedor" value="${esc(x.proveedor||'')}">`)}${fld('Costo total $','<input name="total" inputmode="decimal">')}</div></details></form>`,`<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="ins-in-save" data-id="${esc(id)}">Registrar ingreso</button>`)}
async function saveIngreso(id){const x=I(id),d=Object.fromEntries(new FormData($('#gf')));const env=num(d.env),q=env>0&&Number(x.contenido)>0?R(env*Number(x.contenido),3):num(d.cant),t=num(d.total);if(!(q>0)){toast('Ingresa la cantidad','bad');return}
 const mid=uid(),o={...sumaRec(x,{lote:(d.lote||'').trim(),vence:d.vence||'',recep:d.fecha||today(),nota:(d.nota||'').trim(),mov:mid}),cantidad:R(Number(x.cantidad||0)+q,3),proveedor:d.proveedor||x.proveedor||''};if(t>0)o.costo=R(t/q,4);
 closeModal();await Store.put('insumos',o);await Store.put('movs',{id:mid,tipo:'compra',fecha:(d.fecha||today())+'T'+nowTime(),insumoId:id,insumo:x.nombre,unidad:x.unidad,cantidad:q,delta:q,monto:t>0?t:0,detalle:[env>0&&Number(x.contenido)>0&&`${nf(env)} ${(x.envase||'envase').toLowerCase()}${env===1?'':'s'}`,d.proveedor,d.lote&&'lote '+d.lote,d.nota].filter(Boolean).join(' · '),usuario:S.perfil.nombre});toast('Ingreso registrado');render()}
function openLoteEdit(id){const l=S.lotes.find(x=>x.id===id);if(!l)return;const p=P(l.productoId),sal=R(Number(l.cantidad)-Number(l.restante),2);
 modal('Editar lote '+esc(l.codigo),`<form id="lf"><p>${esc(p?p.nombre:'')} · elaborado el ${fdate(l.fecha)}.${sal>0?` Ya salieron <b>${nf(sal)}</b> unidades (despachos o descartes), así que no puedes poner menos que eso.`:''}</p><div class="fgrid">${fld('Cantidad elaborada',`<input name="q" inputmode="decimal" value="${esc(l.cantidad)}">`)}${fld('Fecha de vencimiento',`<input type="date" name="vence" value="${esc(l.vence||'')}">`)}</div><p class="small muted">Si cambias la cantidad, los insumos que se descontaron se corrigen en la misma proporción.</p></form>`,
 `<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="lote-save" data-id="${esc(id)}">Guardar cambios</button>`)}
async function applyLoteEdit(id,q,vence,forzar){const l=S.lotes.find(x=>x.id===id);if(!l)return;const old=Number(l.cantidad),sal=R(old-Number(l.restante),2);
 if(!(q>0)){toast('Ingresa la cantidad','bad');return}
 if(q<sal){toast(`Ya salieron ${nf(sal)} unidades de este lote; no puede quedar en menos.`,'bad');return}
 const m=S.movs.find(x=>x.tipo==='elaboracion'&&x.loteId===id&&!x.anulado),r=q/old;
 const nuevo=m?(m.consumo||[]).map(c=>({...c,cant:R(Number(c.cant)*r,3)})):[];
 const falta=m?nuevo.filter((c,i)=>{const ins=I(c.insumoId),dif=c.cant-Number(m.consumo[i].cant);return ins&&dif>0&&Number(ins.cantidad)-dif<0}):[];
 if(falta.length&&!forzar){confirmBox('Falta insumo',`<p>No alcanza el stock de: <b>${falta.map(c=>esc(c.nombre)).join(', ')}</b>. Si guardas igual, quedará negativo.</p>`,'Guardar igual',()=>applyLoteEdit(id,q,vence,true));return}
 if(m){for(let i=0;i<nuevo.length;i++){const ins=I(nuevo[i].insumoId),dif=R(nuevo[i].cant-Number(m.consumo[i].cant),3);if(ins&&dif)await Store.put('insumos',{...ins,cantidad:R(Number(ins.cantidad||0)-dif,3)})}
  await Store.put('movs',{...m,cantidad:q,volumen:R(Number(m.volumen||0)*r,3),costo:R(Number(m.costo||0)*r,0),consumo:nuevo,detalle:[m.detalle,q!==old?`cantidad corregida de ${nf(old)} a ${nf(q)}`:''].filter(Boolean).join(' · ')})}
 await Store.put('lotes',{...l,cantidad:q,restante:R(Number(l.restante)+(q-old),2),vence:vence||l.vence});
 closeModal();toast('Lote actualizado');render()}
const clientes=()=>{const cnt={};S.movs.forEach(m=>{const c=(m.cliente||'').trim();if(c&&!m.anulado)cnt[norm(c)]=(cnt[norm(c)]||0)+1});const base=(Store.mode==='nube'&&Array.isArray(S.labcfg.clientes))?S.labcfg.clientes:Array.isArray(S.perfil.clientes)?S.perfil.clientes:[...new Set(S.movs.map(m=>(m.cliente||'').trim()).filter(Boolean))];
 return base.slice().sort((a,b)=>(cnt[norm(b)]||0)-(cnt[norm(a)]||0)||a.localeCompare(b))};
async function saveClientes(arr){if(Store.mode==='nube'&&Store.lab)return Store.cfg('lab',{...S.labcfg,clientes:arr});await Store.cfg('perfil',{...S.perfil,clientes:arr})}
async function addCliente(n){n=(n||'').trim();if(!n)return false;const l=clientes();if(l.some(x=>norm(x)===norm(n)))return false;await saveClientes([...l,n]);return true}
/* despacho: se escribe la cantidad que sale de cada lote */
const volL=l=>Number(l.vol||(P(l.productoId)||{}).volUnidad||0);
function loteFila(l,p,solo){const d=daysTo(l.vence),r=Number(l.restante),f=fmtL(l);
 return`<label class="lt"><span class="lt-i">${envase(f,p.color,.5)}</span><span class="lt-t"><b>Lote ${esc(l.codigo)}</b><small>${esc(f)}${volL(l)?' · <b>'+esc(ml(volL(l)))+'</b>':''}</small><small class="${d<0?'bad':d<=7?'warn':''}">${l.vence?(d<0?'Vencido el ':'Vence ')+fdate(l.vence):'Sin vencimiento'}</small><small>Hay <b>${nf(r)}</b> ${esc(plural(f,r))}</small></span><input class="lq" data-l="${esc(l.id)}" inputmode="numeric" autocomplete="off" placeholder="0" aria-label="Cantidad del lote ${esc(l.codigo)}"${solo?' autofocus':''}></label>`}
function leeLotes(){const plan=[];let mal='',tot=0;document.querySelectorAll('#df .lq').forEach(i=>{const l=S.lotes.find(x=>x.id===i.dataset.l),t=i.value.trim(),q=t?num(t):0,no=!l||!(q>=0)||q>Number(l.restante);i.classList.toggle('no',!!t&&no);if(!t||q===0)return;if(no){mal=mal||(l?(q>Number(l.restante)?`El lote ${l.codigo} solo tiene ${nf(l.restante)}`:`Revisa la cantidad del lote ${l.codigo}`):'Un lote ya no está disponible');return}tot=R(tot+q);plan.push({l,q})});return{plan,mal,tot}}
function despTotal(){const o=$('#dft');if(!o)return;const r=leeLotes();o.className=r.mal?'bad':'';o.textContent=r.mal||('Total a despachar: '+nf(r.tot))}
function openDesp(id){const p=P(id);if(!p)return;const ls=lotesDe(id);
 if(!ls.length){modal('Despachar '+esc(nomV(p)),'<p>No hay lotes con stock de este producto.</p>','<button class="btn ghost" data-act="mclose">Cerrar</button>');return}
 modal('Despachar '+esc(nomV(p)),`<form id="df" data-p="${esc(id)}"><p class="envh" style="margin:0 0 8px">Escribe cuánto sale de cada lote</p><div class="lts">${ls.map(l=>loteFila(l,p,ls.length===1)).join('')}</div><p class="ltot"><b id="dft" aria-live="polite">Total a despachar: 0</b></p><div class="fgrid"><div class="fx" style="grid-column:1/-1"><span>Cliente</span><input name="cliente" autocomplete="off" placeholder="Toca uno frecuente o escribe uno nuevo">${clientes().length?`<div class="chips" style="margin-top:8px;flex-basis:auto">${clientes().map(c=>`<button type="button" data-act="cli-pick" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:'<p class="small muted" style="margin:6px 0 0">Los clientes que uses se guardan solos como frecuentes.</p>'}</div>${fld('Fecha',`<input type="date" name="fecha" value="${today()}">`)}${fld('Nota',`<input name="nota" placeholder="Opcional (guía, orden, etc.)">`)}</div></form>`,
 `<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn ghost" data-act="desp-res" data-id="${esc(id)}">Reservar para despacho</button><button class="btn" data-act="desp-save" data-id="${esc(id)}">Despachar ahora</button>`)}
async function doDespLotes(id,f,res){const p=P(id);if(!p)return false;const r=leeLotes();if(r.mal){toast(r.mal,'bad');speakIf(r.mal);return false}if(!r.plan.length){toast('Escribe la cantidad en al menos un lote','bad');return false}
 const cli=(f.cliente||'').trim();if(!cli){toast('Escribe el cliente','bad');return false}
 /* un movimiento por envase y volumen, para que historial, guía y anulación queden exactos */
 const g=new Map();r.plan.forEach(x=>{const k=envK(fmtL(x.l))+'|'+volL(x.l);if(!g.has(k))g.set(k,[]);g.get(k).push(x)});
 for(const x of r.plan)await Store.put('lotes',{...x.l,restante:R(Number(x.l.restante)-x.q,2)});
 await addCliente(cli);const cuando=(f.fecha||today())+'T'+nowTime();
 for(const xs of g.values())await Store.put('movs',{id:uid(),tipo:res?'reserva':'despacho',...(res?{estado:'reservado'}:{}),fecha:cuando,productoId:p.id,producto:p.nombre,formato:fmtL(xs[0].l),cantidad:R(xs.reduce((s,x)=>s+x.q,0),2),cliente:cli,lotes:xs.map(x=>({loteId:x.l.id,cod:x.l.codigo,vence:x.l.vence,cant:R(x.q,2)})),detalle:f.nota||'',usuario:S.perfil.nombre});
 const t=nf(r.tot)+' '+(r.tot===1?'unidad':'unidades');toast(res?`Reservado: ${t} para ${cli}`:`Despachado: ${t} a ${cli}`);speakIf(`${res?'Pedido reservado':'Despacho registrado'}. Queda de ${p.nombre}: ${desg(p)}.`);return true}
let enviando=false;
function despGo(id,res){if(enviando)return;enviando=true;const d=Object.fromEntries(new FormData($('#df')));doDespLotes(id,d,res).then(ok=>{if(ok){closeModal();render()}}).finally(()=>{enviando=false})}
async function doDesp(f,res){const p=P(f.pid);if(!p){toast('Elige un producto','bad');return false}const q=num(f.q);if(!(q>0)){toast('Ingresa la cantidad a despachar','bad');return false}
 if(!(f.cliente||'').trim()){toast('Escribe el cliente','bad');return false}
 const env=f.env||p.formato,disp=stockF(p.id,env);if(q>disp){toast(`Solo hay ${nf(disp)} ${plural(env,disp)} de ${p.nombre}`,'bad');speakIf(`No alcanza. Solo hay ${nf(disp)} de ${p.nombre}.`);return false}
 const{plan}=planFIFO(p.id,q,env);for(const x of plan){const l=S.lotes.find(y=>y.id===x.loteId);await Store.put('lotes',{...l,restante:R(Number(l.restante)-x.cant,2)})}
 await addCliente(f.cliente);
 await Store.put('movs',{id:uid(),tipo:res?'reserva':'despacho',...(res?{estado:'reservado'}:{}),fecha:(f.fecha||today())+'T'+nowTime(),productoId:p.id,producto:p.nombre,formato:env,cantidad:q,cliente:f.cliente.trim(),lotes:plan,detalle:f.nota||'',usuario:S.perfil.nombre});
 toast(res?`Reservado: ${nf(q)} ${plural(env,q)} para ${f.cliente.trim()}`:`Despachado: ${nf(q)} ${plural(env,q)} a ${f.cliente.trim()}`);
 speakIf(`${res?'Pedido reservado':'Despacho registrado'}. Quedan ${nf(stockF(p.id,env))} ${plural(env,stockF(p.id,env))} de ${p.nombre}.`);return true}
function openAdj(kind,id){const isP=kind==='p';const x=isP?P(id):I(id);if(!x)return;const actual=isP?stockF(id):Number(x.cantidad||0);
 modal('Ajustar '+esc(isP?nomV(x):x.nombre),`<form id="af"><p>Stock actual: <b>${nfx(actual,2)} ${esc(isP?plural(x.formato,actual):x.unidad)}</b></p><div class="fgrid">${fld('Nuevo stock contado',`<input name="nuevo" inputmode="decimal" value="${actual}">`)}${fld('Motivo',`<select name="motivo">${['Conteo físico','Rotura o contaminación','Uso interno','Control de calidad','Otro'].map(m=>opt(m,m,'')).join('')}</select>`)}</div></form>`,`<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="adj-save" data-kind="${kind}" data-id="${esc(id)}">Guardar ajuste</button>`)}
async function saveAdj(kind,id){const d=Object.fromEntries(new FormData($('#af')));const nv=num(d.nuevo);if(!(nv>=0)){toast('Cantidad no válida','bad');return}closeModal();
 if(kind==='i'){const x=I(id);const delta=R(nv-Number(x.cantidad||0),3);if(!delta)return;await Store.put('insumos',{...x,cantidad:R(nv,3)});await Store.put('movs',{id:uid(),tipo:'ajuste',fecha:today()+'T'+nowTime(),insumoId:id,insumo:x.nombre,unidad:x.unidad,cantidad:delta,delta,detalle:d.motivo,usuario:S.perfil.nombre})}
 else{const p=P(id),act=stockF(id),delta=R(nv-act,2);if(!delta)return;
  if(delta>0){const l={id:uid(),productoId:id,codigo:'AJ-'+codLote(p,today()),fecha:today(),vence:addMonths(today(),vidaMes(p)),cantidad:delta,restante:delta,costoUnit:0};await Store.put('lotes',l);await Store.put('movs',{id:uid(),tipo:'ajuste',fecha:today()+'T'+nowTime(),productoId:id,producto:p.nombre,cantidad:delta,loteId:l.id,loteCod:l.codigo,detalle:d.motivo,usuario:S.perfil.nombre})}
  else{const{plan}=planFIFO(id,-delta,p.formato);for(const x of plan){const l=S.lotes.find(y=>y.id===x.loteId);await Store.put('lotes',{...l,restante:R(Number(l.restante)-x.cant,2)})}await Store.put('movs',{id:uid(),tipo:'ajuste',fecha:today()+'T'+nowTime(),productoId:id,producto:p.nombre,cantidad:delta,lotes:plan,detalle:d.motivo,usuario:S.perfil.nombre})}}
 toast('Ajuste guardado');render()}
function merma(lid){const l=S.lotes.find(x=>x.id===lid);if(!l)return;const p=P(l.productoId);
 confirmBox('Descartar lote',`<p>Se descartarán <b>${nf(l.restante)}</b> unidades del lote <b>${esc(l.codigo)}</b> (${esc(p?p.nombre:'')}). Quedará registrado como descarte en el historial.</p>`,'Descartar',async()=>{const c=Number(l.restante);await Store.put('lotes',{...l,restante:0});await Store.put('movs',{id:uid(),tipo:'merma',fecha:today()+'T'+nowTime(),productoId:l.productoId,producto:p?p.nombre:'',cantidad:c,lotes:[{loteId:l.id,cod:l.codigo,cant:c}],detalle:daysTo(l.vence)<0?'Lote vencido':'Descarte',usuario:S.perfil.nombre});toast('Lote descartado');render()})}

/* ========== catálogo base ========== */
async function seed(){
 const ins=[['col','Agar Columbia base (polvo)','Medio deshidratado','g'],['san','Sangre de cordero desfibrinada','Suplemento','mL'],['mac','Agar MacConkey (polvo)','Medio deshidratado','g'],['mh','Agar Mueller Hinton (polvo)','Medio deshidratado','g'],['sab','Agar Sabouraud dextrosa (polvo)','Medio deshidratado','g'],['cled','Agar CLED (polvo)','Medio deshidratado','g'],['tio','Caldo tioglicolato (polvo)','Medio deshidratado','g'],['bhi','Caldo BHI (polvo)','Medio deshidratado','g'],['pla','Placas Petri 90 mm','Material','unid'],['tub','Tubos con tapa 16×125','Material','unid'],['pep','Agua peptonada tamponada (polvo)','Medio deshidratado','g']];
 const ids={};const exist=n=>S.insumos.find(x=>norm(x.nombre)===norm(n));
 for(const[k,n,t,u]of ins){const e=exist(n);if(e){ids[k]=e.id;continue}const id=uid();ids[k]=id;await Store.put('insumos',{id,nombre:n,tipo:t,unidad:u,cantidad:0,minimo:u==='unid'?100:u==='mL'?200:250,costo:0,proveedor:'',lote:'',vence:''})}
 const pr=[['Agar Sangre','AS','Agares','Placa',20,'#b3172f',30,[['col',39,'g/L'],['san',50,'mL/L'],['pla',1,'u']]],['Agar MacConkey','MC','Agares','Placa',20,'#d8467f',30,[['mac',50,'g/L'],['pla',1,'u']]],['Agar Mueller Hinton','MH','Agares','Placa',25,'#e2b35c',30,[['mh',38,'g/L'],['pla',1,'u']]],['Agar Sabouraud','SAB','Agares','Placa',20,'#e9cf8a',45,[['sab',65,'g/L'],['pla',1,'u']]],['Agar CLED','CL','Agares','Placa',20,'#5aa9a0',30,[['cled',36.2,'g/L'],['pla',1,'u']]],['Caldo Tioglicolato','TIO','Caldos','Tubo',10,'#f0d9a0',60,[['tio',29.8,'g/L'],['tub',1,'u']]],['Caldo BHI','BHI','Caldos','Tubo',5,'#d9a94e',60,[['bhi',37,'g/L'],['tub',1,'u']]],['Agua Peptonada','AP','Aguas peptonadas','Tubo',9,'#d9c99a',60,[['pep',20,'g/L'],['tub',1,'u']]]];
 let n=0;for(const[nom,cod,cat,fo,vol,col,vida,rec]of pr){if(S.productos.find(p=>norm(p.nombre)===norm(nom)))continue;n++;await Store.put('productos',{id:uid(),nombre:nom,codigo:cod,categoria:cat,formato:fo,volUnidad:vol,minimo:fo==='Placa'?30:20,precio:0,vidaMeses:Math.max(1,Math.round(vida/30)),color:col,receta:rec.map(([k,c,b])=>({insumoId:ids[k],cant:c,base:b})),notas:'Concentración típica de etiqueta: confirma con la de tu marca.'})}
 toast(n?`Catálogo cargado: ${n} productos. Revisa concentraciones, precios y stock de insumos.`:'El catálogo base ya estaba cargado');render()}

/* ========== voz: hablar ========== */
function spkUI(on){const b=$('#spk');b.hidden=!on;b.innerHTML=ic('stop')}
function webSpeak(t){try{const ss=window.speechSynthesis;if(!ss){toast('El audio no está disponible en este dispositivo','bad');return}ss.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='es-CL';const v=ss.getVoices().find(v=>/^es[-_](CL|419|US|MX)/i.test(v.lang))||ss.getVoices().find(v=>/^es/i.test(v.lang));if(v)u.voice=v;u.rate=Number(S.perfil.vel)||1;u.onend=()=>spkUI(false);spkUI(true);ss.speak(u)}catch(e){toast('El audio no está disponible','bad')}}
function speak(t){if(TTS){TTS.speak(t.slice(0,1990),{voice:S.perfil.voz||'airy',rate:Number(S.perfil.vel)||1}).catch(e=>{if(e&&e.code==='busy')toast('Termina el dictado para escuchar');else if(e&&e.code!=='viewer_stopped'&&e.code!=='interrupted')webSpeak(t)});return}webSpeak(t)}
let voiceActive=false;function speakIf(t){if(voiceActive)speak(t)}
function stopVoice(){try{if(TTS)TTS.stop()}catch(e){}try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}spkUI(false)}
function txtResumen(){const al=alertas(),m=months6()[5];const u=prods().reduce((s,p)=>s+stockDe(p.id),0);
 return`Hola ${S.perfil.nombre}. Tienes ${nf(u)} unidades en stock, en ${S.productos.length} productos. Este mes elaboraste ${nf(m.prod)} unidades. ${al.length?`Tienes ${al.length} avisos. ${al.slice(0,4).map(a=>a.voz).join('. ')}.`:'No hay avisos pendientes.'}`}
function txtStock(){const ps=prods();return ps.length?'Stock actual. '+ps.map(p=>{const s=stockDe(p.id);return`${p.nombre}: ${desg(p)}`}).join('. ')+'.':'Aún no hay productos registrados.'}
function txtProd(p){const s=stockDe(p.id),pv=proxVence(p.id);return`De ${p.nombre} quedan ${desg(p)}${Number(p.minimo)&&stockF(p.id)<Number(p.minimo)?`, bajo el mínimo de ${nf(p.minimo)}`:''}.${pv?` El próximo lote vence el ${fdate(pv)}.`:''}`}
function txtElab(){const c=calcElab(F.elab);if(!c||c.err)return'Elige un producto e ingresa las unidades para escuchar la receta.';return`Para ${nf(c.n)} ${plural(c.env||c.p.formato,c.n)} de ${c.p.nombre} necesitas ${nfx(c.Vml,1)} mililitros en total. `+c.items.map(x=>`${x.ins?x.ins.nombre:'insumo'}: ${x.unidad==='unid'?nf(x.q)+' unidades':nfx(x.q,2)+(x.unidad==='g'?' gramos':' mililitros')}`).join('. ')+`. Agua destilada: ${nfx(c.agua,0)} mililitros.`}

/* ========== voz: dictado y comandos ========== */
let vListening=false;
function vUI(){const m=$('#vmic');if(!m)return;m.hidden=!DICT;m.innerHTML=ic(vListening?'stop':'mic')+(vListening?' Detener':' Hablar');$('#vwave').hidden=!vListening;
 $('#vhint').textContent=DICT?(vListening?'Te escucho…':'Toca «Hablar» y di tu orden'):'Usa el micrófono de tu teclado para dictar'}

function webDict(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;let rec=null,cP=()=>{},cF=()=>{},cS=()=>{},on=false;
 return{onPartial(f){cP=f},onFinal(f){cF=f},onState(f){cS=f},
  start(){return new Promise((ok,ko)=>{try{rec=new SR()}catch(e){ko({code:'unavailable'});return}rec.lang='es-CL';rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;
   rec.onstart=()=>{on=true;cS({state:'listening'});ok()};
   rec.onresult=e=>{let fin='',par='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)fin+=r[0].transcript;else par+=r[0].transcript}if(fin)cF({text:fin});else if(par)cP({text:par})};
   rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed')ko({code:'not_granted'});else if(!on)ko({code:e.error})};
   rec.onend=()=>{on=false;cS({state:'idle',reason:'stopped'})};
   try{rec.start()}catch(e){ko({code:'busy'})}})},
  stop(){try{rec&&rec.stop()}catch(e){}return Promise.resolve()}}}
async function fileSave({filename,data}){const ext=filename.split('.').pop().toLowerCase();const type={pdf:'application/pdf',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',json:'application/json',csv:'text/csv'}[ext]||'application/octet-stream';
 const blob=new Blob([data],{type});LASTFILE={filename,blob,type};let share=false;try{share=!!(navigator.canShare&&navigator.canShare({files:[new File([blob],filename,{type})]}))}catch(e){}
 modal('Archivo listo',`<p><b>${esc(filename)}</b> · ${nfx(blob.size/1024,0)} KB</p><p class="muted">Guárdalo en el teléfono o compártelo directo por WhatsApp o correo.</p>`,`${share?'<button class="btn amber" data-act="file-share">Compartir</button>':''}<button class="btn" data-act="file-dl">Descargar</button>`);return{status:'saved'}}
function fileDl(){if(!LASTFILE)return;const u=URL.createObjectURL(LASTFILE.blob);const a=document.createElement('a');a.href=u;a.download=LASTFILE.filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);toast('Descargado: '+LASTFILE.filename);closeModal()}
function fileShare(){if(!LASTFILE)return;const f=new File([LASTFILE.blob],LASTFILE.filename,{type:LASTFILE.type});navigator.share({files:[f],title:LASTFILE.filename}).then(()=>closeModal()).catch(()=>{})}
let LGNEW=false;
function equipoHTML(){const L=Store.lab;if(Store.mode!=='nube'||!L||!Store.user)return'';const me=Store.user.uid,adm=Store.rol==='admin',M=Object.entries(L.miembros||{}),RL={admin:'Administración',editor:'Puede editar',ver:'Solo ver'};
 const mem=new Set(M.map(([,m])=>m.email));const inv=(L.invitados||[]).filter(x=>!mem.has(x.email));
 return`<h2 style="margin-top:24px">Equipo del laboratorio</h2><p class="muted small">Todos trabajan sobre el mismo stock. Cada movimiento queda con el nombre de quien lo hizo y cada persona tiene su propio perfil y color.</p><div class="tm">${M.map(([id,m])=>`<div class="tmr"><div><b>${esc(m.nombre||m.email)}</b>${id===me?' <span class="chip n">Tú</span>':''}<div class="small muted">${esc(m.email)}</div></div>${adm&&id!==me?`<select data-rol="${esc(id)}" aria-label="Permiso">${['editor','ver','admin'].map(r=>opt(r,RL[r],m.rol)).join('')}</select><button class="icb" data-act="team-remove" data-id="${esc(id)}" aria-label="Quitar del equipo">×</button>`:`<span class="small muted">${RL[m.rol]||''}</span>`}</div>`).join('')}${inv.map(x=>`<div class="tmr"><div><b>${esc(x.nombre||x.email)}</b> <span class="chip warn">Invitada/o</span><div class="small muted">${esc(x.email)} · falta que cree su cuenta</div></div>${adm?`<button class="icb" data-act="team-revoke" data-id="${esc(x.email)}" aria-label="Quitar invitación">×</button>`:''}</div>`).join('')}</div>
 ${adm?`<div class="fgrid" style="margin-top:12px">${fld('Nombre',`<input id="tn" placeholder="Ej: Valentina">`)}${fld('Correo',`<input id="te" type="email" autocapitalize="none" placeholder="correo@ejemplo.cl">`)}${fld('Permiso',`<select id="tr">${opt('editor','Puede editar','editor')}${opt('ver','Solo ver','editor')}</select>`)}</div><div class="row" style="margin-top:8px"><button class="btn" data-act="team-invite">Invitar</button></div><p class="small muted">Después de invitar, esa persona abre la app, toca «Me invitaron: crear mi cuenta» y usa ese mismo correo.</p>`:''}`}
function loginHTML(){return`<div class="login card"><img src="${esc(S.logo||DEFLOGO)}" alt=""><h1>Minilab Stock</h1><p class="muted">${esc(S.perfil.empresa||'Minilab TNT Osorno')}</p><form id="lform"><label class="f">Correo<input name="email" type="email" autocomplete="username" autocapitalize="none" required></label><label class="f">Contraseña${LGNEW?' (mínimo 6 caracteres)':''}<input name="pass" type="password" autocomplete="${LGNEW?'new-password':'current-password'}" minlength="${LGNEW?6:1}" required></label><button class="btn" type="submit">${LGNEW?'Crear cuenta':'Ingresar'}</button><button type="button" class="btn ghost" data-act="login-toggle">${LGNEW?'Ya tengo cuenta: ingresar':'Me invitaron: crear mi cuenta'}</button>${LGNEW?'<p class="small muted">Usa el mismo correo con el que te invitaron.</p>':'<button type="button" class="btn ghost" data-act="reset-pass">Olvidé mi contraseña</button>'}<p id="lerr" class="alert bad" hidden></p></form></div>`}
function wireDict(){if(!DICT)return;let base='';
 DICT.onPartial(({text})=>{$('#vtext').value=(base+' '+text).trim()});
 DICT.onFinal(({text})=>{base=(base+' '+text).trim();$('#vtext').value=base});
 DICT.onState(({state})=>{const was=vListening;vListening=state==='listening';if(vListening&&!was)base=$('#vtext').value.trim();vUI();if(was&&!vListening&&$('#vtext').value.trim())runCmd($('#vtext').value)})}
function startDict(){if(!DICT||vListening)return;$('#vtext').value='';$('#vres').innerHTML='';DICT.start().catch(e=>{if(e&&e.code==='not_granted'){DICT=null;vUI();toast('Sin permiso de micrófono. Puedes escribir o usar el dictado del teclado.')}})}
function openVoice(){voiceActive=true;$('#vsheet').hidden=false;vUI();
 $('#vex').innerHTML=['¿Cuánto queda de agar sangre?','Elaboré 40 placas de MacConkey','Despaché 300 tubos de Gmm a Ria Austral','Busca agua peptonada','Lee el resumen','Escuchar avisos'].map(t=>`<button data-act="vex">${esc(t)}</button>`).join('');
 if(DICT)startDict();else $('#vtext').focus()}
const NW={un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiuno:21,veintidos:22,veinticinco:25,treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100,ciento:100,doscientos:200,trescientos:300,cuatrocientos:400,quinientos:500,mil:1000};
function qty(t){const m=t.match(/(\d+(?:[.,]\d+)?)/);if(m)return num(m[1]);const w=t.split(' ');for(let i=0;i<w.length;i++){if(NW[w[i]]!=null){let v=NW[w[i]];if(w[i+1]==='y'&&NW[w[i+2]]!=null&&NW[w[i+2]]<10)v+=NW[w[i+2]];return v}}return NaN}
const STOP=new Set(['agar','caldo','medio','de','del','con','para','las','los','placas','placa','tubos','tubo','frascos','frasco']);
/* junta siglas («A. P. T» o «a p t» = «apt») para que la voz las reconozca */
const siglas=s=>norm(s).replace(/\b([a-z])\.?\s*(?=[a-z]\b)/g,'$1').replace(/\.(?!\d)/g,'');
function findProd(t0){const t=siglas(t0),pal=new Set(t.split(' '));let best=null,bs=0;for(const p of S.productos){const all=siglas(p.nombre).split(' ').filter(w=>w.length>1);let tk=all.filter(w=>!STOP.has(w));if(!tk.length)tk=all;
 let hit=tk.filter(w=>(w.length<4?pal.has(w):t.includes(w))||(w.length>5&&t.includes(w.slice(0,5)))).length/tk.length;if(p.codigo&&t.split(' ').includes(norm(p.codigo)))hit+=1;if(hit>bs){bs=hit;best=p}}return bs>=.5?best:null}
function runCmd(raw){const res=$('#vres');const VR=/(\d+(?:[.,]\d+)?)\s*(?:ml|mililitros?)\b/i,vm=raw.match(VR);const t=norm(vm?raw.replace(VR,' '):raw);if(!t)return;let VP=null;
 const say=(h,s)=>{res.innerHTML=`<div class="alert n" style="font-size:16px">${h}</div>`;if(s)speak(s)};
 const go=/\b(abr\w*|ir a|ve a|muestra\w*|mostrar)\b/.test(t)&&NAV.find(([k,l])=>t.includes(norm(l)));
 if(go){location.hash=go[0];say(`Abriendo ${esc(go[1])}`,'');return}
 if(/\b(resumen|como va|como vamos|estado general)\b/.test(t)){const s=txtResumen();say(esc(s),s);return}
 if(/\b(aviso\w*|alerta\w*|venc\w*)\b/.test(t)){const a=alertas();const s=a.length?`Tienes ${a.length} avisos. `+a.slice(0,6).map(x=>x.voz).join('. ')+'.':'No hay avisos. Todo está en orden.';say(esc(s),s);return}
 if(/\b(busca\w*|buscar|encuentra\w*)\b/.test(t)){const term=raw.replace(/^.*?\b(busca\w*|buscar|encuentra\w*)\b\s*(?:el|la|los|las|un|una)?\s*/i,'').replace(/[.,;!?]+$/,'').trim();
  if(!term){say('Dime qué buscar. Por ejemplo: «Busca agar sangre».','');return}
  const ins=S.insumos.some(x=>norm(x.nombre).includes(norm(term)))&&!S.productos.some(x=>norm(x.nombre+' '+x.codigo).includes(norm(term)));
  if(ins)F.ins.q=term;else{F.stock.q=term;F.stock.cat=''}
  const dest=ins?'insumos':'stock';location.hash=dest;if(cur===dest)render();say(`Buscando «${esc(term)}»`,'');return}
 /* mismo nombre con distinto volumen: son productos distintos, así que se pide el volumen */
 if(/\b(despach\w*|entreg\w*|envi\w*|mand\w*|elabor\w*|prepar\w*|hice|hicimos|produj\w*|fabriq\w*|registr\w*|cuant\w*|queda\w*|stock|hay|tengo|tenemos)\b/.test(t)){const p0=findProd(t);if(p0&&repe(p0)){const g=S.productos.filter(q=>norm(q.nombre).trim()===norm(p0.nombre).trim()),h=vm?g.filter(q=>Number(q.volUnidad)===num(vm[1])):[];if(h.length===1)VP=h[0];else{const o=g.map(q=>ml(q.volUnidad)||'sin mL').join(', ');say(`Tienes varios <b>${esc(p0.nombre)}</b>: ${esc(o)}. Repite la orden diciendo el volumen, por ejemplo «de ${esc(ml(g[0].volUnidad)||'10 mL')}».`,`Tienes varios ${p0.nombre}. ¿De qué volumen?`);return}}}
 if(/\b(despach\w*|entreg\w*|envi\w*|mand\w*)\b/.test(t)){const p=VP||findProd(t),q=qty(t);const parts=raw.replace(/[.,;!?]+$/,'').split(/\s+(?:a|para)\s+/i);const cli=parts.length>1?parts[parts.length-1].replace(/^(?:la|el|los|las|cliente)\s+/i,'').trim():'';
  if(!p){say('No reconocí el producto. Prueba: «Despaché 300 tubos de Gmm a Ria Austral».','No reconocí el producto.');return}
  const env=envDe(t)||p.formato;F.desp={env,pid:p.id,q:Number.isFinite(q)?String(q):'',cliente:cli,fecha:today(),nota:''};
  if(!Number.isFinite(q)||!cli){say(`Dime la cantidad y el cliente. Ej: «Despaché 300 ${esc(plural(env,300))} de ${esc(p.nombre)} a Ria Austral».`,'');return}
  const s=stockF(p.id,env);res.innerHTML=`<div class="alert ${q>s?'bad':'n'}" style="font-size:16px">Despachar <b>${nf(q)} ${esc(plural(env,q))}</b> de <b>${esc(nomV(p))}</b> a <b>${esc(cli)}</b>. Hay ${nf(s)} disponibles${q>s?', no alcanza.':'; quedarían '+nf(s-q)+'.'}</div>${q>s?'':'<div class="row" style="margin-top:10px"><button class="btn" data-act="v-desp">Registrar despacho</button></div>'}`;
  speak(q>s?`No alcanza. Solo hay ${nf(s)} de ${p.nombre}.`:`Despachar ${nf(q)} ${plural(env,q)} de ${p.nombre} a ${cli}. ¿Lo registro?`);return}
 if(/\b(elabor\w*|prepar\w*|hice|hicimos|produj\w*|fabriq\w*|registr\w*)\b/.test(t)){const p=VP||findProd(t),q=qty(t);
  if(!p){say('No reconocí el medio. Prueba: «Elaboré 40 placas de MacConkey».','No reconocí el medio.');return}
  const env=envDe(t)||p.formato;F.elab={...F.elab,env,envp:p.id,pid:p.id,n:Number.isFinite(q)?String(q):'',vol:volEnv(p,env),merma:String(S.perfil.merma??5),fecha:today(),lote:'',vence:''};
  const c=calcElab(F.elab);if(!c||c.err){location.hash='elaborar';say(`Abrí Elaborar con ${esc(p.nombre)}.`,'');return}
  res.innerHTML=`<div class="alert ${c.falta.length?'bad':'n'}" style="font-size:16px">Elaborar <b>${nf(c.n)} ${esc(plural(env,c.n))}</b> de <b>${esc(nomV(p))}</b>: ${nfx(c.Vml/1000,3)} L. ${c.items.map(x=>`${esc(x.ins?x.ins.nombre:'')}: <b>${x.unidad==='unid'?nf(x.q):nfx(x.q,2)} ${esc(x.unidad)}</b>`).join(' · ')}${c.falta.length?'<br>Falta stock de insumos.':''}</div><div class="row" style="margin-top:10px"><button class="btn" data-act="v-elab">Registrar lote</button><button class="btn ghost" data-act="v-open-elab">Ver cálculo completo</button></div>`;
  speak(txtElab()+' ¿Registro el lote?');return}
 if(/\b(cuant\w*|queda\w*|stock|hay|tengo|tenemos)\b/.test(t)){const p=VP||findProd(t);if(p){const s=txtProd(p);say(esc(s),s);return}
  const i=S.insumos.find(x=>{const tk=norm(x.nombre).split(' ').filter(w=>w.length>3&&!STOP.has(w)&&w!=='polvo');return tk.length&&tk.every(w=>t.includes(w))});
  if(i){const s=`De ${i.nombre} quedan ${nfx(Number(i.cantidad),2)} ${i.unidad==='g'?'gramos':i.unidad==='mL'?'mililitros':'unidades'}.`;say(esc(s),s);return}
  const s=txtStock();say(esc(s),s);return}
 say('No entendí la orden. Prueba con uno de los ejemplos de abajo.','No entendí. Prueba con uno de los ejemplos.')}

/* ========== exportación ========== */
/* ---- Escanear etiqueta (lector OCR en el teléfono, gratis) ---- */
let SCX=null;
const BR_RX=[[/cond[ae]l[ao]b|laboratorios? conda|conda s\.?a/i,'Laboratorios Condalab'],[/merck|millipore|supelco/i,'Merck'],[/becton|\bBD\b|difco|\bBBL\b/i,'BD (Becton Dickinson)'],[/oxoid/i,'Oxoid'],[/britania/i,'Britania'],[/liofilchem/i,'Liofilchem'],[/himedia/i,'HiMedia'],[/biokar/i,'Biokar'],[/neogen/i,'Neogen'],[/sigma[- ]?aldrich|\bsigma\b/i,'Sigma-Aldrich'],[/scharlau/i,'Scharlau'],[/biolife/i,'Biolife']];
function isoD(y,mo,d){if(mo<1||mo>12||y<2000||y>2100)return'';const last=new Date(y,mo,0).getDate();if(!d)d=last;if(d<1||d>last)return'';return`${y}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`}
function scanDate(s){let m=s.match(/(20\d{2})\s*[\/\-.]\s*(\d{1,2})(?:\s*[\/\-.]\s*(\d{1,2}))?/);if(m)return isoD(+m[1],+m[2],m[3]?+m[3]:0);
 m=s.match(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(20\d{2}|\d{2})\b/);if(m){let y=+m[3];if(y<100)y+=2000;return isoD(y,+m[2],+m[1])}
 m=s.match(/(\d{1,2})\s*[\/\-.]\s*(20\d{2})/);if(m)return isoD(+m[2],+m[1],0);
 m=s.match(/\b(ene|jan|feb|mar|abr|apr|may|jun|jul|ago|aug|sep|oct|nov|dic|dec)[a-z]*\.?\s*[-\/ ]?\s*(20\d{2})/i);if(m){const k=['ene|jan','feb','mar','abr|apr','may','jun','jul','ago|aug','sep','oct','nov','dic|dec'].findIndex(x=>new RegExp('^('+x+')','i').test(m[1]));if(k>=0)return isoD(+m[2],k+1,0)}
 return''}
function parseLabel(raw){const flat=raw.replace(/[|]/g,' ').replace(/[ \t]+/g,' ').split(/\n/).map(s=>s.trim()).filter(Boolean);const txt=flat.join(' ');
 const r={nombre:'',marca:'',contenido:'',unidad:'g',lote:'',vence:''};
 for(const[rx,n]of BR_RX)if(rx.test(txt)){r.marca=n;break}
 for(const m of txt.matchAll(/\b(?:batch|l[o0]te?|charge)(?![a-z])\s*(?:number|num\.?|no\.?|nº|n°|n\.º|#)?\s*[:.\-]?\s*([A-Z0-9][A-Z0-9\-\/]{2,})/gi))if(/\d/.test(m[1])){r.lote=m[1].toUpperCase();break}
 for(const k of txt.matchAll(/re-?te?st|re[vt]es[ty]|expir\w*|\bexp\b\.?|vence|vencimiento|caduc\w*|use by|best before|\bbbd\b/gi)){const d=scanDate(txt.slice(k.index,k.index+60));if(d){r.vence=d;break}}
 if(!r.vence){const ds=[...txt.matchAll(/20\d{2}\s*[\/\-.]\s*\d{1,2}(?:\s*[\/\-.]\s*\d{1,2})?/g)].map(m=>scanDate(m[0])).filter(d=>d>=today()).sort();if(ds.length)r.vence=ds[ds.length-1]}
 let best=0;for(const m of txt.matchAll(/(\d+(?:[.,]\d+)?)\s*(kg|gr|g|ml|l)\b(?!\s*\/)/gi)){let v=num(m[1]);const u=m[2].toLowerCase();if(!(v>0))continue;if(u==='kg'||u==='l')v*=1000;if(v>best){best=v;r.unidad=(u==='ml'||u==='l')?'mL':'g'}}
 if(!best){const m=txt.match(/\b(\d{2,4})\s?[g9]\b/);if(m)best=+m[1]}
 if(best)r.contenido=String(R(best,3));
 const KW=/agar|broth|caldo|peptone|peptona|agua|water|medium|medio|tryptic|trypti|soy|mueller|hinton|macconkey|sabouraud|columbia|brain|heart|infusion|\bbhi\b|lactose|lauryl|tetrathionate|selenite|\bxld\b|cetrimide|baird|chromogenic|nutrient|dextrose|glucose|bile|esculin|brilliant|bismuth|\bsalmonella\b|\bshigella\b/i,BAD=/@|www|\.com|\btel\b|\bT\. ?\+|c\/|calle|madrid|batch|\blote\b|\bcat\b|retest|expir|\bS\.?A\b|laborator|made in|storage|\buse\b|\bfor\b|\d{5,}/i;
 let bs=0;for(const l of flat){if(l.length<5||l.length>70||BAD.test(l))continue;const sc=(l.match(new RegExp(KW.source,'gi'))||[]).length;if(!sc)continue;const s=sc*2+(/\(/.test(l)?1:0)+(/^[A-Z]/.test(l)?1:0);if(s>bs){bs=s;r.nombre=l.replace(/[^\w()\-\/ áéíóúñÁÉÍÓÚÑ.,]/g,'').trim()}}
 return r}
async function prepImg(file){const url=URL.createObjectURL(file);try{const im=await imgLoad(url),W=im.naturalWidth,H=im.naturalHeight,k=Math.min(1,2200/Math.max(W,H)),w=Math.round(W*k),h=Math.round(H*k);
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);
 const t=document.createElement('canvas'),tk=Math.min(1,360/Math.max(W,H));t.width=Math.max(1,Math.round(W*tk));t.height=Math.max(1,Math.round(H*tk));t.getContext('2d').drawImage(im,0,0,t.width,t.height);
 return{canvas:c,thumb:t.toDataURL('image/jpeg',.7)}}finally{URL.revokeObjectURL(url)}}
function openScan(){modal('Escanear etiqueta',`<p>Saca una foto a la etiqueta del frasco (con buena luz y de frente). Yo leo el nombre, la marca, el lote, el vencimiento y los gramos, y tú revisas y completas lo que falte.</p>
 <div class="row" style="gap:10px;margin-top:6px"><label class="btn" style="cursor:pointer;flex:1;justify-content:center">${ic('plus')} Sacar foto<input id="scancam" type="file" accept="image/*" capture="environment" hidden></label><label class="btn ghost" style="cursor:pointer;flex:1;justify-content:center">Elegir de la galería<input id="scangal" type="file" accept="image/*" hidden></label></div>
 <p class="small muted" style="margin-top:12px">La lectura se hace dentro de tu teléfono: la foto no se envía a ningún lado. La primera vez descarga el lector (unos 7 MB) y después funciona más rápido.</p>`,`<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn ghost" data-act="scan-manual">Llenar a mano</button>`)}
async function runScan(file){const X=SCX={cancel:false,w:null};let raw='',img=null;
 const st=t=>{const e=$('#scp');if(e)e.textContent=t},bar=f=>{const e=$('#scb');if(e)e.style.width=Math.max(4,Math.round(f*100))+'%'};
 modal('Leyendo etiqueta…',`<p id="scp">Preparando la foto…</p><div style="height:8px;border-radius:99px;background:var(--soft);overflow:hidden"><i id="scb" style="display:block;height:100%;width:4%;background:var(--teal);transition:width .3s"></i></div><p class="small muted" style="margin-top:12px">Esto puede tardar unos segundos. Después podrás corregir todo.</p>`,`<button class="btn ghost" data-act="scan-cancel">Cancelar</button>`);
 try{img=await prepImg(file);if(X.cancel)return;st('Cargando el lector (solo la primera vez)…');bar(.1);await load('ocr/tesseract.min.js');if(X.cancel)return;
  const abs=p=>new URL(p,location.href).href;
  X.w=await Tesseract.createWorker('eng',1,{workerPath:abs('ocr/worker.min.js'),corePath:abs('ocr/core/'),langPath:abs('ocr/lang'),gzip:true,logger:m=>{if(X.cancel)return;if(m.status==='recognizing text'){st('Leyendo la etiqueta… '+Math.round(m.progress*100)+'%');bar(.3+m.progress*.7)}else{st('Preparando el lector…');bar(.2)}}});
  if(X.cancel)return;const r=await X.w.recognize(img.canvas);raw=(r.data&&r.data.text)||''}
 catch(e){console.warn('OCR',e);if(!X.cancel)toast('No pude leer la etiqueta. Llena los datos a mano.','bad')}
 finally{try{X.w&&await X.w.terminate()}catch{}}
 if(X.cancel)return;openScanForm(raw?parseLabel(raw):{},raw,img&&img.thumb)}
function simName(a,b){const t=s=>new Set(String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').split(/[^a-z0-9]+/).filter(w=>w.length>=3&&!['agar','base','polvo'].includes(w)));const A=t(a),B=t(b);if(!A.size||!B.size)return 0;let n=0;A.forEach(w=>B.has(w)&&n++);return n/Math.min(A.size,B.size)}
function openScanForm(p,raw,thumb){p=p||{};const ex=S.insumos.map(x=>[x,simName(p.nombre,x.nombre)]).sort((a,b)=>b[1]-a[1])[0],pre=ex&&ex[1]>=.6?ex[0].id:'';
 const got=['nombre','marca','contenido','lote','vence'].filter(k=>p[k]).length;
 modal('Revisa la etiqueta',`<form id="scf">${thumb?`<img src="${thumb}" alt="Etiqueta" style="max-height:120px;border-radius:10px;display:block;margin:0 auto 10px">`:''}
 <p class="small muted">${raw?`Leí ${got} de 5 datos. Revísalos: el lector puede equivocarse con letras o números parecidos.`:'No pude leer datos de la foto. Llénalos a mano.'}</p><div class="fgrid">
 ${fld('Guardar en',`<select name="destino"><option value="">➕ Insumo nuevo</option>${S.insumos.slice().sort((a,b)=>a.nombre.localeCompare(b.nombre)).map(x=>opt(x.id,'Sumar a: '+iname(x),pre)).join('')}</select>`,'full')}
 ${fld('Nombre',`<input name="nombre" value="${esc(p.nombre||'')}" placeholder="Agar Mueller Hinton (polvo)">`)}
 ${fld('Marca',`<input name="marca" list="dl-marcas" autocomplete="off" value="${esc(p.marca||'')}"><datalist id="dl-marcas">${marcas().map(m=>`<option value="${esc(m)}">`).join('')}</datalist>`)}
 ${fld('Subcategoría',`<select name="tipo">${SUBS.map(c=>opt(c,c,F.ins.sub)).join('')}</select>`)}
 ${fld('Unidad',`<select name="unidad">${opt('g','gramos (g)',p.unidad||'g')}${opt('mL','mililitros (mL)',p.unidad||'g')}${opt('unid','unidades',p.unidad||'g')}</select>`)}
 ${fld('Presentación (envase)',`<input name="envase" list="dl-env" autocomplete="off" value="Frasco"><datalist id="dl-env">${['Frasco','Bolsa','Caja','Botella','Sobre','Pack'].map(v=>`<option value="${v}">`).join('')}</datalist>`)}
 ${fld('Contenido de cada envase',`<input name="contenido" inputmode="decimal" value="${esc(p.contenido||'')}" placeholder="Ej: 500">`)}
 ${fld('Lote',`<input name="lote" value="${esc(p.lote||'')}">`)}${fld('Fecha de vencimiento',`<input type="date" name="vence" value="${esc(p.vence||'')}">`)}${fld('Fecha de recepción',`<input type="date" name="recep" value="${today()}">`)}${fld('Notas','<textarea name="nota" rows="2" placeholder="Opcional"></textarea>')}
 ${fld('Envases cerrados que tengo',`<input name="cerrados" inputmode="decimal" placeholder="Ej: 2">`)}
 ${fld('Cantidad del envase abierto (opcional)',`<input name="abierto" inputmode="decimal" placeholder="Ej: 350">`)}
 ${fld('Fecha de apertura (opcional)',`<input type="date" name="apertura">`)}</div>
 <p class="small muted">Total que se suma al stock = cerrados × contenido + lo que queda en el envase abierto. Si eliges un insumo existente, solo se completan sus datos vacíos.</p>
 ${raw?`<details style="margin-top:8px"><summary class="small muted">Ver texto leído</summary><pre class="small" style="white-space:pre-wrap">${esc(raw)}</pre></details>`:''}</form>`,
 `<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="scan-save">Guardar</button>`)}
async function scanSave(){const d=Object.fromEntries(new FormData($('#scf'))),cont=num(d.contenido),cer=num(d.cerrados)||0,ab=num(d.abierto)||0,ex=d.destino?I(d.destino):null;
 if(!ex&&!String(d.nombre||'').trim()){toast('Falta el nombre del insumo','bad');return}
 if(cer<0||ab<0){toast('Las cantidades no pueden ser negativas','bad');return}
 const q=R((cont>0?cer*cont:cer)+ab,3),b=ex||{id:uid(),nombre:d.nombre.trim(),tipo:d.tipo,unidad:d.unidad,cantidad:0,minimo:'',costo:'',proveedor:''};
 const mid=uid(),o={...sumaRec(b,{lote:(d.lote||'').trim(),vence:d.vence||'',recep:d.recep||'',nota:(d.nota||'').trim(),mov:mid}),marca:b.marca||d.marca||'',envase:b.envase||d.envase||'',contenido:Number(b.contenido)>0?b.contenido:(cont>0?cont:''),apertura:d.apertura||b.apertura||'',cantidad:R(Number(b.cantidad||0)+q,3)};
 closeModal();await Store.put('insumos',o);
 if(q>0)await Store.put('movs',{id:mid,tipo:'compra',fecha:(d.recep||today())+'T'+nowTime(),insumoId:o.id,insumo:o.nombre,unidad:o.unidad,cantidad:q,delta:q,monto:0,detalle:['Escaneo de etiqueta',cer>0&&`${nf(cer)} ${(d.envase||'envase').toLowerCase()}${cer===1?'':'s'} cerrado${cer===1?'':'s'}`,ab>0&&`${nf(ab)} ${o.unidad} abierto`,d.lote&&'lote '+d.lote].filter(Boolean).join(' · '),usuario:S.perfil.nombre});
 toast(ex?'Insumo actualizado':'Insumo creado');render()}
const libs={};function load(src){if(!libs[src])libs[src]=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete libs[src];ko(new Error('No se pudo cargar '+src))};document.head.appendChild(s)});return libs[src]}
const JSPDF='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',AUTOT='https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js',XLSXJS='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
async function pdfLibs(){await load(JSPDF);await load(AUTOT)}
function imgLoad(src){return new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=src})}
async function logoPNG(){try{const i=await imgLoad(S.logo||DEFLOGO);const w=i.naturalWidth||240,h=i.naturalHeight||240,sc=Math.min(1,480/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.round(w*sc)||240;c.height=Math.round(h*sc)||240;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return{data:c.toDataURL('image/png'),w:c.width,h:c.height}}catch(e){return null}}
const pt=s=>String(s??'').replace(/[  ]/g,' ').replace(/[−–—]/g,'-').replace(/×/g,'x').replace(/ · /g,'  |  ');
async function save(filename,data){try{await DL.save({filename,data})}catch(e){toast('No se pudo preparar el archivo','bad')}}
function pdfFrame(doc,title,sub,logo){const n=doc.getNumberOfPages(),pf=S.perfil;for(let i=1;i<=n;i++){doc.setPage(i);
 doc.setFillColor(10,37,64);doc.rect(0,0,210,30,'F');doc.setFillColor(79,209,197);doc.rect(0,30,210,1.4,'F');
 doc.setFillColor(255,255,255);doc.roundedRect(12,4.5,21,21,3,3,'F');if(logo){const r=Math.min(18/logo.w,18/logo.h);const w=logo.w*r,h=logo.h*r;doc.addImage(logo.data,'PNG',22.5-w/2,15-h/2,w,h)}
 doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(17);doc.text(pt(title),39,13.5);doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.text(pt(pf.empresa+(pf.ciudad?' · '+pf.ciudad:'')),39,19.5);doc.text(pt(sub),39,24.5);
 doc.setFontSize(8.5);doc.text(pt('Emitido: '+new Date().toLocaleString('es-CL',{dateStyle:'medium',timeStyle:'short'})),198,13.5,{align:'right'});doc.text(pt('Responsable: '+pf.nombre),198,19.5,{align:'right'});doc.text(pt(pf.cargo||''),198,24.5,{align:'right'});
 doc.setDrawColor(220,232,230);doc.line(14,284,196,284);doc.setTextColor(90,106,109);doc.setFontSize(8);
 doc.text(pt([pf.empresa,pf.rut&&'RUT '+pf.rut,pf.direccion,pf.telefono,pf.email].filter(Boolean).join(' · ')),14,289);doc.text(`Página ${i} de ${n}`,196,289,{align:'right'})}}
function pdfKpis(doc,y,items){const w=(182-(items.length-1)*4)/items.length;items.forEach(([l,v],i)=>{const x=14+i*(w+4);doc.setFillColor(232,244,246);doc.roundedRect(x,y,w,19,2.5,2.5,'F');doc.setTextColor(86,106,109);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.text(pt(l),x+4,y+6.5);doc.setTextColor(13,31,34);doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text(pt(v),x+4,y+14.5)});return y+26}
function pdfSection(doc,y,t){if(y>255){doc.addPage();y=40}doc.setTextColor(10,37,64);doc.setFont('helvetica','bold');doc.setFontSize(12);doc.text(pt(t),14,y);return y+3}
const TBL={theme:'grid',margin:{top:38,left:14,right:14,bottom:18},styles:{font:'helvetica',fontSize:8.4,cellPadding:2.1,lineColor:[220,232,230],lineWidth:.2,textColor:[23,40,42]},headStyles:{fillColor:[10,37,64],textColor:255,fontStyle:'bold'},alternateRowStyles:{fillColor:[245,250,249]},footStyles:{fillColor:[255,242,214],textColor:[58,38,0],fontStyle:'bold'}};
function stCell(d){if(d.section!=='body'||d.column.dataKey!=='est')return;const v=d.cell.raw;d.cell.styles.fontStyle='bold';d.cell.styles.textColor=v==='Agotado'||v==='Vencido'?[198,47,58]:v==='Bajo mínimo'||v==='Por vencer'?[179,107,0]:[24,134,75]}
const insOrd=()=>insums().sort((x,y)=>SUBS.indexOf(subOf(x))-SUBS.indexOf(subOf(y))),INVW=[20,32,16,8,11,10,14,12,12,30,12,14,18],invFilas=xs=>xs.flatMap(x=>{const rs=recsOf(x);return(rs.length?rs:[{}]).map((r,k)=>({Subcategoria:subOf(x),Nombre:x.nombre,Marca:x.marca||'',Unidad:x.unidad,'Stock total':k?'':Number(x.cantidad||0),Minimo:k?'':Number(x.minimo||0),Lote:r.lote||'',Vence:r.vence||'',Recepcion:r.recep||'',Notas:r.nota||'',Envase:x.envase||'','Contenido por envase':Number(x.contenido||0),Proveedor:x.proveedor||''}))});
/* ---- exportar solo el inventario (todo o una subcategoría) ---- */
function openInvExp(){const xs=insums();if(!xs.length){toast('Todavía no hay insumos para exportar','bad');return}
 modal('Exportar inventario',`${fld('Qué quieres exportar',`<select id="ivq">${opt('','Todo el inventario ('+nf(xs.length)+')','')}${SUBS.map(k=>{const n=xs.filter(x=>subOf(x)===k).length;return n?opt(k,k+' ('+nf(n)+')',''):''}).join('')}</select>`)}<p class="muted small" style="margin-top:12px">Incluye cantidad, lote, vencimiento, fecha de recepción y notas. El PDF sale con el logo, listo para enviar o imprimir; el Excel sirve para ordenar y filtrar.</p>`,`<button class="btn ghost" data-act="inv-xlsx">${ic('down')} Excel</button><button class="btn" data-act="inv-pdf">${ic('down')} PDF</button>`)}
const invSel=()=>{const k=($('#ivq')||{}).value||'';return[k,insOrd().filter(x=>!k||subOf(x)===k)]},invFile=k=>'Inventario_Minilab_'+(k?k.replace(/ /g,'_')+'_':'')+today();
async function invXlsx(){const[k,xs]=invSel();closeModal();toast('Preparando Excel…');try{await load(XLSXJS)}catch(e){toast('No se pudo cargar el generador de Excel.','bad');return}
 const X=window.XLSX,wb=X.utils.book_new(),ws=X.utils.json_to_sheet(invFilas(xs));ws['!cols']=INVW.map(x=>({wch:x}));ws['!autofilter']={ref:ws['!ref']};X.utils.book_append_sheet(wb,ws,'Inventario');
 await save(invFile(k)+'.xlsx',new Blob([X.write(wb,{bookType:'xlsx',type:'array'})]))}
async function invPdf(){const[k,xs]=invSel();closeModal();toast('Preparando PDF…');try{await pdfLibs()}catch(e){toast('No se pudo cargar el generador de PDF. Revisa tu conexión.','bad');return}
 const{jsPDF}=window.jspdf,doc=new jsPDF({unit:'mm',format:'a4'}),logo=await logoPNG(),est=x=>estado(Number(x.cantidad||0),x.minimo),conQ=xs.filter(x=>Number(x.cantidad||0)>0),vs=conQ.flatMap(x=>recsOf(x)).filter(r=>r.vence).map(r=>daysTo(r.vence));
 let y=pdfKpis(doc,40,[['Insumos',nf(xs.length)],['Agotados o bajo mínimo',nf(xs.filter(x=>est(x)[0]!=='ok').length)],['Lotes por vencer (30 días)',nf(vs.filter(d=>d>=0&&d<=30).length)],['Lotes vencidos',nf(vs.filter(d=>d<0).length)]]);
 SUBS.forEach(g=>{const l=xs.filter(x=>subOf(x)===g);if(!l.length)return;y=pdfSection(doc,y,g);
  doc.autoTable({...TBL,startY:y+1,rowPageBreak:'avoid',columns:[{header:'Nombre',dataKey:'n'},{header:'Cantidad',dataKey:'s'},{header:'Estado',dataKey:'est'},{header:'Lote',dataKey:'l'},{header:'Vence',dataKey:'v'},{header:'Recepción',dataKey:'r'},{header:'Notas',dataKey:'o'}],
   body:l.flatMap(x=>{const rs=recsOf(x);return(rs.length?rs:[{}]).map((r,i)=>({n:pt(iname(x)),s:i?'':pt(nfx(Number(x.cantidad||0),2)+' '+x.unidad),est:i?'':est(x)[1],l:pt(r.lote||'-'),v:r.vence?fdate(r.vence):'-',r:r.recep?fdate(r.recep):'-',o:pt(r.nota||''),d:r.vence&&Number(x.cantidad||0)>0?daysTo(r.vence):null}))}),
   columnStyles:{n:{cellWidth:44},s:{cellWidth:23,halign:'right'},est:{cellWidth:23},l:{cellWidth:22},v:{cellWidth:22},r:{cellWidth:22}},
   didParseCell:d=>{stCell(d);if(d.section==='head'&&d.column.dataKey==='s')d.cell.styles.halign='right';const t=d.section==='body'&&d.column.dataKey==='v'?d.row.raw.d:null;if(t!==null&&t<=30){d.cell.styles.fontStyle='bold';d.cell.styles.textColor=t<0?[198,47,58]:[179,107,0]}}});y=doc.lastAutoTable.finalY+10});
 pdfFrame(doc,'Inventario',(k||'Todas las subcategorías')+' al '+new Date().toLocaleDateString('es-CL'),logo);await save(invFile(k)+'.pdf',doc.output('blob'))}
async function pdfStock(){toast('Preparando PDF…');try{await pdfLibs()}catch(e){toast('No se pudo cargar el generador de PDF. Revisa tu conexión.','bad');return}
 const{jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4'});const logo=await logoPNG();const ps=prods();const al=alertas();
 const units=ps.reduce((s,p)=>s+stockDe(p.id),0);let y=pdfKpis(doc,40,[['Productos',nf(ps.length)],['Unidades en stock',nf(units)],['Lotes activos',nf(S.lotes.filter(l=>Number(l.restante)>0).length)],['Avisos',nf(al.length)]]);
 y=pdfSection(doc,y,'Productos terminados');
 doc.autoTable({...TBL,startY:y+1,columns:[{header:'Producto',dataKey:'n'},{header:'Código',dataKey:'c'},{header:'Formato',dataKey:'f'},{header:'Stock',dataKey:'s'},{header:'Mínimo',dataKey:'m'},{header:'Estado',dataKey:'est'},{header:'Próx. vence',dataKey:'v'}],
  body:filasStock().map(x=>({n:x.p.nombre,c:x.p.codigo,f:pt(`${x.f} ${nfx(x.vol,1)} mL`),s:nf(x.s),m:x.min===null?'-':nf(x.min),est:x.e[1],v:fdate(x.v)})),
  foot:[{n:'Total',c:'',f:'',s:nf(units),m:'',est:'',v:''}],columnStyles:{s:{halign:'right'},m:{halign:'right'}},didParseCell:d=>{stCell(d);if(d.section==='foot'&&d.column.dataKey==='s')d.cell.styles.halign='right'}});
 const lotes=S.lotes.filter(l=>Number(l.restante)>0).sort((a,b)=>(a.vence||'').localeCompare(b.vence||''));
 if(lotes.length){y=pdfSection(doc,doc.lastAutoTable.finalY+10,'Lotes activos');doc.autoTable({...TBL,startY:y+1,columns:[{header:'Lote',dataKey:'l'},{header:'Producto',dataKey:'p'},{header:'Elaborado',dataKey:'e'},{header:'Vence',dataKey:'v'},{header:'Estado',dataKey:'est'},{header:'Inicial',dataKey:'i'},{header:'Disponible',dataKey:'d'}],
  body:lotes.map(l=>{const p=P(l.productoId),d=daysTo(l.vence);return{l:l.codigo,p:p?p.nombre+(envK(fmtL(l))!==envK(p.formato)?' ('+fmtL(l).toLowerCase()+')':''):'',e:fdate(l.fecha),v:fdate(l.vence),est:d<0?'Vencido':d<=7?'Por vencer':'Vigente',i:nf(Number(l.cantidad)),d:nf(Number(l.restante))}}),columnStyles:{i:{halign:'right'},d:{halign:'right'}},didParseCell:stCell})}
 if(S.insumos.length){y=pdfSection(doc,doc.lastAutoTable.finalY+10,'Inventario');doc.autoTable({...TBL,startY:y+1,columns:[{header:'Nombre',dataKey:'n'},{header:'Subcategoría',dataKey:'t'},{header:'Stock',dataKey:'s'},{header:'Mínimo',dataKey:'m'},{header:'Estado',dataKey:'est'},{header:'Lote',dataKey:'l'},{header:'Vence',dataKey:'v'}],
  body:insums().sort((x,y)=>SUBS.indexOf(subOf(x))-SUBS.indexOf(subOf(y))).map(x=>{const q=Number(x.cantidad||0),rs=recsOf(x);return{n:iname(x),t:subOf(x),s:pt(nfx(q,2)+' '+x.unidad),m:pt(nfx(Number(x.minimo||0),2)+' '+x.unidad),est:estado(q,x.minimo)[1],l:rs.length?rs.map(r=>r.lote||'-').join('\n'):'-',v:rs.length?rs.map(r=>r.vence?fdate(r.vence):'-').join('\n'):'-'}}),columnStyles:{s:{halign:'right'},m:{halign:'right'}},didParseCell:stCell})}
 y=doc.lastAutoTable.finalY+26;if(y>265){doc.addPage();y=70}doc.setDrawColor(23,40,42);doc.line(120,y,190,y);doc.setTextColor(23,40,42);doc.setFont('helvetica','bold');doc.setFontSize(9.5);doc.text(pt(S.perfil.nombre),155,y+5,{align:'center'});doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.text(pt(S.perfil.cargo||'Responsable'),155,y+10,{align:'center'});
 pdfFrame(doc,'Informe de stock','Productos, lotes e inventario al '+new Date().toLocaleDateString('es-CL'),logo);
 await save(`Stock_Minilab_${today()}.pdf`,doc.output('blob'))}
async function pdfMes(){const mes=F.exp.mes||mesKey();toast('Preparando PDF…');try{await pdfLibs()}catch(e){toast('No se pudo cargar el generador de PDF.','bad');return}
 const{jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4'});const logo=await logoPNG();const ms=movsOk().filter(m=>(m.fecha||'').startsWith(mes)).sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||''));
 const el=ms.filter(m=>m.tipo==='elaboracion'),ve=ms.filter(m=>m.tipo==='despacho'||m.tipo==='venta');const td=ve.reduce((s,m)=>s+Number(m.cantidad||0),0),tu=el.reduce((s,m)=>s+Number(m.cantidad||0),0);
 const lab=new Date(mes+'-15T12:00:00').toLocaleDateString('es-CL',{month:'long',year:'numeric'});
 let y=pdfKpis(doc,40,[['Unidades elaboradas',nf(tu)],['Lotes',nf(el.length)],['Unidades despachadas',nf(td)],['Despachos',nf(ve.length)]]);
 const NW={cellWidth:55},hn=l=>l.some(m=>(m.detalle||'').trim());
 const ne=hn(el),nd=hn(ve);
 y=pdfSection(doc,y,'Elaboraciones');doc.autoTable({...TBL,startY:y+1,head:[['Fecha','Producto','Lote','Unidades',...(ne?['Notas']:[])]],body:el.length?el.map(m=>[fdate(m.fecha.slice(0,10)),pt(conEnv(m)),m.loteCod||'',nf(Number(m.cantidad)),...(ne?[pt(m.detalle||'')]:[])]):[['Sin elaboraciones','','','',...(ne?['']:[])]],foot:[['Total','','',nf(tu),...(ne?['']:[])]],columnStyles:{3:{halign:'right'},...(ne?{4:NW}:{})},didParseCell:d=>{if(d.column.index===3&&d.section!=='body')d.cell.styles.halign='right'}});
 y=pdfSection(doc,doc.lastAutoTable.finalY+10,'Despachos a clientes');doc.autoTable({...TBL,startY:y+1,head:[['Fecha','Cliente','Producto','Lote','Unidades',...(nd?['Notas']:[])]],body:ve.length?ve.map(m=>[fdate(m.fecha.slice(0,10)),pt(m.cliente||'-'),pt(conEnv(m)),pt((m.lotes||[]).map(l=>l.cod).join(', ')),nf(Number(m.cantidad)),...(nd?[pt(m.detalle||'')]:[])]):[['Sin despachos','','','','',...(nd?['']:[])]],foot:[['Total','','','',nf(td),...(nd?['']:[])]],columnStyles:{4:{halign:'right'},...(nd?{5:NW}:{})},didParseCell:d=>{if(d.section!=='body'&&d.column.index===4)d.cell.styles.halign='right'}});
 const ot=ms.filter(m=>m.tipo==='ajuste'||m.tipo==='merma'),no=hn(ot);
 if(ot.length){y=pdfSection(doc,doc.lastAutoTable.finalY+10,'Ajustes y descartes');doc.autoTable({...TBL,startY:y+1,head:[['Fecha','Tipo','Producto o insumo','Cantidad',...(no?['Notas']:[])]],body:ot.map(m=>[fdate(m.fecha.slice(0,10)),m.tipo==='merma'?'Descarte':'Ajuste',pt(m.producto||m.insumo||''),pt(nfx(Math.abs(Number(m.delta??m.cantidad??0)),2)),...(no?[pt(m.detalle||'')]:[])]),columnStyles:{3:{halign:'right'},...(no?{4:NW}:{})},didParseCell:d=>{if(d.section==='head'&&d.column.index===3)d.cell.styles.halign='right'}})}
 pdfFrame(doc,'Informe mensual','Elaboraciones y despachos de '+lab,logo);await save(`Informe_Minilab_${mes}.pdf`,doc.output('blob'))}
async function xlsx(){toast('Preparando Excel…');try{await load(XLSXJS)}catch(e){toast('No se pudo cargar el generador de Excel.','bad');return}const X=window.XLSX;const wb=X.utils.book_new();
 const add=(name,rows,w)=>{const ws=X.utils.json_to_sheet(rows.length?rows:[{Info:'Sin datos'}]);ws['!cols']=w.map(x=>({wch:x}));X.utils.book_append_sheet(wb,ws,name)};
 add('Productos',filasStock().map(x=>{const p=x.p;return{Producto:p.nombre,Codigo:p.codigo,Categoria:catOf(p),Formato:x.f,'mL por unidad':x.vol,Stock:x.s,Minimo:x.min===null?'':x.min,Estado:x.e[1],'Proximo vencimiento':x.v,Receta:(p.receta||[]).map(r=>{const i=I(r.insumoId);return`${i?i.nombre:'?'} ${r.cant} ${r.base==='u'?'por unidad':r.base}`}).join('; ')}}),[26,8,18,20,12,9,9,13,16,60]);
 add('Lotes',S.lotes.slice().sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).map(l=>{const p=P(l.productoId);return{Lote:l.codigo,Producto:p?p.nombre:'',Envase:fmtL(l),Elaborado:l.fecha,Vence:l.vence,Inicial:Number(l.cantidad),Disponible:Number(l.restante)}}),[20,24,20,12,12,9,11]);
 add('Inventario',invFilas(insOrd()),INVW);
 add('Movimientos',S.movs.slice().sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).map(m=>({Fecha:(m.fecha||'').replace('T',' '),Tipo:m.tipo==='despacho'?'despacho':m.tipo,Producto:conEnv(m),Insumo:m.insumo||'',Lote:m.loteCod||(m.lotes||[]).map(l=>l.cod).join(', '),Cantidad:Number(m.delta??m.cantidad??0),Cliente:m.cliente||'',Detalle:m.detalle||'',Anulado:m.anulado?'Sí':''})),[17,12,22,22,20,10,22,30,8]);
 const buf=X.write(wb,{bookType:'xlsx',type:'array'});await save(`Minilab_Stock_${today()}.xlsx`,new Blob([buf]))}
/* ---- copia automática diaria en la nube (labs/{id}/respaldos): guarda los últimos 7 días ---- */
const AUTO={dias:7,ok:new Set(),lab:'',busy:false,lista:null,
 listo(c,lab){if(this.lab!==lab){this.lab=lab;this.ok.clear();this.lista=null}this.ok.add(c);if(this.ok.size===COLS.length){clearTimeout(this.t);this.t=setTimeout(()=>this.diaria(),4000)}},
 col(){return Store.fs.collection(Store.fsdb,'labs',Store.labId,'respaldos')},
 doc(id){return Store.fs.doc(Store.fsdb,'labs',Store.labId,'respaldos',id)},
 hecho(v){const k='minilab.auto.'+Store.labId;try{if(v)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return''}},
 async guardar(id,nota){const s=JSON.stringify({app:'Minilab Stock',version:1,fecha:new Date().toISOString(),productos:S.productos,insumos:S.insumos,lotes:S.lotes,movs:S.movs}),T=250000,n=Math.ceil(s.length/T);
  for(let i=0;i<n;i++)await Store.fs.setDoc(this.doc(id+'_'+i),{parte:i,de:id,t:s.slice(i*T,(i+1)*T)});
  await Store.fs.setDoc(this.doc(id),{meta:true,fecha:new Date().toISOString(),partes:n,largo:s.length,nota:nota||'',productos:S.productos.length,insumos:S.insumos.length,lotes:S.lotes.length,movs:S.movs.length});this.lista=null},
 async cargar(){const q=await Store.fs.getDocs(Store.fs.query(this.col(),Store.fs.where('meta','==',true)));this.lista=q.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.fecha.localeCompare(a.fecha));return this.lista},
 async diaria(){const hoy=today();if(this.busy||Store.mode!=='nube'||!Store.labId||!Store.fs||!Store.rol||Store.rol==='ver'||!S.productos.length||this.hecho()===hoy)return;this.busy=true;
  try{const l=await this.cargar();if(!l.some(x=>x.id===hoy)){await this.guardar(hoy);const lim=new Date(Date.now()-this.dias*864e5).toISOString();for(const x of l.filter(x=>x.fecha<lim)){await Store.fs.deleteDoc(this.doc(x.id));for(let i=0;i<x.partes;i++)await Store.fs.deleteDoc(this.doc(x.id+'_'+i))}}
   this.hecho(hoy);if(cur==='exportar')autoLista()}catch(e){console.warn('copia automática',e)}this.busy=false},
 async texto(id){const m=(this.lista||await this.cargar()).find(x=>x.id===id);if(!m)throw 0;let s='';for(let i=0;i<m.partes;i++){const d=await Store.fs.getDoc(this.doc(id+'_'+i));if(!d.exists())throw 0;s+=d.data().t}if(s.length!==m.largo)throw 0;return s}};
const cuandoTx=f=>{const d=new Date(f),k=x=>x.toLocaleDateString('es-CL'),h=d.toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});return(k(d)===k(new Date())?'hoy':k(d)===k(new Date(Date.now()-864e5))?'ayer':'el '+d.toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long'}).replace(',',''))+' a las '+h};
async function autoLista(){const el=$('#autol');if(!el)return;if(Store.mode!=='nube'||!Store.labId){el.innerHTML='<p class="muted">Se activa cuando la app está conectada a la nube.</p>';return}
 try{const l=AUTO.lista||await AUTO.cargar();const e2=$('#autol');if(!e2)return;
  e2.innerHTML=l.length?`<p class="resp"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span><b>Tus datos están respaldados</b><br>Última copia: ${esc(cuandoTx(l[0].fecha))}</span></p><p class="muted small">Se hace sola una vez al día. No tienes que hacer nada.</p>${Store.rol==='admin'?'<button class="btn ghost" data-act="auto-abrir">Recuperar datos</button>':''}`:'<p class="muted">La primera copia se hace sola en unos segundos, con internet.</p>'}
 catch(e){const e2=$('#autol');if(e2)e2.innerHTML='<p class="muted">Sin conexión. Tus datos siguen guardados en este equipo y se respaldan al volver el internet.</p>'}}
function autoAbrir(){const l=AUTO.lista||[];if(!l.length)return;modal('Recuperar datos',`<p>¿A qué día quieres volver? Úsalo solo si se borró o cambió algo por error.</p><label class="f"><span>Día</span><select id="autod">${l.map(x=>opt(x.id,cuandoTx(x.fecha).replace(/^./,c=>c.toUpperCase())+(x.nota?' ('+x.nota+')':''),l[0].id)).join('')}</select></label>`,'<button class="btn ghost" data-act="mclose">Cancelar</button><button class="btn" data-act="auto-rest">Continuar</button>')}
async function autoRest(id){try{toast('Buscando la copia…');const s=await AUTO.texto(id);restore({text:async()=>s},()=>AUTO.guardar(today()+'-antes-'+nowTime().replace(':',''),'antes de restaurar'))}catch(e){toast('No se pudo abrir la copia. Revisa la conexión.','bad')}}
async function backup(){await save(`Respaldo_Minilab_${today()}.json`,JSON.stringify({app:'Minilab Stock',version:1,fecha:new Date().toISOString(),productos:S.productos,insumos:S.insumos,lotes:S.lotes,movs:S.movs,perfil:S.perfil},null,1))}
async function restore(file,antes){try{const j=JSON.parse(await file.text());if(j.app!=='Minilab Stock')throw 0;
 confirmBox('Restaurar respaldo',`<p>Se agregarán o reemplazarán <b>${(j.productos||[]).length}</b> productos, <b>${(j.insumos||[]).length}</b> insumos, <b>${(j.lotes||[]).length}</b> lotes y <b>${(j.movs||[]).length}</b> movimientos del ${esc(fdate((j.fecha||'').slice(0,10)))}.</p>${antes?'<p>El stock vuelve a como estaba ese día. Lo que registraste después sigue en el Historial, pero ya no estará descontado, así que revisa las cantidades. Antes de empezar se guarda una copia de lo actual.</p>':''}`,'Restaurar',async()=>{toast('Restaurando…');if(antes){try{await antes()}catch(e){toast('No restauré: no pude guardar antes una copia de lo actual.','bad');return}}for(const c of COLS)for(const o of j[c]||[])if(o&&typeof o.id==='string')await Store.put(c,o);if(j.perfil)await Store.cfg('perfil',{...DEFP,...j.perfil});toast('Respaldo restaurado');render()})}catch(e){toast('El archivo no es un respaldo de Minilab Stock','bad')}}
const avatarHTML=(cls='')=>S.perfil.foto?`<img class="avatar ${cls}" src="${esc(S.perfil.foto)}" alt="Foto de ${esc(S.perfil.nombre)}">`:`<div class="avatar ${cls}">${esc((S.perfil.nombre||'V').charAt(0).toUpperCase())}</div>`;
async function setFoto(file){try{const url=await new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=ko;r.readAsDataURL(file)});const i=await imgLoad(url);const s=Math.min(i.naturalWidth,i.naturalHeight),c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(i,(i.naturalWidth-s)/2,(i.naturalHeight-s)/2,s,s,0,0,256,256);
 await Store.cfg('perfil',{...S.perfil,foto:c.toDataURL('image/jpeg',.85)});toast('Foto actualizada');render()}catch(e){toast('No se pudo leer la imagen','bad')}}
async function setLogo(file){try{const url=await new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=ko;r.readAsDataURL(file)});const i=await imgLoad(url);const sc=Math.min(1,360/Math.max(i.naturalWidth,i.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*sc);c.height=Math.round(i.naturalHeight*sc);c.getContext('2d').drawImage(i,0,0,c.width,c.height);
 await Store.cfg('logo',{data:c.toDataURL('image/png')});toast('Logo actualizado');render()}catch(e){toast('No se pudo leer la imagen','bad')}}

/* ========== eventos ========== */
/* ---- Efectos: sonido de inicio, vibración y movimiento ---- */
const FX={want:true,played:false,
 on(k){return S.perfil[k]!=='no'},
 reduced(){return matchMedia('(prefers-reduced-motion:reduce)').matches},
 vib(k){if(!this.on('vibra')||!navigator.vibrate)return;try{navigator.vibrate({g:[28],e:[30,70,30],d:[25,60,40,60,70],x:[220]}[k]||[28])}catch(e){}},
 drop(c){const t=c.currentTime+.03,m=c.createGain();m.gain.value=.44;const d=c.createDelay(.5);d.delayTime.value=.17;const f=c.createGain();f.gain.value=.32;const w=c.createGain();w.gain.value=.45;m.connect(c.destination);m.connect(d);d.connect(f);f.connect(d);d.connect(w);w.connect(c.destination);
  [[1,.5],[.7,.22]].forEach((v,i)=>{const s=t+i*.32,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(820*v[0],s);o.frequency.exponentialRampToValueAtTime(280*v[0],s+.13);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v[1],s+.012);g.gain.exponentialRampToValueAtTime(.0001,s+.28);o.connect(g);g.connect(m);o.start(s);o.stop(s+.32)});
  setTimeout(()=>{try{c.close()}catch(e){}},2600)},
 ac:null,
 ctx(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;try{if(!this.ac||this.ac.state==='closed')this.ac=new AC();return this.ac.state==='running'?this.ac:null}catch(e){return null}},
 unlock(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{if(!this.ac||this.ac.state==='closed')this.ac=new AC();if(this.ac.state!=='running')this.ac.resume()}catch(e){}},
 bell(kind){if(!this.on('sonido'))return;const c=this.ctx();if(!c)return;const t0=c.currentTime+.02,out=c.createGain();out.gain.value=kind==='open'?.55:.9;const dl=c.createDelay(.6);dl.delayTime.value=.19;const fb=c.createGain();fb.gain.value=.28;const wet=c.createGain();wet.gain.value=.35;out.connect(c.destination);out.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(c.destination);
  const N=[[1568,0,.5,.05],[1046.5,.11,.9,.045]];
  N.forEach(([f,d,l,v])=>{const o=c.createOscillator(),h=c.createOscillator(),g=c.createGain(),s=t0+d;o.type='sine';h.type='sine';o.frequency.value=f;h.frequency.value=f*2.01;const hg=c.createGain();hg.gain.value=.18;h.connect(hg);hg.connect(g);o.connect(g);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+l);g.connect(out);o.start(s);h.start(s);o.stop(s+l+.05);h.stop(s+l+.05)})},
 start(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  const go=c=>{this.played=true;if(this.on('sonido'))this.drop(c);else try{c.close()}catch(e){}};
  setTimeout(()=>{if(this.played)return;try{const c=new AC();if(c.state==='running')go(c);else c.close()}catch(e){}},350);
  const un=()=>{removeEventListener('pointerdown',un,true);removeEventListener('keydown',un,true);if(this.played)return;try{const c=new AC();c.resume().then(()=>go(c)).catch(()=>{})}catch(e){}};
  addEventListener('pointerdown',un,true);addEventListener('keydown',un,true)},
 run(m){m=m||$('#main');if(!m||this.reduced())return;
  m.querySelectorAll('.kpi b').forEach(b=>{const t=b.textContent.trim();if(!/^\d[\d.]*$/.test(t))return;const T=parseInt(t.replace(/\./g,''),10);if(!(T>0)||T>1e9)return;const t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/950),e=1-Math.pow(1-p,3);b.textContent=p<1?nf(Math.round(T*e)):t;if(p<1)requestAnimationFrame(f)})(t0)});
  m.querySelectorAll('.meter i').forEach(i=>{const w=i.style.width;i.style.transition='none';i.style.width='0';void i.offsetWidth;i.style.transition='';i.style.width=w});
  [...m.querySelectorAll('tbody tr')].slice(0,14).forEach((r,k)=>{try{r.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:420,delay:80+k*45,easing:'cubic-bezier(.22,.7,.2,1)',fill:'backwards'})}catch(e){}})},
 ripple(e){const b=e.target.closest&&e.target.closest('.btn,.chips button,.seg button');if(!b||b.disabled||this.reduced())return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*1.4,s=document.createElement('span');s.className='rip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),650)},
 splash(){const el=$('#splash');if(!el)return;let seen=false;
  if(seen){el.remove();return}el.classList.add('go');setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),500)},1900)}
};
document.addEventListener('pointerdown',e=>{FX.ripple(e);FX.unlock()},true);
/* ---- Campana de avisos ---- */
const DAY=864e5;
function fresh(k,arr){return (arr||[]).includes(k)&&Date.now()-((S.perfil.ts||{})[k]||0)<DAY}
const NT={act(){return alertas()},vis(){return alertas().filter(a=>!fresh(a.k,S.perfil.ocultas))},unread(){return this.vis().filter(a=>!fresh(a.k,S.perfil.leidas))}};
function bellSet(p){const act=new Set(alertas().map(a=>a.k)),o={...S.perfil,...p},ts={...(S.perfil.ts||{})},now=Date.now();['leidas','ocultas'].forEach(f=>{const old=new Set(S.perfil[f]||[]);(o[f]||[]).forEach(k=>{if(!old.has(k)||!ts[k])ts[k]=now})});if(act.size){o.leidas=(o.leidas||[]).filter(k=>act.has(k));o.ocultas=(o.ocultas||[]).filter(k=>act.has(k))}Object.keys(ts).forEach(k=>{if(!act.has(k))delete ts[k]});o.ts=ts;return Store.cfg('perfil',o)}
let bellPrev=-1;
function ringBell(){const b=$('#bellb');if(!b||b.hidden||FX.reduced())return;b.classList.remove('ring');void b.offsetWidth;b.classList.add('ring')}
function updateBell(){const b=$('#bellb');if(!b)return;b.hidden=Store.mode==='login';const mute=S.perfil.campana==='no',u=NT.unread(),n=u.length,sig=(mute?'m':'s')+n;
 if(b.dataset.sig!==sig){b.dataset.sig=sig;b.innerHTML=ic(mute?'bellx':'bell')+(n&&!mute?`<i class="bdg">${n>99?'99+':n}</i>`:'');b.setAttribute('aria-label',mute?'Avisos (campana silenciada)':n?`Avisos: ${n} sin leer`:'Avisos')}
 if(n&&!mute)b.dataset.al=u.some(x=>x.t==='bad')?'bad':'on';else delete b.dataset.al;
 if(n>bellPrev&&n>0&&!mute){if(bellPrev>=0){FX.bell('new');ringBell()}else setTimeout(ringBell,2400)}bellPrev=n}
let bellTick=0;setInterval(()=>{const b=$('#bellb');if(!b||b.hidden||document.hidden||!b.dataset.al)return;bellTick++;if(bellTick%(b.dataset.al==='bad'?2:3)===0)ringBell()},3000);
function openBell(first,tab){tab=tab||'unread';const mute=S.perfil.campana==='no',vis=NT.unread(),nu=vis.length,all=NT.act(),na=all.length;if(!tab||(first&&!nu&&na))tab=(first&&!nu&&na)?'all':'unread';
 const tabs=`<div class="bt"><button class="${tab==='unread'?'on':''}" data-act="bell-tab" data-tab="unread">Sin leer${nu?` <i>${nu}</i>`:''}</button><button class="${tab==='all'?'on':''}" data-act="bell-tab" data-tab="all">Pendientes${na?` <i>${na}</i>`:''}</button></div>`;
 let list;
 if(tab==='all'){list=na?`<div class="nl">${all.map((a,i)=>{const rd=!vis.some(v=>v.k===a.k);return `<div class="ni ${a.t}${rd?' rdn':''}" style="--i:${i}"><button class="nt" data-act="notif-go" data-go="${esc(a.go||'stock')}" data-id="${esc(a.k)}"><em>${a.t==='bad'?'Urgente':'Revisar'}</em><span>${esc(a.txt)}</span>${rd?'<small class="rdl">leído</small>':''}</button></div>`}).join('')}</div>`:`<div class="nok"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M7 12.5l3.2 3.2L17 9"/></svg><b>Sin pendientes</b><span>Stock e insumos están en orden.</span></div>`}
 else list=vis.length?`<div class="nl">${vis.map((a,i)=>`<div class="ni ${a.t}" style="--i:${i}"><button class="nt" data-act="notif-go" data-go="${esc(a.go||'stock')}" data-id="${esc(a.k)}"><em>${a.t==='bad'?'Urgente':'Revisar'}</em><span>${esc(a.txt)}</span></button><button class="icb" data-act="notif-del" data-id="${esc(a.k)}" aria-label="Eliminar aviso">×</button></div>`).join('')}</div>`:`<div class="nok"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M7 12.5l3.2 3.2L17 9"/></svg><b>Todo al día</b><span>${na?`No tienes avisos sin leer. Quedan ${na} pendientes: míralos en «Pendientes».`:'No tienes avisos sin leer.'}</span></div>`;
 modal('Avisos',`${tabs}<div class="row" style="justify-content:flex-end;gap:8px"><button class="btn sm ghost" data-act="notif-mute">${ic(mute?'bell':'bellx')} ${mute?'Activar campana':'Silenciar campana'}</button></div>${list}`,
 `${tab==='unread'&&nu?`<button class="btn ghost" data-act="notif-clear">Eliminar todos</button><button class="btn" data-act="notif-read">Marcar como leídos</button>`:`<button class="btn ghost" data-act="mclose">Cerrar</button>`}`);
 if(first&&nu)FX.bell('open')}
function dissolve(els,then){els=[...els];if(!els.length||FX.reduced()){then();return}els.forEach((e,i)=>{e.style.setProperty('--i',i);e.classList.add('out')});FX.bell('done');setTimeout(then,460+els.length*55)}
let toastT;function toast(m,k=''){const d=document.createElement('div');d.className=k;if(k==='bad'){d.textContent=m;FX.vib('x')}else{d.innerHTML='<svg class="tck" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7 12.5l3.2 3.2L17 9"/></svg><span></span>';d.lastChild.textContent=m;FX.vib(/despach|salida/i.test(m)?'d':/lote .*registrado|elabor/i.test(m)?'e':'g')}$('#toast').appendChild(d);setTimeout(()=>d.remove(),k==='bad'?5200:3200)}
document.addEventListener('input',e=>{if(e.target.classList.contains('lq')){despTotal();return}const el=e.target.closest('[data-f]');if(!el)return;const[g,k]=el.dataset.f.split('.');F[g][k]=el.value;
 if(g==='elab'){if(k==='pid'){const p=P(el.value);F.elab.vol=p?String(p.volUnidad||''):'';F.elab.merma=F.elab.merma||String(S.perfil.merma??5);F.elab.lote='';F.elab.vence='';render();return}
  if(k==='fecha'){F.elab.lote='';F.elab.vence='';const p=P(F.elab.pid);if(p){const a=document.querySelector('[data-f="elab.lote"]'),b=document.querySelector('[data-f="elab.vence"]');if(a)a.value=codLote(p,F.elab.fecha);if(b)b.value=addMonths(F.elab.fecha||today(),vidaMes(p))}}
  $('#elabRes').innerHTML=elabRes();return}
 if(g==='venta'){if(k==='pid'){const p=P(el.value);F.venta.precio=p?String(p.precio||''):'';render();return}$('#ventaRes').innerHTML=ventaRes();return}
 if(g==='calc'){calcRes();return}
 if(g==='exp')return;
 clearTimeout(toastT);toastT=setTimeout(()=>{const pos=el.selectionStart;render();const n=document.querySelector(`[data-f="${el.dataset.f}"]`);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}},el.tagName==='SELECT'||el.type==='month'?0:220)});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.rol){Store.setRol(e.target.dataset.rol,e.target.value).then(()=>toast('Permiso actualizado')).catch(()=>toast('No se pudo cambiar el permiso','bad'));return}if(e.target.id==='logoin'&&e.target.files[0])setLogo(e.target.files[0]);if(e.target.id==='fotoin'&&e.target.files[0])setFoto(e.target.files[0]);if((e.target.id==='scancam'||e.target.id==='scangal')&&e.target.files[0])runScan(e.target.files[0]);if(e.target.id==='restore'&&e.target.files[0])restore(e.target.files[0])});
addEventListener('unhandledrejection',e=>{if(e.reason&&e.reason.message==='ro')e.preventDefault()});
document.addEventListener('submit',e=>{if(e.target.id==='lform'){e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const er=$('#lerr');er.hidden=true;const b=e.target.querySelector('[type=submit]');b.disabled=true;b.textContent='Ingresando…';(LGNEW?Store.fu.createUserWithEmailAndPassword(Store.auth,d.email.trim(),d.pass):Store.fu.signInWithEmailAndPassword(Store.auth,d.email.trim(),d.pass)).catch(x=>{b.disabled=false;b.textContent=LGNEW?'Crear cuenta':'Ingresar';er.hidden=false;const c=x&&x.code||'';er.textContent=/network/.test(c)?'Sin conexión. Revisa tu señal e intenta de nuevo.':c==='auth/email-already-in-use'?'Ese correo ya tiene cuenta. Toca «Ya tengo cuenta» e ingresa con tu contraseña.':c==='auth/weak-password'?'La contraseña debe tener al menos 6 caracteres.':c==='auth/invalid-email'?'Revisa que el correo esté bien escrito.':LGNEW?'No se pudo crear la cuenta. Intenta de nuevo.':'Correo o contraseña incorrectos.'});return}
 if(e.target.id==='pform'){e.preventDefault();const d=Object.fromEntries(new FormData(e.target));Store.cfg('perfil',{...S.perfil,...d,merma:num(d.merma)||0,vel:num(d.vel)||1});Store.syncDatos();toast('Perfil guardado');render()}else e.preventDefault()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#modal').hidden)closeModal();else if(!$('#vsheet').hidden)$('#vsheet').hidden=true}if(e.key==='Enter'&&e.target.id==='vtext'&&!e.shiftKey){e.preventDefault();runCmd(e.target.value)}});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 switch(a){
 case 'login-toggle':LGNEW=!LGNEW;render();break;
 case 'lab-create':b.disabled=true;b.textContent='Creando…';Store.createLab().catch(x=>{b.disabled=false;b.textContent='Crear laboratorio con mis datos';toast('No se pudo crear ('+(x&&x.code||'error')+'). Revisa que las reglas de Firebase estén publicadas.','bad')});break;
 case 'lab-retry':closeModal();Store.boot(Store.user);break;
 case 'team-invite':{const n=($('#tn').value||'').trim(),em=($('#te').value||'').trim().toLowerCase(),r=$('#tr').value;if(!n||!/^\S+@\S+\.\S+$/.test(em)){toast('Escribe el nombre y un correo válido','bad');break}
  Store.invite(n,em,r).then(()=>{toast('Invitación guardada. Avísale que cree su cuenta con '+em);render()}).catch(x=>toast('No se pudo invitar ('+(x&&x.code||'error')+')','bad'));break}
 case 'team-revoke':Store.revoke(id).then(()=>{toast('Invitación quitada');render()});break;
 case 'team-remove':{const m=(Store.lab.miembros||{})[id];confirmBox('Quitar del equipo',`<p>${esc(m?m.nombre||m.email:'Esta persona')} dejará de ver y editar el stock. Lo que ya registró se mantiene.</p>`,'Quitar',()=>Store.removeMember(id).then(()=>toast('Persona quitada del equipo')));break}
 case 'res-desp':{const m=S.movs.find(x=>x.id===id);if(!m)break;confirmBox('Despachar pedido',`<p>${nf(m.cantidad)} u de <b>${esc(m.producto)}</b> para <b>${esc(m.cliente)}</b>. Ya estaban descontadas del stock; quedará registrado como despachado hoy.</p>`,'Despachar',async()=>{await Store.put('movs',{...m,tipo:'despacho',estado:'despachado',fechaReserva:m.fecha,fecha:today()+'T'+nowTime(),detalle:[m.detalle,'Reservado el '+fdate((m.fecha||'').slice(0,10))].filter(Boolean).join(' · '),usuario:S.perfil.nombre,reservadoPor:m.usuario||''});toast(`Despachado: ${nf(m.cantidad)} u a ${m.cliente}`);render()});break}
 case 'res-cancel':{const m=S.movs.find(x=>x.id===id);if(!m)break;confirmBox('Cancelar pedido',`<p>Se devuelven al stock ${nf(m.cantidad)} u de <b>${esc(m.producto)}</b> reservadas para <b>${esc(m.cliente)}</b>.</p>`,'Cancelar pedido',async()=>{for(const x of m.lotes||[]){const l=S.lotes.find(y=>y.id===x.loteId);if(l)await Store.put('lotes',{...l,restante:R(Number(l.restante)+Number(x.cant),2)})}await Store.put('movs',{...m,estado:'cancelado',anulado:true,detalle:[m.detalle,'Pedido cancelado'].filter(Boolean).join(' · ')});toast('Pedido cancelado: unidades devueltas al stock');render()});break}
 case 'desp-res':despGo(id,true);break;
 case 'lote-etq':closeModal();openEtiq(id);break;
 case 'etq-go':{const d=Object.fromEntries(new FormData($('#ef')));const n=Math.min(100,Math.max(1,parseInt(d.n)||10)),alm=(d.alm||'').trim();closeModal();if(alm!==(S.perfil.etqAlm||'2 a 8 °C')&&Store.rol!=='ver')Store.cfg('perfil',{...S.perfil,etqAlm:alm});pdfEtiq(id,n,alm);break}
 case 'guia-open':closeModal();openGuia(id);break;
 case 'guia-go':{const ids=[...document.querySelectorAll('#gf input[name=g]:checked')].map(x=>x.value);if(!ids.length){toast('Marca al menos un producto','bad');break}closeModal();pdfGuia(ids);break}
 case 'repo-go':{const p=P(id);if(!p)break;F.elab={...F.elab,env:'',pid:id,n:String(b.dataset.q||''),vol:String(p.volUnidad||''),merma:F.elab.merma||String(S.perfil.merma??5),lote:'',vence:'',fecha:today()};location.hash='#elaborar';break}
 case 'voice':openVoice();break;
 case 'col-pick':{const i=$('#pf [name=color]');i.value=b.dataset.v;tonoSet($('#pf .tono'),b.dataset.v,0);tonoMarca($('#pf'),b.dataset.v);break}
 case 'auto-abrir':autoAbrir();break;
 case 'auto-rest':autoRest($('#autod').value);break;
 case 'elab-col':{const p=P(F.elab.pid);if(!p)break;TONO={pid:p.id,base:color(b.dataset.v),v:0,open:true};Store.put('productos',{...p,color:color(b.dataset.v)});render();break}
 case 'elab-env':{const p=P(F.elab.pid);if(!p){toast('Primero elige el producto','bad');break}F.elab.env=b.dataset.v;F.elab.envp=p.id;F.elab.vol=volEnv(p,b.dataset.v);render();break}
 case 'desp-pick':openPick();break;
 case 'lote-ver':openLoteInfo(id);break;
 case 'bell':openBell(true);break;
 case 'bell-tab':openBell(false,b.dataset.tab);break;
 case 'notif-go':{const g=b.dataset.go;bellSet({leidas:[...(S.perfil.leidas||[]),b.dataset.id]});closeModal();updateBell();location.hash=g;break}
 case 'notif-del':{const el=b.closest('.ni'),k=id;dissolve([el],()=>{bellSet({ocultas:[...(S.perfil.ocultas||[]),k]});updateBell();openBell()});break}
 case 'notif-read':{const els=document.querySelectorAll('#modal .ni'),ks=NT.unread().map(a=>a.k);dissolve(els,()=>{bellSet({leidas:[...(S.perfil.leidas||[]),...ks]});updateBell();openBell()});break}
 case 'notif-clear':confirmBox('Eliminar todos los avisos','<p>Se quitarán de la campana. Si un problema sigue igual, no volverá a avisar hasta que cambie. En Inicio los avisos se siguen viendo.</p>','Eliminar todos',()=>{const ks=NT.vis().map(a=>a.k);bellSet({ocultas:[...(S.perfil.ocultas||[]),...ks]});updateBell();openBell()});break;
 case 'notif-mute':bellSet({campana:S.perfil.campana==='no'?'si':'no'});updateBell();openBell();break;
 case 'vmic':if(vListening){DICT&&DICT.stop().catch(()=>{})}else startDict();break;
 case 'vclose':$('#vsheet').hidden=true;voiceActive=false;if(vListening&&DICT)DICT.stop().catch(()=>{});break;
 case 'vrun':runCmd($('#vtext').value);break;
 case 'vclear':$('#vtext').value='';$('#vres').innerHTML='';break;
 case 'vex':$('#vtext').value=b.textContent;runCmd(b.textContent);break;
 case 'v-venta':doVenta(F.venta).then(ok=>{if(ok){$('#vres').innerHTML='<div class="alert ok">Venta registrada.</div>';render()}});break;
 case 'v-elab':doElab(F.elab).then(ok=>{if(ok){$('#vres').innerHTML='<div class="alert ok">Lote registrado.</div>';render()}});break;
 case 'v-open-venta':$('#vsheet').hidden=true;location.hash='vender';if(cur==='vender')render();break;
 case 'v-open-elab':$('#vsheet').hidden=true;location.hash='elaborar';if(cur==='elaborar')render();break;
 case 'stop-voice':stopVoice();break;
 case 'speak-resumen':speak(txtResumen());break;
 case 'speak-alertas':{const al=alertas();speak(al.length?al.map(x=>x.voz).join('. ')+'.':'No hay avisos.');break}
 case 'speak-stock':speak(txtStock());break;
 case 'speak-prod':{const p=P(id);if(p)speak(txtProd(p));break}
 case 'speak-elab':speak(txtElab());break;
 case 'test-voice':speak(`Hola ${S.perfil.nombre}, soy la voz de Minilab Stock.`);break;
 case 'cm':chartMode=b.dataset.v;render();break;
 case 'seed':seed();break;
 case 'prod-new':openProd();break;
 case 'prod-edit':openProd(id);break;
 case 'prod-save':saveProd(id);break;
 case 'prod-del':{const p=P(id);closeModal();confirmBox('Eliminar producto',`<p>Se eliminará <b>${esc(p.nombre)}</b> y sus lotes. El historial se conserva.</p>`,'Eliminar',async()=>{for(const l of S.lotes.filter(l=>l.productoId===id))await Store.del('lotes',l.id);await Store.del('productos',id);toast('Producto eliminado');render()});break}
 case 'prod-fechas':openFechas(id);break;
 case 'cli-pick':{const i=document.querySelector('#df [name=cliente]');if(i){i.value=b.dataset.v;document.querySelectorAll('#df .chips button').forEach(x=>x.classList.toggle('on',x===b))}break}
 case 'cli-add':{const i=$('#cli-new');if(i&&i.value.trim())addCliente(i.value).then(ok=>{toast(ok?'Cliente guardado':'Ese cliente ya está en la lista',ok?'':'bad');render()});break}
 case 'cli-del':saveClientes(clientes().filter(x=>x!==b.dataset.v)).then(()=>{toast('Cliente quitado');render()});break;
 case 'lote-edit':openLoteEdit(id);break;
 case 'lote-save':{const d=Object.fromEntries(new FormData($('#lf')));applyLoteEdit(id,num(d.q),d.vence,false);break}
 case 'prod-desp':openDesp(id);break;
 case 'desp-save':despGo(id,false);break;
 case 'v-desp':doDesp(F.desp).then(ok=>{if(ok){$('#vres').innerHTML='<div class="alert ok">Despacho registrado.</div>';render()}});break;
 case 'prod-adj':openAdj('p',id);break;
 case 'rec-add':$('#recRows').insertAdjacentHTML('beforeend',recRow());break;
 case 'rec-del':b.closest('.rec').remove();break;
 case 'ins-new':openIns();break;
 case 'ins-sub':F.ins.sub=b.dataset.v;F.ins.q='';render();break;
 case 'lot-quitar':b.closest('.lf1').remove();if(document.querySelectorAll('#if .lf1').length===1){const u=$('#if [data-act=lot-quitar]');if(u)u.remove()}break;
 case 'ins-scan':openScan();break;
 case 'scan-manual':openScanForm({},'',null);break;
 case 'scan-save':scanSave();break;
 case 'scan-cancel':if(SCX){SCX.cancel=true;try{SCX.w&&SCX.w.terminate()}catch{}}closeModal();break;
 case 'ins-edit':openIns(id);break;
 case 'ins-save':saveIns(id);break;
 case 'ins-del':{const x=I(id);const used=S.productos.filter(p=>(p.receta||[]).some(r=>r.insumoId===id)).map(p=>p.nombre);closeModal();confirmBox('Eliminar insumo',`<p>Se eliminará <b>${esc(x.nombre)}</b>.${used.length?` Está en la receta de: ${esc(used.join(', '))}.`:''}</p>`,'Eliminar',async()=>{await Store.del('insumos',id);toast('Insumo eliminado');render()});break}
 case 'ins-in':openIngreso(id);break;
 case 'ins-in-save':saveIngreso(id);break;
 case 'ins-adj':openAdj('i',id);break;
 case 'adj-save':saveAdj(b.dataset.kind,id);break;
 case 'merma':merma(id);break;
 case 'go-elab':{const p=P(id);F.elab={...F.elab,env:'',pid:id,vol:String(p.volUnidad||''),merma:F.elab.merma||String(S.perfil.merma??5),lote:'',vence:''};location.hash='elaborar';break}
 case 'go-venta':{const p=P(id);F.venta={...F.venta,pid:id,precio:String(p.precio||'')};location.hash='vender';break}
 case 'elab-go':doElab(F.elab).then(ok=>ok&&render());break;
 case 'venta-go':doVenta(F.venta).then(ok=>ok&&render());break;
 case 'anular':{const m=S.movs.find(x=>x.id===id);confirmBox('Anular movimiento',`<p>Se anulará este movimiento y se restituirá el stock correspondiente. Quedará tachado en el historial.</p>`,'Anular',()=>anular(id).then(render));break}
 case 'mclose':closeModal();break;
 case 'vsearch':voiceSearch(b.dataset.key,b);break;
 case 'slot':F.stock.lot=b.dataset.v;render();break;
 case 'scat':F.stock.cat=b.dataset.v;render();break;
 case 'fuente':Store.cfg('perfil',{...S.perfil,fuente:b.dataset.id});render();break;
 case 'theme':Store.cfg('perfil',{...S.perfil,tema:id});render();break;
 case 'wx':WX.open();break;
 case 'wx-son':RAIN.set(!RAIN.on,WX.w.c);break;
 case 'wx-lluvia':RAIN.set(true,WX.w.c);break;
 case 'menu':openMenu();break;
 case 'goinicio':closeModal();location.hash='#inicio';window.scrollTo(0,0);break;
 case 'refresh':doRefresh();break;
 case 'tema':Store.cfg('perfil',{...S.perfil,modo:isDark()?'claro':'oscuro'});render();break;
 case 'modo':Store.cfg('perfil',{...S.perfil,modo:b.dataset.v==='auto'?'':b.dataset.v});render();break;
 case 'file-dl':fileDl();break;
 case 'file-share':fileShare();break;
 case 'install':if(INSTALL){INSTALL.prompt();INSTALL.userChoice.finally(()=>{INSTALL=null;$('#instb').hidden=true;render()})}else toast('En Chrome: menú ⋮ › Instalar app');break;
 case 'logout':confirmBox('Cerrar sesión','<p>Para volver a entrar necesitarás tu correo y contraseña.</p>','Cerrar sesión',()=>Store.fu.signOut(Store.auth));break;
 case 'reset-pass':{const em=(document.querySelector('#lform [name=email]')||{}).value;if(!em){toast('Escribe tu correo primero','bad');break}Store.fu.sendPasswordResetEmail(Store.auth,em.trim()).then(()=>toast('Te enviamos un correo para cambiar la contraseña')).catch(()=>toast('No se pudo enviar el correo','bad'));break}
 case 'mok':{const f=MOK;closeModal();if(f)f();break}
 case 'inv-exp':openInvExp();break;
 case 'inv-pdf':invPdf();break;
 case 'inv-xlsx':invXlsx();break;
 case 'pdf-stock':pdfStock();break;
 case 'pdf-mes':pdfMes();break;
 case 'xlsx':xlsx();break;
 case 'backup':backup();break;
 case 'foto-del':{const q={...S.perfil};delete q.foto;Store.cfg('perfil',q).then(()=>{toast('Foto quitada');render()});break}
 case 'logo-reset':Store.cfg('logo',{data:''}).then(()=>{toast('Logo genérico restablecido');render()});break;
 }});
const _r=render;
/* inicio */
$('#micb').innerHTML=ic('mic');spkUI(false);applyLogo();
if(!F.elab.merma)F.elab.merma=String(DEFP.merma);
route();
const obs=new MutationObserver(()=>{if(cur==='calculadora')calcRes()});obs.observe($('#main'),{childList:true});
if(cur==='calculadora')calcRes();
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL=e;$('#instb').innerHTML=ic('down');$('#instb').hidden=matchMedia('(display-mode: standalone)').matches;if(cur==='perfil')render()});
window.addEventListener('appinstalled',()=>{INSTALL=null;$('#instb').hidden=true;toast('Minilab Stock quedó instalada')});
if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller;let shown=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||shown)return;shown=true;const d=document.createElement('div');d.className='snack';d.innerHTML='<span>Hay una versión nueva de Minilab Stock.</span><button>Actualizar</button>';d.querySelector('button').onclick=()=>location.reload();document.body.appendChild(d)});
 navigator.serviceWorker.register('sw.js').catch(()=>{})}

/* ---- sonido de lluvia (se genera en el momento, sin archivos): nivel 0 llovizna, 1 lluvia, 2 fuerte ---- */
function lluviaPCM(sr,niv){const n=Math.round(sr*8),x=Math.round(sr*.6),R=Math.random,cfg=[[.24,30,.5],[.36,52,.36],[.46,72,.28]][niv],ch=[];
 for(let k=0;k<2;k++){const t=new Float32Array(n+x);let a=0,b=0,c=0,h=0;const l1=1-Math.exp(-2*Math.PI*5200/sr),l2=1-Math.exp(-2*Math.PI*420/sr);
  for(let i=0;i<n+x;i++){const w=R()*2-1;a+=l1*(w-a);b+=l2*(a-b);c+=.02*(w-c);h=a-b;t[i]=(h*1.15+c*(niv?1.5:.7))*cfg[0]*(1+.16*Math.sin(2*Math.PI*i/n*2+k))}
  const o=new Float32Array(n);for(let i=0;i<n;i++){if(i<x){const p=i/x;o[i]=t[i]*Math.sqrt(p)+t[n+i]*Math.sqrt(1-p)}else o[i]=t[i]}ch.push(o)}
 for(let d=0;d<cfg[1]*8;d++){const p=Math.floor(R()*n),f=900+R()*R()*3600,v=cfg[2]*(.15+R()*R()),len=Math.floor(sr*(.012+R()*.03)),pan=R(),gl=Math.sqrt(1-pan),gr=Math.sqrt(pan),dk=5/len;
  for(let i=0;i<len;i++){const e=Math.min(1,i/(sr*.0012))*Math.exp(-i*dk),y=Math.sin(2*Math.PI*f*(1+.25*i/len)*i/sr)*e*v,q=(p+i)%n;ch[0][q]+=y*gl;ch[1][q]+=y*gr}}
 return ch}
const RAIN={on:false,k:'minilab.lluvia2',pcm:{},
 quiere(){try{return localStorage.getItem(this.k)!=='no'}catch(e){return true}},
 nivel(c){return c>=95||c===65||c===67||c===82?2:c>=51&&c<=57?0:1},
 pinta(){const b=$('#wxsn');if(!b)return;b.setAttribute('aria-pressed',this.on);b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>${this.on?'<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a7.8 7.8 0 0 1 0 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg>${this.on?'Silenciar':'Escuchar'}`},
 play(c){if(this.on)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;let ac;try{ac=new AC()}catch(e){return}
  this.on=true;this.ac=ac;this.pinta();
  try{const niv=this.nivel(c),K=niv+'_'+ac.sampleRate,p=this.pcm[K]||(this.pcm[K]=lluviaPCM(ac.sampleRate,niv)),b=ac.createBuffer(2,p[0].length,ac.sampleRate);p.forEach((x,i)=>b.copyToChannel(x,i));
   const s=ac.createBufferSource(),g=ac.createGain(),l=ac.createDynamicsCompressor();l.threshold.value=-8;l.ratio.value=8;s.buffer=b;s.loop=true;g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.linearRampToValueAtTime(1,ac.currentTime+.6);s.connect(g);g.connect(l);l.connect(ac.destination);s.start();this.g=g;
   if(ac.state!=='running')ac.resume().catch(()=>{});
   setTimeout(()=>{if(this.ac===ac&&ac.state!=='running'){this.stop();toast('Toca «Escuchar» para activar el sonido de la lluvia')}},900)}catch(e){this.stop()}},
 fade(v,t){const g=this.g,ac=this.ac;if(!g||!ac)return;const n=ac.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(v,n+t)},
 stop(){const ac=this.ac;this.fade(0,.35);this.on=false;this.ac=this.g=null;if(ac)setTimeout(()=>{try{ac.close()}catch(e){}},450);this.pinta()},
 set(v,c){try{localStorage.setItem(this.k,v?'si':'no')}catch(e){}v?this.play(c):this.stop()},
 trueno(){const ac=this.ac,t=Date.now();if(!this.on||!this.g||!ac||t-(this.tt||0)<9000)return;this.tt=t;const L=ac.sampleRate*4,b=ac.createBuffer(1,L,ac.sampleRate),d=b.getChannelData(0);let a=0;for(let i=0;i<L;i++){const q=i/ac.sampleRate;a+=.018*(Math.random()*2-1-a);d[i]=a*7*Math.min(1,q/.08)*Math.exp(-q*1.25)*(.7+.3*Math.sin(q*9+Math.sin(q*4)*2))}
  const s=ac.createBufferSource();s.buffer=b;s.connect(this.g);s.start(ac.currentTime+.5+Math.random())}};
/* ---- nubes con textura: ruido fractal que se repite de lado a lado, con luz desde arriba ---- */
const NUBE={c:{},
 cfg:{rain:{cov:.30,lo:[62,76,102],hi:[176,192,214],a:.96,base:.62},storm:{cov:.24,lo:[24,28,46],hi:[112,120,152],a:.98,base:.72},snow:{cov:.32,lo:[132,150,178],hi:[240,246,253],a:.92,base:.6},cloud:{cov:.36,lo:[126,144,168],hi:[250,252,255],a:.95,base:.66},psun:{cov:.50,lo:[168,188,214],hi:[255,255,255],a:.95,base:.72},pnight:{cov:.50,lo:[36,48,78],hi:[120,138,176],a:.9,base:.72},fog:{cov:.22,lo:[196,206,214],hi:[240,244,247],a:.62,base:1.3}},
 tex(k,seed){const id=k+seed;if(this.c[id])return this.c[id];const o=this.cfg[k],W=640,H=200,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),im=x.createImageData(W,H),D=new Float32Array(W*H);let z=seed*7919+13;const rnd=()=>{z=(z*1664525+1013904223)>>>0;return z/4294967296};
  const oct=(k==='fog'?[[3,4,.55],[6,8,.27],[12,14,.12],[24,26,.06]]:[[8,3,.48],[16,6,.27],[32,12,.14],[64,23,.075],[128,46,.035]]).map(([n,m,a])=>({n,m,a,g:Float32Array.from({length:n*(m+2)},rnd)})),sm=t=>t*t*(3-2*t);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){let v=0;for(const q of oct){const u=i/W*q.n,w=j/H*q.m,a=u|0,b=w|0,f=sm(u-a),h=sm(w-b),a2=(a+1)%q.n,g=q.g,p=b*q.n;const t=g[p+a]+(g[p+a2]-g[p+a])*f,l=g[p+q.n+a]+(g[p+q.n+a2]-g[p+q.n+a])*f;v+=(t+(l-t)*h)*q.a}
   const y=j/H,m=k==='fog'?.0:Math.max(0,(y-o.base*.45)/(o.base*.75));D[j*W+i]=v-m*m*.55}
  const cl=v=>v<0?0:v>1?1:v;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const d=D[j*W+i],al=sm(cl((d-o.cov)/.2)),up=D[Math.max(0,j-9)*W+(i+6)%W],lt=cl(.56+(d-up)*3.1-(d-o.cov)*.8),p=(j*W+i)*4;for(let q=0;q<3;q++)im.data[p+q]=o.lo[q]+(o.hi[q]-o.lo[q])*lt;im.data[p+3]=255*al*o.a}
  x.putImageData(im,0,0);return this.c[id]=cv}};
document.addEventListener('keydown',e=>{const b=e.target;if((e.key==='Enter'||e.key===' ')&&b.matches&&b.matches('#wx')){e.preventDefault();b.click()}});
document.addEventListener('visibilitychange',()=>RAIN.fade(document.hidden?0:1,.4));
const WX={k:'minilab.wx',
 ico(c,d){const st='fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';const cl='<path d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5 4.25 4.25 0 0 0 7 18z"/>';
  if(c===0)return d?`<svg viewBox="0 0 24 24" ${st}><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`:`<svg viewBox="0 0 24 24" ${st}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;
  if(c<=2)return `<svg viewBox="0 0 24 24" ${st}><circle cx="9" cy="8" r="3"/><path d="M9 2.5v1M3.5 8h1M5.1 4.1l.7.7M7 20h9.5a3.5 3.5 0 0 0 .5-6.96A4.8 4.8 0 0 0 8 14a3 3 0 0 0-1 6z"/></svg>`;
  if(c===3)return `<svg viewBox="0 0 24 24" ${st}>${cl}</svg>`;
  if(c<=48)return `<svg viewBox="0 0 24 24" ${st}><path d="M4 9h16M6 13h12M8 17h8"/></svg>`;
  if(c>=95)return `<svg viewBox="0 0 24 24" ${st}>${cl.replace('18h10','15h10').replace('7 9.5','7 6.5')}<path d="M12 14l-2 4h3l-2 4"/></svg>`;
  if(c>=71&&c<=77||c>=85)return `<svg viewBox="0 0 24 24" ${st}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/></svg>`;
  if(c>=51)return `<svg viewBox="0 0 24 24" ${st}>${cl.replace('18h10','15h10').replace('7 9.5','7 6.5')}<path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5"/></svg>`;
  return `<svg viewBox="0 0 24 24" ${st}>${cl}</svg>`},
 txt(c){return c===0?'Despejado':c<=2?'Poco nublado':c===3?'Nublado':c<=48?'Neblina':c<=57?'Llovizna':c<=67?'Lluvia':c<=77?'Nieve':c<=82?'Chubascos':c>=95?'Tormenta':'Nieve'},
 show(w){const el=$('#wx');if(!el||!w)return;this.w=w;el.innerHTML=this.ico(w.c,w.d)+`<div><b>${Math.round(w.t)}°C</b><small>Osorno · ${this.txt(w.c)}</small></div>`;el.hidden=false;el.setAttribute('data-act','wx');el.setAttribute('role','button');el.tabIndex=0},
 kind(c,d){return c>=95?'storm':(c>=71&&c<=77)||c===85||c===86?'snow':(c>=51&&c<=67)||(c>=80&&c<=82)?'rain':c===45||c===48?'fog':c===3?'cloud':c<=2?(d?(c===0?'sun':'psun'):(c===0?'night':'pnight')):'cloud'},
 dia(i){const f=new Date();f.setDate(f.getDate()+i);return i===0?'Hoy':i===1?'Mañana':f.toLocaleDateString('es-CL',{weekday:'long'}).replace(/^./,x=>x.toUpperCase())},
 open(){const w=this.w;if(!w)return;const k=this.kind(w.c,w.d),llu=k==='rain'||k==='storm';const dd=w.dd||[];const lo=Math.min(...dd.map(x=>x.mn),w.t),hi=Math.max(...dd.map(x=>x.mx),w.t),sp=Math.max(1,hi-lo);
  const dl=dd.map((x,i)=>`<div class="wxd"><span>${this.dia(i).slice(0,3)}</span><i>${this.ico(x.c,true)}</i><b>${Math.round(x.mx)}°<small>${Math.round(x.mn)}°</small></b><em>${Math.round(x.p)}%</em></div>`).join('');
  const m=(l,v,u,p)=>`<div class="wxc"><small>${l}</small><b>${v}<i>${u}</i></b>${p!=null?`<div class="wxp"><u style="width:${Math.max(4,Math.min(100,p))}%"></u></div>`:''}</div>`;
  modal('Tiempo en Osorno',`<div class="wxs wx-${k}"${llu?' data-act="wx-lluvia"':''}><canvas id="wxc"></canvas>${llu?'<button type="button" class="wxsn" id="wxsn" data-act="wx-son"></button>':''}<div class="wxo"></div><div class="wxt"><span>OSORNO</span><span class="wxl2">EN VIVO</span></div><div class="wxi"><b>${Math.round(w.t)}<i>°C</i></b><div class="wxs2"><div>${this.ico(w.c,w.d)}</div><span>${this.txt(w.c)}</span></div></div></div>
  <div class="wxg">${m('Sensación',w.ap!=null?Math.round(w.ap):'—','°',null)}${m('Humedad',w.h!=null?Math.round(w.h):'—','%',w.h)}${m('Viento',w.v!=null?Math.round(w.v):'—',' km/h',w.v!=null?w.v/60*100:null)}</div>
  ${dl?`<div class="wxl">${dl}</div>`:''}<p class="wxf">Fuente: Open-Meteo · actualizado ${new Date(w.at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'})}</p>`,'<button class="btn" data-act="mclose">Cerrar</button>');
  const mb=$('#modal .mbox');if(mb)mb.classList.add('wxm');
  this.anim(k);if(llu){RAIN.pinta();if(RAIN.quiere())RAIN.play(w.c)}},
 anim(k){const cv=$('#wxc');if(!cv)return;const box=cv.parentElement,W=box.clientWidth,H=box.clientHeight,dp=Math.min(2,window.devicePixelRatio||1);cv.width=W*dp;cv.height=H*dp;const x=cv.getContext('2d');x.setTransform(dp,0,0,dp,0,0);const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R=(a,b)=>a+Math.random()*(b-a),llu=k==='rain'||k==='storm',sol=k==='sun'||k==='psun',noc=k==='night'||k==='pnight',cx=W*.8,cy=H*.32;
  const N=k==='rain'?(this.w&&RAIN.nivel(this.w.c)===0?70:120):k==='storm'?170:k==='snow'?80:noc?55:0;
  const P=Array.from({length:N},()=>{const z=Math.random();return{x:R(-20,W+30),y:R(-H,H),z,r:R(.4,1.3),f:R(0,6)}});
  const tx=NUBE.cfg[k]?[NUBE.tex(k,1),NUBE.tex(k,2)]:[],lay=(im,sp,h,y,a,t)=>{const w=W*2.1,o=(t*sp)%w;x.globalAlpha=a;x.drawImage(im,-o,y,w,h);x.drawImage(im,w-o,y,w,h);x.globalAlpha=1};
  let t=0,la=performance.now(),fl=0,bx=0,bolt=null,nx=R(1.5,4);
  const rayo=()=>{let a=bx,b=H*.3;const p=[[a,b]];while(b<H*.95){a+=R(-9,9);b+=R(6,13);p.push([a,b])}return p};
  const fr=n=>{if(!cv.isConnected)return;const dt=Math.min(.05,Math.max(0,((n||la)-la)/1000));la=n||la;t+=dt;x.clearRect(0,0,W,H);
   if(noc){P.forEach(p=>{x.fillStyle=`rgba(255,255,255,${.25+.6*Math.abs(Math.sin(t*.9+p.f))})`;x.beginPath();x.arc(p.x,Math.abs(p.y)*.85,p.r*.75,0,7);x.fill()});const g=x.createRadialGradient(cx,cy,8,cx,cy,H*.7);g.addColorStop(0,'rgba(214,226,255,.4)');g.addColorStop(1,'rgba(214,226,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);const m=x.createRadialGradient(cx-5,cy-5,2,cx,cy,17);m.addColorStop(0,'#fffdf0');m.addColorStop(1,'#d5d7e4');x.fillStyle=m;x.beginPath();x.arc(cx,cy,16,0,7);x.fill()}
   if(sol){const b=1+.03*Math.sin(t*1.1);let g=x.createRadialGradient(cx,cy,4,cx,cy,H*1.25*b);g.addColorStop(0,'rgba(255,244,205,.95)');g.addColorStop(.16,'rgba(255,228,150,.55)');g.addColorStop(.5,'rgba(255,214,130,.16)');g.addColorStop(1,'rgba(255,214,130,0)');x.fillStyle=g;x.fillRect(0,0,W,H);g=x.createRadialGradient(cx,cy,2,cx,cy,19);g.addColorStop(0,'#fffef6');g.addColorStop(.75,'#fff0b8');g.addColorStop(1,'rgba(255,232,150,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,19,0,7);x.fill()}
   if(tx[0]){lay(tx[1],3.2,H*(k==='fog'?1.3:.95),-H*.12,.6,t+40);
    if(k==='storm'&&!red){if((nx-=dt)<=0&&fl<=0){fl=1;nx=R(3,8);bx=R(W*.35,W*.9);bolt=Math.random()<.6?rayo():null;RAIN.trueno()}
     if(fl>0){const g=x.createRadialGradient(bx,H*.25,4,bx,H*.25,W*.6);g.addColorStop(0,`rgba(226,232,255,${fl*.85})`);g.addColorStop(1,'rgba(190,205,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);if(bolt&&fl>.35){x.strokeStyle=`rgba(245,248,255,${fl})`;x.lineWidth=1.6;x.lineJoin='round';x.shadowColor='#b9c8ff';x.shadowBlur=10;x.beginPath();bolt.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.shadowBlur=0}fl-=dt*2.4}}
    lay(tx[0],7,H*(k==='fog'?1.25:1.02),k==='fog'?-H*.1:-H*.1,k==='psun'||k==='pnight'?.95:.9,t)}
   if(llu){x.lineCap='round';P.forEach(p=>{const v=150+p.z*270,l=5+p.z*13;p.y+=v*dt;p.x-=v*.13*dt;if(p.y>H+12){p.y=R(-40,-8);p.x=R(-10,W+40)}x.strokeStyle=`rgba(208,226,250,${.13+p.z*.42})`;x.lineWidth=.5+p.z*.8;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-l*.13,p.y+l);x.stroke()});const g=x.createLinearGradient(0,H*.6,0,H);g.addColorStop(0,'rgba(170,190,220,0)');g.addColorStop(1,'rgba(170,190,220,.16)');x.fillStyle=g;x.fillRect(0,H*.6,W,H*.4)}
   if(k==='snow'){x.fillStyle='#fff';P.forEach(p=>{p.y+=(12+p.z*26)*dt;if(p.y>H+4){p.y=-6;p.x=R(0,W)}x.globalAlpha=.35+p.z*.6;x.beginPath();x.arc(p.x+Math.sin(t*.8+p.f)*7,p.y,.8+p.z*1.8,0,7);x.fill()});x.globalAlpha=1}
   if(!red)requestAnimationFrame(fr)};fr()},
 async load(){let c=null;try{c=JSON.parse(localStorage.getItem(this.k)||'null')}catch(e){}
  if(c)this.show(c);if(c&&Date.now()-c.at<9e5)return;
  try{const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=-40.5742&longitude=-73.1347&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=4&timezone=America%2FSantiago');if(!r.ok)return;const J=await r.json(),j=J.current,dy=J.daily||{};const w={t:j.temperature_2m,ap:j.apparent_temperature,h:j.relative_humidity_2m,v:j.wind_speed_10m,c:j.weather_code,d:j.is_day===1,at:Date.now(),dd:(dy.time||[]).map((_,i)=>({c:dy.weather_code[i],mx:dy.temperature_2m_max[i],mn:dy.temperature_2m_min[i],p:dy.precipitation_probability_max[i]||0}))};try{localStorage.setItem(this.k,JSON.stringify(w))}catch(e){}this.show(w)}catch(e){}},
 start(){this.load();setInterval(()=>{if(!document.hidden)this.load()},9e5)}};
FX.start();FX.splash();WX.start();
Store.init();
}
