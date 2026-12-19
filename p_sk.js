
/* ---------- ألعاب المهارة ---------- */
const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const SKC=[['أحمر','#E5432D'],['أزرق','#2D4FD6'],['أخضر','#06A77D'],['أصفر','#F7B32B'],['بنفسجي','#6A3FD1'],['برتقالي','#F28C28']];
const skIcon=(e,bg)=>`<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="${bg}" stroke="#1D1510" stroke-width="4"/><text x="60" y="78" font-size="52" text-anchor="middle">${e}</text></svg>`;

/* كل لعبة مهارة: إعدادات + محرك صغير يشتغل على جوال كل لاعب بنفس البذرة */
const SKG={
 stop10:{t:'وقّف عند 10',c:'#1D3557',e:'⏱️',low:1,s:'ساعة توقيت تختفي… وقّفها بالضبط على الرقم.',
  r:['تبدأ ساعة توقيت، وبعد ثواني يختفي الرقم وتكمل العد في راسك.','اضغط «وقّف» بالضبط على الهدف (مثلاً 10.00). الأقرب يفوز.','كل جولة الرقم يختفي أبدر والهدف يتغير.'],
  dur:rd=>[10,7,12][(rd-1)%3]*1000+5000,fmt:v=>v==null?'—':(v/1000).toFixed(2)+' ث فرق'},
 shape:{t:'الرسم المثالي',c:'#8338EC',e:'✏️',s:'ارسم دائرة أو خط أو شكل… بإصبع واحد وبدقة.',
  r:['يطلع لك شكل: دائرة، خط مستقيم، مربع أو نجمة.','ارسمه بضربة وحدة بإصبعك. اللعبة تقيس دقته بالنسبة المئوية.','أدق رسمة تاخذ أكثر نقاط. الدائرة والخط بدون دليل… والأشكال الثانية تمشي فوق الخط.'],
  dur:()=>15000,fmt:v=>v==null?'—':v.toFixed(1)+'٪'},
 target:{t:'صيد الهدف',c:'#D62828',e:'🎯',s:'اضغط الدوائر قبل تختفي… وانتبه من القنابل.',
  r:['دوائر تطلع بأماكن عشوائية وتختفي بسرعة. اضغطها!','الدائرة العادية +10، والصغيرة الذهبية +25، والقنبلة 💣 −20.','الكل يشوف نفس الأهداف بنفس التوقيت. أكثر نقاط في 20 ثانية يفوز.'],
  dur:()=>20000,fmt:v=>v==null?'—':v+' نقطة'},
 tapr:{t:'سباق النقر',c:'#F28C28',e:'👆',live:1,s:'اضغط بأسرع ما تقدر… والكل يشوف السباق مباشر.',
  r:['عندك 10 ثواني تضغط فيها بأسرع ما تقدر.','مرة بإصبع واحد على زر كبير، ومرة لازم تبدّل بين زرين يمين ويسار.','عداد الكل يطلع مباشر قدامكم مثل السباق. الأكثر ضغطات يفوز.'],
  dur:()=>10000,fmt:v=>v==null?'—':v+' ضغطة'},
 stroop:{t:'ألوان كاذبة',c:'#3A86FF',e:'🎨',s:'اختر لون الخط… مو الكلمة!',
  r:['تطلع كلمة لون مكتوبة بلون ثاني، مثلاً «أحمر» باللون الأزرق.','اضغط على لون الخط، مو اللي مكتوب! الصح +1 والغلط −1.','عندك 30 ثانية، ومخك بيحاول يلخبطك.'],
  dur:()=>30000,fmt:v=>v==null?'—':v+' صح'},
 arrows:{t:'الأسهم',c:'#06A77D',e:'➡️',s:'اسحب باتجاه السهم… إلا إذا كان أحمر!',
  r:['تطلع أسهم ورا بعض. اسحب إصبعك باتجاهها (أو اضغط الزر).','إذا كان السهم أحمر، اسحب بالعكس!','الصح +1 والغلط −1. عندك 25 ثانية.'],
  dur:()=>25000,fmt:v=>v==null?'—':v+' صح'},
 math:{t:'حساب ذهني',c:'#FB5607',e:'🧮',s:'عمليات حسابية ورا بعض… وكل ما زدت صعبت.',
  r:['تطلع عملية حسابية وأربع خيارات.','تبدأ سهلة (7+5) وتصعب (13×7).','الصح +1 والغلط −1. عندك 45 ثانية.'],
  dur:()=>45000,fmt:v=>v==null?'—':v+' صح'},
 odd:{t:'مين الغريب؟',c:'#FF006E',e:'🔍',low:1,s:'شبكة رموز متشابهة… لقّ الغريب بأسرع وقت.',
  r:['تطلع شبكة رموز، وواحد منها مختلف شوي (لون، اتجاه، أو حجم).','لقّه واضغطه! عندك 6 شبكات ورا بعض، وكل وحدة أكبر وأصعب.','الضغطة الغلط تضيف 2 ثانية. أقل وقت كلي يفوز.'],
  dur:()=>60000,fmt:v=>v==null?'—':(v/1000).toFixed(1)+' ث'}
};
Object.entries(SKG).forEach(([k,g])=>{ART[k]=skIcon(g.e,g.c)});

function skRank(ids,sc,low){const ok=ids.filter(id=>sc[id]!=null).sort((a,b)=>low?sc[a]-sc[b]:sc[b]-sc[a]);const pts=[300,200,120,80,50],g={};ok.forEach((id,k)=>{const rk=ok.findIndex(o=>sc[o]===sc[id]);g[id]=pts[rk]!=null?pts[rk]:30});return{ok,g}}
Object.entries(SKG).forEach(([k,cf])=>{GAMES[k]={t:cf.t,c:cf.c,tc:'#fff',min:2,s:cf.s,art:ART[k],r:cf.r,sk:1,
 start(){X={};H.d={i:0,n:NR(3)};this.round()},
 round(){const d=H.d;d.rd=d.i+1;d.seed=1+rnd(2e9);d.dur=cf.dur(d.rd);d.t0=Date.now()+3600;d.fs={};d.live={};d.res=null;X.k={};go('sk',{ms:3600+d.dur+3000})},
 '@sk'(){const d=H.d;let ch=false;for(const id of pids()){const a=aOf(id);if(!a||!a.x||a.k<=(X.k[id]||0))continue;X.k[id]=a.k;if(a.x.fin&&!(id in d.fs)){d.fs[id]=typeof a.x.s==='number'&&isFinite(a.x.s)?a.x.s:null;ch=true}else if(typeof a.x.lv==='number'&&!(id in d.fs)){d.live[id]=a.x.lv;ch=true}}
  if(pids().every(id=>id in d.fs))return this.$sk();if(ch)commit()},
 $sk(){const d=H.d,ids=pids(),sc={};for(const id of ids)sc[id]=id in d.fs?d.fs[id]:null;const{ok,g}=skRank(ids,sc,cf.low);for(const id in g)H.sc[id]+=g[id];d.res={sc,ok,g};go('skr')},
 next(){if(H.d.i<H.d.n-1){H.d.i++;this.round()}else go('final')}
};VS[k]={
 sk:()=>{const d=S.d,me=ME.pid,ids=S.pl.map(p=>p[0]);return `${top()}<div class="skhead"><small>الجولة ${d.rd} من ${d.n}</small><span class="skdone" data-live="skd">${Object.keys(d.fs||{}).length}/${ids.length} خلّصوا</span></div>${cf.live?`<div class="sklive" data-live="skl">${ids.map(id=>{const v=d.fs&&id in d.fs?d.fs[id]:(d.live||{})[id]||0,mx=Math.max(20,...ids.map(i=>(d.fs&&i in d.fs?d.fs[i]:(d.live||{})[i])||0));return `<div class="skl">${avN(id)}<div class="sklb"><i style="width:${Math.min(100,(v||0)/mx*100)}%"></i></div><b>${v||0}</b></div>`}).join('')}</div>`:''}${inGame()?`<div class="skw" data-sk="${k}" data-seed="${d.seed}" data-t0="${d.t0}" data-dur="${d.dur}" data-rd="${d.rd}"></div>`:'<p class="hint">تتفرج…</p>'}${hb([['skip','إنهاء الجولة','k']],'')}`},
 skr:()=>{const d=S.d,r=d.res,ids=r.ok.concat(S.pl.map(p=>p[0]).filter(id=>!r.ok.includes(id)));return `${top()}<h2 class="d h2 center">نتيجة الجولة ${d.rd}</h2><div class="card skres">${ids.map((id,k)=>`<div class="row ${k===0&&r.g[id]?'lead':''}" style="animation-delay:${k*.08}s"><i>${r.ok.includes(id)?k+1:'—'}</i>${avS(id)}<span>${esc(nm(id))}${k===0&&r.g[id]?' 👑':''}</span><small class="skv">${cf.fmt(r.sc[id])}</small>${r.g[id]?`<b class="plus">+${r.g[id]}</b>`:'<b>0</b>'}</div>`).join('')}</div>${board(1)}${nextBar('الجولة الجاية')}`}
};LBL.sk='';LBL.skr='النتيجة'});

/* ---------- المحرّكات على جوال اللاعب ---------- */
let SKR={r:-1};
function skHook(){const el=document.querySelector('.skw[data-sk]');if(!el||el._on||!S)return;el._on=1;const k=el.dataset.sk,cfg={seed:+el.dataset.seed,t0:+el.dataset.t0,dur:+el.dataset.dur,rd:+el.dataset.rd};
 if(SKR.r!==S.r)SKR={r:S.r,done:false,score:null};
 const doneV=()=>{el.innerHTML=`<div class="skfin"><b class="d">خلّصت!</b><span>${SKG[k].fmt(SKR.score)}</span><small>ننتظر الباقين…</small></div>`};
 if(SKR.done)return doneV();
 let g=null,live=0,lt=0;const api={live(v){live=v;const n=Date.now();if(n-lt>220){lt=n;actQ({lv:v})}},finish(v){if(SKR.done)return;SKR.done=true;SKR.score=v;clearInterval(iv);try{g&&g.stop&&g.stop()}catch(e){}actQ({s:v,fin:1});snd('win');vib(30);doneV()},rnd:mulb(cfg.seed),cfg};
 el.innerHTML=`<div class="skcd"><b class="d">3</b><small>${esc(SKG[k].t)}</small></div>`;let started=false;
 const iv=setInterval(()=>{if(!el.isConnected){clearInterval(iv);try{g&&g.stop&&g.stop()}catch(e){}return}const t=hnow();if(!started){const left=Math.ceil((cfg.t0-t)/1000);if(left>0){const b=el.querySelector('.skcd b');if(b&&b.textContent!==String(left)){b.textContent=left;snd('tap')}return}started=true;el.innerHTML='<div class="skbar"><i></i></div><div class="skg"></div>';try{g=SKM[k](el.querySelector('.skg'),api)}catch(e){console.error(e)}}
  const p=Math.min(1,(t-cfg.t0)/cfg.dur),bar=el.querySelector('.skbar i');if(bar)bar.style.width=(100-p*100)+'%';if(p>=1&&!SKR.done)api.finish(g&&g.end?g.end():null)},50)}

const SKM={
 stop10(box,api){const tg=[10,7,12][(api.cfg.rd-1)%3],hide=[3,2,1.2][(api.cfg.rd-1)%3];box.innerHTML=`<div class="stopw"><small>الهدف</small><b class="d tgt">${tg.toFixed(2)}</b><div class="sw d">0.00</div><button class="btn r big swb">وقّف!</button><p class="hint">الرقم يختفي بعد ${hide} ثانية</p></div>`;
  const s0=performance.now(),sw=box.querySelector('.sw');let raf,stopped=false;const loop=()=>{if(stopped)return;const e=(performance.now()-s0)/1000;sw.textContent=e<hide?e.toFixed(2):'؟؟.؟؟';sw.classList.toggle('hid',e>=hide);raf=requestAnimationFrame(loop)};loop();
  box.querySelector('.swb').addEventListener('pointerdown',ev=>{ev.preventDefault();if(stopped)return;stopped=true;const pn=performance.now(),pt=ev.timeStamp&&Math.abs(pn-ev.timeStamp)<3000?ev.timeStamp:pn,e=(pt-s0)/1000;sw.textContent=e.toFixed(2);sw.classList.remove('hid');sw.classList.add('shown');const diff=Math.round(Math.abs(e-tg)*1000);setTimeout(()=>api.finish(diff),900)});
  return{end:()=>9999,stop(){stopped=true;cancelAnimationFrame(raf)}}},
 shape(box,api){const kinds=['circle','line','square','star'],kind=kinds[(api.cfg.rd-1+Math.floor(api.rnd()*2))%4],guide=kind==='square'||kind==='star';
  box.innerHTML=`<p class="hint big-h">${{circle:'ارسم دائرة مثالية ⭕',line:'ارسم خط مستقيم ━',square:'امشِ فوق المربع بإصبعك',star:'امشِ فوق النجمة بإصبعك'}[kind]}</p><div class="shw"><canvas class="shc"></canvas><b class="shp"></b></div><p class="hint">ضربة وحدة بدون ما ترفع إصبعك</p>`;
  const cv=box.querySelector('canvas'),dpr=window.devicePixelRatio||1,W=Math.round(cv.clientWidth*dpr)||300;cv.width=W;cv.height=W;const g=cv.getContext('2d');
  const G=[];if(kind==='square'){const a=.2,b=.8;[[a,a],[b,a],[b,b],[a,b],[a,a]].forEach(p=>G.push(p))}if(kind==='star'){for(let i=0;i<=10;i++){const an=-Math.PI/2+i*Math.PI/5,r=i%2?.17:.38;G.push([.5+r*Math.cos(an),.52+r*Math.sin(an)])}}
  const drawG=()=>{g.clearRect(0,0,W,W);if(!guide)return;g.setLineDash([W/60,W/60]);g.strokeStyle='#bba98f';g.lineWidth=W/70;g.beginPath();G.forEach((p,i)=>i?g.lineTo(p[0]*W,p[1]*W):g.moveTo(p[0]*W,p[1]*W));g.stroke();g.setLineDash([])};drawG();
  let pts=[],down=false,fin=false;const pt=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]};
  const paint=()=>{drawG();g.strokeStyle='#1D1510';g.lineWidth=W/55;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0]*W,p[1]*W):g.moveTo(p[0]*W,p[1]*W));g.stroke()};
  const segD=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy;let t=L?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L:0;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
  const poly=(p,P)=>{let m=9;for(let i=1;i<P.length;i++)m=Math.min(m,segD(p,P[i-1],P[i]));return m};
  const score=()=>{if(pts.length<8)return 0;if(kind==='circle'){const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length,R=pts.map(p=>Math.hypot(p[0]-cx,p[1]-cy)),m=R.reduce((s,v)=>s+v,0)/R.length;if(m<.08)return 0;const sd=Math.sqrt(R.reduce((s,v)=>s+(v-m)**2,0)/R.length)/m;let ang=0;for(let i=1;i<pts.length;i++){let a=Math.atan2(pts[i][1]-cy,pts[i][0]-cx)-Math.atan2(pts[i-1][1]-cy,pts[i-1][0]-cx);if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;ang+=a}const cover=Math.min(1,Math.abs(ang)/(2*Math.PI)),gap=Math.hypot(pts[0][0]-pts.at(-1)[0],pts[0][1]-pts.at(-1)[1])/m;return Math.max(0,100*(1-sd*2.2)*cover-gap*15)}
   if(kind==='line'){const a=pts[0],b=pts.at(-1),L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.3)return 0;const dev=pts.reduce((s,p)=>s+segD(p,a,b),0)/pts.length;return Math.max(0,Math.min(100,100-dev/L*900)-(L<.5?(0.5-L)*60:0))}
   const d1=pts.reduce((s,p)=>s+poly(p,G),0)/pts.length;let d2=0,n=0;for(let i=1;i<G.length;i++)for(let t=0;t<1;t+=.2){const q=[G[i-1][0]+(G[i][0]-G[i-1][0])*t,G[i-1][1]+(G[i][1]-G[i-1][1])*t];d2+=poly(q,pts);n++}d2/=n;return Math.max(0,100-(d1+d2)/2*900)};
  cv.addEventListener('pointerdown',e=>{if(fin)return;e.preventDefault();cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);down=true;pts=[pt(e)];paint()});
  cv.addEventListener('pointermove',e=>{if(!down||fin)return;const p=pt(e),l=pts.at(-1);if(Math.hypot(p[0]-l[0],p[1]-l[1])>.006){pts.push(p);paint()}});
  const up=()=>{if(!down||fin)return;down=false;if(pts.length<8){pts=[];paint();return}fin=true;const s=Math.round(score()*10)/10;box.querySelector('.shp').textContent=s.toFixed(1)+'٪';box.querySelector('.shp').classList.add('on');setTimeout(()=>api.finish(s),1100)};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);return{end:()=>fin?null:Math.round(score()*10)/10}},
 target(box,api){const R=api.rnd,sp=[];let t=300;while(t<19200){const ty=R()<.16?'b':R()<.2?'g':'n',life=Math.max(650,1300-t/30);sp.push({t,x:.08+R()*.84,y:.08+R()*.84,ty,life});t+=280+R()*420}
  box.innerHTML='<div class="tgw"><b class="tgs d">0</b></div>';const w=box.querySelector('.tgw'),sc=w.querySelector('.tgs');let s=0,i=0,stop=false;const s0=performance.now();
  const loop=()=>{if(stop)return;const e=performance.now()-s0;while(i<sp.length&&sp[i].t<=e){const o=sp[i++],b=document.createElement('button');b.className='tg '+o.ty;b.style.left=o.x*100+'%';b.style.top=o.y*100+'%';b.textContent=o.ty==='b'?'💣':'';b.style.animationDuration=o.life+'ms';b.addEventListener('pointerdown',ev=>{ev.preventDefault();if(b.dataset.hit)return;b.dataset.hit=1;const v=o.ty==='b'?-20:o.ty==='g'?25:10;s+=v;sc.textContent=s;sc.classList.remove('bump');void sc.offsetWidth;sc.classList.add('bump');b.classList.add('hit');b.textContent=(v>0?'+':'')+v;vib(v>0?12:120);setTimeout(()=>b.remove(),300)});w.appendChild(b);setTimeout(()=>{if(!b.dataset.hit)b.remove()},o.life)}requestAnimationFrame(loop)};loop();
  return{end:()=>s,stop(){stop=true}}},
 tapr(box,api){const alt=api.cfg.rd%2===0;box.innerHTML=alt?'<p class="hint big-h">بدّل بين اليمين واليسار!</p><div class="tp2"><button class="tpb a">◀</button><button class="tpb b">▶</button></div><b class="tpn d">0</b>':'<b class="tpn d">0</b><button class="tpb one">اضغط!</button>';let n=0,last=null;const N=box.querySelector('.tpn');
  box.querySelectorAll('.tpb').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();const side=b.classList.contains('a')?'a':b.classList.contains('b')?'b':'o';if(alt&&side===last){b.classList.add('no');setTimeout(()=>b.classList.remove('no'),150);return}last=side;n++;N.textContent=n;b.classList.remove('pr');void b.offsetWidth;b.classList.add('pr');api.live(n)}));return{end:()=>n}},
 stroop(box,api){const R=api.rnd;let s=0,cur=null;box.innerHTML='<b class="stc d">0</b><div class="stw d"></div><div class="stb"></div>';const W=box.querySelector('.stw'),B=box.querySelector('.stb'),C=box.querySelector('.stc');
  const next=()=>{const w=Math.floor(R()*SKC.length);let c=Math.floor(R()*SKC.length);if(R()<.8)while(c===w)c=Math.floor(R()*SKC.length);cur={w,c};W.textContent=SKC[w][0];W.style.color=SKC[c][1];W.classList.remove('in');void W.offsetWidth;W.classList.add('in');const opts=new Set([c,w]);while(opts.size<4)opts.add(Math.floor(R()*SKC.length));B.innerHTML=[...opts].sort(()=>R()-.5).map(i=>`<button data-c="${i}" style="background:${SKC[i][1]}">${SKC[i][0]}</button>`).join('')};
  B.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();const ok=+b.dataset.c===cur.c;s+=ok?1:-1;C.textContent=s;vib(ok?8:120);box.classList.remove('ok','bad');void box.offsetWidth;box.classList.add(ok?'ok':'bad');next()});next();return{end:()=>s}},
 arrows(box,api){const R=api.rnd,D=['↑','→','↓','←'],OP=[2,3,0,1];let s=0,cur=null;box.innerHTML='<b class="arc d">0</b><div class="arw"><span class="ar"></span></div><div class="arb">'+[3,0,2,1].map(i=>`<button data-d="${i}">${D[i]}</button>`).join('')+'</div>';const A=box.querySelector('.ar'),C=box.querySelector('.arc'),Z=box.querySelector('.arw');
  const next=()=>{cur={d:Math.floor(R()*4),red:R()<.3};A.textContent=D[cur.d];A.className='ar'+(cur.red?' red':'');void A.offsetWidth;A.classList.add('in')};
  const go=d=>{const want=cur.red?OP[cur.d]:cur.d,ok=d===want;s+=ok?1:-1;C.textContent=s;vib(ok?8:120);Z.classList.remove('ok','bad');void Z.offsetWidth;Z.classList.add(ok?'ok':'bad');next()};
  box.querySelector('.arb').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();go(+b.dataset.d)});
  let sx=null,sy=null;Z.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});Z.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.max(Math.abs(dx),Math.abs(dy))<30)return;go(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0))});next();return{end:()=>s}},
 math(box,api){const R=api.rnd;let s=0,n=0,ans=0;box.innerHTML='<b class="mtc d">0</b><div class="mtq d"></div><div class="mtb"></div>';const Q=box.querySelector('.mtq'),B=box.querySelector('.mtb'),C=box.querySelector('.mtc');const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
  const next=()=>{n++;const lv=Math.min(4,Math.floor(n/4));let a,b,op;if(lv===0){a=ri(2,12);b=ri(2,12);op='+'}else if(lv===1){a=ri(10,40);b=ri(2,19);op=R()<.5?'+':'−'}else if(lv===2){a=ri(3,9);b=ri(3,9);op='×'}else if(lv===3){a=ri(6,14);b=ri(4,12);op=R()<.5?'×':'+'}else{a=ri(11,19);b=ri(6,13);op='×'}if(op==='−'&&b>a)[a,b]=[b,a];ans=op==='+'?a+b:op==='−'?a-b:a*b;Q.textContent=`${a} ${op} ${b}`;Q.classList.remove('in');void Q.offsetWidth;Q.classList.add('in');const o=new Set([ans]);while(o.size<4){const v=ans+[-10,-2,-1,1,2,10,b,-b][Math.floor(R()*8)];if(v>=0)o.add(v)}B.innerHTML=[...o].sort(()=>R()-.5).map(v=>`<button data-v="${v}">${v}</button>`).join('')};
  B.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();const ok=+b.dataset.v===ans;s+=ok?1:-1;C.textContent=s;vib(ok?8:120);box.classList.remove('ok','bad');void box.offsetWidth;box.classList.add(ok?'ok':'bad');next()});next();return{end:()=>s}},
 odd(box,api){const R=api.rnd,SETS=[['🐪','🐫'],['🌕','🌖'],['😀','😃'],['🍏','🍎'],['⬆️','↗️'],['🕐','🕑'],['🐟','🐠'],['🔵','🟣']];let k=0,pen=0,stop=false;const s0=performance.now();box.innerHTML='<b class="odc d">1/6</b><div class="odg"></div>';const G=box.querySelector('.odg'),C=box.querySelector('.odc');
  const grid=()=>{const n=[3,4,4,5,5,6][k],N=n*n,odd=Math.floor(R()*N),st=SETS[Math.floor(R()*SETS.length)],mode=Math.floor(R()*3);G.style.setProperty('--n',n);G.innerHTML=Array.from({length:N},(_,i)=>{const o=i===odd;let e=st[0],sty='';if(mode===0&&o)e=st[1];if(mode===1&&o)sty='transform:rotate(20deg)';if(mode===2&&o)sty='transform:scale(.82)';if(mode!==0&&o)e=st[0];return `<button data-o="${o?1:0}" style="${sty}">${e}</button>`}).join('');C.textContent=(k+1)+'/6'};
  G.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||stop)return;e.preventDefault();if(b.dataset.o==='1'){vib(10);k++;if(k>=6){stop=true;api.finish(Math.round(performance.now()-s0+pen))}else grid()}else{pen+=2000;vib(150);b.classList.add('no');setTimeout(()=>b.classList.remove('no'),300)}});grid();return{end:()=>null,stop(){stop=true}}}
};

/* ---------- تذكّر الترتيب (إقصاء) ---------- */
const SIMC=['#E5432D','#2D4FD6','#06A77D','#F7B32B'];
ART.simon=`<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="#1D1510" stroke-width="4"><path d="M60 60L60 10A50 50 0 0 1 110 60Z" fill="#E5432D"/><path d="M60 60L110 60A50 50 0 0 1 60 110Z" fill="#2D4FD6"/><path d="M60 60L60 110A50 50 0 0 1 10 60Z" fill="#06A77D"/><path d="M60 60L10 60A50 50 0 0 1 60 10Z" fill="#F7B32B"/><circle cx="60" cy="60" r="16" fill="#1D1510"/></g></svg>`;
GAMES.simon={t:'تذكّر الترتيب',c:'#1D1510',tc:'#fff',min:2,s:'مربعات تضوي بترتيب… أعدها. اللي يغلط يطلع.',art:ART.simon,
 r:['أربع مربعات ملونة تضوي بترتيب معين. احفظه!','بعدها أعد نفس الترتيب بالضغط. كل جولة يزيد مربع.','اللي يغلط يطلع (+60 عن كل جولة نجا فيها). آخر واحد يبقى ياخذ 300.'],
 start(){H.d={alive:pids(),L:3,rd:0,out:[]};this.round()},
 round(){const d=H.d;d.rd++;d.seed=1+rnd(2e9);d.t0=Date.now()+3200;d.show=d.L*650+400;d.fs={};X.k={};go('sm',{ms:3200+d.show+d.L*1200+5000})},
 '@sm'(){const d=H.d;let ch=false;for(const id of d.alive){const a=aOf(id);if(!a||!a.x||!a.x.fin||id in d.fs)continue;d.fs[id]=a.x.ok?1:0;ch=true}if(d.alive.every(id=>id in d.fs))return this.$sm();if(ch)commit()},
 $sm(){const d=H.d,surv=d.alive.filter(id=>d.fs[id]===1);if(surv.length){const outs=d.alive.filter(id=>!surv.includes(id));d.out=d.out.concat(outs.map(id=>[id,d.rd]));d.alive=surv;surv.forEach(id=>H.sc[id]+=60)}d.last={surv:surv.length?surv:[],all:!surv.length};const over=d.alive.length<=1&&pids().length>1||d.L>=16||(pids().length===1&&!surv.length);if(over)d.alive.forEach(id=>H.sc[id]+=300);d.over=over;if(!over&&surv.length)d.L++;go('smr')},
 next(){if(H.d.over)go('final');else this.round()}
};
LBL.sm='';LBL.smr='النتيجة';
VS.simon={
 sm:()=>{const d=S.d,me=ME.pid,al=d.alive.includes(me);return `${top()}<div class="skhead"><small>الجولة ${d.rd} · طول الترتيب ${d.L}</small><span class="skdone" data-live="skd">باقي ${d.alive.length} لاعبين</span></div>${al&&inGame()?`<div class="simw" data-sim="1" data-seed="${d.seed}" data-t0="${d.t0}" data-l="${d.L}" data-show="${d.show}"></div>`:`<div class="card sent"><b class="d">${d.out.some(o=>o[0]===me)?'طلعت 😅':'تتفرج'}</b><p>الباقين: ${d.alive.map(id=>esc(nm(id))).join('، ')}</p></div>`}${hb([['skip','إنهاء الجولة','k']],'')}`},
 smr:()=>{const d=S.d,l=d.last;return `${top()}<div class="reveal">${l.all?'<h2 class="d">الكل غلط! نعيدها بنفس الطول</h2>':d.over?`<div class="who">${d.alive[0]?avBig(d.alive[0]):''}<span class="stamp">بطل</span></div><h2 class="d">${d.alive.map(id=>esc(nm(id))).join(' و ')} ${d.alive.length>1?'صمدوا':'صمد'} للأخير!</h2>`:`<h2 class="d">نجوا من الجولة ${d.rd}</h2><p>${l.surv.map(id=>esc(nm(id))).join('، ')}</p>`}${d.out.filter(o=>o[1]===d.rd).length?`<p>طلعوا: ${d.out.filter(o=>o[1]===d.rd).map(o=>esc(nm(o[0]))).join('، ')}</p>`:''}</div>${board(1)}${hb([['g:next',d.over?'النتيجة النهائية':'الجولة الجاية ('+(d.L)+')']])}`}
};
let SIMR={r:-1};
function simHook(){const el=document.querySelector('.simw[data-sim]');if(!el||el._on||!S)return;el._on=1;if(SIMR.r!==S.r)SIMR={r:S.r,done:false};if(SIMR.done){el.innerHTML='<div class="skfin"><b class="d">تمام!</b><small>ننتظر الباقين…</small></div>';return}
 const R=mulb(+el.dataset.seed),L=+el.dataset.l,t0=+el.dataset.t0,seq=Array.from({length:L},()=>Math.floor(R()*4)),step=650;
 el.innerHTML=`<p class="hint big-h sim-st">استعد…</p><div class="simp">${SIMC.map((c,i)=>`<button data-i="${i}" style="--c:${c}" disabled></button>`).join('')}</div>`;const btns=[...el.querySelectorAll('.simp button')],st=el.querySelector('.sim-st');let mode='wait',pos=0;
 const flash=(i,ms=380)=>{const b=btns[i];b.classList.add('lit');setTimeout(()=>b.classList.remove('lit'),ms);try{if(!MUTE){AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=[330,392,494,587][i];g.gain.setValueAtTime(.1,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.3);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+.32)}}catch(e){}};
 const fin=ok=>{if(SIMR.done)return;SIMR.done=true;mode='done';actQ({fin:1,ok:ok?1:0});st.textContent=ok?'صح! ✅':'غلط! ❌';btns.forEach(b=>b.disabled=true);vib(ok?30:[80,40,160]);if(ok)snd('win')};
 const iv=setInterval(()=>{if(!el.isConnected){clearInterval(iv);return}const t=hnow()-t0;if(t<0){st.textContent='استعد… '+Math.ceil(-t/1000);return}const k=Math.floor(t/step);if(mode==='wait'&&k<L){mode='show'}if(mode==='show'){if(k<L){if(SIMR.lk!==k){SIMR.lk=k;st.textContent='احفظ! '+(k+1)+'/'+L;flash(seq[k])}}else{mode='input';st.textContent='دورك! أعد الترتيب';btns.forEach(b=>b.disabled=false)}}},40);
 el.querySelector('.simp').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||mode!=='input')return;e.preventDefault();const i=+b.dataset.i;flash(i,200);if(i!==seq[pos])return fin(false);pos++;st.textContent=`${pos}/${L}`;if(pos>=L)fin(true)})}

/* ---------- شد الحبل (نزال) ---------- */
ART.tug=`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M8 66Q60 52 112 66" fill="none" stroke="#8B5E3C" stroke-width="8" stroke-linecap="round"/><path d="M8 66Q60 52 112 66" fill="none" stroke="#F7B32B" stroke-width="3" stroke-dasharray="6 6"/><rect x="54" y="46" width="12" height="26" rx="3" fill="#E5432D" stroke="#1D1510" stroke-width="3"/><circle cx="20" cy="44" r="12" fill="#2D4FD6" stroke="#1D1510" stroke-width="4"/><circle cx="100" cy="44" r="12" fill="#E5432D" stroke="#1D1510" stroke-width="4"/></svg>`;
GAMES.tug={t:'شد الحبل',c:'#8B5E3C',tc:'#fff',min:2,m:2,duel:1,s:'اثنين يضغطون بأسرع ما يقدرون… والحبل يتسحب.',art:ART.tug,
 r:['اثنين يتنازلون، وكل ضغطة تسحب الحبل لجهتك.','أول واحد يوصل العلامة لطرفه يفوز (+300). أو اللي متقدم بعد 20 ثانية.','الجمهور يتوقع الفايز قبل البداية، واللي يصيب ياخذ 100.'],
 start(){X={};H.d={i:0,n:NR(3)};this.round()},
 round(){const d=H.d,[a,b]=pairFor(d.i);Object.assign(d,{a,b,na:0,nb:0,pos:0,pr:{},res:null,t0:Date.now()+3500});X.k={};go('tg',{ms:3500+20000})},
 '@tg'(){const d=H.d;preds(d,Date.now()<d.t0);let ch=false;for(const [id,f] of [[d.a,'na'],[d.b,'nb']]){const x=aOf(id);if(x&&x.x&&Number.isInteger(x.x.n)&&x.x.n>d[f]&&x.x.n<=d[f]+60&&Date.now()>=d.t0-200){d[f]=x.x.n;ch=true}}d.pos=Math.max(-100,Math.min(100,(d.na-d.nb)*2.2));if(Math.abs(d.pos)>=100)return this.fin(d.pos>0?d.a:d.b);if(ch)commit()},
 $tg(){const d=H.d;this.fin(d.na===d.nb?null:d.na>d.nb?d.a:d.b)},
 fin(w){const d=H.d;if(w)H.sc[w]+=300;payPreds(d,w);d.res={w};go('tgr')},
 next(){if(H.d.i<H.d.n-1){H.d.i++;this.round()}else go('final')}
};
LBL.tg='';LBL.tgr='النتيجة';
VS.tug={
 tg:()=>{const d=S.d,me=ME.pid,pl=me===d.a||me===d.b;return `${top()}${tmr()}${duo(null,id=>`<b class="tgn">${id===d.a?d.na:d.nb}</b>`)}<div class="rope" data-live="rp"><div class="rline"></div><div class="rmark" style="--p:${-d.pos}"></div><i class="rz l"></i><i class="rz r"></i></div>${pl&&inGame()?`<button class="tugb" data-tug="${d.t0}" style="--tc:${me===d.a?'#2D4FD6':'#E5432D'}"><span>اسحب!</span></button>`:predUI()}`},
 tgr:()=>{const d=S.d,w=d.res.w;return `${top()}<div class="reveal">${w?`<div class="who">${avBig(w)}<span class="stamp">فاز</span></div><h2 class="d">${esc(nm(w))} سحب الحبل!</h2>`:'<h2 class="d">تعادل!</h2>'}<p>${d.na} ضغطة ضد ${d.nb}${Object.keys(d.pr).length?` · اللي توقعوا صح: ${Object.entries(d.pr).filter(([,p])=>p===w).map(([id])=>esc(nm(id))).join('، ')||'ولا أحد'}`:''}</p></div>${board(1)}${nextBar('النزال الجاي')}`}
};
let TUGR={r:-1,n:0,lt:0};
function tugHook(){const b=document.querySelector('.tugb[data-tug]');if(!b||b._on||!S)return;b._on=1;if(TUGR.r!==S.r)TUGR={r:S.r,n:0,lt:0};const t0=+b.dataset.tug;
 const upd=()=>{const left=t0-hnow();b.classList.toggle('wait',left>0);b.querySelector('span').textContent=left>0?'استعد… '+Math.ceil(left/1000):'اسحب!';if(left>0)setTimeout(upd,100)};upd();
 b.addEventListener('pointerdown',e=>{e.preventDefault();if(hnow()<t0)return;TUGR.n++;b.classList.remove('pr');void b.offsetWidth;b.classList.add('pr');const n=Date.now();if(n-TUGR.lt>120){TUGR.lt=n;actQ({n:TUGR.n})}else{clearTimeout(TUGR.tm);TUGR.tm=setTimeout(()=>{TUGR.lt=Date.now();actQ({n:TUGR.n})},130)}})}

/* ---------- أربعة في صف (نزال) ---------- */
ART.c4=`<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="10" y="20" width="100" height="86" rx="10" fill="#2D4FD6" stroke="#1D1510" stroke-width="4"/><g stroke="#1D1510" stroke-width="3">${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<circle cx="${26+c*23}" cy="${36+r*20}" r="8" fill="${(r===3&&c<3)||(r===2&&c===1)?'#E5432D':(r===3&&c===3)||(r===2&&c===2)||(r===1&&c===2)?'#F7B32B':'#FFF8EA'}"/>`).join('')).join('')}</g></svg>`;
GAMES.c4={t:'أربعة في صف',c:'#2D4FD6',tc:'#fff',min:2,m:2,duel:1,s:'نزال تفكير: صف أربع قطع قبل خصمك.',art:ART.c4,
 r:['اثنين يتنازلون على لوحة 7×6. كل دور تسقط قطعة في عمود.','أول واحد يصف 4 قطع (أفقي، عمودي، أو مايل) يفوز +300. والتعادل 100 لكل واحد.','معك 15 ثانية لكل حركة. والجمهور يتوقع الفايز قبل الحركة الرابعة.'],
 start(){X={};H.d={i:0,n:NR(3)};this.round()},
 round(){const d=H.d,[a,b]=pairFor(d.i);Object.assign(d,{a,b,bd:Array(42).fill(0),xp:d.i%2?b:a,lm:-1,mv:0,res:null,pr:{}});d.turn=d.xp;go('c4',{ms:15000})},
 '@c4'(){const d=H.d;preds(d,d.mv<4);const x=ans(d.turn);if(Number.isInteger(x)&&x>=0&&x<7&&!d.bd[x])this.drop(x)},
 $c4(){const d=H.d,cols=[0,1,2,3,4,5,6].filter(c=>!d.bd[c]);if(cols.length)this.drop(cols[rnd(cols.length)])},
 drop(c){const d=H.d,me=d.turn===d.xp?1:2;let r=5;while(r>=0&&d.bd[r*7+c])r--;if(r<0)return;const j=r*7+c;d.bd[j]=me;d.lm=j;d.mv++;const ln=c4win(d.bd,j,me);if(ln)return this.fin(d.turn,ln);if(d.bd.every(Boolean))return this.fin(null,null);d.turn=d.turn===d.a?d.b:d.a;H.end=Date.now()+15000;H.ms=15000;bump()},
 fin(w,ln){const d=H.d;if(w)H.sc[w]+=300;else{H.sc[d.a]+=100;H.sc[d.b]+=100}payPreds(d,w);d.res={w,ln};go('c4r')},
 next(){if(H.d.i<H.d.n-1){H.d.i++;this.round()}else go('final')}
};
function c4win(bd,j,v){const r=Math.floor(j/7),c=j%7;for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){const line=[j];for(const s of [1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<6&&cc>=0&&cc<7&&bd[rr*7+cc]===v){line.push(rr*7+cc);rr+=dr*s;cc+=dc*s}}if(line.length>=4)return line}return null}
LBL.c4='';LBL.c4r='النتيجة';
const c4board=(d,act,win)=>`<div class="c4b ${act?'act':''}">${act?`<div class="c4cols">${[0,1,2,3,4,5,6].map(c=>`<button data-a="${c}" data-n="1" ${d.bd[c]?'disabled':''} aria-label="عمود ${c+1}"></button>`).join('')}</div>`:''}${d.bd.map((v,j)=>`<i class="${v===1?'p1':v===2?'p2':''} ${j===d.lm?'lm':''} ${win&&win.includes(j)?'w':''}" style="--r:${Math.floor(j/7)}"></i>`).join('')}</div>`;
VS.c4={
 c4:()=>{const d=S.d,me=ME.pid,mine=me===d.turn&&my()===undefined,mk=id=>id===d.xp?'p1':'p2';return `${top()}${tmr()}${duo(d.turn,id=>`<i class="c4k ${mk(id)}"></i>`)}<p class="hint">${me===d.turn?'<b>دورك!</b> اختر عمود':`دور <b>${esc(nm(d.turn))}</b>`}</p>${c4board(d,mine,null)}${predUI()}`},
 c4r:()=>{const d=S.d,r=d.res;return `${top()}${duo(r.w)}${c4board(d,false,r.ln)}<div class="reveal"><h2 class="d">${r.w?`${esc(nm(r.w))} فاز!`:'تعادل!'}</h2><p>${r.w?'+300':'+100 لكل واحد'}</p></div>${board(1)}${nextBar('النزال الجاي')}`}
};
