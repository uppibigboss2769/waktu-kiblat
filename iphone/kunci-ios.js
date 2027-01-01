/* jambatan bagi halaman bayaran pada iPhone */
(function(){var Z=window.Lesen,q=new URLSearchParams(location.search),baru=q.has('baru'),U=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(U)||(/Macintosh/.test(U)&&navigator.maxTouchPoints>1),pasang=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches,ralat='',n=0,sibuk=false;
if(!ios&&!pasang){location.replace('../pelita/');return}
function masuk(){location.replace('./'+location.hash)}
async function hantar(){try{await Z.mohon();ralat=''}catch(e){ralat='internet'}lukis()}
window.K={sedia:Z.pulih().then(Z.semakKod).catch(function(){}).then(function(){if(Z.sah()&&!baru){masuk();return new Promise(function(){})}}),pasang:pasang,
 keadaan:function(){return JSON.stringify({d:Z.b('d'),nama:Z.b('nama'),pilih:+Z.b('pilih')||0,bayar:+Z.b('bayar')||0,pernah:Z.tamat()>0,sah:Z.sah(),tamat:Z.selama()?0:Z.tamat(),qr:Z.b('sampai')?Z.penjual():null,lain:Z.dompet(),terus:q.has('terus')?Z.pelan():0,ralat:ralat,tng:false,en:false})},
 mohon:function(a,s){Z.t('nama',a.trim());Z.t('pilih',s);Z.t('mohon','');Z.t('sampai','');Z.t('bayar','');hantar()},bayar:function(){Z.t('bayar',Date.now());Z.t('mohon','');hantar()},lupa:function(){Z.t('pilih','');Z.t('bayar','')},
 kod:function(s){return Z.guna(s,true)},masuk:masuk,pemulihan:function(){return Z.b('kod')},
 salin:function(s){if(navigator.clipboard)navigator.clipboard.writeText(s).catch(function(){})},
 galeri:function(u){var B=atob(u.split(',')[1]),f=new File([Uint8Array.from(B,function(c){return c.charCodeAt(0)})],'QR-Pelita-Muslim.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){});return true}return false}};
/* setiap 1.5 saat dalam 5 minit pertama selepas kembali atau menekan "sudah bayar"; selepas itu setiap 9 saat */
var mula=Date.now(),balik=true,es=null,sudah=false;
function siap(){if(sudah||!Z.sah())return;sudah=true;if(es)es.close();Z.t('pilih','');Z.t('bayar','');terima();/* sahkan kepada Pelulus bahawa lesen sudah diterima oleh pemasangan ini */Z.mohon().catch(function(){})}
async function pusing(){if(sibuk||sudah||document.hidden||!pasang)return;var z=Date.now(),beli=+Z.b('pilih')>0,i=n++;if(!Z.b('nama')||!(beli||!Z.sah()))return;if(!(beli&&(z-mula<3e5||z-(+Z.b('bayar')||0)<3e5))&&i%6&&!balik)return;sibuk=true;
 try{var ada=false,g=null,m=z-(+Z.b('mohon')||0);try{ada=await Z.semakAwan()}catch(e){g=e}if(beli&&!es)es=await Z.strim(siap).catch(function(){return null});if(!ada&&(m>12e5||(balik&&beli&&m>15e3)))await Z.mohon();balik=false;if(!ada&&(i%18===0||(g&&i%6===0)))ada=await Z.semak();if(ada&&Z.sah()){sibuk=false;siap();return}ralat=''}catch(e){ralat='internet'}sibuk=false;if(!sudah)lukis()}
K.sedia.then(function(){if(pasang){Z.qr().catch(function(){});pusing();setInterval(pusing,1500);document.addEventListener('visibilitychange',function(){if(document.hidden){if(es){es.close();es=null}}else{mula=Date.now();balik=true;pusing()}})}});
})();
