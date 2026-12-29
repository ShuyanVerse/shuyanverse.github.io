// 萤火森林. Each of the six insects has a distinct, keyboard-accessible perch.
export function mount(root, api) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const touch = matchMedia('(pointer:coarse)').matches
  const length = 25
  root.innerHTML = `
  <style>
    .sv-glow{position:relative;height:clamp(320px,61vh,470px);height:clamp(320px,61dvh,470px);overflow:hidden;border-radius:18px;background:#05242c;color:#fff;isolation:isolate;user-select:none;-webkit-user-select:none;touch-action:manipulation}
    .sv-glow [hidden]{display:none!important}
    .sv-glow canvas,.sv-glow .gl-field{position:absolute;width:100%;height:100%;inset:0}
    .sv-glow button{border:0;display:inline-flex;align-items:center;justify-content:center;padding:0;margin:0;cursor:pointer;font:inherit;color:inherit;background:none;line-height:1.3;touch-action:manipulation}
    .sv-glow button:focus-visible{outline:2px solid white;outline-offset:4px}
    .sv-glow .gl-insect{position:absolute;top:0;left:0;border-radius:50%;background:transparent;width:64px;height:62px;font-size:12px;color:#c6f1e3;line-height:1}
    .sv-glow .gl-insect span{position:absolute;top:95%;font-weight:600;display:block;border-radius:999px;padding:3px 6px;background:#011b23c4}
    .sv-glow .gl-insect[data-lit] span{color:#ffe790}
    .sv-glow .gl-hud{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;padding:8px 12px;align-items:center;gap:6px;background:linear-gradient(180deg,#011827dd,transparent);font-weight:700;font-variant-numeric:tabular-nums;font-size:15px;pointer-events:none}
    .sv-glow .gl-hud>div{background:#012532bc;border:1px solid #dfffff38;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:24px;height:36px;padding:0 12px}
    .sv-glow .gl-hud .gl-combo{font-size:14px;color:#ffe591;padding:0 8px;background:transparent;border:none;margin-left:auto;text-shadow:0 1px 6px #041e27}
    .sv-glow .gl-hud .gl-pause{background:#012532bc;border:1px solid #dfffff38;width:42px;height:42px;border-radius:50%;pointer-events:auto}
    .sv-glow .gl-panel{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;background:linear-gradient(transparent 34%,#011b26d9 78%);padding:0 12px clamp(25px,5vh,48px);text-align:center}
    .sv-glow .gl-panel.shade{background:#001723ad;backdrop-filter:blur(4px);justify-content:center;padding-bottom:0}
    .sv-glow .gl-title{color:#fffdf2;font-weight:800;line-height:1.35;font-size:clamp(19px,4.6vw,25px);text-shadow:0 1px 8px #0a2823}
    .sv-glow .gl-copy{font-size:clamp(12px,2.6vw,14px);line-height:1.6;color:#c7eddd;margin-bottom:12px}
    .sv-glow .gl-start{font-size:16px;font-weight:800;gap:9px;border-radius:30px;height:48px;padding:0 26px;color:#21332a;background:linear-gradient(#fff4a2,#ffcb51);box-shadow:0 3px #cf902a,0 6px 24px #f5c74c36}
    .sv-glow .gl-start:hover,.sv-glow .gl-pause:hover{filter:brightness(1.12)}
    .sv-glow .gl-start:active{transform:translateY(2px)}
    @media(max-height:510px){.sv-glow{height:clamp(238px,65dvh,320px)}.sv-glow .gl-panel{padding-bottom:16px;gap:4px}.sv-glow .gl-start{height:40px;font-size:14px}.sv-glow .gl-title{font-size:18px}.sv-glow .gl-copy{margin-bottom:5px;font-size:12px}.sv-glow .gl-insect span{top:86%}}
    @media(max-width:540px) and (orientation:portrait){.sv-glow{height:clamp(340px,61dvh,510px)}}
    @media(max-width:380px){.sv-glow .gl-hud{padding-inline:7px;gap:4px}.sv-glow .gl-hud>div{padding-inline:8px}.sv-glow .gl-hud .gl-combo{font-size:12px;padding:0}}
  </style>
  <div class="sv-glow" role="group" aria-label="萤火森林">
    <canvas aria-hidden="true"></canvas>
    <div class="gl-field" hidden>${Array.from({length:6},(_,i)=>`<button class="gl-insect" type="button" aria-label="${i+1} 号萤火虫">${touch?'':'<span>'+(i+1)+'</span>'}</button>`).join('')}</div>
    <div class="gl-hud" hidden>
      <div><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 0Q11 9 20 10Q11 11 10 20Q9 11 0 10Q9 9 10 0" fill="#ffe47e"/></svg><b>0</b></div>
      <div class="gl-combo"></div>
      <div><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" width="17" height="17" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 5V10L13 12"/></svg><span>25 秒</span></div>
      <button type="button" class="gl-pause" aria-label="暂停" title="暂停"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="4" height="14" rx="1"/><rect x="10" y="1" width="4" height="14" rx="1"/></svg></button>
    </div>
    <div class="gl-panel">
      <div class="gl-title" aria-live="polite">轻点发光的萤火虫</div>
      <div class="gl-copy">25 秒内连续命中，最高 5 倍得分${touch?'':'<br>点击或按数字键 1–6，点错会中断连击'}</div>
      <button type="button" class="gl-start"><svg width="17" height="17" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M4 3Q4 1 6 2L16 8Q18 9 16 10L6 16Q4 17 4 15Z"/></svg><span>开始收集</span></button>
    </div>
  </div>`

  const q = s => root.querySelector(s)
  const canvas=q('.sv-glow canvas'), ctx=canvas.getContext('2d')
  const scenery=document.createElement('canvas'), backdrop=scenery.getContext('2d')
  const panel=q('.gl-panel'), start=q('.gl-start'), hud=q('.gl-hud'), field=q('.gl-field')
  const pause=q('.gl-pause'), label=q('.gl-hud span'), pts=q('.gl-hud b'), counter=q('.gl-combo')
  const bugs=Array.from(field.querySelectorAll('button'),(button,i)=>({button,i,lit:false,x:0,y:0,change:0}))
  const abort=new AbortController()
  const on=(el,k,f)=>el.addEventListener(k,f,{signal:abort.signal})
  const tau=2*Math.PI
  const rand=(a,b)=>a+Math.random()*(b-a)
  const dust=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),z:rand(.4,1.6)}))
  let w=0,h=0,raf,lastTime,clock=0,mode='ready',elapsed=0,chain=0,total=0,hits=0,best=api.best||0
  let lastHit=-10,fx=[]
  function oval(c,x,y,a,b,angle,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,angle,0,tau);c.fill()
  }
  function halo(c,x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
    oval(c,x,y,r,r,0,g)
  }
  function buildScenery(){
    const c=backdrop
    // Stable forest silhouettes on resize.
    let seed=61
    const roll=()=>((seed=seed*16807%2147483647)/2147483647)
    const sky=c.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,'#08233e');sky.addColorStop(.48,'#17645e');sky.addColorStop(.7,'#5ebd92');sky.addColorStop(1,'#032438')
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    halo(c,w*.67,h*.25,h*.58,'#a4fcce80')
    const moon=Math.min(w,h)*.052
    halo(c,.68*w,h*.19,moon*3.5,'#fff7c65c')
    oval(c,w*.68,h*.19,moon,moon,0,'#f2f8ce')
    for(let i=0;i<60;i++)oval(c,w*roll(),h*roll()*.55,.8,.8,0,'#e0ffd4a8')
    for(let j=0;j<3;j++){
      const end=h*(.59+j*.095)
      const col=['#134c53b0','#104044d4','#093435'][j]
      for(let i=0;i<19;i++){
        const x=(i+roll())/18*w, edge=Math.abs(x/w-.54)*1.9
        const ht=(.07+roll()*.15+edge*(.14+roll()*.38))*h
        c.fillStyle=col
        c.beginPath();c.moveTo(x,end-ht)
        for(let k=0;k<5;k++){
          c.lineTo(x-ht*(.08+.02*k),end-ht*(.73-k*.18))
          c.lineTo(x-ht*(.035+.02*k),end-ht*(.77-k*.18))
        }
        c.lineTo(x+ht*.16,end)
        for(let k=4;k>=0;k--){
          c.lineTo(x+ht*(.035+.02*k),end-ht*(.77-k*.18))
          c.lineTo(x+ht*(.08+.02*k),end-ht*(.73-k*.18))
        }
        c.closePath();c.fill()
      }
      c.fillStyle=col;c.fillRect(0,end,w,h-end)
    }
    const water=c.createLinearGradient(0,h*.73,0,h)
    water.addColorStop(0,'#40877b');water.addColorStop(1,'#083744')
    c.fillStyle=water;c.fillRect(0,h*.74,w,h*.26)
    for(let i=0;i<46;i++){
      const x=(.25+roll()*.55)*w,y=(.74+roll()*.24)*h
      oval(c,x,y,3+roll()*16,.7,0,'#c6ffca50')
    }
    for(let side=0;side<2;side++){
      c.save()
      if(side){c.translate(w,0);c.scale(-1,1)}
      for(let i=0;i<3;i++){
        const x=w*(i*.075-.04)
        c.fillStyle=['#011d24','#062e30','#0a3a3c'][i]
        c.beginPath();c.moveTo(x-w*.1,-5)
        c.quadraticCurveTo(x+w*.055,h*.38,x-w*.025,h*.81)
        c.lineTo(x+w*.07,h*.83);c.quadraticCurveTo(x+w*.015,h*.45,x+w*.015,-5);c.fill()
      }
      for(let i=0;i<28;i++){
        const x=roll()*.44*w,y=(.6-x/w)*roll()*.74*h
        oval(c,x,y-h*.06,w*.08,h*.085,.18,'#05262b')
        oval(c,x,y-h*.082,w*.08,h*.085,.18,'#073534')
      }
      oval(c,.07*w,.92*h,w*.39,.156*h,.06,'#03242b')
      for(let i=0;i<115;i++){
        const x=roll()*w*.45,y=(.81+roll()*.24+x/w*.18)*h
        const size=(.014+roll()*.044)*h
        oval(c,x,y,size*.25,size,(roll()-.55)*1.95,['#0b4c45','#042c32','#166150','#021b24'][i%4])
      }
      c.restore()
    }
    halo(c,w*.5,h*.58,h*.44,'#8cde9840')
  }
  function drawBug(x,y,k,lit,t){
    ctx.save();ctx.translate(x,y);ctx.scale(k,k)
    if(lit){
      halo(ctx,0,5,52,'#ffe247b5')
      halo(ctx,0,5,30,'#fff482ee')
      ctx.strokeStyle='#fff0a276';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(0,1,26+2*Math.sin(t*3),0,tau);ctx.stroke()
    }else ctx.globalAlpha=.75
    for(const d of [-1,1]){
      const a=.78+Math.sin(t*12)*.15
      oval(ctx,d*12,-3,6,12,d*a,lit?'#dcffded9':'#76b0a799')
      oval(ctx,d*11,2,4,8,d*1.35,lit?'#ccf7bdaa':'#6ab8bb86')
    }
    oval(ctx,0,6,9.5,11,0,lit?'#ffbf37':'#12323a')
    oval(ctx,0,6,8,9,0,lit?'#fff9a2':'#377372')
    oval(ctx,-2,5,4,5,0,lit?'#fffef0':'#498481')
    oval(ctx,0,-6,10,9,0,lit?'#304133':'#193b46')
    for(const d of [-1,1]){
      ctx.strokeStyle=lit?'#243722':'#509591';ctx.lineWidth=1.3
      ctx.beginPath();ctx.moveTo(d*4,-12);ctx.quadraticCurveTo(d*5,-18,d*9,-18);ctx.stroke()
      oval(ctx,d*9,-18,1.7,1.7,0,lit?'#ffde76':'#488c86')
      if(lit)oval(ctx,d*4,-7,1.55,2.2,0,'#fffec5')
      else oval(ctx,d*4,-6,2,.65,0,'#a4d9c6')
      if(lit)oval(ctx,d*7,-4,2,1.2,0,'#ffa492')
    }
    ctx.restore()
  }
  function draw(){
    if(!w)return
    const t=reduced?0:clock
    ctx.drawImage(scenery,0,0,w,h)
    for(const f of dust){
      const x=w*f.x+Math.sin(t*.75+f.y*8)*6,y=h*f.y+Math.cos(t*.8+f.x*13)*9
      ctx.globalAlpha=.55+.38*Math.cos(t*1.8+f.y*21)
      halo(ctx,x,y,f.z*5,'#dfff7980');oval(ctx,x,y,f.z,f.z,0,'#ffff99')
    }
    ctx.globalAlpha=1
    if(mode==='ready'){
      drawBug(w*.5,h*.26+Math.sin(t*1.6)*4,Math.min(w/162,h/185),true,t)
      return
    }
    const columns=w>h*.98?3:2, rows=6/columns
    const size=Math.min(1.23,w/(columns*94),(h-52)/(rows*96))
    for(const b of bugs){
      const x=(b.i%columns+.5)*w/columns,y=52+(Math.floor(b.i/columns)+.5)*(h-58)/rows
      b.x=x+Math.sin(t*.92+b.i*4)*Math.min(18,w/columns*.1)
      b.y=y+Math.cos(t*.89+b.i*2)*Math.min(9,(h-58)/rows*.08)-4
      b.button.style.transform='translate('+(b.x-32)+'px,'+(b.y-31)+'px)'
      drawBug(b.x,b.y,size,b.lit,t+b.i)
    }
    for(const p of fx){
      const age=elapsed-p.born
      ctx.globalAlpha=Math.min(1,(.65-age)*3)
      ctx.fillStyle=p.text? '#fffcca':'#ffe377'
      if(p.text){
        ctx.font='800 19px sans-serif';ctx.textAlign='center'
        ctx.fillText(p.text,p.x,p.y-(reduced?0:age*42))
      }else oval(ctx,p.x+p.vx*age,p.y+p.vy*age+45*age*age,2,2,0,'#fff5a0')
    }
    ctx.globalAlpha=1
  }
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight
    if(!w||!h)return
    const scale=Math.min(2.5,window.devicePixelRatio||1)
    for(const c of [canvas,scenery]){
      c.width=Math.round(w*scale);c.height=Math.round(h*scale)
      c.getContext('2d').setTransform(scale,0,0,scale,0,0)
    }
    buildScenery();draw()
  }
  function light(b,state){
    b.lit=state;b.change=elapsed+(state?rand(1.2,2.15)-elapsed*.017:.18)
    b.button.toggleAttribute('data-lit',state)
    b.button.setAttribute('aria-label',(b.i+1)+' 号萤火虫，'+(state?'发光中':'休息中'))
  }
  function refill(){
    const pool=bugs.filter(b=>!b.lit&&elapsed>=b.change)
    let count=bugs.filter(b=>b.lit).length
    while(pool.length&&count<2){
      light(pool.splice(Math.floor(Math.random()*pool.length),1)[0],true);count++
    }
  }
  function show(){
    const time=Math.max(0,Math.ceil(length-elapsed))
    if(label.textContent!==time+' 秒')label.textContent=time+' 秒'
    label.style.color=time<=5?'#ffbd8d':'inherit'
    const mult=chain>1?'连击 ×'+chain:''
    if(counter.textContent!==mult)counter.textContent=mult
    if(pts.textContent!==String(total))pts.textContent=total
  }
  function collect(b){
    if(mode!=='active')return
    if(!b?.lit){
      chain=0;api.sound('fail');show();return
    }
    light(b,false)
    chain=Math.min(5,elapsed-lastHit<=1.6?chain+1:1);lastHit=elapsed
    const reward=10*chain
    total+=reward;hits++
    if(total>best){best=total;api.score(best)}
    api.sound('good')
    fx.push({x:b.x,y:b.y-12,born:elapsed,text:'+'+reward})
    if(!reduced)for(let i=0;i<10;i++){
      const a=i*tau/10,v=rand(42,98)
      fx.push({x:b.x,y:b.y,born:elapsed,vx:Math.cos(a)*v,vy:Math.sin(a)*v})
    }
    refill();show();draw()
  }
  function setMode(m){
    mode=m;lastTime=undefined
    const go=mode==='active'
    panel.hidden=go;field.hidden=!go;hud.hidden=!go
    panel.classList.add('shade')
    if(!go){
      q('.gl-title').textContent=mode==='pause'?'收集暂停':'收集了 '+hits+' 只萤火虫'
      q('.gl-copy').textContent='本轮 '+total+' 分 · '+(mode==='pause'?'剩余 '+Math.ceil(length-elapsed)+' 秒':'最佳成绩 '+best+' 分')
      q('.gl-start span').textContent=mode==='pause'?'继续收集':'再玩一局'
      start.focus({preventScroll:true})
    }else pause.focus({preventScroll:true})
    if(!raf)raf=requestAnimationFrame(frame)
  }
  function play(){
    api.sound('tap')
    if(mode!=='pause'){
      elapsed=total=hits=chain=0;lastHit=-10;fx=[]
      for(const b of bugs){light(b,false);b.change=0}
      refill();show()
    }
    setMode('active');draw()
  }
  function freeze(){if(mode==='active')setMode('pause')}
  function frame(time){
    raf=0
    const dt=lastTime===undefined?0:Math.max(0,(time-lastTime)/1000)
    lastTime=time
    if(mode==='active'||mode==='ready')clock+=dt
    if(mode==='active'){
      elapsed+=dt
      if(elapsed>=length){api.sound('win');setMode('end')}
      else{
        if(elapsed-lastHit>1.6)chain=0
        for(const b of bugs)if(b.lit&&elapsed>b.change)light(b,false)
        refill();show()
        fx=fx.filter(p=>elapsed-p.born<.65)
      }
    }
    draw()
    if(!raf&&(mode==='active'||(mode==='ready'&&!reduced)))raf=requestAnimationFrame(frame)
  }
  for(const b of bugs)on(b.button,'click',()=>collect(b))
  on(field,'click',e=>{if(e.target===field)collect(null)})
  on(start,'click',play);on(pause,'click',freeze)
  on(document,'keydown',e=>{
    if(mode!=='active'||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.defaultPrevented)return
    if(/^[1-6]$/.test(e.key)){e.preventDefault();collect(bugs[Number(e.key)-1])}
  })
  on(window,'blur',freeze)
  on(document,'visibilitychange',()=>{if(document.hidden)freeze()})
  const observer=new ResizeObserver(resize);observer.observe(canvas)
  resize()
  if(!reduced)raf=requestAnimationFrame(frame)
  return ()=>{abort.abort();observer.disconnect();cancelAnimationFrame(raf);root.replaceChildren()}
}
