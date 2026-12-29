/* bahagian telefon bagi versi Safari/pelayar: menggantikan jambatan asli Android */
(function(){if(window.Asli)return;
var J=[],tj=null,A=null,ctxH=false,pend=null,dengar=false,sahKompas=false;
var L=function(m,e){return document.documentElement.lang==='en'?e:m};
function simpan(k,v){try{localStorage.setItem('w_'+k,v)}catch(e){}}function baca(k,d){try{return localStorage.getItem('w_'+k)||d}catch(e){return d}}
function henti(){if(A){A.pause();if(A._u)URL.revokeObjectURL(A._u);A=null}var n=document.querySelector('.notis.w');if(n)n.remove()}
function sepanduk(t,x,b){var o=document.querySelector('.notis.w');if(o)o.remove();var n=document.createElement('div');n.className='notis w';n.setAttribute('role','alert');n.innerHTML='<span style="flex:1"><b></b><i style="font-style:normal"></i></span>';n.querySelector('b').textContent=t;n.querySelector('i').textContent=x;if(b){var k=document.createElement('button');k.textContent=L('Berhenti','Stop');k.style.cssText='min-height:44px;padding:0 16px;border-radius:22px;background:#1c1510;color:#fff';k.onclick=function(e){e.stopPropagation();henti()};n.appendChild(k)}else setTimeout(function(){n.remove()},9000);(document.getElementById('app')||document.body).appendChild(n)}
/* Safari hanya membenarkan bunyi selepas sentuhan pertama; pemain yang sama dibuka kuncinya */
/* pemain azan */
var P=new Audio();P.preload='auto';var SENYAP='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
addEventListener('pointerup',function buka(){P.src=SENYAP;var r=P.play();if(r)r.then(function(){ctxH=true},function(){});removeEventListener('pointerup',buka)});
async function bunyi(nama){var j=nama==='Subuh'?'subuh':'biasa',p=baca(j==='subuh'?'azanSubuh':'azanBiasa','asal'),r=null;
 if(p==='sendiri')try{r=await(await caches.open('sendiri')).match('/sendiri-'+j)}catch(e){}
 if(!r)r=await fetch('azan/'+(j==='subuh'?'subuh':p==='dua'?'dua':'satu')+'.mp3');henti();P._u=URL.createObjectURL(await r.blob());P.src=P._u;P.volume=+baca('kuat','1');A=P;P.onended=henti;return P.play()}
function siar(p){if(p[1]==='S'){sepanduk(L(p[2]+' dalam '+p[4]+' minit',p[2]+' in '+p[4]+' minutes'),p[5]+' · '+p[6]);return}
 var c=p[3]==='azan';if(p[3]==='tutup')return;sepanduk(L('Waktu '+p[2],p[2]+' time'),p[5]+' · '+p[6],c);if(c)bunyi(p[2]).catch(function(){});if(navigator.vibrate&&p[3]!=='senyap')navigator.vibrate([400,200,400])}
function pasang(){clearTimeout(tj);var n=Date.now();while(J.length&&+J[0][0]<n-60000)J.shift();if(!J.length)return;tj=setTimeout(function(){if(+J[0][0]<=Date.now()+50){siar(J.shift())}pasang()},Math.max(0,Math.min(3e5,+J[0][0]-n)))}
document.addEventListener('visibilitychange',function(){if(!document.hidden){pasang();if(window.asli)asli.sambung()}});
/* kompas */
function orien(e){var s=(screen.orientation&&screen.orientation.angle)||window.orientation||0,h=null,r=Math.PI/180,c=Math.acos(Math.max(-1,Math.min(1,Math.cos((e.beta||0)*r)*Math.cos((e.gamma||0)*r))))/r;
 if(e.webkitCompassHeading!=null&&e.webkitCompassHeading>=0)h=e.webkitCompassHeading+s;else if(e.absolute&&e.alpha!=null)h=360-e.alpha+s;
 if(!window.asli)return;if(h!=null){if(!sahKompas){sahKompas=true;asli.ada(true,true)}asli.arah((h+360)%360,c,e.webkitCompassAccuracy>0?e.webkitCompassAccuracy:-1)}if(e.alpha!=null&&!(e.absolute&&e.type!=='deviceorientationabsolute'))asli.giro((360-e.alpha+s+360)%360)}
function mulaD(){if(dengar)return;dengar=true;addEventListener('deviceorientation',orien);addEventListener('deviceorientationabsolute',orien);setTimeout(function(){if(!sahKompas&&window.asli)asli.ada(false,false)},2500)}
window.Asli={web:true,langganan:function(){return Lesen.selama()?'-':Lesen.tarikh(document.documentElement.lang==='en')},perbaharui:function(){location.href='kunci.html?baru=1'},
 jadual:function(s){J=s.split('\n').filter(Boolean).map(function(l){return l.split('|')});pasang();return''+J.length},set:function(k,v){simpan(k,v)},izin:function(){return'1,1,1'},minta:function(){},
 lokasi:function(){if(!navigator.geolocation)return asli.gps('gagal');asli.gps('cari');navigator.geolocation.getCurrentPosition(function(p){asli.lokasi(p.coords.latitude,p.coords.longitude,p.coords.accuracy,true,false)},function(e){asli.gps(e.code===1?'tolak':'gagal')},{enableHighAccuracy:true,timeout:60000,maximumAge:30000})},
 kompas:function(h){if(!h){if(dengar){dengar=false;removeEventListener('deviceorientation',orien);removeEventListener('deviceorientationabsolute',orien)}return}var D=window.DeviceOrientationEvent;if(D&&D.requestPermission){if(pend)return;pend=D.requestPermission().then(function(r){pend=null;if(r==='granted')mulaD();else asli.ada(false,false,true)},function(){pend=null})}else mulaD()},
 rangkaian:function(){return navigator.onLine},cuba:function(n){bunyi(n).then(function(){sepanduk(L('Percubaan azan '+n,'Adhan test: '+n),'',true)},function(){sepanduk(L('Azan tidak dapat dimainkan','The adhan could not be played'),'')})},ujiPenggera:function(){},henti:henti,getar:function(m){if(navigator.vibrate)navigator.vibrate(m)},
 bar:function(g){var m=document.querySelector('meta[name=theme-color]');if(m)m.content=g?'#f1e3c8':'#241a22'},
 pilihAudio:function(j){var i=document.createElement('input');i.type='file';i.accept='audio/*';i.onchange=async function(){var f=i.files[0];if(!f)return;if(f.size>31457280)return asli.audio(j,null);try{await(await caches.open('sendiri')).put('/sendiri-'+j,new Response(f,{headers:{'content-type':f.type||'audio/mpeg'}}));asli.audio(j,f.name)}catch(e){asli.audio(j,null)}};i.click()},
 /* fail kalendar: peringatan oleh telefon sendiri walaupun aplikasi ditutup */
 ics:function(hari){var z=function(t){return new Date(+t).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'},had=Date.now()+(hari||60)*864e5,x=function(s){return String(s).replace(/([,;\\])/g,'\\$1')},O=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Waktu Kiblat//MS','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:'+L('Waktu Solat','Prayer Times')],W={};
  J.forEach(function(p){if(p[1]==='S')W[p[2]+Math.round((+p[0]-700)/6e4+ +p[4])]=p[4]});
  J.forEach(function(p){if(p[1]!=='M'||+p[0]>had)return;O.push('BEGIN:VEVENT','UID:'+p[2]+'-'+p[0]+'@waktu-kiblat','DTSTAMP:'+z(Date.now()),'DTSTART:'+z(p[0]),'DTEND:'+z(+p[0]+6e5),'SUMMARY:'+x(p[2]+' '+p[5]),'LOCATION:'+x(p[6]),'TRANSP:TRANSPARENT');var a=['PT0S'],w=W[p[2]+Math.round(+p[0]/6e4)];if(p[3]==='senyap')a=[];if(w)a.push('-PT'+w+'M');a.forEach(function(t){O.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+x(p[2]),'TRIGGER:'+t,'END:VALARM')});O.push('END:VEVENT')});O.push('END:VCALENDAR');return O.join('\r\n')+'\r\n'},
 kalendar:async function(){var t=this.ics(60),B=new Blob([t],{type:'text/calendar'});try{if(navigator.serviceWorker&&navigator.serviceWorker.controller){await(await caches.open('kal')).put('waktu.ics',new Response(B,{headers:{'content-type':'text/calendar; charset=utf-8'}}));location.href='waktu.ics';return}}catch(e){}var a=document.createElement('a');a.href=URL.createObjectURL(B);a.download='waktu-solat.ics';a.click()}};
/* simpanan luar talian */
if('serviceWorker'in navigator){navigator.serviceWorker.register('sw.js').then(function(r){var s=r.installing;if(s&&!navigator.serviceWorker.controller){s.addEventListener('statechange',function(){if(s.state==='activated')sepanduk(L('Sedia tanpa internet','Ready offline'),L('Aplikasi sudah disimpan dalam telefon ini.','The app is now stored on this phone.'))})}}).catch(function(){});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}
})();
