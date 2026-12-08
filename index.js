(function(){
var rm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
// hero letters
var t=document.getElementById('t'),d=0;
t.querySelectorAll('.wd').forEach(function(w){var s=w.textContent;w.textContent='';s.split('').forEach(function(c){var e=document.createElement('span');e.className='l';e.textContent=c;e.style.animationDelay=(d+=.08)+'s';w.appendChild(e);});});
// manifesto words
var man=document.getElementById('man'),ws=[];
(function split(n,k){Array.prototype.slice.call(n.childNodes).forEach(function(c){
 if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/\s+/).filter(Boolean).forEach(function(x){var s=document.createElement('span');s.className='w'+(k?' k':'');s.textContent=x+' ';f.appendChild(s);ws.push(s);});n.replaceChild(f,c);}
 else if(c.nodeType===1){split(c,c.classList.contains('k'));}});})(man,false);
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*.09+'s';io.observe(el);});
// counters
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,n=+el.dataset.n,s=el.dataset.s,st=performance.now();
 (function f(now){var p=Math.min((now-st)/1600,1),v=Math.round(n*(1-Math.pow(1-p,4)));el.textContent=v+(p>=1?s:'');if(p<1)requestAnimationFrame(f);})(st);});},{threshold:.6});
document.querySelectorAll('[data-n]').forEach(function(el){co.observe(el);});
// scroll effects
var bar=document.getElementById('bar'),fill=document.getElementById('fill'),steps=document.querySelectorAll('.step'),stw=document.getElementById('steps'),shapes=document.querySelectorAll('.shape');
function onS(){var h=document.documentElement,sc=window.scrollY,H=window.innerHeight;
 bar.style.transform='scaleX('+(sc/(h.scrollHeight-H||1))+')';
 var r=man.getBoundingClientRect(),p=Math.min(Math.max((H*.85-r.top)/(r.height+H*.3),0),1),k=Math.floor(p*ws.length);
 ws.forEach(function(w,i){w.classList.toggle('on',i<k);});
 var sr=stw.getBoundingClientRect(),sp=Math.min(Math.max((H*.7-sr.top)/sr.height,0),1);
 fill.style.transform='scaleY('+sp+')';
 steps.forEach(function(s){s.classList.toggle('on',s.getBoundingClientRect().top<H*.7);});
 if(!rm)shapes.forEach(function(s,i){s.style.transform='translateY('+(sc*(i?-.25:.18))+'px) rotate('+(sc*(i?.06:-.03))+'deg)';});}
window.addEventListener('scroll',onS,{passive:true});onS();
// cards spotlight + tilt
document.querySelectorAll('.card').forEach(function(c){
 c.addEventListener('mousemove',function(e){var b=c.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');
  if(!rm)c.style.transform='rotateX('+((y/b.height-.5)*-10)+'deg) rotateY('+((x/b.width-.5)*10)+'deg) translateY(-6px)';});
 c.addEventListener('mouseleave',function(){c.style.transform='';});});
// magnetic buttons
document.querySelectorAll('.mag').forEach(function(b){
 b.addEventListener('mousemove',function(e){if(rm)return;var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)';});
 b.addEventListener('mouseleave',function(){b.style.transform='';});});
// cursor
var cur=document.getElementById('cur'),cx=0,cy=0,tx=0,ty=0;
window.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;});
document.querySelectorAll('a,.btn,.card').forEach(function(el){el.addEventListener('mouseenter',function(){cur.classList.add('h');});el.addEventListener('mouseleave',function(){cur.classList.remove('h');});});
(function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(loop);})();
// particles background
var cv=document.getElementById('bg'),g=cv.getContext('2d'),W,Hh,P=[],m={x:-999,y:-999};
function rs(){var dpr=Math.min(window.devicePixelRatio||1,2);W=cv.width=innerWidth*dpr;Hh=cv.height=innerHeight*dpr;g.setTransform(dpr,0,0,dpr,0,0);W=innerWidth;Hh=innerHeight;
 var n=Math.min(90,Math.floor(W*Hh/16000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*Hh,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35});}
rs();window.addEventListener('resize',rs);
window.addEventListener('mousemove',function(e){m.x=e.clientX;m.y=e.clientY;});
function draw(){g.clearRect(0,0,W,Hh);
 for(var i=0;i<P.length;i++){var a=P[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>Hh)a.vy*=-1;
  var dx=a.x-m.x,dy=a.y-m.y,dm=Math.sqrt(dx*dx+dy*dy);
  if(dm<160){a.x+=dx/dm*1.2;a.y+=dy/dm*1.2;}
  g.fillStyle=dm<200?'rgba(215,255,58,.9)':'rgba(255,255,255,.28)';g.beginPath();g.arc(a.x,a.y,1.6,0,6.3);g.fill();
  for(var j=i+1;j<P.length;j++){var b=P[j],x=a.x-b.x,y=a.y-b.y,dd=x*x+y*y;if(dd<12000){g.strokeStyle='rgba(215,255,58,'+(.16*(1-dd/12000))+')';g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}}}
 requestAnimationFrame(draw);}
if(!rm)draw();
})();
