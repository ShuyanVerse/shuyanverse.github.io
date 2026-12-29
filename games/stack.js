// 云朵叠叠高 · The tower grows upward; camera motion is independent of placement.
export function mount(root, api) {
  root.innerHTML = `
    <style>
      .sv-tower{position:relative;isolation:isolate;overflow:hidden;width:100%;height:clamp(310px,64vh,590px);height:clamp(310px,64dvh,590px);border-radius:18px;background:#ffa185;color:#fff;font:600 14px/1.5 system-ui,sans-serif;user-select:none;-webkit-user-select:none;touch-action:none}
      .sv-tower canvas{display:block;width:100%;height:100%;cursor:pointer;outline-offset:-4px}
      .sv-tower button{cursor:pointer;font:inherit;color:inherit;border:0;min-height:42px;padding:0 17px;letter-spacing:.03em;border-radius:24px;touch-action:manipulation}
      .sv-tower button:focus-visible,.sv-tower canvas:focus-visible{outline:3px solid #fff;outline-offset:-4px}
      .sv-tower button:active{transform:translateY(2px)}
      .sv-tower [hidden]{display:none!important}
      .sv-tower .tower-top{position:absolute;top:12px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;gap:6px}
      .sv-tower .tower-top>*{background:#382342d9;color:#fff;line-height:1.4;backdrop-filter:blur(6px)}
      .sv-tower output{border-radius:26px;padding:10px 15px;font-variant-numeric:tabular-nums}
      .sv-tower .tower-top button{pointer-events:auto}
      .sv-tower .tower-card{position:absolute;bottom:5%;left:50%;transform:translateX(-50%);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:10px;padding:17px 20px;width:min(92%,325px);border-radius:24px;background:#35213eed;box-shadow:0 6px 24px #6f2c4140;text-align:center;pointer-events:none}
      .sv-tower strong{font-size:21px;line-height:1.2}
      .sv-tower .tower-card span{color:#ffece1;font-size:13px}
      .sv-tower .tower-card button{pointer-events:auto;background:#ffe389;box-shadow:0 3px 0 #e89857;min-width:155px;color:#4b2434;font-size:16px;font-weight:800}
      .sv-tower .tower-card button:hover{background:#fff1ae}
      @media(max-height:620px){.sv-tower .tower-card{padding:10px;gap:5px}.sv-tower strong{font-size:17px}}
    </style>
    <div class="sv-tower">
      <canvas tabindex="0" aria-label="点击画面或按空格放下小屋，对准下层中心可得连击奖励"></canvas>
      <div class="tower-top"><output>0 层 · 0 分</output><button type="button" hidden>暂停</button></div>
      <div class="tower-card"><strong>在云端盖座小楼</strong><span>点击画面或按空格，放下小屋。<br>对准屋顶中心，连续完美得分更高！</span><button type="button">开始搭建</button></div>
    </div>`;
  const box = root.querySelector('.sv-tower');
  const canvas = box.querySelector('canvas'), ctx = canvas.getContext('2d');
  const card = box.querySelector('.tower-card'), title = card.querySelector('strong');
  const hint = card.querySelector('span'), primary = card.querySelector('button');
  const pause = box.querySelector('.tower-top button'), hud = box.querySelector('output');
  const colors = [
    ['#fa8e6f','#d45254','#a93755'], ['#79d5c9','#36a1ad','#2a6688'],
    ['#ffc567','#f48245','#b7454f'], ['#bda5ff','#8460c1','#62427d'],
    ['#f89bbd','#d55c8d','#963e65']
  ];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const events = new AbortController(), on = (el,k,f) => el.addEventListener(k,f,{signal:events.signal});
  const row = 53, limit = 58, tau = 2 * Math.PI;
  let W=400,H=560, ratio, frame, prev=0, t=0, camera=0, dirty=true;
  let floors=[0,-10,-10], total=0, streak=0, phase=0, x=0, drop=0;
  let state='intro', falling=false, missed=false, message='', flash=0, sparks=[];
  let best=Number(api.best)||0, previousBest=best;

  function resize(){
    const w=box.clientWidth,h=box.clientHeight;
    if(!w || !h) return;
    const dpr=Math.min(3,window.devicePixelRatio||1);
    canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
    ratio=Math.min(canvas.width/356,canvas.height/560);
    W=canvas.width/ratio; H=canvas.height/ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0); dirty=true;
  }
  const observer=new ResizeObserver(resize);
  observer.observe(box); resize();
  function rect(a,b,w,h,r,c){
    ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(a,b,w,h,r);ctx.fill();
  }
  function dot(a,b,r,c,ry=r){
    ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(a,b,r,ry,0,0,tau);ctx.fill();
  }
  function line(a,b,x2,y2,c,size=2){
    ctx.strokeStyle=c;ctx.lineWidth=size;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x2,y2);ctx.stroke();
  }
  function cloud(a,b,s,c){
    ctx.save();ctx.translate(a,b);ctx.scale(s,s);
    dot(0,0,63,c,14);dot(-32,-9,24,c,17);dot(0,-19,32,c,29);dot(33,-8,20,c,15);
    ctx.restore();
  }
  function sky(){
    const grad=ctx.createLinearGradient(0,0,0,H);
    grad.addColorStop(0,'#7969cf'); grad.addColorStop(.27,'#ec8eac');
    grad.addColorStop(.62,'#ffc487');grad.addColorStop(.8,'#ffda99');grad.addColorStop(1,'#fa8693');
    ctx.fillStyle=grad; ctx.fillRect(0,0,W,H);
    const sx=W*.76, sy=H*.41;
    const glow=ctx.createRadialGradient(sx,sy,45,sx,sy,130);
    glow.addColorStop(0,'#fffbd888');glow.addColorStop(1,'#ffe89d00');
    dot(sx,sy,130,glow);dot(sx,sy,49,'#fff4b5');
    const time=reduced?0:t;
    for(let i=0;i<W/19;i++){
      const a=i*158.7%W,b=i*i*54.8%(H*.32),sz=1.4+Math.sin(time*2+i);
      rect(a-sz,b,sz*2,1,1,'#ffedc7');rect(a,b-sz,1,sz*2,1,'#ffedc7');
    }
    for(let i=0;i<7;i++){
      const a=(i*173+time*(4+i/2))%(W+260)-130,b=H*(.22+(i*.177)% .53);
      cloud(a,b,.55+i*.12,'#ffded453');
    }
    // Striped hot air balloon.
    ctx.save();ctx.translate(W*.14,H*.39+Math.sin(time)*6);ctx.rotate(Math.sin(time*.5)*.065);
    line(-8,14,-5,27,'#995151');line(8,14,5,27,'#995151');
    rect(-6,25,12,8,3,'#985061');dot(0,-1,17,'#eb615f',20);
    dot(0,-1,11,'#ffe3a2',20);dot(0,-1,5,'#ff9261',20);rect(-6,16,12,4,2,'#b64154');ctx.restore();
    for(let i=0;i<2;i++) {
      const col=i?'#bc6988':'#e7888e';
      for(let j=0;j<W/32+2;j++){
        const a=j*32-20*i,b=H*(.87-.16*i*.12)-Math.sin(j*4+i*3)*34-(1-i)*55;
        rect(a,b,39,H,6,col);if(j%3===0)rect(a+11,b-13,9,17,2,col);
        for(let k=0;k<3;k++)rect(a+7+k*9,b+10,4,8,2,'#ffca8688');
      }
      for(let j=-1;j<W/93+2;j++)cloud(j*93+22*i,H*(.86+i*.11)+Math.sin(j*7)*11,1.25+(j%2)*.22,i?'#ffc8af':'#ffe3be');
    }
    rect(0,H-12,W,12,0,'#ffc8af');
  }
  function house(a,b,i,rotation=0){
    ctx.save();ctx.translate(a,b);ctx.rotate(rotation);
    const [paint,roof,trim]=colors[i%colors.length];
    rect(-60,0,120,55,7,trim);rect(-60,1,120,49,6,paint);
    rect(-60,5,120,9,4,'#5a1b5040');rect(-56,15,4,31,2,'#fff6c740');
    for(const u of [-38,38]) {
      rect(u-12,19,24,24,6,trim);rect(u-10,21,20,20,5,'#ffe99d');
      rect(u-1,19,2,24,0,roof);rect(u-10,29,20,2,0,roof);
      rect(u-14,41,28,4,2,'#fff2cf');
    }
    rect(-15,16,30,34,[15,15,0,0],trim);rect(-12,19,24,31,[12,12,0,0],'#ffdfa2');
    dot(0,28,6,trim);dot(0,28,4,'#fffac4');dot(7,41,2,trim);
    rect(-64,1,128,12,5,trim);rect(-64,0,128,10,4,roof);
    for(let j=0;j<8;j++)rect(-64+j*16,1,15,8,3,'#ffffff29');
    rect(-60,0,120,2,1,'#fff6d58a');
    ctx.restore();
  }
  function advance(dt){
    if(state==='paused'||state==='end')return;
    t+=dt;flash=Math.max(0,flash-dt);
    for(const p of sparks){p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=490*dt;p.life-=dt}
    sparks=sparks.filter(p=>p.life>0);
    const level=floors.length-1;
    const target=Math.max(0,(level+1)*row+58-H*.43);
    camera+=(target-camera)*(1-Math.exp(-dt*12));
    if(!falling){
      phase+=dt*Math.min(2.95,1.38+level*.066);
      x=108*Math.sin(phase);
    }else{
      drop+=dt;
      if(!missed&&drop>=.31) {
        const diff=x-floors[level];
        if(Math.abs(diff)>limit){missed=true;api.sound('fail');return}
        const perfect=Math.abs(diff)<13;
        if(perfect) x=floors[level];
        streak=perfect?streak+1:0;
        const bonus=perfect?10*Math.min(streak,5):0;
        total+=10+bonus; best=Math.max(best,total); api.score(total);
        floors.push(x);hud.textContent=(level+1)+' 层 · '+total+' 分';
        message=perfect?(streak>1?'连击 × '+streak:'完美对齐')+'  +'+(bonus+10):'+10';
        flash=.8;api.sound(perfect?'win':'good');
        if(!reduced)for(let j=0;j<18;j++)sparks.push({x:x+Math.random()*120-60,y:0,dx:Math.random()*180-90,dy:-45-Math.random()*155,life:.5+Math.random()*.3,c:j%2?'#fff0a6':'#fff'});
        phase=x>0?-Math.PI/2:Math.PI/2;
        falling=false;drop=0; x=108*Math.sin(phase);
      }else if(missed&&drop>.85) {
        state='end';pause.hidden=true;card.hidden=false;
        title.textContent=total>previousBest?'刷新纪录！':'这次叠了 '+level+' 层';
        hint.textContent='本局 '+total+' 分  ·  最佳 '+best+' 分';
        primary.textContent='再来一局';primary.focus({preventScroll:true});
      }
    }
  }
  function render(){
    sky();
    const base=H-58+camera, level=floors.length-1;
    const top=base-(level+1)*row,cx=W/2;
    if(base<H+130)cloud(cx,base+20,1.8,'#fff7df');
    for(let i=Math.max(0,level-14);i<=level;i++)house(cx+floors[i],base-(i+1)*row,i);
    if(state!=='end'){
      const a=cx+x,off=missed?(drop-.31)*170*Math.sign(x-floors[level]):0;
      const b=top-row-122+122*Math.pow(drop/.31,2);
      if(!falling){
        ctx.save();ctx.setLineDash([4,6]);line(a,b+row,a,top,'#784b6b9c');ctx.restore();
        rect(cx+floors[level]-12,top-3,24,6,3,'#fff7b2');
        line(cx,-60,a,b-32,'#513862',4);
        line(a,b-32,a-51,b,'#654265',3);line(a,b-32,a+51,b,'#654265',3);
        dot(a,b-32,9,'#513862');dot(a,b-32,5,'#ffdb88');
      }
      house(a+off,b,level+1,off/130);
    }
    for(const p of sparks)dot(cx+p.x,top+row+p.y,3,p.c);
    if(flash>0){
      ctx.save();ctx.globalAlpha=Math.min(1,flash*5);ctx.textAlign='center';ctx.font='bold 19px system-ui';
      ctx.lineWidth=5;ctx.strokeStyle='#773966';ctx.fillStyle='#fff7c2';
      const y=top-38-(.8-flash)*48;
      ctx.strokeText(message,cx,y);ctx.fillText(message,cx,y);ctx.restore();
    }
  }
  function loop(now){
    const dt=Math.min(.04,(now-prev)/1000||0);prev=now;
    const moving=state==='playing'||(state==='intro'&&!reduced);
    if(dirty||moving){advance(dt);render();dirty=false}
    frame=requestAnimationFrame(loop);
  }
  function start(){
    if(state==='playing') return;
    if(state!=='paused'){
      previousBest=best; floors=[0];total=streak=drop=flash=camera=0;missed=falling=false;
      phase=-.8;x=108*Math.sin(phase);sparks=[];hud.textContent='0 层 · 0 分';
    }
    state='playing';card.hidden=true;pause.hidden=false;canvas.focus({preventScroll:true});api.sound('tap');
  }
  function freeze(){
    if(state!=='playing')return;
    state='paused';pause.hidden=true;card.hidden=false;title.textContent='已暂停';
    hint.textContent='点击画面或按空格放下小屋';primary.textContent='继续搭建';
    primary.focus({preventScroll:true});
  }
  function play(){
    if(state!=='playing'){start();return}
    if(!falling){falling=true;drop=0;api.sound('tap')}
  }
  on(canvas,'pointerdown',e=>{if(e.isPrimary&&e.button===0){e.preventDefault();canvas.focus({preventScroll:true});play()}});
  on(primary,'click',start);on(pause,'click',freeze);
  on(canvas,'keydown',e=>{if(e.code==='Space'||e.key==='Enter'){e.preventDefault();if(!e.repeat)play()}});
  on(document,'visibilitychange',()=>{if(document.hidden)freeze()});
  on(window,'blur',freeze);
  primary.focus({preventScroll:true});frame=requestAnimationFrame(loop);
  return ()=>{cancelAnimationFrame(frame);events.abort();observer.disconnect();box.remove()};
}
