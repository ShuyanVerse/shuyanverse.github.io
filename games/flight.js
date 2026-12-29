// 星际喵航员 — all artwork is drawn in logical CSS pixels.
export function mount(root, api) {
  const playIcon = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 3Q5 1 7 2L18 9Q19.5 10 18 11L7 18Q5 19 5 17Z" fill="currentColor"/></svg>'
  root.innerHTML = `
  <style>
    .sv-flight{position:relative;isolation:isolate;overflow:hidden;background:#141334;border-radius:18px;color:#fff;font-family:inherit;user-select:none;-webkit-user-select:none;height:clamp(304px,61vh,470px);height:clamp(304px,61dvh,470px);outline:none}
    .sv-flight *{box-sizing:border-box}
    .sv-flight [hidden]{display:none!important}
    .sv-flight canvas{display:block;width:100%;height:100%;touch-action:none}
    .sv-flight .fl-panel{position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-end;flex-direction:column;padding:0 8px clamp(24px,5vh,46px);background:linear-gradient(transparent 34%,#100d30ad 75%);text-align:center}
    .sv-flight .fl-panel[data-shade]{background:#0c0c30b8;backdrop-filter:blur(5px);justify-content:center;padding-bottom:0}
    .sv-flight .fl-title{font-size:clamp(19px,4.6vw,25px);font-weight:800;letter-spacing:.025em;line-height:1.4;color:white;text-shadow:0 2px 10px #060629}
    .sv-flight .fl-sub{font-size:clamp(12px,2.6vw,14px);color:#e0e2ff;margin:7px 0 21px;line-height:1.55}
    .sv-flight .fl-controls{display:flex;gap:12px;align-items:center;justify-content:center}
    .sv-flight button{font:inherit;cursor:pointer;border:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:16px;font-weight:750;color:#392044;border-radius:30px;background:linear-gradient(#ffeb92,#ffbd58);height:48px;padding:0 26px;box-shadow:0 3px 0 #d47a38,0 6px 24px #ff9a452e;transition:filter .16s}
    .sv-flight button:focus-visible{outline:3px solid white;outline-offset:3px}
    .sv-flight button:hover{filter:brightness(1.1)}
    .sv-flight button:active{transform:translateY(2px)}
    .sv-flight .fl-again,.sv-flight .fl-pause{background:#282445cd;color:white;border:1px solid #ffffff54;width:46px;height:46px;padding:0;box-shadow:none}
    .sv-flight .fl-pause{position:absolute;top:8px;right:10px;width:42px;height:42px}
    .sv-flight .fl-readout{display:flex;align-items:center;gap:10px;position:absolute;left:11px;top:10px;pointer-events:none;font-weight:700;background:#161637bd;border:1px solid #ffffff28;border-radius:30px;height:38px;padding:0 13px 0 10px;font-size:16px;font-variant-numeric:tabular-nums}
    .sv-flight .fl-readout span{font-size:17px;display:flex;gap:4px;align-items:center;border-left:1px solid #ffffff40;padding-left:10px}
    @media(max-width:540px) and (orientation:portrait){.sv-flight{height:clamp(335px,61dvh,510px)}}
    @media(max-height:500px){.sv-flight{height:clamp(215px,65dvh,318px)}.sv-flight .fl-panel{padding-bottom:17px}.sv-flight .fl-title{font-size:18px}.sv-flight .fl-sub{margin:2px 0 10px;font-size:12px}.sv-flight button{height:40px;font-size:14px}}
  </style>
  <div class="sv-flight" role="group" aria-label="星际喵航员">
    <canvas role="img" aria-label="引导小猫飞船收星星，躲开陨石。键盘方向键或拖动控制，空格键暂停。"></canvas>
    <div class="fl-readout" hidden><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1L13 6.5L19.5 8L15 12.5L16 19L10 16L4 19L5 12.5L.5 8L7 6.5Z" fill="#ffce51" stroke="#fff2a7" stroke-linejoin="round"/></svg><b>0</b><span></span></div>
    <button type="button" class="fl-pause" aria-label="暂停飞行" title="暂停飞行（空格）" hidden><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="4" height="14" rx="1"/><rect x="10" y="1" width="4" height="14" rx="1"/></svg></button>
    <div class="fl-panel">
      <div class="fl-title" aria-live="polite">收集星星，避开陨石</div>
      <div class="fl-sub">拖动飞船或按方向键移动 · 空格暂停</div>
      <div class="fl-controls">
        <button type="button" class="fl-play">${playIcon}<span>开始飞行</span></button>
        <button type="button" class="fl-again" aria-label="重新开始" title="重新开始" hidden><svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v5h5M3 8a7.3 7.3 0 1 1 .3 5"/></svg></button>
      </div>
    </div>
  </div>`
  const q = s => root.querySelector(s)
  const canvas = q('.sv-flight canvas'), ctx = canvas.getContext('2d')
  const panel = q('.fl-panel'), play = q('.fl-play'), pause = q('.fl-pause')
  const again = q('.fl-again'), hud = q('.fl-readout'), hudPts = q('.fl-readout b')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const tau = 2*Math.PI, clamp = (x,a,b) => Math.max(a, Math.min(x,b))
  const rand = (a,b) => a + Math.random()*(b-a)
  const scope = new AbortController()
  const on = (target, event, fn) => target.addEventListener(event, fn, {signal: scope.signal})
  let w=0,h=0,unit=1,sky,now=0,mode='ready',raf=0,last,seconds,shield,score,lives,rockIn,starIn
  let best = Number(api.best)||0, pilot={}, objects=[], sparks=[], target=null, pointer=null, starY
  const keys = new Set()
  const dots = Array.from({length:148},(_,i)=>({x:Math.random(),y:Math.random(),z:rand(.25,1),cross:i%15===0}))
  const touch = matchMedia('(pointer: coarse)').matches
  if (touch) q('.fl-sub').textContent='在画面上滑动手指，带着小猫飞翔'
  function resize(){
    const W=canvas.clientWidth,H=canvas.clientHeight
    if(!W||!H)return
    const dpr=Math.min(2.5,window.devicePixelRatio||1)
    canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)
    ctx.setTransform(dpr,0,0,dpr,0,0)
    ctx.lineCap=ctx.lineJoin='round'
    if(w&&h&&mode!=='ready'){
      for(const o of [...objects,pilot,...sparks]){
        o.x*=W/w;o.y*=H/h
      }
      starY*=H/h
      target=null
    }
    w=W;h=H;unit=clamp(Math.min(w/560,h/405),.72,1.15)
    sky=ctx.createLinearGradient(0,0,w*.3,h)
    sky.addColorStop(0,'#0a1239');sky.addColorStop(.48,'#29266b');sky.addColorStop(1,'#674890')
    draw()
  }
  function oval(x,y,a,b,color,stroke,width=1){
    ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,tau)
    if(color){ctx.fillStyle=color;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  const paths=new Map()
  function path(d,fill,line,width=1){
    if(!paths.has(d))paths.set(d,new Path2D(d))
    const p=paths.get(d)
    if(fill){ctx.fillStyle=fill;ctx.fill(p)}
    if(line){ctx.strokeStyle=line;ctx.lineWidth=width;ctx.stroke(p)}
  }
  function halo(x,y,r,color){
    const g=ctx.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
    oval(x,y,r,r,g)
  }
  function sheen(top,bottom,y1,y2){
    const g=ctx.createLinearGradient(0,y1,0,y2)
    g.addColorStop(0,top);g.addColorStop(1,bottom);return g
  }
  function planet(x,y,r,ring){
    ctx.save();ctx.translate(x,y);ctx.rotate(-.34);ctx.scale(r,r)
    halo(0,0,2,ring?'#cc85ff60':'#426fff60')
    if(ring)oval(0,0,1.72,.34,null,'#efa7da77',.13)
    const p=ctx.createRadialGradient(-.42,-.6,.08,-.15,-.3,1.21)
    p.addColorStop(0,ring?'#ffe4b5':'#86ffff')
    p.addColorStop(.42,ring?'#fc8b92':'#539bf2')
    p.addColorStop(.82,ring?'#b04ba3':'#684db9')
    p.addColorStop(1,ring?'#5c3b98':'#333076')
    oval(0,0,1,1,p,'#fff6f54f',.03)
    ctx.save();ctx.clip()
    for(const [y0,thick] of [[-.65,.05],[-.45,.11],[-.1,.035],[.16,.14],[.45,.06]]){
      ctx.beginPath();ctx.moveTo(-1,y0);ctx.quadraticCurveTo(.1,y0+.23,1,y0)
      ctx.lineWidth=thick;ctx.strokeStyle='#fffffb27';ctx.stroke()
    }
    ctx.restore()
    if(ring){
      for(const [s,b,c] of [[1.74,.12,'#ffe2cd'],[1.95,.026,'#ffa2de']]){
        ctx.beginPath();ctx.ellipse(0,0,s,s*.2,0,0,Math.PI)
        ctx.strokeStyle=c;ctx.lineWidth=b;ctx.stroke()
      }
    }
    ctx.restore()
  }
  function background(){
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h)
    halo(.16*w,.8*h,.7*w,'#804cff63');halo(.9*w,.54*h,.48*w,'#3973d658')
    const t=reduced?0:now
    ctx.save()
    ctx.globalAlpha=mode==='ready'?.92:.45
    planet(.84*w,.22*h+Math.sin(.47*t)*4,Math.min(w,h)*.108,true)
    planet(.04*w,.88*h,Math.min(w,h)*.19,false)
    ctx.restore()
    for(const s of dots){
      const x=((s.x*w-t*32*s.z*s.z)%w+w)%w,y=s.y*h
      const r=s.z*(1.1+.29*Math.sin(t*2+s.y*100))
      ctx.fillStyle=s.z>.64?'#ffeec9':'#b4c2ffb3'
      if(s.cross){
        ctx.save();ctx.translate(x,y);ctx.scale(r,r)
        path('M0 -5 Q.4 -.5 4 0 Q.4 .5 0 5 Q-.4 .5 -4 0 Q-.4 -.5 0 -5','#eaf0ff')
        ctx.restore()
      }else ctx.fillRect(x,y,r*1.5,r*1.5)
    }
  }
  function ship(x,y,k,tilt){
    ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(k,k)
    const ink='#452b5e',orange=sheen('#ffb223','#fa4f4a',-21,21)
    ctx.save();ctx.translate(-23,0);ctx.scale(reduced?1:.94+Math.sin(now*33)*.12,1)
    halo(-10,0,26,'#ff8e3caa')
    path('M0 -8 Q-11 -11 -28 0 Q-12 10 0 8Z','#ff7a25')
    path('M0 -5 Q-8 -6 -21 0 Q-8 6 0 5Z','#ffe255')
    path('M0 -3 Q-6 -3 -13 0 Q-6 3 0 3Z','#fffde3')
    ctx.restore()
    path('M-21 -10 Q-30 -31 -26 -30 Q-11 -30 0 -13 L0 13 Q-11 30 -26 30 Q-30 31 -21 10Z',orange,ink,1.65)
    path('M-26 -9 Q-31 0 -26 9H-19V-9Z','#adb5de',ink,1.5)
    path('M-20 -12 Q5 -27 32 -3 Q36 0 32 3 Q5 27 -20 12 Q-25 0 -20 -12Z',sheen('#fffef1','#c3cafa',-5,17),ink,1.7)
    path('M21 -11 Q33 -5 33 0 Q33 5 21 11 Q25 0 21 -11Z',orange,ink,1.15)
    path('M-17 -12 Q-20 0 -17 12',null,'#ff773b',3)
    oval(0,-5,18.4,18.4,'#ffbc4c',ink,1.6)
    oval(0,-5,16.2,16.2,sheen('#8fe7ff','#5476bd',-20,8),ink,1.1)
    ctx.save();ctx.clip()
    path('M-12 -6 L-11 -16 Q-10 -19 -4 -13 Q0 -14 5 -13 Q12 -19 12 -16 L13 -6 Q19 10 0 10 Q-18 10 -12 -6Z','#fff6dd',ink,1.15)
    path('M-10 -9 L-10 -15 L-5 -11 M7 -11 L11 -15 L11 -9','#ff967e')
    path('M-4 -12 Q-3 -7 -1 -12 Q0 -6 2 -12','#ff9c49')
    for(const side of [-1,1]){
      oval(side*9,-1,2.5,1.45,'#ffb599')
      if(now%4>3.82)oval(side*5.8,-3.8,1.9,.45,ink)
      else{
        oval(side*5.8,-3.8,1.52,2.35,ink)
        oval(side*5.8+.44,-4.7,.55,.6,'white')
      }
    }
    path('M-2.5 -1 Q-2 1.8 .3 -.9 Q2.5 1.8 3 -1',null,ink,1)
    oval(.3,-1.7,1.15,.82,'#963b47')
    path('M-14 -9 Q-12 -17 -5 -18',null,'#ffffffab',2.1)
    ctx.restore()
    path('M-14 15 Q-1 22 9 16 Q6 12 -4 12Z',orange,ink,1.1)
    ctx.restore()
  }
  function star(x,y,r,a){
    ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(r/16,r/16)
    halo(0,0,26,'#ffba42aa')
    path('M-2 -15 Q0 -19 2 -15 L6 -7 L15 -6 Q19 -5 16 -2 L9 5 L11 14 Q11 17 8 15 L0 11 L-8 15 Q-11 17 -11 14 L-9 5 L-16 -2 Q-19 -5 -15 -6 L-6 -7Z',sheen('#fff786','#ffa626',-8,15),'#fff5c2',1.5)
    path('M-10 -3 L-4 -4 L-1 -10',null,'#ffffdb',2)
    ctx.restore()
  }
  function rock(o){
    ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.angle);ctx.scale(o.r/19,o.r/19)
    path('M-16 -11 L-6 -19 Q0 -21 12 -15 L19 -5 L17 8 L9 17 L-5 19 L-16 12 L-20 1Z',sheen('#cbacc4','#614f79',-15,16),'#382a59',2)
    path('M-16 -10 L-6 -18 L5 -16',null,'#f2cbcc',2)
    for(const [x,y,r] of [[-6,-5,6],[7,6,5],[8,-7,2.5],[-8,9,2]]){
      oval(x,y+1,r,r,'#d8aabd');oval(x,y-1,r,r,'#625174')
    }
    ctx.restore()
  }
  function draw(){
    if(!w)return
    background()
    const t=reduced?0:now
    if(mode==='ready'){
      const k=Math.min(w/210,h/(h<255?195:155))
      ctx.save();ctx.translate(w*.5,h*(h<255?.235:.294)+Math.sin(t*2)*4);ctx.scale(k,k)
      halo(0,0,83,'#a685ff60')
      star(-71,-10,7,-.29);star(48,15,6,.29);star(57,-14,10,-.16)
      ship(0,0,1.15,-.16+Math.cos(t*1.5)*.055)
      ctx.restore()
      return
    }
    for(const o of objects){
      if(o.bad)rock(o)
      else star(o.x,o.y,o.r,reduced?0:Math.sin(o.angle)*.28)
    }
    if(shield>0)oval(pilot.x,pilot.y,35*unit,35*unit,'#85e6ff27','#94f7ffbd',1.7)
    ship(pilot.x,pilot.y,unit,pilot.tilt)
    for(const p of sparks){
      ctx.globalAlpha=Math.min(1,p.life*4)
      if(p.text){
        ctx.fillStyle=p.color;ctx.font='800 18px sans-serif';ctx.textAlign='center';ctx.fillText(p.text,p.x,p.y)
      }else oval(p.x,p.y,p.r,p.r,p.color)
    }
    ctx.globalAlpha=1
  }
  function refresh(){
    hudPts.textContent=score
    const hearts=q('.fl-readout span')
    hearts.setAttribute('aria-label','剩余'+lives+'次机会')
    hearts.innerHTML=[0,1,2].map(i=>'<svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20"><path d="M10 18 Q-3 9 2 4 Q6 0 10 5 Q14 0 18 4 Q23 9 10 18" fill="'+(i<lives?'#ff7793':'#675881')+'"/></svg>').join('')
  }
  function start(){
    seconds=shield=score=0;lives=3;rockIn=1.4;starIn=.15
    pilot={x:w*.23,y:h*.52,tilt:0};starY=pilot.y
    objects=[];sparks=[];refresh()
    setMode('fly')
  }
  function setMode(next){
    mode=next;keys.clear();target=null;pointer=null
    const active=mode==='fly'
    panel.hidden=active;pause.hidden=!active;hud.hidden=!active
    panel.toggleAttribute('data-shade',!active)
    again.hidden=mode!=='pause'
    if(!active){
      const paused=mode==='pause'
      q('.fl-title').textContent=paused?'飞行暂停':'本次飞行 · '+score+' 分'
      q('.fl-sub').textContent=paused?'当前得分 '+score+' · 剩余 '+lives+' 颗心':'收集了 '+score/10+' 颗星星 · 最佳成绩 '+best+' 分'
      q('.fl-play span').textContent=paused?'继续飞行':'再飞一次'
      play.focus({preventScroll:true})
    }else pause.focus({preventScroll:true})
    last=undefined
    if(!raf)raf=requestAnimationFrame(frame)
  }
  function emit(o){
    if(!reduced)for(let j=0;j<12;j++){
      const angle=j*tau/12,v=rand(36,120)
      sparks.push({x:o.x,y:o.y,dx:v*Math.cos(angle),dy:v*Math.sin(angle),r:rand(1.3,3.4),life:rand(.25,.6),color:o.bad?'#ff8b77':'#ffe777'})
    }
    sparks.push({x:clamp(o.x,30,w-30),y:Math.max(62,o.y-23),dx:0,dy:reduced?0:-46,life:.74,text:o.bad?'−1 ♥':'+10',color:o.bad?'#ffa1ad':'#fff39c'})
  }
  function step(dt){
    seconds+=dt;shield=Math.max(0,shield-dt)
    const level=Math.min(1,seconds/75),speed=(.32+level*.3)*w
    const dx=+keys.has('ArrowRight')-keys.has('ArrowLeft'),dy=+keys.has('ArrowDown')-keys.has('ArrowUp')
    const oldY=pilot.y,travel=Math.min(510,Math.max(w,h)*.83)*dt/(Math.hypot(dx,dy)||1)
    if(target){
      const ratio=1-Math.exp(-dt*13)
      pilot.x+=(target.x-pilot.x)*ratio;pilot.y+=(target.y-pilot.y)*ratio
    }else{pilot.x+=dx*travel;pilot.y+=dy*travel}
    pilot.x=clamp(pilot.x,32*unit,w-36*unit);pilot.y=clamp(pilot.y,54+19*unit,h-27*unit)
    pilot.tilt+=(clamp((pilot.y-oldY)/dt*.00075,-.3,.3)-pilot.tilt)*Math.min(1,dt*10)
    starIn-=dt;rockIn-=dt
    const lane=()=>rand(66+23*unit,h-29*unit)
    const open=(y,bad)=>objects.every(o=>o.bad===bad||w+32-o.x>83*unit||Math.abs(y-o.y)>79*unit)
    if(starIn<=0){
      const y=clamp(starY+rand(-.25,.25)*h,66+23*unit,h-29*unit)
      if(open(y,false)){
        objects.push({x:w+32,y,r:14*unit,bad:false,angle:0})
        starY=y;starIn=rand(.54,.85)
      }else starIn=.1
    }
    if(rockIn<=0){
      const y=lane()
      if(open(y,true)){
        objects.push({x:w+32,y,r:rand(16,25)*unit,bad:true,angle:rand(0,tau)})
        rockIn=rand(.83,1.16)-level*.46
      }else rockIn=.11
    }
    for(const p of sparks){p.x+=p.dx*dt;p.y+=p.dy*dt;p.life-=dt}
    sparks=sparks.filter(p=>p.life>0)
    for(const o of objects){
      o.x-=dt*speed;o.angle+=dt*(o.bad?1.2:4)
      const d=Math.hypot(o.x-pilot.x,o.y-pilot.y)
      if(o.bad&&shield>0)continue
      if(d<o.r+(o.bad?11:22)*unit){
        o.dead=true;emit(o)
        if(o.bad){lives--;shield=1.45;api.sound('fail')}
        else{
          score+=10;api.sound('good')
          if(score>best){best=score;api.score(score)}
        }
        refresh()
        if(!lives){setMode('over');break}
      }
    }
    objects=objects.filter(o=>!o.dead&&o.x>-40)
  }
  function frame(stamp){
    raf=0
    const elapsed=last===undefined?0:clamp((stamp-last)/1000,0,.05)
    last=stamp
    if(mode==='ready'||mode==='fly')now+=elapsed
    if(mode==='fly'&&elapsed&&w){
      const n=Math.ceil(elapsed*90)
      for(let i=0;i<n&&mode==='fly';i++)step(elapsed/n)
    }
    draw()
    if(!raf&&(mode==='fly'||(mode==='ready'&&!reduced)))raf=requestAnimationFrame(frame)
  }
  function act(){api.sound('tap');if(mode==='pause')setMode('fly');else start()}
  on(play,'click',act)
  on(again,'click',()=>{api.sound('tap');start()})
  on(pause,'click',()=>{api.sound('tap');setMode('pause')})
  function point(e){
    const box=canvas.getBoundingClientRect()
    target={x:(e.clientX-box.left)*w/box.width,y:(e.clientY-box.top)*h/box.height-(e.pointerType==='touch'?36:0)}
  }
  on(canvas,'pointerdown',e=>{
    if(mode!=='fly'||!e.isPrimary)return
    pointer=e.pointerId;canvas.setPointerCapture(pointer);point(e)
  })
  on(canvas,'pointermove',e=>{if(mode==='fly'&&(e.pointerId===pointer||e.pointerType==='mouse'))point(e)})
  on(canvas,'lostpointercapture',()=>{pointer=null})
  on(document,'keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return
    if(e.code==='Space'&&(mode==='fly'||mode==='pause')&&(!e.target.closest?.('button')||[pause,play].includes(e.target))){
      e.preventDefault()
      if(!e.repeat)setMode(mode==='fly'?'pause':'fly')
      return
    }
    if(mode==='fly'&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();target=null;keys.add(e.key)
    }
  })
  on(document,'keyup',e=>keys.delete(e.key))
  const autoPause=()=>{if(mode==='fly')setMode('pause')}
  on(document,'visibilitychange',()=>{if(document.hidden)autoPause()})
  on(window,'blur',autoPause)
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  if(!reduced)raf=requestAnimationFrame(frame)
  return ()=>{scope.abort();observer.disconnect();cancelAnimationFrame(raf);root.replaceChildren()}
}
