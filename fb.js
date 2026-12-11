/* Firebase : contenu publié du site (Firestore) et images envoyées depuis l'admin.
   La configuration ci-dessous est publique par nature : la sécurité vient des règles Firestore,
   qui n'autorisent l'écriture qu'aux deux adresses de l'admin. */
window.FB_CFG={apiKey:"AIzaSyA8gMBL6Hv6f9QENK2erG5xm0mWWYBfM0g",authDomain:"sacha-wiernik-site.firebaseapp.com",projectId:"sacha-wiernik-site",appId:"1:733013680829:web:fd58593ac031fd41c34dd4"};
window.FB_EDITORS=['sacha@sachawiernik.com','jlbwebsitemaking@gmail.com','leberrejonathan@gmail.com'];
window.FS_DOCS='https://firestore.googleapis.com/v1/projects/sacha-wiernik-site/databases/(default)/documents/';
(function(){
  const key='?key='+FB_CFG.apiKey;
  /* contenu publié : Firestore d'abord, contenu.js en secours (délai max 3 s) */
  const load=fetch(FS_DOCS+'site/contenu'+key,{cache:'no-store'})
    .then(r=>r.ok?r.json():null)
    .then(j=>{const s=j&&j.fields&&j.fields.json&&j.fields.json.stringValue;if(s){window.CONTENU=JSON.parse(s);window.CONTENU_SRC='firebase'}})
    .catch(()=>{});
  window.SW_READY=Promise.race([load,new Promise(r=>setTimeout(r,3000))]);

  /* images "fs:ID" : chargées à la demande depuis Firestore */
  const cache={};
  window.fsImg=id=>cache[id]||(cache[id]=fetch(FS_DOCS+'media/'+encodeURIComponent(id)+key)
    .then(r=>r.ok?r.json():null).then(j=>(j&&j.fields&&j.fields.d&&j.fields.d.stringValue)||'').catch(()=>''));
  /* images pas encore publiées (aperçu depuis l'admin) */
  try{window.FS_LOCAL=JSON.parse(localStorage.getItem('sw-admin-media'))||{}}catch(_){window.FS_LOCAL={}}
  const fix=(el,attr)=>{const v=el.getAttribute(attr);if(!v||v.slice(0,3)!=='fs:')return;
    const id=v.slice(3);el.setAttribute(attr,'');
    (FS_LOCAL[v]?Promise.resolve(FS_LOCAL[v]):fsImg(id)).then(d=>{if(d&&el.getAttribute(attr)==='')el.setAttribute(attr,d)})};
  const scan=n=>{if(n.nodeType!==1)return;
    if(n.matches('img[src^="fs:"]'))fix(n,'src');if(n.matches('video[poster^="fs:"]'))fix(n,'poster');
    n.querySelectorAll&&n.querySelectorAll('img[src^="fs:"],video[poster^="fs:"]').forEach(e=>fix(e,e.tagName==='IMG'?'src':'poster'))};
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes')scan(m.target);else m.addedNodes.forEach(scan)}})
    .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','poster']});
  addEventListener('DOMContentLoaded',()=>scan(document.body));
})();
