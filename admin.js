(async function(){
var LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4CAMAAAAOusbgAAAASFBMVEVjY2Obm5ssLiTg4OCQsRYAAADC7h5Wag10jhKx2Bs5RggAAAAAAAD+/v7F8h/Q/SAAAAAAAAAAAAAAAAAAAADFxcW2trYWFxQXxfNMAAAAGHRSTlP//////5T///////4A////T8uvL2n///9db/anAAADGElEQVR42uWb7XLjIAxFBYRsWmqbL+P3f9N1O23GTmxLYIi2s/d3JmckJJCRgI9cBRu1d858yzmvow3ZfwN50OjvxLWcj6EVOHqDyMf6YJyaySaBgzYZ0qES2HqTKW8rgK0zBXL2JLgMS0EfgoM3J+RDKTiak4pF4HPmokZDM3MRo/fA2lSSzgM7U00uAxxMVQUq2JrKsjRwde4mGV7B3SLDS7gbZHgN95kMTeP5ILYfwKahjsCuJdjtg7VpKr0Htqax7DY4mOYKm2DXHuy2wDkHsAQh0jgrCQBZdDxDdiZJSKpbSQmYsnPqDiYWOpC6TSUgFkOPYFJET6C6XSnIii/IiKwjLBnt1mCCwXLsUCVJTmagGgwdRQSj3RKMGyw6ogTRZCCF9DR2ZCVaYANls5xUl6GRFNhAOJW2uGoUXxpVPlnfwcgPn/w8LrdJCWPuOv+AY15ciaeckY8/AXzHBjS0AMNuoBUeXoB5WhLzdL2tSdTXgHl6tYBpIu5suK8B8TRkBM3i4JpQX8Oxp1eZhG5KifzLT3CgGpzwA+Db22rC9xA4XuKFwYpSZQjiGRVnsCcavIwXebvJvVqBVIP5GexoIb1ctvdhGK5/zpWb8EHM4aWjL8P12g9vZ9ABLM3Tqzi9DH3fX4fhIovBFiItMeUTeNYw3KZCcARNSuJ1Kv2A+3J/a/CkJYYd8Ozvt/eiy0ZwpCWWO+DipXZHYLF3zC3Bn/7u85faAakCSIfgoqUG0vYhEHCBv2lgQMBfaFkNrDLAM/nyf4FnV7///uBqm05sGwjblsl2SLAdi2yFAFvpw1TscZa3bAU92ycM20cb22cq34c521UE2+UL33UT2wUb25Vi7UtULOF1o2vjhO8e94tyrDOQc1Eu8APiH2gNsDVDSO2fRDA3u/3D1vAiNo8btPjYmpo5bVxRtY1b1LhONRrXbK16vuEEtnEMvgEUvpEbviEjvrEqtkEyvtE5vmFBvvFIvoFQvhFYvqFfxjHnagttf88oO9/wPuNzBb4HGoxPUhgf4TA+O2J8aMX5tIzzMV3d54N/AamyhN68hrVlAAAAAElFTkSuQmCC',S={c:[],v:[],u:[],p:[],r:[],pay:[],sx:[],s:{},tab:'dash',loaded:0},db,assets,dl,root=document.getElementById('root');
function h(t,a){var e=document.createElement(t),k,v,c=[].slice.call(arguments,2);a=a||{};
 for(k in a){v=a[k];if(k==='class')e.className=v;else if(k==='value')e.value=v;else if(k==='checked')e.checked=!!v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v);}
 (function add(x){if(x==null||x===false)return;if(Array.isArray(x))return x.forEach(add);e.append(x.nodeType?x:document.createTextNode(x));})(c);return e;}
var tt;function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on');},2600);}
function msg(t,p){root.replaceChildren(h('div',{class:'msg'},h('div',0,h('h1',0,t),h('p',{class:'sub'},p))));}
var guard=setTimeout(function(){if(!db)msg('Connexion requise','Ouvre cette page connecté à ton compte Claude pour gérer ton site.');},10000);
db=await claude.use('db');var us=await claude.use('user');assets=await claude.use('assets');dl=await claude.use('downloads');clearTimeout(guard);
if(!db)return msg('Connexion requise','Ouvre cette page connecté à ton compte Claude pour gérer ton site.');
var adm=us?((await us.isOwner())||(await us.canEdit())):false;
if(!adm)return msg('Accès réservé','Cet espace est réservé à l’administrateur.');
var ST={draft:'Brouillon',live:'En ligne',ended:'Terminée'},VS={pending:'En attente',approved:'Validée',rejected:'Refusée'};
var TABS=[['dash','Accueil'],['appr','À valider'],['camp','Campagnes'],['vid','Vidéos'],['rank','Classement'],['clip','Clippeurs'],['pay','Paiements'],['alert','Alertes'],['site','Site']];
function fail(e){toast('Erreur : '+((e&&e.message)||'action impossible'));}
function sub(q,fn){q.onSnapshot(function(sn){fn(sn);S.loaded++;render();},fail);}
var SXL={warn:'⚠ Avertissement',unwarn:'↩ Avertissement retiré',ban:'⛔ Bannissement',unban:'✅ Réintégration'};
sub(db.collection('campaigns'),function(sn){S.c=sn.docs.map(function(d){var x=d.data();x.id=d.id;return x;}).sort(function(a,b){return(b.createdAt||0)-(a.createdAt||0);});});
sub(db.collection('videos'),function(sn){S.v=sn.docs.map(function(d){var x=d.data();x.id=d.id;return x;}).sort(function(a,b){return(b.createdAt||0)-(a.createdAt||0);});});
sub(db.doc('site/settings'),function(sn){S.s=sn.data()||{};});
sub(db.collection('submissions'),function(sn){S.u=sn.docs.map(function(d){var x=d.data();x.id=d.id;return x;});});
sub(db.collection('profiles'),function(sn){S.p=sn.docs.map(function(d){var x=d.data();x.id=d.id;return x;});});
function sub2(q,fn){q.onSnapshot(function(sn){fn(sn);render();},function(){});}
function md(d){var x=d.data();x.id=d.id;return x;}
sub2(db.collection('referrals'),function(sn){S.r=sn.docs.map(md);});
sub2(db.collection('payments'),function(sn){S.pay=sn.docs.map(md).sort(function(a,b){return(b.at||0)-(a.at||0);});});
sub2(db.collection('sanctions'),function(sn){S.sx=sn.docs.map(md);});
function nm(id){var c=S.c.filter(function(x){return x.id===id})[0];return c?c.title:'— sans campagne —';}
function fmt(n){return(+n||0).toLocaleString('fr-FR');}
function safeUrl(u){return typeof u==='string'&&u.indexOf('https://')===0;}
// ---------- formulaire générique
function field(f,val){var i,w=h('div',{class:'f'+(f.t==='ck'?' ck':'')}),l=h('label',0,f.l);
 if(f.t==='ta')i=h('textarea',{value:val||'',placeholder:f.p||''});
 else if(f.t==='sel'){i=h('select');f.o.forEach(function(o){i.append(h('option',{value:o[0]},o[1]));});i.value=val||f.o[0][0];}
 else if(f.t==='ck'){i=h('input',{type:'checkbox',checked:val});}
 else if(f.t==='img'||f.t==='file'){var cur=val,pv=h('div'),inp=h('input',{type:'file',accept:f.t==='img'?'image/*':'video/*'});
  function show(){pv.replaceChildren();if(cur){pv.append(f.t==='img'?h('img',{class:'thumb',src:BLOB(cur),alt:''}):h('a',{href:'/_blob/'+cur,target:'_blank',rel:'noopener'},'Fichier envoyé ✓'));}}
  show();w.get=function(){return cur||'';};
  inp.addEventListener('change',async function(){if(!assets)return toast('Envoi de fichiers indisponible');var fl=inp.files[0];if(!fl)return;toast('Envoi en cours…');try{var r=await assets.upload(fl);cur=r.id;show();toast('Fichier envoyé ✓');}catch(e){fail(e);}});
  w.append(l,inp,pv);return w;}
 else i=h('input',{type:f.t||'text',value:val==null?'':val,placeholder:f.p||''});
 w.get=function(){return f.t==='ck'?i.checked:(f.t==='number'?(+i.value||0):i.value.trim());};
 w.append(l,i);if(f.t==='ck'){w.prepend(i);w.removeChild(l);w.append(l);}return w;}
function modal(title,fields,vals,save){var ws=fields.map(function(f){return field(f,vals[f.k]);}),ov=h('div',{class:'ov',onclick:function(e){if(e.target===ov)ov.remove();}}),
 body=h('div',{class:'g2'},ws);
 ws.forEach(function(w,i){if(fields[i].full)w.style.gridColumn='1/-1';});
 var ok=h('button',{class:'btn p',onclick:async function(){var d={};fields.forEach(function(f,i){d[f.k]=ws[i].get();});
  for(var i=0;i<fields.length;i++){var f=fields[i];if(f.req&&!d[f.k])return toast('« '+f.l+' » est obligatoire');if(f.t==='url'&&d[f.k]&&!safeUrl(d[f.k]))return toast('Le lien doit commencer par https://');}
  ok.disabled=true;try{await save(d);ov.remove();toast('Enregistré ✓');}catch(e){ok.disabled=false;fail(e);}}},'Enregistrer');
 ov.append(h('div',{class:'md'},h('h2',0,title),body,h('div',{class:'row',style:'margin-top:8px'},ok,h('button',{class:'btn',onclick:function(){ov.remove();}},'Annuler'))));document.body.append(ov);}
function delBtn(fn){var b=h('button',{class:'btn s d',onclick:async function(){if(!b.classList.contains('c')){b.classList.add('c');b.textContent='Confirmer ?';setTimeout(function(){b.classList.remove('c');b.textContent='Supprimer';},3000);return;}try{await fn();toast('Supprimé');}catch(e){fail(e);}}},'Supprimer');return b;}
// ---------- campagnes
var CF=[{k:'title',l:'Titre de la campagne',req:1,full:1},{k:'artist',l:'Artiste'},{k:'status',l:'Statut',t:'sel',o:[['draft','Brouillon'],['live','En ligne'],['ended','Terminée']]},{k:'type',l:'Type de campagne',t:'sel',o:[['normal','Normale (payée aux vues)'],['distrib','Distribution (payée au post)']],full:1},{k:'rate',l:'Normale : € pour 1 000 vues',t:'number'},{k:'cap',l:'Normale : plafond de vues',t:'number'},{k:'postRate',l:'Distribution : € par post validé',t:'number'},{k:'minViews',l:'Distribution : vues minimum',t:'number'},{k:'minDays',l:'Distribution : en combien de jours',t:'number'},{k:'maxPosts',l:'Distribution : posts max par clippeur',t:'number'},{k:'prizes',l:'Distribution : primes du top 3',p:'ex. 10 €, 5 €, 3 €'},{k:'sources',l:'Distribution : liens des vidéos à poster (un par ligne)',t:'ta',full:1},{k:'boostRate',l:'Boost RPM : nouveau tarif (€ / 1 000 vues, plus ou moins que le normal)',t:'number',full:1},{k:'boostUntil',l:'Boost RPM : jusqu’au',t:'date',full:1},{k:'refUrl',l:'Vidéo de référence : lien YouTube ou https',t:'url',full:1},{k:'refFile',l:'Ou envoyer la vidéo de référence',t:'file',full:1},{k:'goals',l:'Objectifs de la campagne',t:'ta',full:1},{k:'rules',l:'Consignes de la campagne',t:'ta',full:1},{k:'pay',l:'Texte libre de rémunération (optionnel)',p:'ex. 0,65 € / 1000 vues'},{k:'deadline',l:'Date limite',t:'date'},{k:'link',l:'Lien du son (https)',t:'url'},{k:'cover',l:'Couverture',t:'img',full:1},{k:'brief',l:'Brief / consignes',t:'ta',full:1}];
function editC(c){c=c||{status:'draft'};modal(c.id?'Modifier la campagne':'Nouvelle campagne',CF,c,function(d){if(c.id)return db.doc('campaigns/'+c.id).update(d);d.createdAt=Date.now();return db.collection('campaigns').add(d);});}
function campaigns(){var g=h('div',{class:'grid'});
 S.c.forEach(function(c){var cv=h('div',{class:'cov',style:c.cover?'background-image:url('+BLOB(c.cover)+')':''},c.cover?'':'♪');
  g.append(h('div',{class:'k cam'},cv,h('div',{class:'cb'},h('div',{class:'row'},h('span',{class:'tag '+c.status},ST[c.status]||'Brouillon')),h('h3',0,c.title),h('p',0,[c.artist,c.pay].filter(Boolean).join(' · ')||'—'),h('p',0,cstat(c.id)),boosted(c)?h('p',0,'⚡ RPM boosté '+eur(c.boostRate)+' (normal '+eur(c.rate)+') jusqu’au '+c.boostUntil):null,
   h('div',{class:'row'},h('button',{class:'btn s p',onclick:function(){db.doc('campaigns/'+c.id).update({status:c.status==='live'?'draft':'live'}).then(function(){toast(c.status==='live'?'Retirée du site':'Mise en ligne ✓');},fail);}},c.status==='live'?'Retirer':'Mettre en ligne'),h('button',{class:'btn s',onclick:function(){editC(c);}},'Modifier'),delBtn(function(){return db.doc('campaigns/'+c.id).delete();})))));});
 return h('div',{class:'view'},h('h1',0,'Campa',h('span',0,'gnes')),h('p',{class:'sub'},'Crée, modifie et mets en ligne tes campagnes.'),h('div',{class:'bar'},h('button',{class:'btn p',onclick:function(){editC();}},'+ Nouvelle campagne')),S.c.length?g:h('div',{class:'empty'},'Aucune campagne pour l’instant. Crée la première !'));}
// ---------- vidéos
var vf='';
function editV(v){v=v||{status:'approved',campaignId:vf};if(!S.c.length)return toast('Crée d’abord une campagne');
 var F=[{k:'campaignId',l:'Campagne',t:'sel',o:S.c.map(function(c){return[c.id,c.title];}),full:1},{k:'title',l:'Titre de la vidéo',req:1,full:1},{k:'url',l:'Lien TikTok / Reels / Shorts (https)',t:'url',full:1},{k:'file',l:'Ou envoyer un fichier vidéo',t:'file',full:1},{k:'views',l:'Vues',t:'number'},{k:'likes',l:'Likes (optionnel)',t:'number'},{k:'comments',l:'Commentaires (optionnel)',t:'number'},{k:'shares',l:'Partages (optionnel)',t:'number'},{k:'status',l:'Statut',t:'sel',o:[['approved','Validée'],['pending','En attente'],['rejected','Refusée']]}];
 modal(v.id?'Modifier la vidéo':'Ajouter une vidéo',F,v,function(d){if(!d.url&&!d.file)return Promise.reject({message:'Ajoute un lien ou un fichier'});Object.assign(d,bump(v,d.views),cinfo(d.campaignId));if(v.id)return db.doc('videos/'+v.id).update(d);d.createdAt=Date.now();return db.collection('videos').add(d);});}
function videos(){var sel=h('select',{class:'btn',onchange:function(){vf=sel.value;render();}},h('option',{value:''},'Toutes les campagnes'),S.c.map(function(c){return h('option',{value:c.id},c.title);}));sel.value=vf;
 var L=S.v.filter(function(v){return!vf||v.campaignId===vf;}),l=h('div',{class:'list'});
 L.forEach(function(v){l.append(h('div',{class:'vr'},h('div',0,h('b',0,v.title),h('div',{class:'row',style:'margin-top:4px'},h('span',{class:'tag'},nm(v.campaignId)),v.clipper?h('span',{class:'tag'},'👤 '+v.clipper):null,h('span',{class:'tag '+v.status},VS[v.status]||''),h('span',{class:'tag'},fmt(v.views)+' vues')),safeUrl(v.url)?h('div',0,h('a',{href:v.url,target:'_blank',rel:'noopener noreferrer'},v.url)):null,v.file?h('div',0,h('a',{href:BLOB(v.file),target:'_blank',rel:'noopener'},'Fichier vidéo ↗')):null),
  h('div',{class:'row'},h('button',{class:'btn s',onclick:function(){editV(v);}},'Modifier'),delBtn(function(){return db.doc('videos/'+v.id).delete();}))));});
 return h('div',{class:'view'},h('h1',0,'Vi',h('span',0,'déos')),h('p',{class:'sub'},'Ajoute les clips de tes campagnes (lien ou fichier).'),h('div',{class:'bar'},h('button',{class:'btn p',onclick:function(){editV();}},'+ Ajouter une vidéo'),sel),L.length?l:h('div',{class:'empty'},'Aucune vidéo ici pour l’instant.'));}
// ---------- site
function site(){var s=S.s,I={},f=function(k,l,t,p){var w=field({k:k,l:l,t:t,p:p},s[k]);I[k]=w;return w;};
 var stats=[1,2,3,4].map(function(n){return h('div',{class:'g2'},f('s'+n+'v','Chiffre '+n,'text','ex. 50M+'),f('s'+n+'l','Libellé '+n,'text','ex. vues générées'));});
 var save=h('button',{class:'btn p',onclick:function(){var d={};for(var k in I)d[k]=I[k].get();if(d.email&&!/^\S+@\S+\.\S+$/.test(d.email))return toast('E-mail invalide');['tiktok','instagram'].forEach(function(k){if(d[k]&&!safeUrl(d[k]))d[k]='';});db.doc('site/settings').set(d).then(function(){toast('Site mis à jour ✓');},fail);}},'Enregistrer les réglages');
 return h('div',{class:'view'},h('h1',0,'Régl',h('span',0,'ages')),h('p',{class:'sub'},'Tout le contenu et l’état de ton site.'),
  h('div',{class:'sec'},h('h3',0,'Identité'),f('siteName','Nom de l’agence','text','Clipafrik'),f('tagline','Slogan','text'),f('heroSub','Texte d’accroche','ta'),f('accent','Couleur principale','color')),
  h('div',{class:'sec'},h('h3',0,'Contact'),f('email','E-mail de contact','email'),f('tiktok','Lien TikTok (https)','url'),f('instagram','Lien Instagram (https)','url')),
  h('div',{class:'sec'},h('h3',0,'Chiffres clés'),stats),
  h('div',{class:'sec'},h('h3',0,'Récompense du classement'),f('prizeTitle','Récompense (ex. Un iPhone pour le n°1)','text'),f('prizeSub','Précision (ex. Jusqu’au 14 décembre inclus)','text')),h('div',{class:'sec'},h('h3',0,'Règles et interdictions'),f('rulesText','Texte affiché aux clippeurs (une règle par ligne ; vide = règles par défaut)','ta')),h('div',{class:'sec'},h('h3',0,'Contrôle du site'),f('annOn','Afficher un bandeau d’annonce','ck'),f('ann','Texte du bandeau','text'),f('maint','Mode maintenance (masque le site)','ck')),
  h('div',{class:'bar'},save));}
// ---------- classement automatique selon les vues
function board(vids,edit,cf,cn){
 var V=vids.filter(function(v){return v.status==='approved'&&(!cf||v.campaignId===cf);}),m={},md=['🥇','🥈','🥉'];
 V.forEach(function(v){var n=v.clipper;if(!n)return;m[n]=m[n]||{n:n,t:0,c:0};m[n].t+=+v.views||0;m[n].c++;});
 var R=Object.keys(m).map(function(k){return m[k];}).sort(function(a,b){return b.t-a.t;}),max=R.length?Math.max(R[0].t,1):1,lb=h('div',{class:'list'});
 R.forEach(function(r,i){lb.append(h('div',{class:'vr rk'+(i<3?' top':'')},h('b',{class:'pos'},md[i]||('#'+(i+1))),h('div',{style:'flex:1;min-width:140px'},h('b',0,r.n),h('div',{class:'bk'},h('i',{style:'width:'+Math.round(r.t/max*100)+'%'}))),h('span',{class:'tag'},r.c+' vidéo(s)'),h('b',{class:'vw'},fmt(r.t)+' vues')));});
 var T=V.slice().sort(function(a,b){return(+b.views||0)-(+a.views||0);}).slice(0,10),tl=h('div',{class:'list'});
 T.forEach(function(v,i){tl.append(h('div',{class:'vr'},h('b',{class:'pos'},md[i]||('#'+(i+1))),h('div',{style:'flex:1;min-width:140px'},h('b',0,v.title),h('div',{class:'row',style:'margin-top:4px'},v.clipper?h('span',{class:'tag'},'👤 '+v.clipper):null,cn?h('span',{class:'tag'},cn(v.campaignId)):null)),
  edit?h('input',{type:'number',min:'0',class:'vi',value:v.views||0,onchange:function(e){db.doc('videos/'+v.id).update(bump(v,Math.max(0,+e.target.value||0))).then(function(){toast('Vues mises à jour ✓');},fail);}}):h('b',{class:'vw'},fmt(v.views)+' vues')));});
 return h('div',0,h('div',{class:'sec'},h('h3',0,'Clippeurs'),R.length?lb:h('div',{class:'empty'},'Le classement apparaîtra dès qu’une vidéo sera validée.')),h('div',{class:'sec'},h('h3',0,'Top vidéos'),T.length?tl:h('div',{class:'empty'},'Aucune vidéo validée pour l’instant.')));}
var rf='';
function ranking(){var sel=h('select',{class:'btn',onchange:function(){rf=sel.value;render();}},h('option',{value:''},'Toutes les campagnes'),S.c.map(function(c){return h('option',{value:c.id},c.title);}));sel.value=rf;
 return h('div',{class:'view'},h('h1',0,'Class',h('span',0,'ement')),h('p',{class:'sub'},'Trié automatiquement par nombre de vues. Seules les vidéos validées comptent : modifie les vues ici et le classement se réorganise.'),h('div',{class:'bar'},sel),board(S.v,true,rf,nm));}
// ---------- validation des vidéos des clippeurs
function pend(){var r=[];S.v.forEach(function(v){if(v.status==='pending')r.push({k:'v',v:v,t:v.title,c:v.campaignId,u:v.url,n:v.clipper});});
 S.u.forEach(function(d){(d.items||[]).forEach(function(it){if(it.status==='pending')r.push({k:'u',d:d,it:it,t:it.title,c:it.campaignId,u:it.url,n:d.name||'Clippeur'});});});return r;}
async function decide(p,ok){var st=ok?'approved':'rejected';
 if(p.k==='v')return db.doc('videos/'+p.v.id).update({status:st});
 var s=await db.doc('submissions/'+p.d.id).get(),items=(s.data()||{}).items||[],cur=items.filter(function(x){return x.id===p.it.id;})[0];
 if(!cur||cur.status!=='pending')return;
 if(ok)await db.collection('videos').add(Object.assign(cinfo(p.c),{campaignId:p.c,title:p.t,url:p.u,views:0,hist:[{t:Date.now(),v:0}],status:'approved',clipper:p.n,createdAt:Date.now()}));
 return db.doc('submissions/'+p.d.id).update({items:items.map(function(x){return x.id===p.it.id?Object.assign({},x,{status:st}):x;})});}
function approvals(){var L=pend(),l=h('div',{class:'list'});
 L.forEach(function(p){var a=h('button',{class:'btn s p',onclick:function(){decide(p,true).then(function(){toast('Vidéo approuvée ✓');},fail);}},'Approuver'),r=h('button',{class:'btn s d',onclick:function(){decide(p,false).then(function(){toast('Vidéo refusée');},fail);}},'Refuser');
  l.append(h('div',{class:'vr'},h('div',0,h('b',0,p.t),h('div',{class:'row',style:'margin-top:4px'},h('span',{class:'tag'},nm(p.c)),h('span',{class:'tag'},'👤 '+(p.n||'Admin'))),safeUrl(p.u)?h('div',0,h('a',{href:p.u,target:'_blank',rel:'noopener noreferrer'},p.u)):null),h('div',{class:'row'},a,r)));});
 var all=h('button',{class:'btn',onclick:async function(){try{for(var i=0;i<L.length;i++)await decide(L[i],true);toast('Tout approuvé ✓');}catch(e){fail(e);}}},'Tout approuver');
 return h('div',{class:'view'},h('h1',0,'À va',h('span',0,'lider')),h('p',{class:'sub'},'Les vidéos envoyées par tes clippeurs attendent ton feu vert.'),L.length?h('div',{class:'bar'},all):null,L.length?l:h('div',{class:'empty'},'Rien à valider pour le moment 🎉'));}
// ---------- admin : clippeurs, sanctions, paiements, parrainage, notifications
function boosted(c){return +c.boostRate>0&&!!c.boostUntil&&new Date(c.boostUntil+'T23:59:59')>=new Date();}
function eff(c){return boosted(c)?+c.boostRate:(+c.rate||0);}
function fd(t){return t?new Date(t).toLocaleDateString('fr-FR'):'';}
function sxOf(uid){return S.sx.filter(function(x){return x.id===uid;})[0]||{warns:0,banned:false,items:[]};}
function earned(n){var e=0;S.v.forEach(function(v){if(v.status==='approved'&&v.clipper===n)e+=vGain(v);});return e;}
function cRate(at,t){at=+at||0;t=+t||at;if(t<at)return 0;var a=new Date(at),b=new Date(at);a.setMonth(a.getMonth()+3);b.setMonth(b.getMonth()+12);return t<a.getTime()?0.15:(t<b.getTime()?0.10:0);}
function commOf(r){var e=0;S.v.forEach(function(v){if(v.status==='approved'&&v.clipper===r.name)e+=vGain(v)*cRate(r.at,v.createdAt||r.at);});return e;}
function commTot(uid){var e=0;S.r.forEach(function(r){if(r.referrer===uid)e+=commOf(r);});return e;}
function paid(uid,k){var e=0;S.pay.forEach(function(x){if(x.uid===uid&&((x.kind==='parrainage')===(k==='parrainage')))e+=+x.amount||0;});return e;}
function dueG(p){return Math.max(0,earned(p.name)-paid(p.id,'gains'));}
function dueC(p){return Math.max(0,commTot(p.id)-paid(p.id,'parrainage'));}
function showBox(title,node){var ov=h('div',{class:'ov',onclick:function(e){if(e.target===ov)ov.remove();}});ov.append(h('div',{class:'md'},h('h2',0,title),node,h('div',{class:'row',style:'margin-top:14px'},h('button',{class:'btn',onclick:function(){ov.remove();}},'Fermer'))));document.body.append(ov);}
function sanc(p,type){if(type==='warn'&&sxOf(p.id).warns>=5)return toast('Déjà 5 avertissements : bannis le compte ou retire un avertissement');
 modal(SXL[type]+' · '+p.name,[{k:'reason',l:'Motif (visible par le clippeur)',t:'ta',req:1,full:1}],{},async function(d){var cur=(await db.doc('sanctions/'+p.id).get()).data()||{},w=cur.warns||0,b=!!cur.banned,it=(cur.items||[]).concat([{t:Date.now(),type:type,reason:d.reason}]);
  if(type==='warn'&&w>=5)throw new Error('Déjà 5 avertissements');
  if(type==='warn')w=Math.min(5,w+1);if(type==='unwarn')w=Math.max(0,w-1);if(type==='ban')b=true;if(type==='unban')b=false;return db.doc('sanctions/'+p.id).set({warns:w,banned:b,items:it});});}
function histo(p){var x=sxOf(p.id),l=h('div',{class:'list'});(x.items||[]).slice().reverse().forEach(function(i){l.append(h('div',{class:'vr'},h('div',0,h('b',0,SXL[i.type]||i.type),h('p',{class:'sub',style:'margin:4px 0 0'},i.reason||'')),h('span',{class:'tag'},fd(i.t))));});showBox('Historique · '+p.name,(x.items||[]).length?l:h('div',{class:'empty'},'Aucune sanction.'));}
function payModal(p){var g=dueG(p),c=dueC(p);modal('Paiement · '+p.name,[{k:'kind',l:'Type (à payer : gains '+eur(g)+' · parrainage '+eur(c)+')',t:'sel',o:[['gains','Gains'],['parrainage','Parrainage']],full:1},{k:'amount',l:'Montant payé (€)',t:'number'},{k:'note',l:'Note (méthode, référence)',full:1}],{kind:g>=c?'gains':'parrainage',amount:Math.round(Math.max(g,c)*100)/100,note:p.method==='binance'?'Binance':(p.op||'Mobile Money')},function(d){if(!(d.amount>0))return Promise.reject({message:'Montant invalide'});return db.collection('payments').add({uid:p.id,name:p.name,kind:d.kind,amount:d.amount,note:d.note,at:Date.now()});});}
function clippers(){var l=h('div',{class:'list'});
 S.p.filter(function(p){return p.done;}).forEach(function(p){var vs=S.v.filter(function(v){return v.status==='approved'&&v.clipper===p.name;}),t=vs.reduce(function(a,v){return a+(+v.views||0);},0),wa=String(p.wa||'').replace(/\D/g,''),x=sxOf(p.id),w=x.warns||0,rf=S.r.filter(function(r){return r.id===p.id;})[0],pr=rf?S.p.filter(function(q){return q.id===rf.referrer;})[0]:null,nr=S.r.filter(function(r){return r.referrer===p.id;}).length,dg=dueG(p),dc=dueC(p);
  l.append(h('div',{class:'vr'},h('div',{style:'flex:1;min-width:240px'},h('b',0,p.name),
   h('div',{class:'row',style:'margin-top:6px'},x.banned?h('span',{class:'tag rejected'},'⛔ Banni'):null,h('span',{class:'tag '+(w>=3?'rejected':(w?'pending':''))},'⚠ '+w+'/5'),h('span',{class:'tag live'},'⭐ '+lvName(t)),h('span',{class:'tag'},'🎓 '+Object.keys(p.school||{}).length+'/9'),h('span',{class:'tag'},'✉ '+p.email),wa?h('a',{class:'tag live',href:'https://wa.me/'+wa,target:'_blank',rel:'noopener noreferrer'},'WhatsApp '+p.wa):null,p.tiktok?h('a',{class:'tag',href:'https://www.tiktok.com/@'+encodeURIComponent(p.tiktok),target:'_blank',rel:'noopener noreferrer'},'TikTok @'+p.tiktok):null,p.youtube?h('a',{class:'tag',href:'https://www.youtube.com/@'+encodeURIComponent(p.youtube),target:'_blank',rel:'noopener noreferrer'},'YouTube @'+p.youtube):null),
   h('div',{class:'row',style:'margin-top:6px'},h('span',{class:'tag pending'},p.method==='binance'?'Binance · Pay ID '+p.bin:(p.op||'Mobile Money')+' · '+p.momo+' · '+(p.holder||'')),h('span',{class:'tag pending'},'💶 À payer : '+eur(dg)),dc>0?h('span',{class:'tag pending'},'🤝 Commission : '+eur(dc)):null,pr?h('span',{class:'tag'},'Parrainé par '+pr.name):null,nr?h('span',{class:'tag'},'👥 '+nr+' filleul(s)'):null),
   h('div',{class:'row',style:'margin-top:10px'},h('button',{class:'btn s',onclick:function(){sanc(p,'warn');}},'⚠ Avertir'),w>0?h('button',{class:'btn s',onclick:function(){sanc(p,'unwarn');}},'Retirer un avert.'):null,x.banned?h('button',{class:'btn s p',onclick:function(){sanc(p,'unban');}},'Réintégrer'):h('button',{class:'btn s d',onclick:function(){sanc(p,'ban');}},'⛔ Bannir'),h('button',{class:'btn s',onclick:function(){histo(p);}},'Historique'),h('button',{class:'btn s p',onclick:function(){payModal(p);}},'💶 Payer'))),
   h('div',0,h('b',{class:'vw'},fmt(t)+' vues'),h('div',{class:'sub',style:'margin:0'},vs.length+' vidéo(s) validée(s)'))));});
 return h('div',{class:'view'},h('h1',0,'Clip',h('span',0,'peurs')),h('p',{class:'sub'},'Profils, sanctions, paiements et parrainages. Vérifie que le username correspond bien à leur compte avant de payer.'),l.children.length?l:h('div',{class:'empty'},'Aucun clippeur inscrit pour l’instant.'));}
function payments(){var tot=0,due=0,l=h('div',{class:'list'});S.pay.forEach(function(x){tot+=+x.amount||0;l.append(h('div',{class:'vr'},h('div',0,h('b',0,x.name||'?'),h('p',{class:'sub',style:'margin:4px 0 0'},(x.kind==='parrainage'?'Parrainage':'Gains')+(x.note?' · '+x.note:''))),h('div',0,h('b',{class:'vw'},eur(x.amount)),h('div',{class:'sub',style:'margin:0'},fd(x.at)))));});
 S.p.forEach(function(p){if(p.done)due+=dueG(p)+dueC(p);});
 return h('div',{class:'view'},h('h1',0,'Paie',h('span',0,'ments')),h('p',{class:'sub'},'Historique des paiements et montants restant à payer (gains + commissions de parrainage).'),h('div',{class:'grid'},[[eur(tot),'déjà payé'],[eur(due),'reste à payer']].map(function(x){return h('div',{class:'k'},h('b',0,x[0]),h('span',0,x[1]));})),h('div',{style:'height:18px'}),S.pay.length?l:h('div',{class:'empty'},'Aucun paiement enregistré.'));}
function seenT(){try{return +localStorage.getItem('cl_seen')||0;}catch(e){return 0;}}
function newN(){var t=seenT();return S.p.filter(function(p){return p.done&&(p.createdAt||0)>t;}).length+S.r.filter(function(r){return(r.at||0)>t;}).length;}
function activity(){var t0=seenT(),ev=[],pn=pend().length,lst=h('div',{class:'list'});
 S.p.forEach(function(p){if(p.done&&p.createdAt)ev.push({t:p.createdAt,x:'👤 Nouveau clippeur : '+p.name});});
 S.r.forEach(function(r){ev.push({t:r.at||0,x:'🤝 '+r.name+' a rejoint via un parrainage'});});
 S.pay.forEach(function(x){ev.push({t:x.at||0,x:'💶 Paiement de '+eur(x.amount)+' à '+x.name});});
 S.sx.forEach(function(x){var nm=(S.p.filter(function(p){return p.id===x.id;})[0]||{}).name||'?';(x.items||[]).forEach(function(i){ev.push({t:i.t||0,x:(SXL[i.type]||'Sanction')+' · '+nm});});});
 ev.sort(function(a,b){return b.t-a.t;});
 var box=h('div',{class:'sec',style:'margin-top:18px'},h('div',{class:'row',style:'justify-content:space-between;margin-bottom:12px'},h('h3',{style:'margin:0'},'Notifications'+(newN()?' ('+newN()+')':'')),newN()?h('button',{class:'btn s',onclick:function(){try{localStorage.setItem('cl_seen',String(Date.now()));}catch(e){}render();}},'Tout marquer comme lu'):null),lst);
 if(pn)lst.append(h('div',{class:'vr'},h('b',0,'📥 '+pn+' vidéo(s) à valider'),h('button',{class:'btn s p',onclick:function(){S.tab='appr';render();}},'Voir')));
 ev.slice(0,10).forEach(function(e){lst.append(h('div',{class:'vr',style:e.t>t0?'border-color:var(--acc)':''},h('span',0,e.x),h('span',{class:'tag'},fd(e.t))));});
 if(!ev.length&&!pn)lst.append(h('p',{class:'sub',style:'margin:0'},'Rien de nouveau pour le moment.'));return box;}
// ---------- site clippeurs (connecté à l'admin : mêmes données, synchronisées en direct)
var PF=[{k:'name',l:'Pseudo'},{k:'email',l:'Adresse Gmail',t:'email'},{k:'wa',l:'Numéro WhatsApp (avec indicatif)',t:'tel',p:'+226 70 00 00 00'},{k:'tiktok',l:'Username TikTok (sans @)',p:'tonpseudo'},{k:'youtube',l:'Username YouTube (sans @)',p:'tonpseudo'},{k:'method',l:'Moyen de paiement',t:'sel',o:[['mobile','Mobile Money'],['binance','Binance']]},{k:'op',l:'Opérateur Mobile Money',t:'sel',o:[['','Choisir…'],['Orange Money','Orange Money'],['MTN MoMo','MTN MoMo'],['Moov Money','Moov Money'],['Wave','Wave'],['Airtel Money','Airtel Money'],['M-Pesa','M-Pesa'],['Autre','Autre']]},{k:'momo',l:'Numéro Mobile Money',t:'tel'},{k:'holder',l:'Nom du titulaire du compte'},{k:'bin',l:'Binance Pay ID (chiffres)',p:'123456789'}];
function chk(d){var wa=d.wa.replace(/[\s.-]/g,''),mo=d.momo.replace(/[\s.-]/g,'');
 if(!d.name||!d.email||!d.wa)return 'Pseudo, Gmail et WhatsApp sont obligatoires';
 if(!/^\S+@\S+\.\S+$/.test(d.email))return 'Adresse e-mail invalide';
 if(!/^\+?\d{8,15}$/.test(wa))return 'Numéro WhatsApp invalide (ex. +22670000000)';
 d.tiktok=d.tiktok.replace(/^@/,'');d.youtube=d.youtube.replace(/^@/,'');
 if(!d.tiktok&&!d.youtube)return 'Ajoute au moins un username TikTok ou YouTube';
 if(d.tiktok&&!/^[A-Za-z0-9._]{2,24}$/.test(d.tiktok))return 'Username TikTok invalide';
 if(d.youtube&&!/^[A-Za-z0-9._-]{3,30}$/.test(d.youtube))return 'Username YouTube invalide';
 if(d.method==='mobile'&&(!d.op||!/^\+?\d{8,15}$/.test(mo)||!d.holder))return 'Complète ton Mobile Money (opérateur, numéro, titulaire)';
 if(d.method==='binance'&&!/^\d{5,20}$/.test(d.bin))return 'Binance Pay ID invalide (chiffres uniquement)';
 d.wa=wa;d.momo=mo;return '';}
async function clipper(isAdm){var uid=us?await us.id():null;if(!uid)return msg('Accès réservé','Connecte-toi pour accéder à l’espace clippeurs.');
 if(isAdm)S.prev=true;var m0={};try{m0=(await us.me())||{};}catch(e){}
 var pref=db.doc('profiles/'+uid),ref=db.doc('submissions/'+uid),P=null,me={items:[]},C=[],VD=[],built=false,subs=false,ed=false,VL={pending:'En attente',approved:'Validée',rejected:'Refusée'};
 var sel=h('select'),ti=h('input',{placeholder:'Titre de ta vidéo'}),ur=h('input',{type:'url',placeholder:'https://…'}),st=h('div',{class:'grid'}),cg=h('div',{class:'grid'}),ls=h('div',{class:'list'}),bd=h('div'),pc=h('div',{class:'sec'});
 function F(l,i){return h('div',{class:'f'},h('label',0,l),i);}
 var go=h('button',{class:'btn p',onclick:async function(){var t=ti.value.trim(),u=ur.value.trim();
  if(!P||!sel.value||!t)return toast('Campagne et titre obligatoires');if(u.indexOf('https://')!==0)return toast('Le lien doit commencer par https://');
  go.disabled=true;try{var sn=await ref.get(),it=(sn.data()||{}).items||[];it.push({id:String(Date.now()),campaignId:sel.value,title:t,url:u,status:'pending',ts:Date.now()});await ref.set({name:P.name,items:it});ti.value='';ur.value='';toast('Envoyée ✓ En attente de validation');}catch(e){fail(e);}go.disabled=false;}},'Envoyer pour validation');
 var fs=h('div',{class:'sec'},h('h3',0,'Envoyer une vidéo'),F('Campagne',sel),F('Titre',ti),F('Lien de ta vidéo (https)',ur),go);
 function pick(id){sel.value=id;fs.scrollIntoView({behavior:'smooth'});ti.focus();}
 function hd(){return h('div',{class:'cpn'},h('div',{class:'logo'},h('img',{src:LOGO,alt:'',class:'lg'}),h('span',0,'Clip',h('b',0,'afrik'),h('small',0,'ESPACE CLIPPEURS'))),isAdm?h('button',{class:'btn s',onclick:function(){location.reload();}},'← Retour à l’admin'):null);}
 function lk(t,u){return h('a',{href:u,target:'_blank',rel:'noopener noreferrer',class:'tag'},t);}
 function drawP(){if(!P)return;pc.replaceChildren(h('h3',0,'Mon profil'),h('div',{class:'row',style:'margin-bottom:14px'},h('span',{class:'tag'},'👤 '+P.name),h('span',{class:'tag'},'✉ '+P.email),h('span',{class:'tag'},'📱 '+P.wa),P.tiktok?lk('TikTok @'+P.tiktok,'https://www.tiktok.com/@'+P.tiktok):null,P.youtube?lk('YouTube @'+P.youtube,'https://www.youtube.com/@'+P.youtube):null,h('span',{class:'tag live'},P.method==='binance'?'Binance · ••••'+String(P.bin||'').slice(-4):(P.op||'Mobile Money')+' · ••••'+String(P.momo||'').slice(-4))),h('button',{class:'btn s',onclick:function(){onboard(false);}},'Modifier mon profil'));}
 function drawC(){cg.replaceChildren();
  C.forEach(function(c){var d=h('div',{style:'display:none'},h('p',{style:'white-space:pre-wrap'},c.brief||'Pas de brief pour l’instant.'),safeUrl(c.link)?h('a',{class:'btn s',href:c.link,target:'_blank',rel:'noopener noreferrer'},'Écouter le son ↗'):null);
   cg.append(h('div',{class:'k cam'},h('div',{class:'cov',style:c.cover?'background-image:url('+BLOB(c.cover)+')':''},c.cover?'':'♪'),h('div',{class:'cb'},h('h3',0,c.title),h('p',0,c.artist||''),
    h('div',{class:'row'},c.pay?h('span',{class:'tag live'},c.pay):null,c.cap?h('span',{class:'tag'},'Plafond '+fmt(c.cap)+' vues'):null,c.deadline?h('span',{class:'tag'},'Jusqu’au '+c.deadline):null),d,
    h('div',{class:'row'},h('button',{class:'btn s',onclick:function(){d.style.display=d.style.display==='none'?'block':'none';}},'Voir le brief'),h('button',{class:'btn s p',onclick:function(){pick(c.id);}},'Envoyer une vidéo')))));});
  if(!C.length)cg.append(h('div',{class:'empty',style:'grid-column:1/-1'},'Aucune campagne en ligne pour le moment. Reviens bientôt !'));}
 function drawS(){var n=P&&P.name,m={};VD.forEach(function(v){if(v.status==='approved'&&v.clipper)m[v.clipper]=(m[v.clipper]||0)+(+v.views||0);});
  var R=Object.keys(m).sort(function(x,y){return m[y]-m[x];}),rk=n?R.indexOf(n):-1,mine=VD.filter(function(v){return v.status==='approved'&&n&&v.clipper===n;});
  st.replaceChildren();[[C.length,'campagnes en ligne'],[mine.length,'vidéos validées'],[n&&m[n]?m[n]:0,'mes vues'],[rk<0?'—':'#'+(rk+1),'mon rang']].forEach(function(x){st.append(h('div',{class:'k'},h('b',0,typeof x[0]==='number'?fmt(x[0]):x[0]),h('span',0,x[1])));});}
 function drawL(){ls.replaceChildren();var it=(me.items||[]).slice().reverse();if(!it.length)ls.append(h('div',{class:'empty'},'Aucun envoi pour l’instant.'));it.forEach(function(x){ls.append(h('div',{class:'vr'},h('b',0,x.title),h('span',{class:'tag '+x.status},VL[x.status]||'')));});}
 function onboard(first){ed=true;var ws={},fl=h('div');
  PF.forEach(function(f){var v=P&&P[f.k]!=null?P[f.k]:(f.k==='email'?(m0.email||''):(f.k==='name'?(m0.name||''):''));var w=field(f,v);ws[f.k]=w;fl.append(w);});
  var ms=ws.method.querySelector('select');function tg(){var b=ms.value==='binance';['op','momo','holder'].forEach(function(k){ws[k].style.display=b?'none':'';});ws.bin.style.display=b?'':'none';}ms.addEventListener('change',tg);tg();
  var ok=h('button',{class:'btn p',onclick:async function(){var d={};PF.forEach(function(f){d[f.k]=ws[f.k].get();});var er=chk(d);if(er)return toast(er);
   ok.disabled=true;try{await pref.set(Object.assign({},d,{done:true,updatedAt:Date.now()}));P=Object.assign({},d,{done:true});toast('Profil enregistré ✓');mainUI();}catch(e){ok.disabled=false;fail(e);}}},'Enregistrer mon profil');
  root.replaceChildren(h('div',{class:'cp'},hd(),h('h1',{class:'cph',style:'font-size:clamp(44px,10vw,96px)'},first?'Crée ton ':'Mon ',h('em',0,'profil')),h('p',{class:'sub'},'Renseigne tes infos une seule fois : on te contacte sur WhatsApp et on te paie par le moyen que tu choisis.'),
   h('div',{class:'sec'},fl,h('p',{class:'sub',style:'margin:0 0 16px;font-size:14px'},'Ne partage jamais ton mot de passe ni tes clés Binance : seul ton Pay ID est nécessaire. L’équipe vérifie tes usernames avant tout paiement.'),h('div',{class:'row'},ok,first?null:h('button',{class:'btn',onclick:function(){mainUI();}},'Annuler')))));}
 function mainUI(){ed=false;built=true;
  root.replaceChildren(h('div',{class:'cp'},hd(),h('h1',{class:'cph'},'Clippe. ',h('em',0,'Poste.'),h('br'),'Gagne.'),h('p',{class:'sub'},'Choisis une campagne, envoie ta vidéo et grimpe au classement.'),st,pc,h('h2',{class:'cps'},'Campagnes'),cg,h('h2',{class:'cps'},'Envoyer'),fs,h('h2',{class:'cps'},'Mes envois'),ls,h('h2',{class:'cps'},'Classement'),bd));
  drawC();drawS();drawL();drawP();
  if(subs)return;subs=true;
  db.collection('campaigns').where('status','==','live').onSnapshot(function(sn){var v=sel.value;C=sn.docs.map(function(d){var x=d.data();x.id=d.id;return x;});sel.replaceChildren();C.forEach(function(c){sel.append(h('option',{value:c.id},c.title||''));});if(v)sel.value=v;drawC();drawS();},fail);
  db.collection('videos').onSnapshot(function(sn){VD=sn.docs.map(function(d){var x=d.data();x.id=d.id;return x;});bd.replaceChildren(board(VD,false,'',null));drawS();},fail);
  ref.onSnapshot(function(sn){me=sn.data()||me;drawL();},fail);}
 pref.onSnapshot(function(sn){P=sn.data()||null;if(!P||!P.done){if(!ed)onboard(true);}else if(!ed){if(!built)mainUI();else{drawS();drawP();}}},fail);}
// ---------- détection des pics de vues suspects (vues achetées possibles)
function bump(v,n){var a=(v.hist||[]).slice();if(!a.length&&v.views!=null&&v.createdAt)a.push({t:v.createdAt,v:+v.views||0});var l=a[a.length-1];if(!l||l.v!==n)a.push({t:Date.now(),v:n});return{views:n,hist:a.slice(-60)};}
function analyze(v){var H=(v.hist||[]).filter(function(p){return p&&p.t&&p.v!=null;}).sort(function(a,b){return a.t-b.t;}),r={lv:0,msg:'Pas assez de données'},L=[],views=+v.views||0;
 if(v.reviewedT){var k=H.filter(function(p){return p.t<=v.reviewedT;}).length;H=H.slice(Math.max(k-1,0));}
 if(H.length>=3){var rt=[];for(var i=1;i<H.length;i++){var dt=Math.max((H[i].t-H[i-1].t)/3600000,.25),dv=H[i].v-H[i-1].v;rt.push({d:dv,r:dv/dt});}
  var last=rt[rt.length-1],pr=rt.slice(0,-1).map(function(x){return Math.max(x.r,0);}).sort(function(a,b){return a-b;}),med=pr[Math.floor(pr.length/2)]||0,ratio=last.r/Math.max(med,20);
  if(last.d>=1500&&ratio>=8)L.push([2,'Pic soudain : +'+fmt(last.d)+' vues d’un coup, soit '+Math.round(ratio)+' fois le rythme habituel']);
  else if(last.d>=800&&ratio>=4)L.push([1,'Accélération anormale : +'+fmt(last.d)+' vues, '+Math.round(ratio)+' fois le rythme habituel']);
  if(last.d>=3000&&views>0&&last.d/views>=.7&&ratio>=3)L.push([2,'Plus de 70 % des vues sont arrivées lors de la dernière mise à jour']);
  if(!L.length)r.msg='Progression régulière';}
 if(!v.reviewedT&&v.likes>0&&views>=5000&&v.likes/views<0.005)L.push([1,'Engagement très faible : '+(100*v.likes/views).toFixed(2)+' % de likes pour '+fmt(views)+' vues']);
 if(L.length){L.sort(function(a,b){return b[0]-a[0];});r.lv=L[0][0];r.msg=L.map(function(x){return x[1];}).join(' · ');}
 return r;}
function nAl(){return S.v.filter(function(v){return v.status==='approved'&&analyze(v).lv>0;}).length;}
function alerts(){var L=[];S.v.forEach(function(v){if(v.status!=='approved')return;var a=analyze(v);if(a.lv>0)L.push({v:v,a:a});});L.sort(function(x,y){return y.a.lv-x.a.lv;});
 var l=h('div',{class:'list'});
 L.forEach(function(x){var v=x.v;l.append(h('div',{class:'vr'},h('div',0,h('b',0,v.title),h('div',{class:'row',style:'margin-top:4px'},h('span',{class:'tag '+(x.a.lv>1?'rejected':'pending')},x.a.lv>1?'Suspect':'À surveiller'),v.clipper?h('span',{class:'tag'},'👤 '+v.clipper):null,h('span',{class:'tag'},nm(v.campaignId)),h('span',{class:'tag'},fmt(v.views)+' vues')),safeUrl(v.url)?h('div',0,h('a',{href:v.url,target:'_blank',rel:'noopener noreferrer'},v.url)):null,h('p',{class:'sub',style:'margin:8px 0 0'},x.a.msg)),
  h('div',{class:'row'},h('button',{class:'btn s',onclick:function(){db.doc('videos/'+v.id).update({reviewedT:Date.now()}).then(function(){toast('Marquée comme normale ✓');},fail);}},'C’est normal'),h('button',{class:'btn s d',onclick:function(){db.doc('videos/'+v.id).update({status:'rejected'}).then(function(){toast('Vidéo retirée du classement');},fail);}},'Retirer'))));});
 return h('div',{class:'view'},h('h1',0,'Ale',h('span',0,'rtes')),h('p',{class:'sub'},'Détection automatique des pics de vues inhabituels (vues achetées possibles). Un signal n’est pas une preuve : vérifie la vidéo avant de décider.'),L.length?l:h('div',{class:'empty'},'Aucune vidéo suspecte pour le moment ✅'));}
function eur(n){return(+n||0).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';}
function cinfo(id){var c=S.c.filter(function(x){return x.id===id;})[0]||{};return{ctype:c.type||'normal',rate:eff(c),postRate:+c.postRate||0};}
function vGain(v){var c=S.c.filter(function(x){return x.id===v.campaignId;})[0]||{},t=v.ctype||c.type||'normal';return t==='distrib'?(+(v.postRate!=null?v.postRate:c.postRate)||0):(+v.views||0)/1000*(+(v.rate!=null?v.rate:c.rate)||0);}
function lvName(t){var N=[['Débutant',0],['Apprenti',1e4],['Clippeur',5e4],['Confirmé',15e4],['Expert',4e5],['Pro',1e6],['Élite',25e5],['Maître',5e6],['Légende',1e7]],k=0;N.forEach(function(l,i){if(t>=l[1])k=i;});return N[k][0];}
function cstat(id){var L=S.v.filter(function(v){return v.status==='approved'&&v.campaignId===id;}),t=0,iv=0,ii=0;L.forEach(function(v){var w=+v.views||0,q=(+v.likes||0)+(+v.comments||0)+(+v.shares||0);t+=w;if(q>0){ii+=q;iv+=w;}});return L.length+' vidéo(s) validée(s) · '+fmt(t)+' vues'+(iv>0?' · '+(ii/iv*100).toFixed(1).replace('.',',')+' % d’engagement':'');}
// ---------- accueil
function dash(){var live=S.c.filter(function(c){return c.status==='live'}).length,tv=S.v.reduce(function(a,v){return a+(+v.views||0);},0);
 return h('div',{class:'view'},h('h1',0,'Tableau de ',h('span',0,'bord')),h('p',{class:'sub'},'Le contrôle total de ton agence, au même endroit.'),
  h('div',{class:'grid'},[[S.c.length,'campagnes'],[live,'campagnes en ligne'],[S.v.length,'vidéos'],[tv,'vues cumulées']].map(function(x){return h('div',{class:'k'},h('b',0,fmt(x[0])),h('span',0,x[1]));})),
  activity(),h('div',{class:'bar',style:'margin-top:24px'},h('button',{class:'btn p',onclick:function(){S.tab='camp';render();setTimeout(editC,50);}},'+ Campagne'),h('button',{class:'btn',onclick:function(){S.tab='vid';render();setTimeout(editV,50);}},'+ Vidéo'),
   h('button',{class:'btn',onclick:function(){if(!dl)return toast('Export indisponible ici');dl.save({filename:'clipafrik-sauvegarde.json',data:JSON.stringify({campaigns:S.c,videos:S.v,site:S.s},null,2)}).then(function(){toast('Sauvegarde prête ✓');},fail);}},'Exporter une sauvegarde')));}
function render(){if(S.prev||S.loaded<3)return;var m=h('main'),V={dash:dash,appr:approvals,rank:ranking,clip:clippers,alert:alerts,pay:payments,camp:campaigns,vid:videos,site:site};m.append(V[S.tab]());
 var a=h('aside',0,h('div',{class:'logo'},h('img',{src:LOGO,alt:'',class:'lg'}),h('span',0,'Clip',h('b',0,'afrik'),h('small',0,'ADMIN'))),TABS.map(function(t){return h('button',{class:'nav'+(S.tab===t[0]?' on':''),onclick:function(){S.tab=t[0];render();}},t[1]+(t[0]==='appr'&&pend().length?' ('+pend().length+')':'')+(t[0]==='alert'&&nAl()?' ('+nAl()+')':'')+(t[0]==='dash'&&newN()?' ('+newN()+')':''));}));
 root.replaceChildren(h('div',{class:'app'},a,m));}
setTimeout(function(){if(S.loaded<3){S.loaded=3;render();}},4000);
})();
