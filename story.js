/* What Should I Become?: scenes. Engine: ../_lib/core.js */
{
const B=Book,{$,$$,S,VO,st,RM}=B;
const H=B.H,later=B.later,here=B.here,scene=B.scene;

B.LINES={
  door:{t:'Ma’am, what should I become?',v:'mira'},
  y08a:'Rohan, ninety-eight in maths.',y08b:{t:'Engineering. Join coaching in Kota. Crack I I T.',v:'tch'},
  y13a:'Sana, who loves computers.',y13s:{t:'Ma’am, what should I—',v:'sana13'},y13b:{t:'Computer Science. Bengaluru is hiring everyone.',v:'tch'},y13c:'She answers before Sana finishes the question.',
  y19a:'Arjun, who loves numbers.',y19b:{t:'Data science. It’s the job of the future.',v:'tch'},y19c:'Certain. Always certain.',
  mira:'Mira. Good at maths. Draws in every margin.',mira2:'Same question.',
  phone:{t:'Ma’am, they let half our team go. A I writes most of the code now. What should I learn next?',v:'sana'},
  answers:'Which answer do you give Mira?',
  ask:{t:'Mira… tell me. What kind of problem makes you forget to check the time?',v:'tch'},
  last2:'What can we teach Mira that has no expiry date?'};
B.VOICE={mira:{pitch:1.3,rate:.95},sana:{pitch:1.15,rate:.95},tch:{pitch:1.0,rate:.88},n:{pitch:1,rate:.9}};
B.DEPTH={door:['p2'],y2008:['p3'],y2013:['p4'],y2019:['p5'],mira:['p6'],ask:['p9'],last:['p10']};
B.IMGS=[...['p1','p2','p3','p4','p5','p6','p7','p8','p9','p10'].map(n=>`art/${n}.webp`),...Object.values(B.DEPTH).map(d=>`art/depth/${d[0]}.jpg`)];

/* write the caption lines of one step (data-s) and say its line */
const step=(sc,s,key,delay=.2)=>{const d=B.writeIn(sc,delay,el=>el.dataset.s===String(s));return {d,vo:VO.play(key,delay)}};
const creak=()=>{S.noise(1.1,'bandpass',260,420,.05,9);S.noise(.5,'bandpass',520,380,.03,12,.5)};
const riffle=(n=8,gap=.07,v=.7)=>{for(let i=0;i<n;i++)later(()=>S.tap(v*(.6+Math.random()*.5)),i*gap)};

/* ---------- 1 · the question at the door ---------- */
H.door={prep(sc){if(!RM)gsap.set($('.kb',sc),{scale:1.14,transformOrigin:'12% 60%'})},enter(sc){if(!RM)gsap.fromTo($('.kb',sc),{scale:1.14,transformOrigin:'12% 60%'},{scale:1,duration:3.2,ease:'power2.out'});creak();
    const d=B.writeIn(sc,.9),vo=VO.play('door',.9);B.auto(sc,d+.4,vo,1.1)}};

/* ---------- the years ---------- */
const YRS=[2008,2013,2019,2026],YX=[12,37,62,87];
const yx=y=>{for(let i=0;i<3;i++)if(y<=YRS[i+1])return YX[i]+(YX[i+1]-YX[i])*(y-YRS[i])/(YRS[i+1]-YRS[i]);return YX[3]};
function rulerAt(sc,y){const r=$('.yr',sc);if(!r)return;if(!r.childElementCount)r.innerHTML='<i class="l0"></i><i class="l1"></i>'+YRS.map((v,i)=>`<span class="t" style="left:${YX[i]}%">${v}</span>`).join('')+'<i class="k"></i>';
  const x=yx(y);gsap.set($('.k',r),{left:x+'%'});gsap.set($('.l1',r),{width:(x-12)+'%'});$$('.t',r).forEach((t,i)=>t.classList.toggle('on',YRS[i]<=y))}
function rulerTo(sc,y0,y1,dur){rulerAt(sc,y0);const r=$('.yr',sc),o={y:y0};if(!r)return;
  gsap.to(o,{y:y1,duration:dur,ease:'power2.inOut',onUpdate:()=>{const x=yx(o.y);gsap.set($('.k',r),{left:x+'%'});gsap.set($('.l1',r),{width:(x-12)+'%'});$$('.t',r).forEach((t,i)=>t.classList.toggle('on',YRS[i]<=o.y+.01))}})}
/* cards on the cork board: the ones from earlier years are already pinned */
function cards(sc,flyK){$$('.card',sc).forEach((c,i)=>{gsap.killTweensOf(c);gsap.set(c,{rotation:+c.dataset.r,opacity:i<flyK?1:0,x:0,y:0,scale:1})})}
function pin(sc,k){const c=$$('.card',sc)[k];if(!c)return;S.whoosh();
  if(RM){gsap.set(c,{opacity:1});return}
  gsap.fromTo(c,{opacity:0,x:'-22cqw',y:'26cqw',scale:.4,rotation:-30},{opacity:1,x:0,y:0,scale:1,rotation:+c.dataset.r,duration:.75,ease:'back.out(1.5)',onComplete:()=>{S.pop();S.thud(.25);gsap.fromTo(c,{scale:1.08},{scale:1,duration:.25})}})}
const yPrep=k=>sc=>{rulerAt(sc,+sc.dataset.yr);cards(sc,k)};
const yHandler=(a,b,c,k)=>({prep:yPrep(k),enter(sc){
    const s1=step(sc,1,a,.3);
    B.after(sc,s1.d,s1.vo,()=>{const s2=step(sc,2,b,.1);
      B.after(sc,s2.d,s2.vo,()=>{pin(sc,k);
        if(!c){B.ready(sc,1);return}
        later(()=>{const s3=step(sc,3,c,0);B.ready(sc,s3.d,s3.vo)},.9)},.2)},.2)}});
H.y2008=yHandler('y08a','y08b',null,0);
/* 2013: Sana starts the same question; the teacher answers over it */
H.y2013={prep(sc){yPrep(1)(sc);gsap.set($('.cutin .sana',sc),{x:0,scale:1})},enter(sc){const sb=$('.cutin .sana',sc),tb=$('.cutin .tch',sc);
    const s1=step(sc,1,'y13a',.3);
    B.after(sc,s1.d,s1.vo,()=>{const s2=step(sc,2,'y13s',.1);
      B.after(sc,s2.d*.85,s2.vo,()=>{S.thud(.45);if(!RM){gsap.fromTo(tb,{x:'7cqw',rotation:2},{x:0,rotation:0,duration:.35,ease:'back.out(2.2)'});gsap.to(sb,{opacity:.5,scale:.96,x:'-1.4cqw',duration:.35,transformOrigin:'0% 50%'})}
        const s3=step(sc,3,'y13b',0);
        B.after(sc,s3.d,s3.vo,()=>{pin(sc,1);later(()=>{const s4=step(sc,4,'y13c',0);B.ready(sc,s4.d,s4.vo)},.9)},.2)})},.2)}};
H.y2019=yHandler('y19a','y19b','y19c',2);
/* ---------- 5 · Mira, 2026 ---------- */
H.mira={prep:yPrep(3),enter(sc){B.kb(sc,1.05);
    const s1=step(sc,1,'mira',.5);
    B.after(sc,s1.d,s1.vo,()=>{const s2=step(sc,2,'mira2',0);B.ready(sc,s2.d+.3,s2.vo)},.3)}};

/* the yr bar: drag the knob on to the next year (a tap on it simply turns the page) */
$$('.yr').forEach(r=>{let p0=null,x0=0;
  r.addEventListener('pointerdown',e=>{const sc=r.closest('.sc');if(!here(sc)||st.busy||!sc.classList.contains('ready'))return;p0=e.clientX;x0=yx(+sc.dataset.yr);r.setPointerCapture(e.pointerId)});
  r.addEventListener('pointermove',e=>{if(p0==null)return;const sc=r.closest('.sc'),y=+sc.dataset.yr,i=YRS.indexOf(y);if(i>=3)return;
    const w=r.getBoundingClientRect().width,x=Math.max(x0,Math.min(YX[i+1],x0+(e.clientX-p0)/w*100));gsap.set($('.k',r),{left:x+'%'});gsap.set($('.l1',r),{width:(x-12)+'%'})});
  r.addEventListener('pointerup',e=>{if(p0==null)return;const sc=r.closest('.sc'),y=+sc.dataset.yr,i=YRS.indexOf(y),w=r.getBoundingClientRect().width,dx=(e.clientX-p0)/w*100;p0=null;
    if(Math.abs(dx)<2||dx>(YX[1]-YX[0])*.4||i>=3){B.forward();return}
    rulerAt(sc,y)})});

/* into the past: push into the calendar on the wall, its pages fly off back to 2008 */
const frRect=(sc,app)=>{const f=$(':scope>.body>.fr',sc).getBoundingClientRect();return {l:f.left-app.left,t:f.top-app.top,w:f.width,h:f.height}};
function tear(host,x,y,w,h,dir=-1){const p=document.createElement('i');p.className='ypg';Object.assign(p.style,{left:x-w/2+'px',top:y-h/2+'px',width:w+'px',height:h+'px'});host.appendChild(p);
  gsap.to(p,{x:dir*(w*.6+Math.random()*w*1.2),y:-(h*.2+Math.random()*h*.5),rotation:dir*(25+Math.random()*80),opacity:0,duration:.75+Math.random()*.3,ease:'power2.out',onComplete:()=>p.remove()});
  gsap.to(p,{y:'+='+h*1.4,duration:.8,ease:'power2.in',delay:.25})}
B.TR.years=(a,b,done)=>{const book=$('#book'),app=book.getBoundingClientRect(),[ox,oy]=B.pushOrigin(a).split(' ').map(parseFloat);
  const W=app.width*.5,Hh=W*.82,cx=app.width/2,cy=app.height*.4,fb=frRect(b,app),[bx,by,bw]=b.dataset.cal.split(' ').map(Number);
  const cal=document.createElement('div');cal.className='yfly';Object.assign(cal.style,{left:cx-W/2+'px',top:cy-Hh/2+'px',width:W+'px',height:Hh+'px'});cal.innerHTML='<div class="hd"></div><b>2026</b>';book.appendChild(cal);
  const num=$('b',cal);num.style.fontSize=W*.34+'px';const fa=frRect(a,app),s0=fa.w*.125/W;
  gsap.set(a,{zIndex:3,transformOrigin:`${ox}px ${oy}px`});gsap.set(b,{zIndex:2,opacity:0});gsap.set(cal,{x:ox-cx,y:oy-cy,scale:s0,opacity:0});
  S.whoosh();const o={v:2026};let last=2026;
  gsap.timeline({onComplete:()=>{cal.remove();done()}})
    .to(a,{scale:3.4,duration:1.1,ease:'power2.in'},0).to(a,{opacity:0,duration:.45},.7)
    .to(cal,{opacity:1,duration:.25},.35).to(cal,{x:0,y:0,scale:1,duration:.85,ease:'power2.inOut'},.3)
    .to(o,{v:2008,duration:1.7,ease:'power1.inOut',onUpdate:()=>{const v=Math.round(o.v);if(v!==last){last=v;num.textContent=v;S.tap(.55);tear(book,cx,cy+Hh*.1,W,Hh*.8,Math.random()<.5?-1:1)}}},1.15)
    .add(()=>{S.chime()},2.85)
    .to(b,{opacity:1,duration:.7,ease:'power1.inOut'},2.85).fromTo(b,{scale:1.12},{scale:1,duration:1.1,ease:'power2.out'},2.85)
    .to(cal,{x:fb.l+fb.w*bx/100-cx,y:fb.t+fb.w*by/100-cy,scale:fb.w*bw/100/W,duration:.9,ease:'power2.inOut'},2.85).to(cal,{opacity:0,duration:.4},3.35)};

/* the years go by in the same room: crossfade, calendar pages fly, the year rolls on */
B.TR.lapse=(a,b,done)=>{const book=$('#book'),app=book.getBoundingClientRect(),fb=frRect(b,app),[bx,by,bw]=b.dataset.cal.split(' ').map(Number);
  const ya=+a.dataset.yr,yb=+b.dataset.yr,tg=$('.tag b',b),o={v:ya};tg.textContent=ya;
  gsap.set(b,{zIndex:2,opacity:1});gsap.set(a,{zIndex:3});cards(b,+a.dataset.k+1);rulerTo(b,ya,yb,1.5);
  S.whoosh();riffle(9,.13,.5);
  const px=fb.l+fb.w*bx/100,py=fb.t+fb.w*by/100,pw=fb.w*bw/100;
  for(let i=0;i<7;i++)later(()=>tear(book,px,py,pw,pw*.8,1),.1+i*.17);
  gsap.timeline({onComplete:done})
    .to(o,{v:yb,duration:1.4,ease:'power1.inOut',onUpdate:()=>tg.textContent=Math.round(o.v)},.1)
    .to(a,{opacity:0,duration:1.6,ease:'power1.inOut'},0)
    .fromTo(b,{filter:'brightness(1.25) saturate(.8)'},{filter:'brightness(1) saturate(1)',duration:1.8,ease:'power1.out'},0)};

/* ---------- 6 · the phone ---------- */
H.phone={open:false,miss:0,prep(sc){this.open=false;this.miss=0;B.cue(sc,'');const c=$('#call'),mi=$('#miraIn');gsap.killTweensOf([c,mi]);c.classList.remove('live');$('.tm',c).textContent='00:00';clearInterval(this.ti);
    gsap.set(c,{opacity:0,scale:.18,y:'14cqw'});gsap.set(mi,{opacity:0,x:'-6cqw',y:0,rotation:-6})},
  enter(sc){B.kb(sc,1.05);const c=$('#call'),mi=$('#miraIn');
    const buzz=()=>{if(this.open||!here(sc))return;S.buzz(2);if(!RM){gsap.fromTo($$('.rings ellipse',sc),{scale:.6,opacity:.9},{scale:1.7,opacity:0,duration:1.3,stagger:.25,ease:'power1.out'});gsap.fromTo(c,{x:0},{x:'.5cqw',duration:.05,repeat:9,yoyo:true,ease:'none',clearProps:'x'})}later(buzz,2.6)};
    later(()=>{S.whoosh();gsap.to(mi,{opacity:1,x:0,rotation:-2.5,duration:.7,ease:'back.out(1.6)'})},.4);              // Mira is still standing there
    later(()=>{gsap.to(c,{opacity:1,scale:1,y:0,duration:.7,ease:'back.out(1.5)'});buzz()},1.2);                    // the call comes up from the desk
    B.after(sc,2.4,0,()=>{if(this.open)return;B.cue(sc,'Tap the green button to answer');B.aw(sc,true);B.ready(sc,0)})},
  beat(sc){if(this.open)return false;if(++this.miss>1)this.read(sc);return true},
  read(sc){if(this.open||!here(sc)||st.busy)return;this.open=true;B.aw(sc,false);B.unready(sc);B.cue(sc,'Tap to continue');S.click();S.ting();
    const c=$('#call');c.classList.add('live');let t=0;clearInterval(this.ti);this.ti=setInterval(()=>{t++;$('.tm',c).textContent='00:'+String(t).padStart(2,'0');if(t>58)clearInterval(this.ti)},1000);
    if(!RM){gsap.fromTo(c,{scale:1.04},{scale:1,duration:.4,ease:'back.out(2)'});gsap.to('#miraIn',{y:'.6cqw',duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut'})}
    const d=B.writeIn(sc,.8),vo=VO.play('phone',.8);B.ready(sc,d+.4,vo)},
  leave(){clearInterval(this.ti);gsap.killTweensOf('#miraIn')}};
$('#phz').onclick=$('#acc').onclick=e=>{e.stopPropagation();H.phone.read(scene('phone'))};

/* ---------- 7 · three old answers on one big question mark. A still page: no animation, no effects.
   The answers can be tapped only once the question has been asked; whichever one is given, all three have expired ---------- */
H.answers={prep(sc){sc.classList.remove('gone');B.cue(sc,'');$$('.txt .w',sc).forEach(w=>w.style.setProperty('--r','120%'));$$('.qa',sc).forEach(b=>b.disabled=true)},
  enter(sc){B.after(sc,.6,VO.play('answers',.3),()=>{B.cue(sc,'Tap an answer');$$('.qa',sc).forEach(b=>b.disabled=false);B.aw(sc,true);B.ready(sc,0)})},
  beat(sc){return !sc.classList.contains('gone')},
  give(sc){if(!here(sc)||st.busy||!sc.classList.contains('await'))return;sc.classList.add('gone');$$('.qa',sc).forEach(b=>b.disabled=true);B.aw(sc,false);B.unready(sc);B.cue(sc,'Tap to continue');B.ready(sc,.8)}};
$$('.qa').forEach(b=>b.onclick=e=>{e.stopPropagation();H.answers.give(scene('answers'))});

/* ---------- 8 · the real question: the clock stops ---------- */
H.ask={enter(sc){B.kb(sc,1.05);
    let n=0;const tick=()=>{if(!here(sc)||n>9)return;S.tick();n++;later(tick,.5+n*.06)};later(tick,.3);
    const d=B.writeIn(sc,.8),vo=VO.play('ask',.8);B.ready(sc,d+.6,vo)}};

/* ---------- 9 · the empty desk: the last page ---------- */
let motes=0;
function startMotes(cv){cancelAnimationFrame(motes);if(RM)return;const w=cv.width=cv.clientWidth*2,h=cv.height=cv.clientHeight*2,g=cv.getContext('2d');
  const P=Array.from({length:46},()=>({x:Math.random()*w,y:Math.random()*h,r:(.6+Math.random()*1.6)*w/540,v:.1+Math.random()*.3,p:Math.random()*6}));
  const f=t=>{g.clearRect(0,0,w,h);for(const m of P){m.y-=m.v*w/1000;m.x+=Math.sin(t/1400+m.p)*.25;if(m.y<0)m.y=h;g.globalAlpha=.35+.35*Math.sin(t/700+m.p);g.fillStyle='#fff1c8';g.beginPath();g.arc(m.x,m.y,m.r,0,7);g.fill()}motes=requestAnimationFrame(f)};motes=requestAnimationFrame(f)}
H.last={prep(sc){const lf=$('.leaf',sc);gsap.killTweensOf(lf);gsap.set(lf,{opacity:0,x:0,y:0,rotation:0})},
  enter(sc){B.kb(sc,1.06);startMotes($('.motes',sc));const lf=$('.leaf',sc);
    const d=B.writeIn(sc,.6);B.ready(sc,d+.6,VO.play('last2',.6));
    later(()=>{if(RM)return;gsap.set(lf,{opacity:1});S.rip();
      gsap.timeline().to(lf,{rotation:-8,y:'1cqw',duration:.25,ease:'power2.out',boxShadow:'0 .6cqw 1.2cqw rgba(0,0,0,.35)'})
        .to(lf,{y:'62cqw',x:'-14cqw',rotation:-160,duration:2.6,ease:'power1.in'})
        .to(lf,{opacity:0,duration:.5},'-=.5')},2.4)},
  leave(){cancelAnimationFrame(motes)}};

B.boot();
}
