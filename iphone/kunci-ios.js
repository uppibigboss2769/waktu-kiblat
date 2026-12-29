/* jambatan bagi halaman bayaran pada iPhone */
(function(){var Z=window.Lesen,q=new URLSearchParams(location.search),baru=q.has('baru'),U=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(U)||(/Macintosh/.test(U)&&navigator.maxTouchPoints>1),pasang=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches,ralat='',n=0,sibuk=false;
if(!ios&&!pasang){location.replace('../plus/');return}
function masuk(){location.replace('./'+location.hash)}
async function hantar(){try{await Z.mohon();ralat=''}catch(e){ralat='internet'}lukis()}
window.K={sedia:Z.pulih().then(Z.semakKod).catch(function(){}).then(function(){if(Z.sah()&&!baru){masuk();return new Promise(function(){})}}),pasang:pasang,
 keadaan:function(){return JSON.stringify({d:Z.b('d'),nama:Z.b('nama'),pilih:+Z.b('pilih')||0,bayar:+Z.b('bayar')||0,pernah:Z.tamat()>0,sah:Z.sah(),tamat:Z.selama()?0:Z.tamat(),qr:Z.b('sampai')?Z.penjual():null,ralat:ralat,tng:false,en:/^en/i.test(navigator.language||'')})},
 mohon:function(a,s){Z.t('nama',a.trim());Z.t('pilih',s);Z.t('mohon','');Z.t('sampai','');Z.t('bayar','');hantar()},bayar:function(){Z.t('bayar',Date.now());Z.t('mohon','');hantar()},lupa:function(){Z.t('pilih','');Z.t('bayar','')},
 kod:function(s){return Z.guna(s,true)},masuk:masuk,pemulihan:function(){return Z.b('kod')},
 salin:function(s){if(navigator.clipboard)navigator.clipboard.writeText(s).catch(function(){})},
 galeri:function(u){var B=atob(u.split(',')[1]),f=new File([Uint8Array.from(B,function(c){return c.charCodeAt(0)})],'QR-Pelita-Muslim.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){});return true}return false}};
async function pusing(){if(sibuk||document.hidden||!pasang)return;sibuk=true;try{if(n++%18===0)await Z.qr().catch(function(){});if(Z.b('nama')&&(+Z.b('pilih')||!Z.sah())){if(Date.now()-(+Z.b('mohon')||0)>12e5)await Z.mohon();if(await Z.semak()&&Z.sah()){Z.t('pilih','');Z.t('bayar','');terima();sibuk=false;return}}ralat=''}catch(e){ralat='internet'}sibuk=false;lukis()}
K.sedia.then(function(){if(pasang){pusing();setInterval(pusing,10000);document.addEventListener('visibilitychange',pusing)}});
})();
