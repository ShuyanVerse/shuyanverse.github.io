// 月兔蹦蹦跳 · Positions are measured upward from the first cloud.
export function mount(root,api){
  root.innerHTML=`
    <style>
      .sv-hop{position:relative;isolation:isolate;overflow:hidden;width:100%;height:clamp(310px,64vh,590px);height:clamp(310px,64dvh,590px);border-radius:18px;background:#20336e;color:white;font:600 14px/1.5 system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
      .sv-hop canvas{display:block;width:100%;height:100%;cursor:crosshair;touch-action:none}
      .sv-hop [hidden]{display:none!important}
      .sv-hop button{cursor:pointer;color:inherit;font:inherit;min-height:42px;border:0;border-radius:24px;letter-spacing:.03em;padding:0 17px;touch-action:manipulation}
      .sv-hop button:active{transform:translateY(2px)}
      .sv-hop button:focus-visible,.sv-hop canvas:focus-visible{outline:3px solid #fff;outline-offset:-4px}
      .sv-hop .hop-ui{position:absolute;top:12px;left:12px;right:12px;display:flex;align-items:center;justify-content:space-between;gap:6px;pointer-events:none}
      .sv-hop .hop-ui>*{background:#0c1a42db;color:#fff;box-shadow:inset 0 0 0 1px #d1f9ff29;backdrop-filter:blur(6px)}
      .sv-hop output{padding:10px 15px;border-radius:24px;font-variant-numeric:tabular-nums}
      .sv-hop .hop-ui button{pointer-events:auto}
      .sv-hop .hop-card{position:absolute;bottom:4%;left:50%;transform:translateX(-50%);display:grid;justify-items:center;gap:10px;background:#12204eed;border:1px solid #b6d6ff52;width:min(92%,344px);padding:16px;box-sizing:border-box;border-radius:24px;text-align:center;pointer-events:none;box-shadow:0 6px 22px #130b4942}
      .sv-hop strong{font-size:20px;line-height:1.25}
      .sv-hop .hop-card span{color:#e5edff;font-size:13px}
      .sv-hop .hop-card button{pointer-events:auto;min-width:155px;font-size:16px;font-weight:800;background:#aaffeb;color:#143354;box-shadow:0 3px 0 #61caca}
      .sv-hop .hop-card button:hover{background:#c5fff4}
      @media(max-height:620px){.sv-hop .hop-card{padding:10px;gap:5px}.sv-hop strong{font-size:17px}}
    </style>
    <div class="sv-hop">
      <canvas tabindex="0" aria-label="月兔自动弹跳，按住左右方向键或在画面上左右拖动，踩着云朵往上跳"></canvas>
      <div class="hop-ui"><output>0 米 · 0 分</output><button type="button" hidden>暂停</button></div>
      <div class="hop-card"><strong>踩着云朵去追月</strong><span>按住画面左右滑动，或用 ← → 键移动。<br>小兔会自动跳，别被上升的云海追上！</span><button type="button">开始跳跃</button></div>
    </div>`;
  const box=root.querySelector('.sv-hop'), canvas=box.querySelector('canvas'), c=canvas.getContext('2d');
  const pause=box.querySelector('.hop-ui button'), hud=box.querySelector('output');
  const panel=box.querySelector('.hop-card'), startBtn=panel.querySelector('button');
  const title=panel.querySelector('strong'), hint=panel.querySelector('span');
  const abort=new AbortController(), on=(el,k,f)=>el.addEventListener(k,f,{signal:abort.signal});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, full=Math.PI*2;
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const range=164, launch=565, gravity=1180;
  let W=420,H=560,frame,prev=0,t=0,mode='intro',best=Number(api.best)||0,dirty=true;
  let x=0,y=0,vx=0,vy=0, scroll=0,score=0,height=0,lastStep=0,bestBefore=best;
  let platforms=[], particles=[], touch=null, goal=null, squish=0, message=0;
  const keys=new Set();
  function resize(){
    const w=box.clientWidth,h=box.clientHeight;
    if(!w||!h) return;
    const dpr=Math.min(3,window.devicePixelRatio||1);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    const scale=Math.min(canvas.width/390,canvas.height/560);
    W=canvas.width/scale;H=canvas.height/scale;
    c.setTransform(scale,0,0,scale,0,0);dirty=true;
  }
  const ro=new ResizeObserver(resize);ro.observe(box);resize();
  function dot(a,b,w,h,col,angle=0){
    c.fillStyle=col;c.beginPath();c.ellipse(a,b,w,h,angle,0,full);c.fill();
  }
  function bar(a,b,w,h,r,col){
    c.fillStyle=col;c.beginPath();c.roundRect(a,b,w,h,r);c.fill();
  }
  function glow(a,b,size,col){
    const g=c.createRadialGradient(a,b,0,a,b,size);g.addColorStop(0,col);g.addColorStop(1,'#fff9d600');
    dot(a,b,size,size,g);
  }
  function gem(a,b,r,col){
    c.fillStyle=col;c.beginPath();
    for(let i=0;i<8;i++){
      const f=(i % 2 ? 0.27 : 1)*r;
      c.lineTo(a+Math.cos(i*Math.PI/4)*f*.75,b+Math.sin(i*Math.PI/4)*f);
    }
    c.closePath();c.fill();
  }
  const stars=Array.from({length:116},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.8}));
  function sky(cam){
    const g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#101638');g.addColorStop(.35,'#293678');g.addColorStop(.69,'#6651ad');g.addColorStop(1,'#dc9ed4');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    const time=reduced?0:t;
    for(const s of stars){
      const a=s.x*W,b=(s.y*H+cam*.13)%H;
      if(s.r<3) dot(a,b,s.r*.44,s.r*.44,'#c8dcff91');
      else gem(a,b,s.r+Math.sin(a+time*2),'#fff1ba');
    }
    const a=W*.77,b=H*.23;
    glow(a,b,115,'#fff2b687');dot(a,b,46,46,'#ffda93');dot(a-2,b-2,44,44,'#fff1ba');
    dot(a+11,b-19,7,7,'#ffe1a2');dot(a+23,b+5,11,11,'#ffe1a2');dot(a-19,b+25,5,5,'#ffe1a2');
    gem(a-48,b+35,8,'#fff7c8');
    for(let j=0;j<9;j++){
      const xx=(j*103+time*3)%(W+180)-90,yy=((j*138+cam*.23)%(H+90))-45;
      c.save();c.translate(xx,yy); c.scale(1.3,1);
      dot(0,0,64,9,'#a3d1ff23');dot(-15,-8,28,16,'#cac7ff1e');dot(16,-3,20,14,'#cce0ff16');
      c.restore();
    }
    // Far-off violet peaks on either side of the valley.
    for(let i=0;i<2;i++){
      c.fillStyle=i?'#5746a66b':'#7e72cf69';c.beginPath();c.moveTo(0,H);
      for(let j=-1;j<W/85+2;j++){
        const peak=H-69-38*(1-i)-Math.sin(j*19.3+i*6)*34;
        c.lineTo(j*85,peak);c.lineTo(j*85+38,peak+43);
      }
      c.lineTo(W,H);c.fill();
    }
  }
  function mist(){
    for(let j=0;j<2;j++){
      const col=j?'#cabfff':'#9d9beb';
      for(let i=-1;i<W/60+2;i++){
        const b=H-11+Math.sin(i*2+(reduced?0:t)) * 6+j*22;
        dot(i*60+j*17,b,53,27+11*Math.sin(i*1.2+j),col);
      }
    }
  }
  function cloud(p,b){
    c.save();c.translate(p.x+W/2,b);
    c.scale(p.w/104,1);
    const gold=p.id>0&&p.id%5===0;
    const rim=gold?'#f7a867':'#72bafa',white=gold?'#fff3c9':'#f0ffff';
    const under=gold?'#e9835b':'#678eef';
    bar(-52,2,104,18,9,under);
    dot(-29,14,17,11,rim);dot(-2,14,22,15,rim);dot(28,13,18,10,rim);
    bar(-52,-1,104,17,9,rim);
    bar(-52,0,104,10,5,white);
    dot(-30,8,15,9,white);dot(-8,9,18,12,white);dot(16,8,15,8,white);dot(34,5,11,7,white);
    dot(-12,8,2,2.7,'#6376b1');dot(7,8,2,2.7,'#6376b1');
    c.strokeStyle='#6376b1';c.lineWidth=1.7;c.beginPath();c.arc(-2.5,9,3,0,Math.PI);c.stroke();
    dot(-19,10,4,2,'#ffb8d7');dot(14,10,4,2,'#ffb8d7');
    if(gold&&p.id>lastStep){glow(0,-20,26,'#fff6a49c');gem(0,-20,11,'#ffdd71')}
    c.restore();
  }
  function rabbit(a,b){
    c.save();c.translate(a,b);
    const lean=clamp(vx/300,-1,1);
    c.rotate(lean*.17);c.scale(1+squish*.17,1-squish*.19);
    // Tail and scarf stream behind the jump.
    const dir=lean<-.08?-1:1;
    dot(-dir*17,-13,7,7,'#fff8f7');
    dot(0,-17,15,16,'#d5d9ff');dot(0,-19,14,15,'#fffafa');
    dot(-9,-4,8,5,'#fffaff',-.18);dot(9,-4,8,5,'#fffaff',.18);
    dot(-dir*19,-20,14,5,'#e85482',dir*-.32);
    bar(-16,-30,32,9,5,'#ff6885');bar(-13,-29,25,2,1,'#ffbbbe');
    for(const d of [-1,1]){
      const ang=d*.17-lean*.24;
      dot(d*10,-61,7,19,'#fffaff',ang);dot(d*10,-62,3.7,13,'#ffb8cf',ang);
    }
    dot(0,-41,22,19,'#d9dcff');dot(0,-43,22,19,'#fffaff');
    c.translate(lean*3,0);
    for(const d of [-1,1]){
      dot(d*9,-42,2.5,3.3,'#302b58');dot(d*9+1,-43,1,1,'#fff');
      dot(d*14,-36,4,2.5,'#ffc5cf');
    }
    dot(0,-38,2.3,1.6,'#d8597c');
    c.strokeStyle='#a14964';c.lineWidth=1.3;c.beginPath();c.arc(0,-36,2.5,0,Math.PI);c.stroke();
    gem(-15,-55,7,'#f8af3b');gem(-15,-55,4,'#ffef83');c.restore();
  }
  function addClouds(){
    while(platforms.at(-1).y<scroll+H+100){
      const p=platforms.at(-1),id=p.id+1;
      const initial=[0,17,100,-5,-112,-26,82,13];
      const mag=74+Math.random()*61;
      const dir=p.x>36?-1:p.x< -36?1:Math.random()<.5?1:-1;
      const a=initial[id]??clamp(p.x+dir*mag,-137,137);
      const w=id<=2?125:Math.max(72,112-id*1.13);
      platforms.push({x:a,y:p.y+(id<=5?79:74+Math.random()*25),w,id});
    }
  }
  function reset(){
    platforms=[{x:0,y:0,w:155,id:0}];particles=[];scroll=0;
    x=y=vx=score=height=lastStep=squish=message=0;vy=launch;
    addClouds();keys.clear();goal=touch=null;bestBefore=best;hud.textContent='0 米 · 0 分';
  }
  reset();
  function start(){
    if(mode==='playing')return;
    if(mode!=='paused')reset();
    mode='playing';panel.hidden=true;pause.hidden=false;api.sound('tap');
    canvas.focus({preventScroll:true});
  }
  function freeze(){
    if(mode!=='playing')return;
    mode='paused';goal=touch=null;keys.clear();pause.hidden=true;panel.hidden=false;
    title.textContent='已暂停';hint.textContent='滑动画面或按方向键，落在下一朵云上。';
    startBtn.textContent='继续跳跃';startBtn.focus({preventScroll:true});
  }
  function land(p){
    y=p.y;vy=launch;squish=1;
    if(p.id>lastStep){
      const bonus=p.id%5===0;
      lastStep=p.id;height=Math.round(p.y/10);score+=bonus?30:10;
      best=Math.max(best,score);api.score(score);api.sound(bonus?'win':'good');
      hud.textContent=height+' 米 · '+score+' 分';message=.45;
    }else api.sound('tap');
    if(!reduced) for(let i=0;i<8;i++)particles.push({x:x+Math.random()*32-16,y,dx:Math.random()*110-55,dy:Math.random()*72,life:.36});
  }
  function tick(dt){
    if(mode==='intro'){t+=dt;return}
    if(mode!=='playing')return;
    t+=dt;
    const direction=Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'));
    const speed=goal===null?direction*338:clamp((goal-x)*14,-352,352);
    vx+=(speed-vx)*(1-Math.exp(-19*dt));x=clamp(x+vx*dt,-range,range);
    const oldY=y; y+=vy*dt-.5*gravity*dt*dt;vy-=gravity*dt;
    squish=Math.max(0,squish-7*dt);message=Math.max(0,message-dt);
    for(const p of particles){p.life-=dt;p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy-=250*dt}
    particles=particles.filter(p=>p.life>0);
    if(vy<0)for(let i=platforms.length-1;i>=0;i--){
      const p=platforms[i];
      if(p.y<=oldY&&p.y>=y&&Math.abs(p.x-x)<p.w/2+9){land(p);break}
    }
    scroll=Math.max(scroll+dt*Math.min(55,12+lastStep*1.2),y-H*.43);
    addClouds();platforms=platforms.filter(p=>p.y>scroll-94);
    if(y<scroll-71){
      mode='end';pause.hidden=true;panel.hidden=false;api.sound('fail');
      title.textContent=score>bestBefore?'新纪录！':'跳到了 '+height+' 米';
      hint.textContent='本局 '+score+' 分  ·  最佳 '+best+' 分';
      startBtn.textContent='再跳一次';startBtn.focus({preventScroll:true});
    }
  }
  function paint(){
    const intro=mode==='intro';
    const base=intro?H*(box.clientHeight < 385 ? 0.49 : 0.57):H-112+scroll;
    sky(scroll);
    for(const p of platforms){
      const b=base-p.y;if(b< -40||b>H+20)continue;
      if(!intro||p.id<4)cloud(p,b);
    }
    for(const p of particles)gem(W/2+p.x,base-p.y,12*p.life,'#fff1a7');
    const bounce=intro&&!reduced?Math.abs(Math.sin(t*2.5))*27:0;
    rabbit(W/2+x,base-y-bounce);
    if(message>0){
      c.save();c.textAlign='center';c.font='bold 17px system-ui';c.fillStyle='#fff5b3';c.strokeStyle='#443474';c.lineWidth=4;
      const text=lastStep%5===0?'+30':'+10',py=base-height*10-25-(.45-message)*47;
      c.strokeText(text,W/2+x+32,py);c.fillText(text,W/2+x+32,py);c.restore();
    }
    mist();
  }
  function loop(now){
    let dt=Math.min(.06,(now-prev)/1000);prev=now;
    const moving=mode==='playing'||(mode==='intro'&&!reduced);
    while(dt>0){const step=Math.min(dt,1/100);tick(step);dt-=step}
    if(dirty||moving){paint();dirty=false}
    frame=requestAnimationFrame(loop);
  }
  function aim(e){
    const r=canvas.getBoundingClientRect();goal=clamp((e.clientX-r.left)/r.width*W-W/2,-range,range);
  }
  on(canvas,'pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    e.preventDefault();if(mode!=='playing'){start();return}
    canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);touch=e.pointerId;aim(e);
  });
  on(canvas,'pointermove',e=>{if(touch===e.pointerId)aim(e)});
  on(canvas,'lostpointercapture',e=>{if(touch===e.pointerId)touch=null});
  on(canvas,'keydown',e=>{
    if(['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code)){
      e.preventDefault();if(mode!=='playing')start();
      goal=null;keys.add(e.code);
    }
    if(e.code==='Space'||e.key==='Enter'){
      e.preventDefault();if(!e.repeat)mode==='playing'?freeze():start();
    }
  });
  on(window,'keyup',e=>keys.delete(e.code));
  on(startBtn,'click',start);on(pause,'click',freeze);
  on(window,'blur',freeze);on(document,'visibilitychange',()=>{if(document.hidden)freeze()});
  startBtn.focus({preventScroll:true});frame=requestAnimationFrame(loop);
  return ()=>{cancelAnimationFrame(frame);abort.abort();ro.disconnect();box.remove()};
}
