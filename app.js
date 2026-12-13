/* Make It Happen — Squad Quest v3 | tumkur_team | Bucketlistt
   Prompt 1: Procedural Canvas World + SoundFX
   Prompt 2: Dead Chat Rescue Simulator
   Prompt 3: Friend View + Roster + 15 Packages
   Prompt 4: 1080x1350 PNG Story + Hold-to-Lock + URL Hydration
   Prompt 5: B2B Impact Drawer + Hardening */
(() => {
'use strict';
const $=(s,c=document)=>c.querySelector(s);
const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const fmt=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hexRgb(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function mixHex(a,b,t){const A=hexRgb(a),B=hexRgb(b);return `rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],t))).join(',')})`;}

const DEST_META={
 dandeli:{name:'Dandeli',coords:'15.2637° N, 74.6183° E'},
 goa:{name:'Goa',coords:'15.2993° N, 74.1240° E'},
 rishikesh:{name:'Rishikesh',coords:'30.0869° N, 78.2676° E'},
 manali:{name:'Manali',coords:'32.2396° N, 77.1887° E'},
 jaipur:{name:'Jaipur',coords:'26.9124° N, 75.7873° E'}
};
const PALETTES={
 dandeli:{skyTop:'#14203b',skyMid:'#bd5f46',skyBot:'#ffc06a',far:'#37405b',mid:'#202941',near:'#101729',water:'#18b9c9',accent:'#ffcf5a',sun:'#ffe8a3',sunX:.72,sunY:.28},
 goa:{skyTop:'#2e1065',skyMid:'#9d174d',skyBot:'#fb923c',far:'#7c2d12',mid:'#431407',near:'#1c0a00',water:'#0ea5e9',accent:'#f472b6',sun:'#fdba74',sunX:.5,sunY:.32},
 rishikesh:{skyTop:'#0f172a',skyMid:'#1e3a5f',skyBot:'#38bdf8',far:'#334155',mid:'#0f172a',near:'#020617',water:'#2dd4bf',accent:'#fb923c',sun:'#e0f2fe',sunX:.3,sunY:.25},
 manali:{skyTop:'#0b1026',skyMid:'#312e81',skyBot:'#67e8f9',far:'#475569',mid:'#1e293b',near:'#020617',water:'#e0f2fe',accent:'#a5f3fc',sun:'#f0f9ff',sunX:.65,sunY:.22},
 jaipur:{skyTop:'#431407',skyMid:'#9a3412',skyBot:'#f59e0b',far:'#7c2d12',mid:'#431407',near:'#1c0a00',water:'#fbbf24',accent:'#fde68a',sun:'#fef3c7',sunX:.5,sunY:.3}
};
const PACKAGES={
 dandeli:[
  {vibe:'adrenaline',title:'Dandeli White Water Rafting',desc:'9km Kali River rapids, certified guides, full safety kit.',price:2499,duration:'1 Day',url:'https://bucketlistt.com/activities/dandeli-river-rafting',emoji:'🚣'},
  {vibe:'chill',title:'Dandeli Riverside Camping',desc:'Pine forest camp, river walk, bonfire & stargazing.',price:1899,duration:'2D/1N',url:'https://bucketlistt.com/stays/dandeli-riverside-camping',emoji:'🏕️'},
  {vibe:'both',title:'Rafting + Jungle Safari Combo',desc:'Morning rafting + evening safari in one squad trip.',price:3299,duration:'1D/1N',url:'https://bucketlistt.com/trips/dandeli-rafting-safari-combo',emoji:'🌿'}],
 goa:[
  {vibe:'adrenaline',title:'Goa Scuba Diving + Water Sports',desc:'Scuba, jet-ski & parasailing at Baina Beach.',price:3999,duration:'1 Day',url:'https://bucketlistt.com/activities/goa-scuba-diving',emoji:'🤿'},
  {vibe:'chill',title:'Goa Beach Hopping & Sunset Cruise',desc:'3 beaches, sunset cruise, beach shack lunch.',price:2199,duration:'1 Day',url:'https://bucketlistt.com/trips/goa-beach-hopping-cruise',emoji:'🌴'},
  {vibe:'both',title:'Goa Adventure + Beach Club Combo',desc:'Water sports by day, beach club party by night.',price:4499,duration:'2D/1N',url:'https://bucketlistt.com/trips/goa-adventure-combo',emoji:'🔥'}],
 rishikesh:[
  {vibe:'adrenaline',title:'Rishikesh River Rafting 16km',desc:'Grade II-III rapids, cliff jump, body surfing.',price:1799,duration:'1 Day',url:'https://bucketlistt.com/activities/rishikesh-river-rafting',emoji:'🌊'},
  {vibe:'chill',title:'Yoga, Ganga Aarti & Cafe Hop',desc:'Sunrise yoga, Triveni Aarti, Beatles cafe trail.',price:1499,duration:'1 Day',url:'https://bucketlistt.com/trips/rishikesh-yoga-ganga-aarti',emoji:'🧘'},
  {vibe:'both',title:'Rafting + Bungee + Camping Combo',desc:'Rafting, 83m bungee & riverside camping.',price:3999,duration:'2D/1N',url:'https://bucketlistt.com/trips/rishikesh-rafting-bungee-combo',emoji:'🏔️'}],
 manali:[
  {vibe:'adrenaline',title:'Manali Paragliding at Solang',desc:'Tandem paragliding over Solang Valley, 1000ft drop.',price:2999,duration:'1 Day',url:'https://bucketlistt.com/activities/manali-paragliding',emoji:'🪂'},
  {vibe:'chill',title:'Old Town, Cafe & River Walk',desc:'Old Manali cafes, Hidimba temple, Beas river.',price:1699,duration:'1 Day',url:'https://bucketlistt.com/trips/manali-old-town-cafe-walk',emoji:'☕'},
  {vibe:'both',title:'Paragliding + Rohtang Snow Trip',desc:'Paragliding + Rohtang Pass snow day combo.',price:4299,duration:'2D/1N',url:'https://bucketlistt.com/trips/manali-paragliding-rohtang',emoji:'❄️'}],
 jaipur:[
  {vibe:'adrenaline',title:'Jaipur Hot Air Balloon Safari',desc:'Sunrise balloon over Amber Fort & pink city.',price:7999,duration:'1 Day',url:'https://bucketlistt.com/activities/jaipur-hot-air-balloon',emoji:'🎈'},
  {vibe:'chill',title:'Heritage Walk & Amber Fort',desc:'Guided heritage walk, Hawa Mahal, local food.',price:1299,duration:'1 Day',url:'https://bucketlistt.com/trips/jaipur-heritage-walk',emoji:'🏰'},
  {vibe:'both',title:'Balloon + Heritage + Desert Camp',desc:'Balloon safari + fort + desert camp night.',price:5499,duration:'2D/1N',url:'https://bucketlistt.com/trips/jaipur-balloon-heritage-combo',emoji:'🏜️'}]
};

/* ---------- STATE ---------- */
const LS='makeItHappenState';
const INITIAL_MEMBER_NAMES=['Piyush','Vijay','Shrawani','Hritik','Preetam'];
function defaults(){return{dest:'goa',vibe:'adrenaline',size:INITIAL_MEMBER_NAMES.length,tripName:'Goa 2026 Pakka',organizer:'Piyush',view:'organizer',step:1,q:0,sound:true,offPeak:false,members:INITIAL_MEMBER_NAMES.map(name=>({name,status:'pending',amount:0}))};}
let state=defaults();
let migratedRoster=false;
try{
 const s=JSON.parse(localStorage.getItem(LS));
 if(s){
  state={...defaults(),...s};
  const legacyNames=/^(aarav|aaraav|priya|rohan|sneha|kabir|piyush|vijay|shrawani|hritik|preetam|friend \d+)$/i;
  const hasLegacySampleName=Array.isArray(s.members)&&s.members.some(member=>/^(aarav|aaraav|priya|rohan|sneha|kabir|friend \d+)$/i.test(String(member.name||'').trim()));
  const isLegacyRoster=Array.isArray(s.members)&&s.members.length>0&&s.members.length<=INITIAL_MEMBER_NAMES.length&&
   hasLegacySampleName&&s.members.every(member=>legacyNames.test(String(member.name||'').trim()));
  if(isLegacyRoster){
   state.members=INITIAL_MEMBER_NAMES.map((name,index)=>({name,status:s.members[index]?.status||'pending',amount:s.members[index]?.amount||0}));
   state.size=INITIAL_MEMBER_NAMES.length;state.organizer='Piyush';migratedRoster=true;
  }
 }
}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(state));}catch(e){}}
if(migratedRoster)save();
function getPackage(dest=state.dest,vibe=state.vibe){const l=PACKAGES[dest]||PACKAGES.goa;return l.find(p=>p.vibe===vibe)||l[0];}
const lockedCount=()=>state.members.filter(m=>m.status==='locked').length;
const lockTarget=()=>Math.max(2,Math.ceil(state.size*.8));
const allTeamLocked=()=>state.members.length===state.size&&lockedCount()===state.size;
const squadScore=()=>clamp(60+Math.min(state.size,8)*2+(state.vibe==='both'?5:state.vibe==='adrenaline'?3:2)+Math.round(lockedCount()/Math.max(1,state.size)*20),60,98);
function resizeRoster(size){
 state.size=clamp(parseInt(size)||5,2,12);
 while(state.members.length<state.size)state.members.push({name:'Friend '+(state.members.length+1),status:'pending',amount:0});
 while(state.members.length>state.size){let i=state.members.length-1;while(i>0&&state.members[i].status==='locked')i--;state.members.splice(i,1);}
}
window.state=state;

/* ---------- SOUNDFX (Prompt 1) ---------- */
const SoundFX={ctx:null,enabled:state.sound!==false,
 ensure(){if(!this.ctx){try{this.ctx=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume();return this.ctx;},
 tone(f,d,type='sine',v=.14,when=0,slide=null){if(!this.enabled)return;const c=this.ensure();if(!c)return;const t=c.currentTime+when;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.05);},
 tap(){this.tone(880,.08,'triangle',.12);this.tone(1320,.06,'sine',.08,.02);},
 pop(){this.tone(520,.09,'sine',.14,0,760);},
 arpeggio(){[523,659,784,1046].forEach((f,i)=>this.tone(f,.18,'triangle',.12,i*.07));},
 lock(){this.tone(180,.12,'square',.18,0,90);this.tone(1200,.08,'triangle',.1,.05);this.tone(1568,.25,'sine',.12,.12);this.tone(2093,.3,'sine',.08,.2);},
 chord(){[523,659,784,1046,1318].forEach((f,i)=>this.tone(f,.5,'triangle',.1,i*.05));},
 error(){this.tone(220,.15,'sawtooth',.08,0,180);}
};
window.SoundFX=SoundFX;

/* ---------- HELPERS ---------- */
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600);}
function tween(el,to,opt={}){if(!el)return;if(typeof opt==='string')opt={suffix:opt};const{dur=1000,suffix='',prefix=''}=opt;const st=performance.now();function f(t){const p=Math.min(1,(t-st)/dur),e=1-Math.pow(1-p,3);el.textContent=prefix+Math.round(to*e)+suffix;if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
function replay(){$$('[data-count]').forEach(el=>tween(el,parseInt(el.dataset.count||'0'),{suffix:el.dataset.suffix||''}));}

/* ---------- CONFETTI ---------- */
const Confetti=(()=>{const c=$('#confetti');if(!c)return{burst(){},celebrate(){}};c.style.pointerEvents='none';const x=c.getContext('2d');let P=[],raf=null;
 function size(){c.width=innerWidth;c.height=innerHeight;}size();addEventListener('resize',size);
 function burst(px=innerWidth/2,py=innerHeight/3,n=80){for(let i=0;i<n;i++)P.push({x:px,y:py,vx:(Math.random()-.5)*12,vy:-Math.random()*11-4,g:.3,s:Math.random()*7+4,c:['#a3e635','#f59e0b','#38bdf8','#f472b6','#fff'][i%5],r:Math.random()*Math.PI,vr:(Math.random()-.5)*.3,l:1});if(!raf)loop();}
 function loop(){raf=requestAnimationFrame(loop);x.clearRect(0,0,c.width,c.height);P=P.filter(p=>p.l>0);if(!P.length){cancelAnimationFrame(raf);raf=null;return;}P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.r+=p.vr;p.l-=.008;x.save();x.globalAlpha=p.l;x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore();});}
 return{burst,celebrate(){burst(innerWidth*.3,innerHeight*.35,90);setTimeout(()=>burst(innerWidth*.7,innerHeight*.35,90),180);setTimeout(()=>burst(innerWidth/2,innerHeight*.25,110),360);},burstEl(el){if(!el)return;const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,70);}};})();
window.celebrate=()=>Confetti.celebrate();

/* ---------- FIREFLIES #fx ---------- */
(function(){const c=$('#fx');if(!c)return;c.style.pointerEvents='none';const x=c.getContext('2d');let W,H,P=[];function sz(){W=c.width=innerWidth;H=c.height=innerHeight;}sz();addEventListener('resize',sz);const N=Math.min(70,Math.round(innerWidth/18));for(let i=0;i<N;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,s:Math.random()*2+1,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,t:Math.random()*7});(function loop(t){requestAnimationFrame(loop);x.clearRect(0,0,W,H);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const a=.35+.35*Math.sin(t/600+p.t);x.globalAlpha=a;x.fillStyle='#bef264';x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill();});x.globalAlpha=1;})();})();

/* ---------- HERO CANVAS WORLD (Prompt 1) ---------- */
const HeroWorld=(()=>{
 let canvas,ctx,W=0,H=0,visible=true,mx=0,my=0,tmx=0,tmy=0,time=0,blend=1;
 let fromPal={...PALETTES[state.dest]},toPal={...PALETTES[state.dest]};
 let ripples=[],flyers=[],parts=[];
 const CK=['skyTop','skyMid','skyBot','far','mid','near','water','accent','sun'];
 function curPal(){const p={...toPal};CK.forEach(k=>p[k]=mixHex(fromPal[k],toPal[k],blend));p.sunX=lerp(fromPal.sunX,toPal.sunX,blend);p.sunY=lerp(fromPal.sunY,toPal.sunY,blend);return p;}
 function resize(){if(!canvas)return;const a=$('#heroArt');if(!a)return;const r=a.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;canvas.width=W*d;canvas.height=H*d;canvas.style.width=W+'px';canvas.style.height=H+'px';ctx.setTransform(d,0,0,d,0,0);}
 function spawnParts(){parts=[];const n=70;for(let i=0;i<n;i++)parts.push({x:Math.random(),y:Math.random(),s:Math.random()*2.2+.6,v:Math.random()*.6+.3,t:Math.random()*7});}
 function ridge(base,amp,freq,seed,color,off){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-20,H);for(let x=-20;x<=W+20;x+=14){const y=base+Math.sin(x*freq+seed)*amp+Math.sin(x*freq*2.7+seed*2)*amp*.4+off;ctx.lineTo(x,y);}ctx.lineTo(W+20,H);ctx.fill();}
 function drawWater(pal){const y0=H*.76;const g=ctx.createLinearGradient(0,y0,0,H);g.addColorStop(0,pal.water);g.addColorStop(1,pal.near);ctx.globalAlpha=.85;ctx.fillStyle=g;ctx.fillRect(0,y0,W,H-y0);ctx.globalAlpha=1;ctx.strokeStyle=pal.accent;for(let i=0;i<5;i++){ctx.globalAlpha=.25-i*.04;ctx.beginPath();for(let x=0;x<=W;x+=16){const y=y0+8+i*9+Math.sin(x*.02+time*2+i)*3;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();}ctx.globalAlpha=1;}
 function silhouettes(pal){ctx.fillStyle=pal.near;const base=H*.82;
  if(state.dest==='dandeli'){for(let i=0;i<14;i++){const x=(i/13)*W+Math.sin(i*9)*14,h=34+((i*37)%40);ctx.beginPath();ctx.moveTo(x,base);ctx.lineTo(x+9,base-h);ctx.lineTo(x+18,base);ctx.fill();}}
  else if(state.dest==='goa'){for(let i=0;i<5;i++){const x=W*(.12+i*.19);ctx.strokeStyle=pal.near;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,base);ctx.quadraticCurveTo(x+6,base-46,x+18,base-58);ctx.stroke();ctx.lineWidth=3;for(let j=0;j<4;j++){ctx.beginPath();ctx.moveTo(x+18,base-58);ctx.quadraticCurveTo(x+18+Math.cos(j*1.6)*22,base-58+Math.sin(j*1.6)*10-6,x+18+Math.cos(j*1.6)*30,base-58+Math.sin(j*1.6)*14+6);ctx.stroke();}}}
  else if(state.dest==='rishikesh'){ctx.strokeStyle=pal.near;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,base-30);ctx.quadraticCurveTo(W/2,base-78,W,base-30);ctx.stroke();ctx.lineWidth=1.5;for(let i=1;i<8;i++){const x=W*i/8,y=base-30-Math.sin(i/8*Math.PI)*48;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,base);ctx.stroke();}}
  else if(state.dest==='manali'){ctx.fillStyle='#fff';for(let i=0;i<4;i++){const x=W*(.15+i*.22),y=H*.52+((i*53)%30);ctx.beginPath();ctx.moveTo(x-26,y);ctx.lineTo(x,y-22);ctx.lineTo(x+26,y);ctx.fill();}}
  else if(state.dest==='jaipur'){for(let i=0;i<3;i++){const x=W*(.25+i*.25)+Math.sin(time*.5+i)*8,y=H*.3+Math.sin(time+i)*6;ctx.fillStyle=pal.accent;ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.fill();ctx.fillStyle=pal.near;ctx.fillRect(x-5,y+14,10,8);}}
 }
 function drawParts(pal){parts.forEach(p=>{let x=p.x*W,y=p.y*H;if(state.dest==='manali'){y=(p.y+time*.05*p.v)%1*H;x+=Math.sin(time+p.t)*10;}else if(state.dest==='jaipur'||state.dest==='rishikesh'){y=H-((p.y+time*.04*p.v)%1)*H*.3;x+=Math.sin(time*2+p.t)*6;}else if(state.dest==='goa'){y=H*.78+Math.sin(time*3+p.t)*4;}else{y-=Math.sin(time*.5+p.t)*.2;}
  ctx.globalAlpha=state.dest==='goa'?.5+.5*Math.sin(time*4+p.t):.7;ctx.fillStyle=state.dest==='rishikesh'||state.dest==='jaipur'?'#fb923c':pal.accent;ctx.beginPath();ctx.arc(x,y,p.s,0,7);ctx.fill();});ctx.globalAlpha=1;}
 function draw(pal){ctx.clearRect(0,0,W,H);const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,pal.skyTop);g.addColorStop(.55,pal.skyMid);g.addColorStop(1,pal.skyBot);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const sx=pal.sunX*W+mx*18,sy=pal.sunY*H+my*10;const sg=ctx.createRadialGradient(sx,sy,0,sx,sy,130);sg.addColorStop(0,pal.sun);sg.addColorStop(1,'rgba(255,255,255,0)');ctx.globalAlpha=.9;ctx.fillStyle=sg;ctx.beginPath();ctx.arc(sx,sy,130,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle=pal.sun;ctx.beginPath();ctx.arc(sx,sy,26,0,7);ctx.fill();
  ctx.save();ctx.globalAlpha=.07;ctx.fillStyle=pal.sun;for(let i=0;i<5;i++){const a=time*.05+i*1.2;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+Math.cos(a)*W,sy+Math.sin(a)*H);ctx.lineTo(sx+Math.cos(a+.18)*W,sy+Math.sin(a+.18)*H);ctx.fill();}ctx.restore();
  ridge(H*.52,H*.1,.008,1.3,pal.far,mx*10);ridge(H*.64,H*.12,.011,4.1,pal.mid,mx*20);drawWater(pal);ridge(H*.78,H*.06,.016,7.7,pal.near,mx*34);silhouettes(pal);
  ctx.globalAlpha=.12;ctx.fillStyle='#fff';for(let i=0;i<3;i++){const fx=((time*.02*(i+1)+i*.33)%1.3-0.15)*W;const fg=ctx.createRadialGradient(fx,H*.6,0,fx,H*.6,90);fg.addColorStop(0,'#fff');fg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=fg;ctx.beginPath();ctx.arc(fx,H*.6,90,0,7);ctx.fill();}ctx.globalAlpha=1;
  drawParts(pal);
  ripples=ripples.filter(r=>r.a>0);ripples.forEach(r=>{r.r+=3.2;r.a-=.02;ctx.globalAlpha=r.a;ctx.strokeStyle=pal.accent;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.45,0,0,7);ctx.stroke();});ctx.globalAlpha=1;
  flyers=flyers.filter(f=>f.x<W+60);flyers.forEach(f=>{f.x+=f.vx;f.y+=Math.sin(time*3+f.t)*.6;ctx.fillStyle=pal.near;if(f.type==='para'){ctx.beginPath();ctx.arc(f.x,f.y-8,14,Math.PI,0);ctx.fill();ctx.strokeStyle=pal.near;ctx.beginPath();ctx.moveTo(f.x-14,f.y-8);ctx.lineTo(f.x,f.y+8);ctx.lineTo(f.x+14,f.y-8);ctx.stroke();}else{ctx.beginPath();ctx.arc(f.x,f.y,13,0,7);ctx.fill();ctx.fillRect(f.x-4,f.y+12,8,7);}});
 }
 function loop(){requestAnimationFrame(loop);if(!visible||!ctx||!W)return;time+=.016;mx=lerp(mx,tmx,.06);my=lerp(my,tmy,.06);blend=Math.min(1,blend+.012);draw(curPal());}
 return{init(){const art=$('#heroArt');if(!art)return false;canvas=$('#heroCanvas');if(!canvas){canvas=document.createElement('canvas');canvas.id='heroCanvas';art.prepend(canvas);}ctx=canvas.getContext('2d');resize();addEventListener('resize',resize);spawnParts();
  art.addEventListener('mousemove',e=>{const r=art.getBoundingClientRect();tmx=((e.clientX-r.left)/r.width-.5)*2;tmy=((e.clientY-r.top)/r.height-.5)*2;document.documentElement.style.setProperty('--mx',tmx.toFixed(3));document.documentElement.style.setProperty('--my',tmy.toFixed(3));});
  art.addEventListener('click',e=>{if(e.target.closest('.hero-chip,.art-label,.coordinates,button,a'))return;const r=art.getBoundingClientRect();ripples.push({x:e.clientX-r.left,y:e.clientY-r.top,r:6,a:.7});flyers.push({x:-40,y:e.clientY-r.top-20,vx:2.2+Math.random(),t:Math.random()*7,type:Math.random()>.5?'para':'balloon'});SoundFX.tap();});
  new IntersectionObserver(en=>visible=en[0].isIntersecting).observe(art);loop();return true;},
  setDest(d){fromPal=curPal();toPal={...PALETTES[d]};blend=0;spawnParts();const c=$('.coordinates');if(c)c.textContent=DEST_META[d].coords;}};
})();

/* ---------- UI SYNC ---------- */
function updatePackageUI(){const p=getPackage();const set=(s,v)=>{const e=$(s);if(e)e.textContent=v;};
 const perk=lockedCount()>=lockTarget(),headPrice=perk?Math.max(0,p.price-300):p.price;
 set('#pkgTitle',p.emoji+' '+p.title);set('#pkgDesc',p.desc);set('#pkgPrice',fmt(p.price));set('#pkgDur',p.duration);
 set('#pkgVibe',p.vibe[0].toUpperCase()+p.vibe.slice(1));set('#matchDest',DEST_META[state.dest].name+' · Your match');
 set('#pkgPerk',fmt(headPrice));set('#pkgTotal',fmt(headPrice*state.size));
 const spot=$('#squadGameSpot');if(spot)spot.textContent=p.emoji+' '+p.title;
 const b=$('#bookLink')||$('#bookBtn');
 if(b){const u=new URL(p.url);u.searchParams.set('utm_source','makeithappen');u.searchParams.set('utm_medium','squad_lock');u.searchParams.set('utm_campaign','squad_quest');u.searchParams.set('team','tumkur_team');u.searchParams.set('city',state.dest);b.href=u.toString();}
 set('#utmLine',b?.href||'');
 const receipt=$('#receiptBody');
 if(receipt)receipt.innerHTML=`<h4>MAKE IT HAPPEN</h4><hr><div class="ln"><span>${escapeHtml(state.tripName)}</span><span>${DEST_META[state.dest].name}</span></div><div class="ln"><span>${p.title}</span><span>${fmt(headPrice)} / head</span></div><hr><div class="ln"><span>Squad size</span><span>${state.size}</span></div><div class="ln tot"><span>Estimated total</span><span>${fmt(headPrice*state.size)}</span></div><div class="barcode"></div>`;
 updateImpact();}
function renderMembers(){const list=$('#memberList');if(!list)return;list.replaceChildren();state.members.forEach(m=>{const init=m.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
 const badge=m.status==='locked'?'<span class="badge locked">Locked · ₹200</span>':m.status==='flake'?'<span class="badge flake">Might flake</span>':'<span class="badge pending">Pending</span>';
 const item=document.createElement('li');item.className=`member ${m.status}`;
 const avatar=document.createElement('span');avatar.className='avatar';avatar.textContent=init;
 const name=document.createElement('span');name.className='m-name';name.textContent=m.name;
 item.append(avatar,name);item.insertAdjacentHTML('beforeend',badge);list.append(item);});
 const lc=lockedCount(),pot=lc*200,perk=lc>=lockTarget();
 const set=(s,v)=>{const e=$(s);if(e)e.textContent=v;};
 set('#lockCount',lc+'/'+state.size);set('#lockedCount',lc+'/'+state.size);set('#potAmount',fmt(pot));set('#potValue',fmt(pot));
 set('#perkStatus',perk?'₹300/head perk UNLOCKED 🎉':`Lock ${lockTarget()} of ${state.size} seats to unlock ₹300/head perk`);
 const status=$('#perkStatus');if(status)status.classList.toggle('on',perk);
 const remaining=Math.max(0,state.size-lc),gateNote=$('#bookingGateNote');
 if(gateNote){gateNote.textContent=remaining?`Lock all ${state.size} squad spots to continue to Bucketlistt. ${remaining} ${remaining===1?'member':'members'} still to go.`:'Every squad member is locked. Continue to Step 4 to book on Bucketlistt.';gateNote.classList.toggle('ready',remaining===0);}
 const canBook=allTeamLocked(),bookStep=$('#stepper [data-step="4"]'),continueBook=$('#toBooking'),lockSpot=$('#openLock');
 if(bookStep){bookStep.disabled=!canBook;bookStep.title=canBook?'Open the final booking step':'Every team member must lock ₹200 before booking';}
 if(continueBook){continueBook.disabled=!canBook;continueBook.title=canBook?'Continue to the final Bucketlistt booking step':'Every team member must lock ₹200 before booking';}
 if(lockSpot)lockSpot.disabled=canBook;
 const flake=Math.round((state.size-lc)/Math.max(1,state.size)*100);
 set('#scoreNum',squadScore());set('#scoreVal',squadScore());set('#flakeLabel',flake+'%');set('#flakeVal',flake+'%');
 const bar=$('#flakeFill')||$('#flakeBar');if(bar)bar.style.width=flake+'%';
 const fb=$('#friendBanner');if(fb&&state.view==='friend')fb.textContent=`🔥 ${state.organizer} invited you to ${state.tripName} — ${lc}/${state.size} friends already locked ₹200. Lock in before the timer runs out so the squad keeps its ₹300/head perk!`;
 updatePackageUI();}
function renderQuestion(){const q=clamp(parseInt(state.q)||0,0,2);state.q=q;
 $$('.q-step').forEach(el=>el.classList.toggle('active',Number(el.dataset.q)===q));
 const bar=$('#qBar');if(bar)bar.style.width=((q+1)/3*100)+'%';
 const back=$('#qBack');if(back)back.disabled=q===0;
 const next=$('#qNext');if(next)next.textContent=q===2?'See my squad match →':'Next →';
 const steps=$('#qSteps');if(steps)steps.dataset.dir=state.qDirection||'fwd';}
function syncQuestUI(){document.body.dataset.dest=state.dest;HeroWorld.setDest(state.dest);
 $$('.dest-card,.poster,[data-dest]').forEach(el=>{el.classList.toggle('active',el.dataset.dest===state.dest);el.classList.toggle('on',el.dataset.dest===state.dest);if(el.matches('.game-dest'))el.setAttribute('aria-pressed',String(el.dataset.dest===state.dest));});
 $$('.vibe-btn,[data-vibe]').forEach(el=>{el.classList.toggle('active',el.dataset.vibe===state.vibe);el.classList.toggle('on',el.dataset.vibe===state.vibe);});
 const sr=$('#sizeRange');if(sr){sr.value=state.size;sr.style.setProperty('--fill',((state.size-2)/10*100)+'%');}
 const sv=$('#sizeOut')||$('#sizeVal');if(sv)sv.textContent=state.size;
 const tn=$('#tripNameInput')||$('#tripName');if(tn&&tn.value!==state.tripName)tn.value=state.tripName;
 const org=$('#orgName');if(org&&org.value!==state.organizer)org.value=state.organizer;
 ['#tripNameDisplay','#receiptTrip'].forEach(s=>{const e=$(s);if(e)e.textContent=state.tripName;});
 const c=$('.coordinates');if(c)c.textContent=DEST_META[state.dest].coords;
 renderQuestion();updatePackageUI();renderMembers();drawSquadDash();}
function pickDestination(dest){if(!DEST_META[dest])return;state.dest=dest;save();syncQuestUI();SoundFX.tap();toast(DEST_META[dest].name+' selected — vibe packages updated');}
function selectVibe(vibe){state.vibe=vibe;save();syncQuestUI();SoundFX.tap();}
window.pickDestination=pickDestination;window.selectVibe=selectVibe;

/* ---------- STEPS ---------- */
function setStep(n,opts={}){n=clamp(Number(n)||1,1,4);if(n===4&&!allTeamLocked()){n=3;if(opts.notify!==false)toast(`Every team member must lock ₹200 before booking. ${Math.max(0,state.size-lockedCount())} still to go.`);}state.step=n;save();
 $$('.step-dot').forEach((d,i)=>{d.classList.toggle('active',i===n-1);d.classList.toggle('done',i<n-1);});
 $$('.step-line').forEach((l,i)=>l.classList.toggle('done',i<n-1));
 $$('.panel[data-step], [data-step-panel],.step-panel,.quest-step').forEach(p=>{const s=parseInt(p.dataset.stepPanel||p.dataset.step||(p.id||'').replace('step',''));if(!s)return;p.classList.toggle('active',s===n);p.hidden=s!==n;});
 $$('#stepper [data-step]').forEach(b=>{const active=Number(b.dataset.step)===n;b.classList.toggle('active',active);b.classList.toggle('done',Number(b.dataset.step)<n);});
 if(n===1)renderQuestion();
 if(n===2)showResult(false);if(n===3)renderMembers();if(n===4){updatePackageUI();$('#receiptCard')?.classList.add('stamped');SoundFX.chord();}
 if(opts.scroll!==false)$('#questPanel')?.scrollIntoView({behavior:'smooth',block:'start'});}
window.setStep=setStep;
function showQuestStep(dir){/* direction-aware slide handled by CSS class */document.body.dataset.dir=dir||'fwd';setStep(state.step);}
function showResult(animate=true){const score=squadScore();const ring=$('#scoreRing');const val=$('#scoreNum')||$('#scoreVal');
 if(ring)ring.style.setProperty('--p',score);
 if(val)tween(val,score,{suffix:'%'});
 const verdict=$('#scoreVerdict');
 if(verdict)verdict.textContent=allTeamLocked()?'Every teammate is locked — your squad is ready to book.':lockedCount()>=lockTarget()?`Your perk is unlocked. Lock the remaining ${state.size-lockedCount()} teammate${state.size-lockedCount()===1?'':'s'} before booking.`:`Good plan. Lock ${lockTarget()} of ${state.size} seats to unlock the perk; everyone must lock before booking.`;
 if(animate)SoundFX.arpeggio();}
window.showResult=showResult;window.showQuestStep=showQuestStep;

/* ---------- SIMULATE LOCKS ---------- */
function simulateLocks(){if(state.view==='friend')return toast('Friend view: organizer controls hidden');let i=0;const iv=setInterval(()=>{const m=state.members.find(m=>m.status!=='locked');if(!m||i>=state.size){clearInterval(iv);if(lockedCount()>=3){Confetti.celebrate();SoundFX.chord();}return;}m.status='locked';m.amount=200;i++;save();renderMembers();SoundFX.pop();const list=$('#memberList .member:last-child');if(list)list.classList.add('flash');},480);}
window.simulateLocks=simulateLocks;

/* ---------- FRIEND VIEW + ADD FRIEND (Prompt 3) ---------- */
function applyView(){const friend=state.view==='friend';document.body.classList.toggle('friend-view',friend);document.body.dataset.view=state.view;
 $$('#viewToggle [data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===state.view));
 ['#demoMode','#simulateLocks'].forEach(s=>{const e=$(s);if(e)e.style.display=friend?'none':'';});
 const fb=$('#friendBanner');if(fb)fb.hidden=!friend;
 if(friend){setStep(3,{scroll:false});renderMembers();}}
function ensureFriendUI(){const step3=$('#step3')||$('[data-step="3"]');if(step3&&!$('#friendBanner')){const b=document.createElement('div');b.id='friendBanner';b.className='friend-banner';b.hidden=true;step3.prepend(b);}
 const list=$('#memberList');if(list&&!$('#addFriendForm')&&!$('#addFriendInput')){const w=document.createElement('div');w.className='add-friend-bar';w.innerHTML='<input id="addFriendInput" placeholder="+ Add a friend from your group chat..."><button id="addFriendBtn" type="button">Add</button>';list.before(w);}
}
function addFriend(name){name=(name||'').trim();if(!name)return SoundFX.error();if(state.members.some(m=>m.name.toLowerCase()===name.toLowerCase()))return toast('Already in squad');
 if(state.members.length>=12)return toast('Squad size is limited to 12');
 state.members.push({name,status:'flake',amount:0});state.size=state.members.length;save();renderMembers();syncQuestUI();SoundFX.pop();toast(name+' added as Might flake');}

/* ---------- DEAD CHAT SIMULATOR (Prompt 2) ---------- */
let badChatRun=0,goodChatRun=0;
function chatMsg(box,name,text,me=false){const msg=document.createElement('div');msg.className='msg'+(me?' me':'');
 const who=document.createElement('b');who.className='who';who.textContent=name;
 const body=document.createElement('span');body.textContent=text;
 const meta=document.createElement('i');meta.className='meta';meta.textContent=me?'9:41 ✓✓':'9:41';
 msg.append(who,body,meta);box.append(msg);box.scrollTop=box.scrollHeight;}
async function playBadChat(){const box=$('#chatBad'),badge=$('#diedBadge');if(!box)return;const run=++badChatRun;
 box.replaceChildren();badge?.classList.remove('show');
 const messages=[['Aarav','Goa 2026 Pakka 🔥'],['Priya',"I’m in!"],['Rohan','Full power!'],['Sneha','Booked my leave ✅'],['Kabir','Let’s gooo'],['Aarav','Guys, send ₹2,500 advance by tonight']];
 for(const[name,text]of messages){if(run!==badChatRun)return;chatMsg(box,name,text,name==='Aarav');await wait(620);}
 if(run===badChatRun)badge?.classList.add('show');}
async function playGoodChat(){const box=$('#chatGood'),perk=$('#perkBanner');if(!box)return;const run=++goodChatRun;
 box.replaceChildren();perk?.classList.remove('show');
 const card=document.createElement('div');card.className='lock-card';
 const title=document.createElement('h5');title.textContent='🎟️ Goa 2026 Pakka · Squad Lock';
 const detail=document.createElement('small');detail.textContent='Lock ₹200 per person. Reach 4/5 to unlock ₹300 off per head.';
 const avatars=document.createElement('div');avatars.className='lc-av';
 const avatarItems=['P','R','S','K','A'].map(name=>{const el=document.createElement('span');el.textContent=name;return el;});
 avatars.append(...avatarItems);
 const bar=document.createElement('div');bar.className='lc-bar';
 const fill=document.createElement('i');bar.append(fill);
 const count=document.createElement('div');count.className='lc-count';count.textContent='0/5 seats locked';
 card.append(title,detail,avatars,bar,count);box.append(card);
 const names=['Priya','Rohan','Sneha','Kabir','Aarav'];
 for(let i=0;i<names.length;i++){if(run!==goodChatRun)return;chatMsg(box,names[i],'Locked ₹200 ✓');avatarItems[i].classList.add('ok');fill.style.width=((i+1)/5*100)+'%';count.textContent=`${i+1}/5 seats locked`;await wait(620);}
 if(run===goodChatRun){perk?.classList.add('show');Confetti.celebrate();}}
async function playDeadChat(){await Promise.all([playBadChat(),playGoodChat()]);}
window.playDeadChat=playDeadChat;

/* ---------- SQUAD DASH MINI-GAME ---------- */
const SQUAD_DASH_SECONDS=60;
const SQUAD_DASH_SPOTS={
 dandeli:{label:'DANDELI RAPIDS',terrain:'forest',sky:['#101f37','#286a79','#ffb76a'],accent:'#50e0cb',collectible:'🛶'},
 goa:{label:'GOA COAST',terrain:'beach',sky:['#26134d','#b33f72','#ffb05e'],accent:'#50dcff',collectible:'🤿'},
 rishikesh:{label:'RISHIKESH GANGA RUN',terrain:'river',sky:['#101c3a','#356d9d','#ffb878'],accent:'#56e0f0',collectible:'🌊'},
 manali:{label:'MANALI MOUNTAIN PASS',terrain:'snow',sky:['#101d3c','#668dad','#f4e9dc'],accent:'#b8eeff',collectible:'🪂'},
 jaipur:{label:'JAIPUR DUNE TRAIL',terrain:'desert',sky:['#38152e','#bd593a','#ffc35c'],accent:'#ffd46b',collectible:'🎈'}
};
let squadGameRun=0,squadGameRaf=0,squadGameStartAt=0,squadGameLastAt=0,squadGameSpawnIn=0,squadDashItems=[],squadDashLane=1;
let squadGame={seconds:SQUAD_DASH_SECONDS,lives:3,score:0,friends:0,adventures:0,started:false,finished:false};
function updateSquadGameProgress(){
 const score=$('#squadGameLiveScore'),count=$('#squadGameCount'),lives=$('#squadGameLives'),adventures=$('#squadGameStreak'),timer=$('#squadGameTimer'),progress=$('#squadGameProgress'),bar=$('.game-progress');
 if(score)score.textContent=String(squadGame.score);
 if(count)count.textContent=String(squadGame.friends);
 if(lives)lives.textContent='❤️'.repeat(squadGame.lives)+'🖤'.repeat(3-squadGame.lives);
 if(adventures)adventures.textContent=String(squadGame.adventures);
 if(timer)timer.textContent=String(squadGame.seconds);
 if(progress)progress.style.width=((SQUAD_DASH_SECONDS-squadGame.seconds)/SQUAD_DASH_SECONDS*100)+'%';
 if(bar)bar.setAttribute('aria-valuenow',String(SQUAD_DASH_SECONDS-squadGame.seconds));
}
function dashLaneX(lane,depth){const top=[410,450,490],bottom=[190,450,710];return top[lane]+(bottom[lane]-top[lane])*depth;}
function dashPolygon(ctx,points,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);points.slice(1).forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fill();}
function drawAdventureScenery(ctx,spot,w,h,horizon,elapsed){
 if(spot.terrain==='forest'){
  dashPolygon(ctx,[[0,139],[105,76],[205,139],[294,62],[390,139],[390,horizon],[0,horizon]],'#20384a');
  for(let i=0;i<8;i++){const x=i*132-35,top=76+(i%3)*15;dashPolygon(ctx,[[x-46,143],[x,top],[x+48,143]],i%2?'#153b40':'#194a43');}
  ctx.fillStyle='#147c91';ctx.fillRect(0,115,w,32);ctx.strokeStyle='rgba(117,239,230,.7)';ctx.lineWidth=2;
  for(let i=0;i<5;i++){const y=119+i*5+Math.sin(elapsed*2+i)*2;ctx.beginPath();ctx.moveTo(i*190,y);ctx.quadraticCurveTo(i*190+60,y-3,(i+1)*190,y);ctx.stroke();}
 }else if(spot.terrain==='beach'){
  ctx.fillStyle='#257996';ctx.fillRect(0,90,w,65);ctx.strokeStyle='rgba(183,239,255,.6)';ctx.lineWidth=2;
  for(let i=0;i<5;i++){const y=98+i*11+Math.sin(elapsed*2+i)*2;ctx.beginPath();ctx.moveTo(0,y);ctx.quadraticCurveTo(450,y+5,900,y);ctx.stroke();}
  for(const x of [70,830]){ctx.strokeStyle='#49382e';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x,142);ctx.quadraticCurveTo(x-15,105,x+4,73);ctx.stroke();ctx.strokeStyle='#245c47';ctx.lineWidth=5;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(x+4,75);ctx.quadraticCurveTo(x+22*Math.cos(i*1.25),70-18*Math.sin(i*1.25),x+34*Math.cos(i*1.25),79-25*Math.sin(i*1.25));ctx.stroke();}}
 }else if(spot.terrain==='river'){
  dashPolygon(ctx,[[0,143],[112,72],[200,137],[325,57],[444,143],[580,74],[708,140],[820,66],[900,130],[900,horizon],[0,horizon]],'#273c5c');
  ctx.fillStyle='#287a9f';ctx.fillRect(0,127,w,28);ctx.strokeStyle='rgba(175,235,255,.75)';ctx.lineWidth=2;
  for(let i=0;i<6;i++){const y=130+i*4+Math.sin(elapsed*2.3+i)*1.5;ctx.beginPath();ctx.moveTo(i*160,y);ctx.quadraticCurveTo(i*160+50,y-4,(i+1)*160,y);ctx.stroke();}
 }else if(spot.terrain==='snow'){
  dashPolygon(ctx,[[0,144],[120,62],[210,134],[345,40],[475,145],[612,63],[735,140],[830,49],[900,110],[900,horizon],[0,horizon]],'#425d81');
  dashPolygon(ctx,[[271,84],[345,40],[405,89],[366,76],[345,91],[326,70]],'#e9f4ff');
  dashPolygon(ctx,[[757,105],[830,49],[878,93],[846,78],[831,96],[816,75]],'#eff8ff');
 }else{
  dashPolygon(ctx,[[0,137],[130,98],[270,135],[450,92],[630,138],[780,94],[900,128],[900,horizon],[0,horizon]],'#7d3e37');
  dashPolygon(ctx,[[0,151],[180,122],[350,150],[540,116],[730,150],[900,120],[900,horizon],[0,horizon]],'#9c5437');
  ctx.save();ctx.translate(775,101);ctx.fillStyle='rgba(255,215,120,.9)';ctx.beginPath();ctx.ellipse(0,0,13,17,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#5e3342';ctx.lineWidth=2;ctx.strokeRect(-5,17,10,8);ctx.restore();
 }
}
function drawSquadDash(){
 const canvas=$('#squadDashCanvas'),ctx=canvas?.getContext('2d');if(!canvas||!ctx)return;
 const w=canvas.width,h=canvas.height,horizon=62,playerY=306,depthAt=y=>clamp((y-horizon)/(h-horizon),0,1);
 const spot=SQUAD_DASH_SPOTS[state.dest]||SQUAD_DASH_SPOTS.goa,elapsed=squadGame.started?(performance.now()-squadGameStartAt)/1000:0;
 const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,spot.sky[0]);sky.addColorStop(.58,spot.sky[1]);sky.addColorStop(1,spot.sky[2]);ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 const sun=ctx.createRadialGradient(690,92,3,690,92,150);sun.addColorStop(0,'rgba(255,230,161,.8)');sun.addColorStop(1,'rgba(255,160,91,0)');ctx.fillStyle=sun;ctx.fillRect(500,0,380,250);
 drawAdventureScenery(ctx,spot,w,h,horizon,elapsed);
 ctx.fillStyle='#11182d';ctx.beginPath();ctx.moveTo(390,horizon);ctx.lineTo(510,horizon);ctx.lineTo(900,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill();
 for(let edge=0;edge<=3;edge++){const top=390+edge*40,bottom=60+edge*260;ctx.strokeStyle=edge===0||edge===3?'rgba(255,255,255,.32)':'rgba(255,255,255,.18)';ctx.lineWidth=edge===0||edge===3?3:2;ctx.beginPath();ctx.moveTo(top,horizon);ctx.lineTo(bottom,h);ctx.stroke();}
 const offset=(elapsed*.72)%1;
 for(let divider=1;divider<=2;divider++)for(let mark=0;mark<9;mark++){const d=(mark/9+offset)%1,y=horizon+d*(h-horizon),x=390+divider*40+(60+divider*260-(390+divider*40))*d;ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(x-2,y,4,10+d*15);}
 squadDashItems.forEach(item=>{
  if(item.resolved)return;
  const d=depthAt(item.y),x=dashLaneX(item.lane,d),scale=.65+d*.8;
  ctx.save();ctx.translate(x,item.y);ctx.scale(scale,scale);
  if(item.type==='excuse'){
   ctx.fillStyle='rgba(255,86,111,.94)';ctx.fillRect(-57,-18,114,36);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=2;ctx.strokeRect(-57,-18,114,36);
   ctx.fillStyle='#fff';ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('MAYBE LATER',0,0);
  }else{
   ctx.fillStyle=item.type==='friend'?'#ff9b54':spot.accent;ctx.beginPath();ctx.arc(0,0,item.type==='friend'?21:19,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#17203a';ctx.font='bold 22px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(item.type==='friend'?'👥':spot.collectible,0,1);
  }
  ctx.restore();
 });
 const px=dashLaneX(squadDashLane,1);
 ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(px,playerY+15,24,8,0,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#45dcff';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(px,playerY-3);ctx.lineTo(px,playerY+14);ctx.moveTo(px,playerY+4);ctx.lineTo(px-11,playerY+11);ctx.moveTo(px,playerY+4);ctx.lineTo(px+11,playerY+11);ctx.moveTo(px,playerY+14);ctx.lineTo(px-9,playerY+27);ctx.moveTo(px,playerY+14);ctx.lineTo(px+10,playerY+27);ctx.stroke();
 ctx.fillStyle='#ffd447';ctx.beginPath();ctx.arc(px,playerY-12,9,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.88)';ctx.font='bold 12px system-ui';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(spot.label+'  ·  COLLECT THE SPOT BADGE',18,15);
}
function moveSquadDashLane(direction){
 if(!squadGame.started||squadGame.finished)return;
 const next=clamp(squadDashLane+direction,0,2);
 if(next!==squadDashLane){squadDashLane=next;SoundFX.tap();}
}
function spawnSquadDashItem(){
 const roll=Math.random(),type=roll<.4?'friend':roll<.82?'adventure':'excuse';
 squadDashItems.push({lane:Math.floor(Math.random()*3),type,y:70,resolved:false});
}
function setSquadDashFeedback(message,type=''){
 const feedback=$('#squadGameFeedback');if(!feedback)return;
 feedback.textContent=message;feedback.className='game-feedback'+(type?' '+type:'');
}
function finishSquadGame(run){
 if(run!==squadGameRun||squadGame.finished)return;
 squadGame.finished=true;squadGame.started=false;
 if(squadGameRaf){cancelAnimationFrame(squadGameRaf);squadGameRaf=0;}
 const start=$('#squadGameStart'),result=$('#squadGameResult'),score=$('#squadGameScore'),title=$('#squadGameTitle'),summary=$('#squadGameSummary');
 if(start){start.hidden=false;start.textContent='Run it back ↻';}if(result)result.hidden=false;
 if(score)score.textContent=String(squadGame.score);
 if(title)title.textContent=squadGame.score>=1200?'SQUAD LEGEND 🏆':squadGame.friends>=5?'WEEKEND SAVED ⚡':'THE SQUAD SHOWED UP 🌅';
 const pkg=getPackage();
 if(summary)summary.textContent=`You rescued ${squadGame.friends} friends and found ${squadGame.adventures} ${DEST_META[state.dest].name} adventure badges. Your match: ${pkg.title} · ${fmt(pkg.price)} per person.`;
 setSquadDashFeedback('Dash complete! Choose your spot, then rally the whole squad to lock in.', 'good');
}
function tickSquadDash(now,run){
 if(run!==squadGameRun||squadGame.finished)return;
 const elapsed=Math.min(SQUAD_DASH_SECONDS,(now-squadGameStartAt)/1000),dt=Math.min(.05,Math.max(0,(now-squadGameLastAt)/1000));
 squadGameLastAt=now;squadGame.seconds=Math.max(0,SQUAD_DASH_SECONDS-Math.floor(elapsed));updateSquadGameProgress();
 squadGameSpawnIn+=dt;
 if(squadGameSpawnIn>=Math.max(.5,.84-elapsed*.005)){squadGameSpawnIn=0;spawnSquadDashItem();}
 const playerY=306,speed=155+elapsed*1.15;
 squadDashItems.forEach(item=>{
  item.y+=speed*dt;
  if(!item.resolved&&item.y>=playerY-8){
   item.resolved=true;
   if(item.lane===squadDashLane){
    if(item.type==='friend'){squadGame.friends++;squadGame.score+=100;setSquadDashFeedback('Friend rescued! +100 ⚡','good');}
    else if(item.type==='adventure'){squadGame.adventures++;squadGame.score+=150;setSquadDashFeedback(`${SQUAD_DASH_SPOTS[state.dest].label} badge found! +150`,'good');}
    else{squadGame.lives=Math.max(0,squadGame.lives-1);squadGame.score=Math.max(0,squadGame.score-75);setSquadDashFeedback('Excuse hit! Switch lanes to dodge the next one.','bad');}
    updateSquadGameProgress();
   }
  }
 });
 squadDashItems=squadDashItems.filter(item=>!item.resolved&&item.y<390);
 drawSquadDash();
 if(squadGame.seconds===0||squadGame.lives===0){finishSquadGame(run);return;}
 squadGameRaf=requestAnimationFrame(next=>tickSquadDash(next,run));
}
function startSquadGame(){
 const canvas=$('#squadDashCanvas'),ctx=canvas?.getContext('2d');
 if(!canvas||!ctx){toast('Squad Dash could not start in this browser.');return;}
 if(squadGameRaf)cancelAnimationFrame(squadGameRaf);
 const run=++squadGameRun;
 squadGame={seconds:SQUAD_DASH_SECONDS,lives:3,score:0,friends:0,adventures:0,started:true,finished:false};
 squadDashItems=[];squadDashLane=1;squadGameSpawnIn=0;squadGameStartAt=performance.now();squadGameLastAt=squadGameStartAt;
 const start=$('#squadGameStart'),result=$('#squadGameResult');if(start)start.hidden=true;if(result)result.hidden=true;
 setSquadDashFeedback('Go! Collect your destination badges and squad; dodge the excuses.');
 updateSquadGameProgress();drawSquadDash();canvas.focus();
 squadGameRaf=requestAnimationFrame(now=>tickSquadDash(now,run));
}
async function shareSquadGameScore(){
 const url=new URL(location.href);url.hash='squadGame';
 const text=`I rescued ${squadGame.friends} friends, found ${squadGame.adventures} adventure badges, and scored ${squadGame.score} in Squad Dash!`;
 if(navigator.share){try{await navigator.share({title:'Squad Dash: Save the Weekend',text,url:url.toString()});return;}catch(error){if(error.name==='AbortError')return;toast('Could not open sharing. Copying your score instead.');}}
 try{await navigator.clipboard.writeText(`${text} ${url.toString()}`);toast('Score copied — challenge your squad!');}
 catch(error){window.prompt('Copy your Squad Dash score:',`${text} ${url.toString()}`);}
}

/* ---------- STORY CARD PNG 1080x1350 (Prompt 4) ---------- */
function wrapText(x,text,px,py,maxW,lh){const words=text.split(' ');let line='',y=py;for(const w of words){const test=line?line+' '+w:w;if(x.measureText(test).width>maxW&&line){x.fillText(line,px,y);line=w;y+=lh;}else line=test;}x.fillText(line,px,y);return y;}
function drawStoryCard(){const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');const pal=PALETTES[state.dest],p=getPackage();
 const g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,pal.skyTop);g.addColorStop(.5,pal.skyMid);g.addColorStop(1,pal.skyBot);x.fillStyle=g;x.fillRect(0,0,1080,1350);
 x.fillStyle=pal.sun;x.beginPath();x.arc(760,300,110,0,7);x.fill();
 x.fillStyle=pal.near;x.beginPath();x.moveTo(0,900);for(let i=0;i<=1080;i+=40)x.lineTo(i,900-Math.sin(i*.01)*70-Math.sin(i*.03)*30);x.lineTo(1080,1350);x.lineTo(0,1350);x.fill();
 x.fillStyle=pal.water;x.globalAlpha=.8;x.fillRect(0,1020,1080,330);x.globalAlpha=1;
 x.fillStyle='#fff';x.font='800 44px Inter,Arial';x.fillText('MAKE IT HAPPEN',60,110);
 x.font='900 88px Inter,Arial';wrapText(x,state.tripName,60,230,960,95);
 x.font='700 52px Inter,Arial';x.fillText(DEST_META[state.dest].name+' • '+p.title,60,420);
 x.font='600 40px Inter,Arial';x.fillText(p.desc,60,480);
 x.font='900 72px Inter,Arial';x.fillText(fmt(p.price)+' / person',60,580);
 // flake meter
 x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.roundRect(60,640,960,36,18);x.fill();
 x.fillStyle='#a3e635';x.beginPath();x.roundRect(60,640,960*(lockedCount()/Math.max(1,state.size)),36,18);x.fill();
 x.fillStyle='#fff';x.font='700 36px Inter,Arial';x.fillText(`Flake Meter: ${lockedCount()}/${state.size} locked`,60,730);
 // avatars
 state.members.forEach((m,i)=>{const cx=110+i*110,cy=830;x.fillStyle=m.status==='locked'?'#a3e635':'rgba(255,255,255,.35)';x.beginPath();x.arc(cx,cy,42,0,7);x.fill();x.fillStyle='#111';x.font='800 32px Inter,Arial';x.textAlign='center';x.fillText(m.name[0],cx,cy+11);x.textAlign='left';});
 // QR pseudo
 x.fillStyle='#fff';x.fillRect(760,980,220,220);x.fillStyle='#111';let seed=state.tripName.length*7+state.size;for(let r=0;r<21;r++)for(let col=0;col<21;col++){seed=(seed*9301+49297)%233280;if(seed%3===0)x.fillRect(770+col*10,990+r*10,9,9);}
 x.fillStyle='#fff';x.font='700 34px Inter,Arial';x.fillText('Scan to join the squad',60,1120);
 x.font='600 30px Inter,Arial';x.fillText('Powered for Bucketlistt · tumkur_team',60,1280);
 return c;}
async function downloadStoryCard(){const c=drawStoryCard();c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='make-it-happen-story.png';a.click();toast('Story PNG downloaded 📸');});}
async function previewStoryCard(){const image=$('#storyPreview'),modal=$('#previewModal');if(!image||!modal)return;image.src=drawStoryCard().toDataURL('image/png');modal.hidden=false;}
async function shareStoryCard(){const c=drawStoryCard();try{if(navigator.share){const blob=await new Promise(r=>c.toBlob(r));const file=new File([blob],'make-it-happen-story.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:state.tripName,text:'Join my squad!'});return;}}throw 0;}catch(e){downloadStoryCard();}}
window.downloadStoryCard=downloadStoryCard;window.previewStoryCard=previewStoryCard;window.shareStoryCard=shareStoryCard;

/* ---------- HOLD TO LOCK (Prompt 4) ---------- */
function stampReceipt(){const r=$('#receiptCard');if(!r)return;let s=$('.locked-stamp',r);if(!s){s=document.createElement('div');s.className='locked-stamp';s.textContent='SQUAD LOCKED';r.appendChild(s);}s.classList.add('show');}
function completeLock(){const inp=$('#lockName')||$('#lockNameInput');const name=(inp&&inp.value.trim())||state.organizer;const m=state.members.find(member=>member.name.toLowerCase()===name.toLowerCase());
 if(!m){toast('That name is not in this squad. Ask the organizer to add you first.');return;}
 if(m.status==='locked'){toast(`${m.name} has already locked this spot.`);return;}
 m.status='locked';m.amount=200;
 save();renderMembers();SoundFX.lock();navigator.vibrate&&navigator.vibrate([40,30,40]);Confetti.celebrate();stampReceipt();
 const form=$('#lockForm'),done=$('#lockDone'),lines=$('#miniLines'),modal=$('#lockModal');
 if(lines)lines.textContent=`${name} · ${fmt(200)} locked for ${state.tripName}`;
 if(form)form.hidden=true;if(done)done.hidden=false;toast('Your ₹200 spot is locked!');
 setTimeout(()=>{if(modal)modal.hidden=true;if(form)form.hidden=false;if(done)done.hidden=true;},1400);}
function bindHoldLock(){const btn=$('#confirmLock');if(!btn)return;let start=0,raf=null,holding=false;
 const fill=()=>{if(!holding)return;const p=Math.min(1,(performance.now()-start)/1200);btn.style.setProperty('--hold',p);const bar=$('.hold-fill',btn);if(bar)bar.style.width=(p*100)+'%';if(p>=1){holding=false;btn.classList.remove('holding');btn.style.setProperty('--hold',0);completeLock();}else raf=requestAnimationFrame(fill);};
 const begin=e=>{e.preventDefault();if(holding)return;holding=true;btn.classList.add('holding');start=performance.now();navigator.vibrate&&navigator.vibrate(40);SoundFX.tap();raf=requestAnimationFrame(fill);};
 const cancel=()=>{if(!holding)return;holding=false;cancelAnimationFrame(raf);btn.classList.remove('holding');btn.style.setProperty('--hold',0);const bar=$('.hold-fill',btn);if(bar)bar.style.width='0%';};
 btn.addEventListener('pointerdown',begin);btn.addEventListener('pointerup',cancel);btn.addEventListener('pointercancel',cancel);btn.addEventListener('pointerleave',cancel);
 btn.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)begin(e);});btn.addEventListener('keyup',cancel);btn.addEventListener('contextmenu',e=>e.preventDefault());}

/* ---------- URL HYDRATION + COPY INVITE (Prompt 4) ---------- */
function hydrateFromURL(){const q=new URLSearchParams(location.search);if(q.get('dest')&&DEST_META[q.get('dest')])state.dest=q.get('dest');if(q.get('squad')){state.tripName=q.get('squad');state.view='friend';}if(q.get('size'))resizeRoster(q.get('size'));if(q.has('locked')){const n=clamp(parseInt(q.get('locked'))||0,0,state.size);state.members.forEach((m,i)=>m.status=i<n?'locked':'pending');}if(q.get('vibe')&&['adrenaline','chill','both'].includes(q.get('vibe')))state.vibe=q.get('vibe');if(q.get('organizer'))state.organizer=q.get('organizer');if(q.get('view')==='friend')state.view='friend';document.body.dataset.dest=state.dest;}
async function copyInvite(){const url=`${location.origin}${location.pathname}?squad=${encodeURIComponent(state.tripName)}&dest=${state.dest}&size=${state.size}&locked=${lockedCount()}&vibe=${state.vibe}&organizer=${encodeURIComponent(state.organizer)}&utm_source=makeithappen&utm_medium=squad_lock&utm_campaign=squad_quest&team=tumkur_team`;try{await navigator.clipboard.writeText(url);toast('Invite link copied! Send it to your squad ⚡');}catch(e){prompt('Copy invite link:',url);}const el=$('#inviteLink');if(el)el.textContent=url;}
window.copyInvite=copyInvite;

/* ---------- IMPACT DRAWER (Prompt 5) ---------- */
function ensureImpact(){if(!$('#impactDrawer')){const d=document.createElement('div');d.id='impactDrawer';d.className='impact-drawer';d.innerHTML='<div class="impact-head"><h3>📊 Bucketlistt B2B & Funnel Metrics</h3><button id="impactClose" aria-label="Close">✕</button></div><div class="impact-grid"><div><span>Guaranteed Batch</span><b id="impBatch">—</b></div><div><span>Viral Loop</span><b id="impLoop">—</b></div><div><span>Gross Booking Value</span><b id="impGross">—</b></div><div><span>Per Head (after perk)</span><b id="impPerHead">—</b></div></div><label class="offpeak"><input type="checkbox" id="offPeakToggle"> Friday / Off-Peak Operator Slot (+₹200 extra group bonus)</label>';document.body.appendChild(d);}
 if(!$('#impactToggle')){const f=$('footer')||document.body;const b=document.createElement('button');b.id='impactToggle';b.className='impact-toggle';b.textContent='📊 Bucketlistt B2B & Funnel Metrics';f.appendChild(b);}}
function updateImpact(){const p=getPackage();const gross=state.size*p.price;const bonus=state.offPeak?state.size*200:0;
 const set=(s,v)=>{const e=$(s);if(e)e.textContent=v;};
 set('#impBatch',`${state.size} riders = 1 full raft/jeep (${Math.round(state.size/8*100)}% full)`);
 set('#impLoop',`1 Organizer → ${state.size-1} Friends → ${state.size} Story Shares`);
 set('#impGross',fmt(gross+bonus));set('#impPerHead',fmt(Math.max(0,p.price-300)+(state.offPeak?200:0)));}

/* ---------- COUNTDOWN / FEED / MISC ---------- */
function startCountdown(){const els=$$('#countdown,.countdown,#lockTimer');if(!els.length)return;let target=parseInt(localStorage.getItem('mh_deadline')||'0');if(!target||target<Date.now()){target=Date.now()+24*3600*1000;localStorage.setItem('mh_deadline',target);}setInterval(()=>{let d=Math.max(0,target-Date.now());const h=Math.floor(d/3600000),m=Math.floor(d%3600000/60000),s=Math.floor(d%60000/1000);els.forEach(e=>e.textContent=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`);},1000);}
function startFeed(){const feed=$('#liveFeed');if(!feed)return;const msgs=['Aarav from Pune locked a Goa squad · 2m ago','Priya from Bengaluru locked Rishikesh rafting · 5m ago','Rohan from Delhi locked Manali paragliding · 8m ago','Sneha from Mumbai locked Jaipur balloon · 12m ago'];let i=0;setInterval(()=>{feed.textContent=msgs[i++%msgs.length];},4000);}

/* ---------- INIT ---------- */
function init(){
 ['#fx','#confetti'].forEach(s=>{const e=$(s);if(e)e.style.pointerEvents='none';});
 // sound toggle
 let st=$('#soundToggle');if(!st){const bar=$('.topbar-right')||$('.topbar');if(bar){st=document.createElement('button');st.id='soundToggle';st.className='sound-toggle';st.setAttribute('aria-label','Toggle sound');bar.appendChild(st);}}
 if(st){st.textContent=SoundFX.enabled?'🔊':'🔇';st.addEventListener('click',()=>{SoundFX.enabled=!SoundFX.enabled;state.sound=SoundFX.enabled;save();st.textContent=SoundFX.enabled?'🔊':'🔇';if(SoundFX.enabled)SoundFX.tap();});}
 hydrateFromURL();ensureFriendUI();ensureImpact();HeroWorld.init();syncQuestUI();setStep(state.step||1,{scroll:false,notify:false});applyView();
 bindHoldLock();startCountdown();startFeed();replay();
 // loader
 setTimeout(()=>document.body.classList.add('ready'),500);
 // scroll progress + reveal + cursor
 const prog=$('#scrollProgress,.scroll-progress');addEventListener('scroll',()=>{if(prog)prog.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%';},{passive:true});
 let chatsStarted=false;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');if(e.target.id==='deadChat'&&!chatsStarted){chatsStarted=true;playDeadChat();}}));$$('.reveal').forEach(e=>io.observe(e));
 const glow=$('#cursorGlow,.cursor-glow');if(glow){let gx=0,gy=0,tx=0,ty=0;addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;});(function gl(){gx=lerp(gx,tx,.12);gy=lerp(gy,ty,.12);glow.style.transform=`translate(${gx-150}px,${gy-150}px)`;requestAnimationFrame(gl);})();}
 // tilt / ripple / magnetic
 $$('.tilt').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${((e.clientY-r.top)/r.height-.5)*-10}deg)`;});el.addEventListener('mouseleave',()=>el.style.transform='');});
 $$('.btn').forEach(el=>el.addEventListener('click',e=>{const r=el.getBoundingClientRect(),s=document.createElement('span');s.className='ripple';s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';el.appendChild(s);setTimeout(()=>s.remove(),600);}));
 // bindings (delegation-safe)
 $$('.dest-card,.poster,[data-dest]').forEach(el=>el.addEventListener('click',()=>pickDestination(el.dataset.dest)));
 $$('.vibe-btn,[data-vibe]').forEach(el=>el.addEventListener('click',()=>selectVibe(el.dataset.vibe)));
 $('#sizeRange')?.addEventListener('input',e=>{resizeRoster(e.target.value);e.target.style.setProperty('--fill',((state.size-2)/10*100)+'%');save();syncQuestUI();});
 $('#tripName')?.addEventListener('input',e=>{state.tripName=e.target.value;save();updatePackageUI();});
 $('#orgName')?.addEventListener('input',e=>{state.organizer=e.target.value;if(state.members[0])state.members[0].name=state.organizer;save();renderMembers();});
 $('#qNext')?.addEventListener('click',()=>{SoundFX.tap();if(state.q<2){state.q++;state.qDirection='fwd';save();renderQuestion();}else{state.q=0;setStep(2);}});
 $('#qBack')?.addEventListener('click',()=>{if(state.q>0){state.q--;state.qDirection='back';save();renderQuestion();}});
 $('#backToQuest')?.addEventListener('click',()=>{state.q=0;setStep(1);});
 $('#toLock')?.addEventListener('click',()=>setStep(3));
 $('#toBooking')?.addEventListener('click',()=>{const remaining=Math.max(0,state.size-lockedCount());if(!allTeamLocked()){toast(`Every team member must lock ₹200 before booking. ${remaining} still to go.`);return;}setStep(4);});
 $('#openLock')?.addEventListener('click',()=>{const modal=$('#lockModal');if(!modal)return;$('#lockForm').hidden=false;$('#lockDone').hidden=true;$('#lockName').value=state.members.find(member=>member.status!=='locked')?.name||state.organizer;modal.hidden=false;$('#lockName').focus();});
 $$('#lockModal [data-close]').forEach(b=>b.addEventListener('click',()=>{$('#lockModal').hidden=true;}));
 $('#lockModal')?.addEventListener('click',e=>{if(e.target.id==='lockModal')e.currentTarget.hidden=true;});
 $('#addFriendForm')?.addEventListener('submit',e=>{e.preventDefault();const input=$('#addFriend');addFriend(input.value);input.value='';});
 $$('#stepper [data-step]').forEach(b=>b.addEventListener('click',()=>{if(state.view!=='friend'||Number(b.dataset.step)===4)setStep(Number(b.dataset.step));}));
 $$('[data-next]').forEach(b=>b.addEventListener('click',()=>{SoundFX.tap();setStep(Math.min(4,state.step+1));}));
 $$('[data-back]').forEach(b=>b.addEventListener('click',()=>setStep(Math.max(1,state.step-1))));
 $('#simulateLocks')?.addEventListener('click',simulateLocks);
 $('#replayBad')?.addEventListener('click',playBadChat);
 $('#dropLink')?.addEventListener('click',playGoodChat);
 $('#tryOwn')?.addEventListener('click',()=>{$('#questPanel')?.scrollIntoView({behavior:'smooth'});setStep(1);SoundFX.pop();});
 $('#squadGameStart')?.addEventListener('click',startSquadGame);
 $('#squadGameShare')?.addEventListener('click',shareSquadGameScore);
 $('#squadGameQuest')?.addEventListener('click',()=>setStep(1));
 $$('[data-lane-shift]').forEach(button=>button.addEventListener('click',()=>moveSquadDashLane(Number(button.dataset.laneShift))));
 $('#squadDashCanvas')?.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key.toLowerCase()==='a'){event.preventDefault();moveSquadDashLane(-1);}else if(event.key==='ArrowRight'||event.key.toLowerCase()==='d'){event.preventDefault();moveSquadDashLane(1);}});
 $('#addFriendBtn')?.addEventListener('click',()=>addFriend($('#addFriendInput').value));
 $('#addFriendInput')?.addEventListener('keydown',e=>{if(e.key==='Enter')addFriend(e.target.value);});
 $('#copyInvite')?.addEventListener('click',copyInvite);
 $('#downloadCard')?.addEventListener('click',downloadStoryCard);
 $('#previewCard')?.addEventListener('click',previewStoryCard);
 $('#shareCard')?.addEventListener('click',shareStoryCard);
 $('#previewDownload')?.addEventListener('click',downloadStoryCard);
 $('#previewShare')?.addEventListener('click',shareStoryCard);
 $$('#previewModal [data-close]').forEach(b=>b.addEventListener('click',()=>{$('#previewModal').hidden=true;}));
 $('#resetBtn')?.addEventListener('click',()=>{localStorage.removeItem(LS);localStorage.removeItem('mh_deadline');location.reload();});
 $('#impactToggle')?.addEventListener('click',()=>{$('#impactDrawer').classList.toggle('open');updateImpact();});
 $('#impactClose')?.addEventListener('click',()=>$('#impactDrawer').classList.remove('open'));
 $('#offPeakToggle')?.addEventListener('change',e=>{state.offPeak=e.target.checked;save();updateImpact();toast(state.offPeak?'Off-peak slot ON: +₹200/head bonus':'Off-peak slot OFF');});
 const vt=$('#viewToggle');if(vt)$$('[data-view]',vt).forEach(b=>b.addEventListener('click',()=>{state.view=b.dataset.view;save();applyView();if(state.view==='friend')setStep(3,{scroll:false});}));
 const dm=$('#demoMode');if(dm&&dm.tagName==='SELECT')dm.addEventListener('change',()=>{state.view=dm.value==='friend'?'friend':'organizer';save();applyView();});
 $$('#rowPrev').forEach(b=>b.addEventListener('click',()=>$('#posterRow')?.scrollBy({left:-460,behavior:'smooth'})));
 $$('#rowNext').forEach(b=>b.addEventListener('click',()=>$('#posterRow')?.scrollBy({left:460,behavior:'smooth'})));
 updateImpact();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();