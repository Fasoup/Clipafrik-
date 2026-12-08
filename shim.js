// Couche de synchronisation : fait tourner les pages sur Supabase (base partagée, temps réel, connexion Google)
(function(){
if(typeof supabase==='undefined'){var r0=document.getElementById('root');if(r0)r0.innerHTML='<div class="msg"><div><h1>Clip<span style="color:var(--acc)">afrik</span></h1><p class="sub">Connexion impossible. Vérifie ta connexion internet puis recharge la page.</p></div></div>';throw new Error('supabase-js non chargé');}
var C=window.CLIPAFRIK_CONFIG||{},sb=supabase.createClient(C.SUPABASE_URL,C.SUPABASE_ANON_KEY),sess=null,root=document.getElementById('root');
window.BLOB=function(id){return C.SUPABASE_URL+'/storage/v1/object/public/media/'+encodeURIComponent(id);};
function split(p){var a=p.split('/');return{col:a[0],id:a.slice(1).join('/')};}
function snap(r){return{id:r?r.id:null,exists:!!r,data:function(){return r?r.data:undefined;}};}
function watch(f,fn){fn();var ch=sb.channel('c'+Math.random().toString(36).slice(2)).on('postgres_changes',{event:'*',schema:'public',table:'docs',filter:f},function(){fn();}).subscribe();return function(){sb.removeChannel(ch);};}
function docRef(path){var s=split(path);return{
 get:async function(){var r=await sb.from('docs').select('*').eq('path',path).maybeSingle();if(r.error)throw r.error;return snap(r.data);},
 set:async function(d){var r=await sb.from('docs').upsert({path:path,collection:s.col,id:s.id,data:d,updated_at:new Date().toISOString()});if(r.error)throw r.error;},
 update:async function(p){var c=await this.get();return this.set(Object.assign({},c.data()||{},p));},
 delete:async function(){var r=await sb.from('docs').delete().eq('path',path);if(r.error)throw r.error;},
 onSnapshot:function(cb,err){return watch('path=eq.'+path,async function(){try{cb(await docRef(path).get());}catch(e){if(err)err(e);}});}};}
function col(name,flt){flt=flt||[];
 async function get(){var r=await sb.from('docs').select('*').eq('collection',name);if(r.error)throw r.error;
  return{docs:r.data.filter(function(x){return flt.every(function(f){return x.data[f[0]]===f[1];});}).map(function(x){return snap(x);})};}
 return{where:function(f,op,v){return col(name,flt.concat([[f,v]]));},get:get,
  add:async function(d){var id=crypto.randomUUID();await docRef(name+'/'+id).set(d);return{id:id};},
  onSnapshot:function(cb,err){return watch('collection=eq.'+name,async function(){try{cb(await get());}catch(e){if(err)err(e);}});}};}
var db={collection:function(n){return col(n);},doc:function(p){return docRef(p);}};
async function isAdm(){var r=await sb.from('admins').select('email').eq('email',(sess.user.email||'').toLowerCase()).maybeSingle();return !!r.data;}
var usr={id:async function(){return sess.user.id;},isOwner:isAdm,canEdit:isAdm,me:async function(){var m=sess.user.user_metadata||{};return{id:sess.user.id,email:sess.user.email,name:m.full_name||m.name||(sess.user.email||'').split('@')[0]};}};
var assets={upload:async function(f){var id=crypto.randomUUID()+'-'+f.name.replace(/[^\w.-]/g,'_');var r=await sb.storage.from('media').upload(id,f);if(r.error)throw r.error;return{id:id,url:window.BLOB(id)};}};
var dl={save:async function(o){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([o.data],{type:'application/json'}));a.download=o.filename;a.click();}};
var ready=new Promise(async function(res){var r=await sb.auth.getSession();if(r.data.session){sess=r.data.session;return res();}
 root.innerHTML='<div class="msg"><div><h1>Clip<span style="color:var(--acc)">afrik</span></h1><p class="sub">Connecte-toi avec ton compte Google pour continuer.</p><button class="btn p" id="gl">Continuer avec Google</button></div></div>';
 document.getElementById('gl').onclick=function(){sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});};});
window.claude={use:async function(n){await ready;return({db:db,user:usr,assets:assets,downloads:dl})[n]||null;}};
})();
