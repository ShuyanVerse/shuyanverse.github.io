/* 《洪武》战场笔触、粒子和拟音。场景使用世界坐标，时间单位为秒。 */
(function (root) {
  'use strict';
  const TAU = 2 * Math.PI;
  const { sin, cos, abs, min, max, sqrt, exp, pow } = Math;
  const clamp = t => t < 0 ? 0 : t > 1 ? 1 : t;
  const ease = t => 1 - (1-t)*(1-t);
  const dark = '#291a15', ivory = '#fff8d4', gold = '#ffe38a';
  const palette = {
    slash: [0.25, '#ffbc51'], spin: [0.57, '#ffb43b'], dash: [0.33, '#99ecd5'],
    hit: [0.18, '#ffc257'], crit: [0.32, '#ff7142'], arrowhit: [0.15, '#fff3bc'],
    level: [1.15, '#ffcd4c'], heal: [0.85, '#66efb8'],
    burst: [0.68, '#fb6538'], death: [0.74, '#ce6740'], wheel: [0.31, '#ff6932'],
    lantern: [0.42, '#ff6a2c'], tide: [0.48, '#6ee6ff']
  };
  const effects = [], motes = [];
  const cap = { hit:24, arrowhit:15, slash:16, spin:6, crit:11, dash:8, death:20,
                level:6, heal:12, burst:6, wheel:2, lantern:2, tide:2 };
  const live = Object.create(null);
  let seq=0;
  // All variation is local to the effect. Pausing or repainting cannot change it.
  function randomSource(seed) {
    let a = seed | 0;
    return () => ((a = (Math.imul(1664525, a) + 1013904223) | 0) >>> 0) / 4294967296;
  }
  function emit(type, x, y, direction=1, color, radius, inner=0) {
    const spec = Object.hasOwn(palette, type) ? palette[type] : null;
    if (!spec || !Number.isFinite(x) || !Number.isFinite(y)) return;
    if((type==='lantern'||type==='tide')&&
       !(Number.isFinite(radius)&&Number.isFinite(inner)&&radius>inner&&inner>=0&&
         (type==='tide'||inner>0)))return;
    const c = (typeof color === 'string' && /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(color)) ? color : spec[1];
    const d = direction < 0 ? -1 : 1;
    const rnd = randomSource(++seq*719317);
    if (live[type] >= cap[type]) {
      const oldest=effects.findIndex(e=>e.type===type);
      if (oldest>=0) effects.splice(oldest,1);
    } else live[type] = (live[type]||0)+1;
    const e = {type, x, y, d, c, age:0, duration:spec[0], seed:rnd()*TAU};
    if(type==='spin')e.radius=radius||176;
    if(type==='wheel'||type==='lantern'||type==='tide'){e.radius=radius;e.inner=inner}
    if(type==='tide'&&!inner)e.duration=.35;
    effects.push(e);
    // Emit precomputed ballistic paths. Ink flecks, sparks, leaves and dust use
    // the same simulation but have distinct silhouettes and end-of-life curves.
    function mote(kind, tint, px, py, vx, vy, g, radius, life, wait=0) {
      motes.push({kind, c:tint, x:x+d*px, y:y+py, vx:d*vx, vy, g, radius, life, age:-wait, phase:rnd()*TAU});
    }
    let n;
    switch (type) {
      case 'hit': case 'arrowhit': case 'crit':
        n = type==='crit'?21:type==='hit'?9:5;
        for (let i=0; i<n; i++) {
          const a = i%3 ? (rnd()-0.56)*2.8 : rnd()*TAU, v = (115+300*rnd())*(n===21?1.4:n===5?0.65:1);
          mote('spark',i%3?c:ivory,0,0,cos(a)*v,sin(a)*v-39,550,0.6+rnd()*(n>10?2.0:1.2),0.105+rnd()*(n>10?0.28:0.17));
        }
        break;
      case 'slash': case 'spin':
        n=type==='slash'?10:32;
        for (let i=0;i<n;i++) {
          const a=n===10?(rnd()-0.5)*1.95:rnd()*TAU,r=n===10?96:144;
          mote('spark',i%2?c:gold,cos(a)*r,sin(a)*r*0.49-29,cos(a)*112-sin(a)*125,sin(a)*103+cos(a)*77-75,
            283,0.72+rnd(),0.12+rnd()*0.2,(n===10?0.055:0.23)*rnd());
        }
        break;
      case 'burst':
        for (let i=0;i<38;i++) {
          const a=rnd()*TAU, r=18+rnd()*91, v=35+rnd()*150;
          mote(i%3?'stone':'spark',i%3?dark:c,cos(a)*r,sin(a)*r*0.61,cos(a)*v,
            sin(a)*v*0.55-98-rnd()*213,1000,0.9+rnd()*3.8,0.25+rnd()*0.25,r*0.001);
        }
        break;
      case 'dash':
        for(let i=0;i<15;i++)
          mote(i%3?'dust':'spark',i%3?'#ecce98':c,rnd()*21-10,-rnd()*13,-46-rnd()*197,-rnd()*80-15,102,2+rnd()*4,0.23+rnd()*0.21);
        break;
      case 'death':
        for (let i=0;i<18;i++)
          mote(i%4?'ink':'ember',i%4?'#2c2423':c,rnd()*32-16,-2-rnd()*43,rnd()*79-22,-27-rnd()*79,-4,
            1.5+rnd()*4.8,0.34+rnd()*0.45,rnd()*0.11);
        break;
      case 'level': case 'heal':
        n=type==='level'?32:19;
        for (let i=0;i<n;i++) {
          const a=rnd()*TAU, r=18+rnd()*23;
          mote(i%4?'ember':'glint',i%3?c:ivory,cos(a)*r,sin(a)*r*0.46-4,
            cos(a)*10,-75-rnd()*118,-38,0.75+rnd()*1.8,0.35+rnd()*0.39,rnd()*0.41);
        }
        break;
    }
    if (motes.length>630) motes.splice(0,motes.length-630);
  }
  function oval(g,x,y,rx,ry,c,a,w=0) {
    if(a<=0 || rx<=0 || ry<=0) return;
    g.globalAlpha = clamp(a);
    g.beginPath(); g.ellipse(x,y,rx,ry,0,0,TAU);
    if(w>0) {g.lineWidth=w;g.strokeStyle=c;g.stroke();}
    else {g.fillStyle=c;g.fill();}
  }
  function flare(g,x,y,w,h,c,a) {
    if(a<=0.008 || w<0.3 || h<0.3) return;
    g.save();g.translate(x,y);g.scale(w,h);
    const light=g.createRadialGradient(0,0,0,0,0,1);
    light.addColorStop(0,ivory);light.addColorStop(0.26,c);light.addColorStop(1,'rgba(0,0,0,0)');
    g.globalCompositeOperation='lighter';g.globalAlpha=clamp(a);
    g.fillStyle=light;g.fillRect(-1,-1,2,2);
    g.restore();
  }
  // Tapered dry-brush stroke with asymmetric leading edge and bristle gaps.
  function arc(g,rx,ry,start,sweep,width,c,a,seed,rough=0) {
    if (a<0.013 || width<0.13) return;
    const n=max(8,Math.ceil(abs(sweep)*9));
    g.globalAlpha=clamp(a);g.fillStyle=c;g.beginPath();
    for (let side=1;side>=-1;side-=2) {
      for (let i=0;i<=n;i++) {
        const k=side===1?i:n-i, u=k/n, q=start+u*sweep;
        const profile=sin(Math.PI*u)*(0.4+u);
        const jitter=rough*(sin(4.13*k+seed)*0.58+cos(7.1*k+2.7*seed)*0.42);
        const bias=width*profile*(side*0.5+jitter);
        const x=(rx+bias)*cos(q),y=(ry+bias)*sin(q);
        if(side===1 && !i)g.moveTo(x,y);else g.lineTo(x,y);
      }
    }
    g.closePath();g.fill();
  }
  function star(g,x,y,w,h,c,a) {
    if(a<0.015 || w<0.2 || h<0.2)return;
    g.globalAlpha=clamp(a);g.fillStyle=c;
    g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x,y,x,y-h);
    g.quadraticCurveTo(x,y,x+w,y);g.quadraticCurveTo(x,y,x,y+h);
    g.quadraticCurveTo(x,y,x-w,y);g.closePath();g.fill();
  }
  function blade(g,e,t) {
    const spin=e.type==='spin', f=1-t, fade=clamp(f*2.1);
    const k=spin?0.54:0.41;
    const r=spin?95+ease(clamp(t*2.04))*(e.radius-95):76+ease(clamp(t*2.8))*40;
    const end=spin?e.seed+6.8*ease(t):-0.53+2.15*ease(clamp(t*1.68));
    const sweep=spin?3.18-1.17*t:1.03+1.3*sin(t*Math.PI);
    const w=(spin?23:17)*(0.47+0.53*sin(t*Math.PI))*fade;
    g.translate(0,spin?-24:-36);g.rotate(spin?0.025:-0.19);
    if (spin) {
      oval(g,0,24,r*0.92,r*0.49,e.c,0.24*f,2.5);
      oval(g,0,24,r,r*0.55,ivory,0.26*f,1);
      oval(g,0,24,e.radius,e.radius/1.15,ivory,0.72*f,2.4);
    }
    for (let i=0;i<(spin?2:1);i++) {
      const q=end+i*Math.PI, s=q-sweep;
      arc(g,r-7,r*k-3,s-.22,sweep,w*1.42,dark,0.47*fade,e.seed,0.31);
      arc(g,r,r*k,s,sweep,w*1.07,e.c,0.96*fade,e.seed,0.21);
      arc(g,r+2,r*k+2,s+0.08,sweep-0.025,w*0.39,ivory,fade,e.seed,0.10);
      arc(g,r+8,r*k+7,s+0.13,sweep*0.94,w*0.10,gold,0.93*fade,e.seed);
      for(let n=0;n<4;n++) {
        const offset=n*6-23;
        arc(g,r+offset,r*k+offset*0.6,s-(n%2?0.23:0.06),sweep*(0.43+n*0.08),1.5+f*1.5,n%2?e.c:ivory,0.63*fade,e.seed+n,0.35);
      }
      const x=cos(q-0.19)*r, y=sin(q-0.19)*r*k;
      flare(g,x,y,29,21,e.c,0.86*fade);
      star(g,x,y,17,9,ivory,0.9*fade);
    }
  }
  function impact(g,e,t) {
    const f=1-t, crit=e.type==='crit', r=crit?70:e.type==='hit'?37:24;
    const len=r*(0.4+0.74*ease(t)), alpha=clamp(f*1.7);
    if (crit) {
      arc(g,len,len*0.85,e.seed+3*t,TAU-0.06,10*f,e.c,f,e.seed,0.6);
      oval(g,0,0,len*0.7,len*0.61,ivory,f*f,2.0);
    }
    g.rotate(-0.7+0.2*sin(e.seed));
    for(let i=0;i<6;i++) {
      g.rotate(1.047+0.1*sin(e.seed+i));
      const h=len*(0.41+0.43*abs(sin(e.seed*3+i*22.13)));
      g.globalAlpha=alpha;g.fillStyle=i%3?e.c:ivory;
      g.beginPath();g.moveTo(0,0);g.lineTo(h,0);
      g.lineTo(h*0.29,(crit?9:4)*f);g.closePath();g.fill();
    }
    flare(g,0,0,r*0.84,r*0.64,e.c,f*0.9);
    star(g,0,0,len*0.95,len*0.63,ivory,alpha);
  }
  function dash(g,e,t) {
    const len=96+85*ease(t),f=1-t;
    for(let j=0;j<10;j++){
      const y=-5-6*j+3*sin(e.seed+j*3);
      const x=-(11+0.23*len*abs(cos(e.seed+j)))+t*(80+j*3);
      const w=len*(0.48+0.49*abs(sin(e.seed+j*0.89)));
      g.globalAlpha=f*(j%3?0.83:0.43);g.fillStyle=j%3===1?e.c:(j%3===2?ivory:dark);
      g.beginPath();g.moveTo(x+53,y);g.quadraticCurveTo(x,y+5,x-w,y-3);
      g.lineTo(x-w*0.14,y-4*f);g.closePath();g.fill();
    }
    arc(g,52+65*t,10+10*t,2.4,3.4,6*f,e.c,0.9*f,e.seed,0.37);
  }
  function rise(g,e,t) {
    const level=e.type==='level', f=1-t, width=level?70:52;
    const r=width*(0.43+0.54*ease(clamp(t*2.4)));
    const strength = clamp(t*7+0.23)*clamp(2.2*f);
    flare(g,0,-24,r*1.2,r,e.c,strength*0.29);
    oval(g,0,0,r,r*0.44,e.c,strength*0.9,1.4);
    oval(g,0,0,r*0.87,r*0.38,e.c,strength*0.5,0.9);
    for(let k=0;k<2;k++) {
      const start=e.seed+Math.PI*k+5*t;
      arc(g,r+4,r*0.48,start,2.65,7*f+2,e.c,0.84*strength,e.seed+k);
      arc(g,r+5,r*0.49,start+0.17,2.61,3*f,ivory,strength,e.seed);
      arc(g,r*0.75,r*0.31,-start,2.4,3,e.c,0.71*strength,e.seed);
    }
    const height=(level?166:112)*ease(clamp(2.2*t+.09));
    const grad=g.createLinearGradient(0,0,0,-height);
    grad.addColorStop(0,e.c);grad.addColorStop(.42,e.c);grad.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=grad;g.globalCompositeOperation='lighter';
    for(let i=0;i<10;i++) {
      const x=r*0.78*cos(e.seed+2.1*i+t*0.75), y=-height*(0.53+0.43*abs(sin(e.seed+i*1.13)));
      g.globalAlpha=strength*(i%3?0.26:0.09);
      g.beginPath();g.moveTo(x,0);g.lineTo(x+(i%3?3:16),0);g.lineTo(x*1.14,y);g.closePath();g.fill();
    }
    if(level) {
      const y=-64-36*ease(t);star(g,0,y,47*f,30*f,ivory,strength);
      flare(g,0,y,46,15,e.c,0.55*strength);
    }
  }
  // A double chevron distinguishes a standing order from a personal lock.
  function focus(g,target,clock,compact) {
    const t=clock%1, color='#72ffe6';
    g.save();g.translate(target.x,target.y);g.lineJoin='round';
    const a=1,r=(target.fixed?78:target.boss?53:39)+3*sin(t*TAU);
    const q=0.5*TAU*t;
    oval(g,0,0,r,r*0.52,dark,0.46*a);
    oval(g,0,0,r,r*0.52,color,0.86*a,2);
    oval(g,0,0,r-6,(r-6)*0.52,color,a*0.51,1);
    g.save();g.scale(1,0.52);g.rotate(q);
    for(let i=0;i<4;i++) {
      g.rotate(TAU/4);
      g.fillStyle=color;g.globalAlpha=a;g.beginPath();g.moveTo(r-11,0);g.lineTo(r+6,-4);
      g.lineTo(r+2,0);g.lineTo(r+6,4);g.closePath();g.fill();
      arc(g,r+5,r+5,0.12,1.28,3,ivory,0.7*a,0);
    }
    g.restore();
    const y=-(target.fixed?38:target.boss?75:68)-3*sin(t*TAU);
    g.translate(0,y);
    const k=compact?1.45:1;
    g.scale(k,k);
    flare(g,0,-6,23,27,color,a*0.43);
    g.globalAlpha=a;g.strokeStyle=dark;g.lineWidth=2.6;
    for(const dy of [-11,0]){
      g.fillStyle=dy?ivory:color;
      g.beginPath();g.moveTo(0,dy);g.lineTo(-13,dy-10);g.lineTo(-13,dy-18);
      g.lineTo(0,dy-10);g.lineTo(13,dy-18);g.lineTo(13,dy-10);
      g.closePath();g.stroke();g.fill()
    }
    g.restore();
  }
  function burst(g,e,t) {
    const f=1-t,r=21+107*ease(clamp(t*2.18));
    // A network of fissures growing from one static, seeded pattern.
    g.save();g.scale(1,0.64);
    for(let j=0;j<2;j++) {
      g.beginPath();g.lineWidth=(j?1.8:5.5)*sqrt(f);
      g.strokeStyle=j?e.c:'#25160f';g.globalAlpha=clamp(f*1.32);
      for(let i=0;i<12;i++){
        const a=e.seed+i*TAU/12, length=r*(0.72+0.26*sin(e.seed+i*2.632));
        g.moveTo(cos(a)*18,sin(a)*18);
        for(let k=1;k<=4;k++){
          const q=a+0.19*sin(i*19+e.seed+k*3.25);
          g.lineTo(cos(q)*length*k/4,sin(q)*length*k/4);
        }
      }
      g.stroke();
    }
    const phi=e.seed+0.48*t;
    for(let k=0;k<4;k++) {
      const start=phi+k*TAU/4;
      arc(g,r-2,r-2,start,1.7,31*f+3,dark,0.74*f,e.seed,0.85);
      arc(g,r,r,start,1.65,24*f,e.c,0.85*f,e.seed,0.59);
      arc(g,r+4,r+4,start+0.11,1.46,6*f,ivory,f,e.seed);
    }
    g.restore();
    flare(g,0,-6,r*1.17,r*0.65,e.c,0.82*f*f);
    oval(g,0,0,r+12*t,(r+12*t)*0.64,gold,0.78*f,2.4*f);
  }
  function death(g,e,t) {
    const r=(0.4+ease(t))*24;
    oval(g,0,0,r,r*0.28,dark,0.44*(1-t));
    arc(g,r,0.41*r,e.seed+t,4.68,(1-t)*9,dark,0.83*(1-t),e.seed,1.25);
  }
  // The first slash sweeps only the annulus. Keep the centre clear for
  // the second warning and its escape arrow while the outer edge fades.
  function wheel(g,e,t) {
    const f=1-t, band=e.radius-e.inner, k=e.inner?ease(t):1-ease(t);
    const r=e.inner+band*(.18+.66*k), w=band*.17*f;
    g.scale(1,1/1.15);
    oval(g,0,0,e.radius,e.radius,gold,.74*f,3);
    for(let j=0;j<4;j++){
      const a=e.seed+j*TAU/4+(e.inner?1:-1)*ease(t)*2.4;
      arc(g,r,r,a,1.72,w*1.4,dark,.66*f,e.seed,.32);
      arc(g,r,r,a,1.64,w,e.c,f,e.seed,.24);
      arc(g,r+3,r+3,a+.24,1.32,w*.32,ivory,f,e.seed,.13);
      const u=a+1.45;
      flare(g,cos(u)*r,sin(u)*r,17,11,e.c,.94*f)
    }
  }
  // The entire band ignites on contact. The outward ripple is the afterglow,
  // not a travelling hit. Clip even the sparks to the original footprint.
  function lantern(g,e,t) {
    const lo=e.inner,hi=e.radius,band=hi-lo,f=1-t,k=ease(t);
    g.lineJoin='round';g.lineCap='round';
    g.scale(1,1/1.15);
    g.beginPath();g.arc(0,0,hi,0,TAU);g.moveTo(lo,0);g.arc(0,0,lo,0,TAU);
    g.clip('evenodd');
    const glow=g.createRadialGradient(0,0,lo,0,0,hi);
    glow.addColorStop(0,'#ffdd8a');glow.addColorStop(.09,e.c);
    glow.addColorStop(.45,'#b22e16');glow.addColorStop(.94,e.c);glow.addColorStop(1,gold);
    g.fillStyle=glow;g.globalAlpha=.63*f*f;g.fillRect(-hi,-hi,2*hi,2*hi);
    for(const r of [lo+2,hi-2])oval(g,0,0,r,r,gold,f,4);
    const wave=lo+band*(.12+.85*k);
    oval(g,0,0,wave,wave,e.c,.54*f,band*.18*f);
    oval(g,0,0,wave,wave,ivory,.84*f,3);
    for(let i=0;i<5;i++){
      const start=e.seed+i*TAU/5+k*1.7;
      arc(g,wave,wave,start,1.05,18*f,gold,.8*f,e.seed+i,.46);
      arc(g,wave+8,wave+8,start+.31,.68,4*f,ivory,.94*f,e.seed,.24)
    }
    // Two offset wreaths of windblown flames with separate golden wicks.
    const halo=g.createRadialGradient(0,-7,2,0,-7,38);
    halo.addColorStop(0,'#ffd870');halo.addColorStop(.42,'#ff651f85');halo.addColorStop(1,'#ff401500');
    for(let i=0;i<32;i++){
      const a=e.seed+i*TAU/32+.15*k,phase=5.32*i+e.seed;
      const r=lo+band*((i%2?.66:.23)+.09*sin(phase)+.16*k);
      const x=cos(a)*r,y=sin(a)*r-8*k;
      const h=(38+9*sin(phase+13*t)+10*sin(phase*2))*sqrt(f);
      const bend=10*sin(phase+9*t)+6*k,w=6+5*f;
      arc(g,r,r,a-.2,.22,w*.76,e.c,.9*f,phase,.32);
      g.save();g.translate(x,y);
      g.fillStyle=halo;g.globalAlpha=f;g.fillRect(-38,-45,76,76);
      oval(g,0,0,w*1.55,4,gold,.72*f);
      g.globalAlpha=clamp(f*1.7);g.fillStyle=e.c;
      g.beginPath();g.moveTo(0,2);
      g.bezierCurveTo(-2*w,-h*.12,bend,-h*.56,bend-w*.5,-h);
      g.bezierCurveTo(bend+2*w,-h*.43,-w*.4,-h*.46,w,-h*.37);
      g.quadraticCurveTo(w*1.4,-h*.04,0,2);g.fill();
      g.fillStyle=gold;g.beginPath();g.moveTo(0,1);
      g.quadraticCurveTo(-w,-h*.19,bend*.53,-h*.63);
      g.quadraticCurveTo(w,-h*.14,0,1);g.fill();
      oval(g,0,-h*.11,3,4,ivory,f);
      star(g,bend+sin(phase)*7,-h-3-29*k,3*f,6*f,ivory,f);
      oval(g,-bend,-h*.65-34*k,2*f,3*f,gold,f);
      g.restore()
    }
  }
  // The two impacts share a shoreline. Their spray and brush strokes are
  // clipped to the same world-space ellipse used for that particular hit.
  function tide(g,e,t) {
    const hi=e.radius,lo=e.inner,band=hi-lo,k=ease(t),f=1-t;
    const ink='#092940',foam='#f0fdff',fade=clamp(f*1.55);
    g.lineJoin='round';g.lineCap='round';g.scale(1,1/1.15);
    g.beginPath();g.arc(0,0,hi,0,TAU);
    if(lo){g.moveTo(lo,0);g.arc(0,0,lo,0,TAU)}
    g.clip('evenodd');
    const wash=g.createRadialGradient(0,0,lo,0,0,hi);
    wash.addColorStop(0,lo?ivory:gold);wash.addColorStop(.1,lo?e.c:ivory);
    wash.addColorStop(.42,ink);wash.addColorStop(.72,'#147199');
    wash.addColorStop(.94,'#3396b9');wash.addColorStop(1,foam);
    g.globalAlpha=.78*f*f;g.fillStyle=wash;g.fillRect(-hi,-hi,2*hi,2*hi);
    oval(g,0,0,hi-2,hi-2,lo?ivory:gold,fade,4);
    if(lo)oval(g,0,0,lo+2,lo+2,gold,fade,4);
    // A heavy downward strike scatters gold slivers across the pool.
    // The second impact rolls into a wider, broken crest of white water.
    const n=lo?12:7,r=lo+band*(lo?.25+.51*k:.35+.47*k);
    if(!lo){
      for(let i=0;i<15;i++){
        const a=e.seed+i*TAU/15,len=r*(.9+.27*sin(7.7*i)),w=7*f;
        const x=cos(a),y=sin(a);
        g.beginPath();g.moveTo(0,0);g.lineTo(x*len-w*y,y*len+w*x);
        g.lineTo(x*(len+23),y*(len+23));g.lineTo(x*len+w*y,y*len-w*x);
        g.closePath();g.fillStyle=i%2?gold:foam;g.globalAlpha=.92*f;g.fill()
      }
    }
    for(let i=0;i<n;i++){
      const phase=e.seed+5.21*i,a=e.seed+i*TAU/n+.22*k;
      const rr=r+band*.057*sin(phase+5*t),w=rr*TAU/n/112;
      const lift=(lo?1:.72)*(.84+.16*cos(phase+7*t))*sqrt(f);
      const sweep=TAU/n;
      arc(g,rr-20,rr-20,a-sweep*.9,sweep*1.52,20*f,ink,.91*fade,phase,.29);
      arc(g,rr-21,rr-21,a-sweep*.69,sweep,4*f,gold,fade,phase,.12);
      g.save();g.translate(rr*cos(a),rr*sin(a));g.rotate(a+TAU/4);g.scale(w,lift);
      g.beginPath();g.moveTo(-70,11);
      g.bezierCurveTo(-19,3,-30,-53,27,-40);
      g.bezierCurveTo(4,-34,17,-2,70,3);
      g.quadraticCurveTo(-4,33,-70,11);
      g.globalAlpha=.91*fade;g.fillStyle='#14557c';g.fill();
      g.strokeStyle=ink;g.lineWidth=3;g.stroke();
      g.beginPath();g.moveTo(-65,10);
      g.bezierCurveTo(-19,7,-20,-44,17,-37);
      g.bezierCurveTo(-4,-23,19,1,50,5);
      g.quadraticCurveTo(-6,2,-10,-14);
      g.quadraticCurveTo(-19,9,-65,10);
      g.fillStyle=e.c;g.fill();
      g.beginPath();g.moveTo(-55,6);
      g.bezierCurveTo(-18,-3,-22,-56,24,-43);
      g.bezierCurveTo(51,-48,47,-16,26,-24);
      g.bezierCurveTo(41,-33,13,-42,9,-21);
      g.quadraticCurveTo(4,-25,4,-34);
      g.quadraticCurveTo(-11,-33,-14,-17);
      g.lineTo(-17,-23);g.quadraticCurveTo(-29,-1,-55,6);
      g.fillStyle=foam;g.fill();
      g.restore();
      // Flecks rise, then fall back onto the moving surface.
      for(let j=0;j<4;j++){
        const q=a+sweep*(.24*j-.31),d=rr+(24+9*j+8*cos(phase+j))*lift+66*t*f;
        oval(g,d*cos(q),d*sin(q),3.7*f,2.7*f,j?foam:gold,fade)
      }
    }
  }
  const brushes={slash:blade,spin:blade,hit:impact,crit:impact,arrowhit:impact,dash,level:rise,heal:rise,burst,death,wheel,lantern,tide};
  // Layer floor impacts below fighters. Only draw() advances the clock.
  function ground(g) {
    if(!live.lantern&&!live.tide)return;
    for(const e of effects)if((e.type==='lantern'||e.type==='tide')&&e.age<e.duration){
      g.save();g.translate(e.x,e.y);g.scale(e.d,1);brushes[e.type](g,e,e.age/e.duration);g.restore();
      e.onGround=true
    }
  }
  function draw(g,dt) {
    if (!effects.length && !motes.length) return;
    dt=Number.isFinite(dt)?max(0,dt):0;
    g.save();g.lineJoin='round';g.lineCap='round';
    let count=0;
    for(const e of effects) {
      const t=e.age/e.duration;
      if(t>=1){live[e.type]--;continue;}
      if(e.onGround)e.onGround=false;
      else {g.save();g.translate(e.x,e.y);g.scale(e.d,1);brushes[e.type](g,e,t);g.restore()}
      e.age+=dt;effects[count++]=e;
    }
    effects.length=count;count=0;
    for(const p of motes) {
      const t=p.age/p.life;
      if(t>=1) continue;
      motes[count++]=p;
      const age=p.age;p.age+=dt;
      if(t<0) continue;
      const f=1-t, x=p.x+p.vx*age, y=p.y+(p.vy+0.5*p.g*age)*age;
      const r=p.radius*sqrt(f);
      switch(p.kind) {
        case 'spark': {
          const tail=0.008+f*0.042;
          g.strokeStyle=p.c;g.globalAlpha=clamp(f*1.7);g.lineWidth=max(.55,r);
          g.beginPath();g.moveTo(x,y);g.lineTo(x-tail*p.vx,y-tail*(p.vy+age*p.g));g.stroke();
          break;
        }
        case 'stone':case 'ink': {
          const s=0.64*r*sin(p.phase+6*t);
          g.globalAlpha=clamp(f*1.3);g.fillStyle=p.c;
          g.beginPath();g.moveTo(x-r,y-s);g.lineTo(x+s,y-r);g.lineTo(x+r,y+s);g.lineTo(x-s,y+r);g.closePath();g.fill();
          if(p.kind==='stone') {g.fillStyle='#b9905d';g.fillRect(x-r*0.3,y-r,0.66*r,0.56*r);}
          break;
        }
        case 'ember':case 'glint': {
          const u=x+9*sin(p.phase+5*t), a=clamp(sin(Math.PI*t)*1.65);
          if(p.kind==='glint')star(g,u,y,3.3*r,5.7*r,p.c,a);
          else oval(g,u,y,r,1.5*r,p.c,a);
          break;
        }
        case 'dust':oval(g,x,y,p.radius*(1.2+t),p.radius*(0.55+t),p.c,0.26*f*f);break;
      }
    }
    motes.length=count;
    g.restore();
  }
  function clear(){
    effects.length=motes.length=0;
    for(const k in live) live[k]=0;
  }

  // Single-shot Foley generated from noise, damped resonances and pressure pulses.
  // These are independent non-musical sounds. No network or media files are used.
  const cues = {
    // duration, minimum retrigger interval, gain
    slash:[.25,.064,.47],spin:[.53,.16,.55],dash:[.28,.095,.45],
    hit:[.21,.047,.42],crit:[.43,.095,.63],arrowhit:[.17,.05,.36],
    drum:[.94,.35,.64],level:[.74,.34,.45],heal:[.52,.22,.34],order:[.31,.11,.45],
    burst:[.73,.23,.68],death:[.4,.14,.43],breach:[1.16,.8,.63],
    click:[.085,.04,.27],open:[.28,.082,.36],win:[1.28,.72,.5],
    lose:[1.34,.72,.48],coin:[.3,.094,.32],start:[.71,.29,.52],
    bow:[.26,.065,.4],warn:[.55,.21,.5]
  };
  let ac, output, enabled=true, voices=0;
  const cache=Object.create(null), last=Object.create(null);
  function boot() {
    if (ac) return true;
    const Synth=root.AudioContext||root.webkitAudioContext;
    if (!Synth) return false;
    try {
      const ctx=new Synth();
      const master=ctx.createGain(), compressor=ctx.createDynamicsCompressor();
      master.gain.value=0.64;
      compressor.threshold.value=-14;
      compressor.knee.value=9;
      compressor.ratio.value=7;
      compressor.attack.value=0.002;
      compressor.release.value=0.12;
      master.connect(compressor);compressor.connect(ctx.destination);
      ac=ctx;output=master;
      return true;
    } catch {return false;}
  }
  function resumeAudio(){
    if(ac && (ac.state==='suspended' || ac.state==='interrupted')){
      try{ac.resume().catch(()=>{});}catch{}
    }
  }
  function audio(on) {
    enabled=!!on;
    if(enabled && boot()) resumeAudio();
    if(output) {
      output.gain.cancelScheduledValues(ac.currentTime);
      output.gain.setTargetAtTime(enabled?0.64:0,ac.currentTime,0.009);
    }
    return enabled;
  }
  function synth(type) {
    const sr=32000, dur=cues[type][0], n=Math.ceil(sr*dur);
    const buffer=ac.createBuffer(1,n,sr), pcm=buffer.getChannelData(0);
    const rand=randomSource(type.charCodeAt(type.length-1)*7747+type.length*3377+type.charCodeAt(0)*113);
    // Variable band-pass noise. The middle of the swish carries the sharpest edge.
    function air(start,time,lo,hi,gain,rise=.1,bend=0) {
      const a=Math.floor(start*sr), h=Math.max(1,Math.round(time*sr));
      let low=0, sharp=0;
      const l=1-exp(-TAU*lo/sr), b=1-exp(-TAU*hi/sr);
      for(let i=0;i<h && a+i<n;i++){
        const u=i/h, q=rand()*2-1;
        const shift=1+bend*(u-.5);
        sharp+=(q-sharp)*min(.99,b*shift);
        low+=(q-low)*min(.98,l*shift);
        const env=u<rise?u/rise:clamp((1-u)/(1-rise));
        pcm[a+i]+=(sharp-low)*gain*env*env;
      }
    }
    // A low, quickly falling transient for impacts, and short non-harmonic
    // metallic decays for weapons. Decay is independent of buffer duration.
    function knock(start,hz,end,decay,gain,attack=.002){
      const a=Math.floor(start*sr), count=Math.min(n-a,Math.ceil(decay*sr*6));
      const rate=TAU/sr, drift=exp(-1/(decay*.42*sr)), fall=exp(-1/(decay*sr));
      let p=rand()*.12, v=hz-end, amp=gain;
      for(let i=0;i<count;i++){
        p+=(end+v)*rate;
        v*=drift;
        pcm[a+i]+=sin(p)*amp*min(1,i/(sr*attack));
        amp*=fall;
      }
    }
    function metal(start,hz,gain,decay) {
      const modes=[1,1.347,1.779,2.226,2.713,3.349];
      for(let j=0;j<modes.length;j++){
        const f=hz*modes[j]*(.988+rand()*.024);
        knock(start+rand()*.003,f*1.018,f,decay*(1-j*.087),gain*(.77-j*.065),.00075);
      }
    }
    function thump(s,g,d) {
      knock(s,171,48,d,g);
      knock(s+.004,346,82,d*.63,g*.4);
      air(s,0.089,116,1660,g*1.6,.016,-1.5);
    }
    function grit(s,len,amount,g) {
      for(let i=0;i<amount;i++){
        const delay=rand(), q=rand(), at=s+delay*len;
        air(at,.005+.018*q,800,5500,g*(1-delay),.12);
        knock(at,300+920*q,150+320*q,.009,g*.3*(1-delay));
      }
    }
    switch(type) {
      case 'slash':
        air(0,.21,280,2380,1.12,.43,1.21);
        air(.025,.16,1800,8700,.57,.42,-1.35);
        knock(.035,210,73,.07,.25,.035);
        metal(.094,1880,.048,.047);
        break;
      case 'spin':
        for(const at of [0,.127,.245]){
          air(at,.26,230,1700,1.15,.38,-1.36);
          air(at+.035,.156,1700,6600,.57,.38,-1.27);
          knock(at+.028,276,67,.069,.31,.032);
        }
        metal(.3,1130,.052,.071);break;
      case 'dash':
        air(0,.265,82,790,1.9,.22,-1.4);
        air(.021,.176,470,4610,.41,.29,-1.38);
        grit(.08,.11,8,.26);break;
      case 'hit':case 'crit':
        thump(0,.98,type==='crit'?.085:.04);
        air(0,.108,530,9000,.86,.032,-1.62);
        metal(.005,1282,type==='crit'?.39:.22,type==='crit'?.082:.035);
        if(type==='crit'){thump(.052,.6,.068);grit(.056,.27,18,.51);}
        break;
      case 'arrowhit':
        knock(0,986,213,.027,.63);
        air(0,.115,680,7610,.84,.04,-1.71);
        knock(.006,190,49,.032,.56);
        break;
      case 'bow':
        air(.008,.23,1500,7100,.49,.15,-1.69);
        knock(0,510,340,.038,.44);
        knock(.002,1150,505,.023,.23);
        knock(.008,200,63,.025,.38);
        grit(.01,.035,4,.42);break;
      case 'burst':
        thump(.016,1,.139);
        knock(.008,113,33,.145,.69);
        air(0,.68,38,490,3.03,.062,-1.31);
        air(0,.29,610,5800,.67,.08,-1.32);
        grit(.071,.59,88,.65);break;
      case 'death':
        air(0,.339,70,770,1.5,.14,-1.3);
        thump(.076,.52,.048);
        grit(.092,.23,13,.31);break;
      case 'drum':
        // Leather head, wooden rim and a second heavier stroke. Keep some
        // of the drum's upper modes audible on smaller speakers.
        for(const [at,power,decay] of [[0,.68,.075],[.165,1,.148]]){
          air(at,.055,290,3700,power*.73,.012,-1.5);
          knock(at,690,308,.024,power*.38,.0007);
          knock(at+.002,146,79,decay,power);
          knock(at+.003,211,134,decay*.8,power*.51);
          knock(at+.005,293,206,decay*.63,power*.33);
        }
        break;
      case 'level':
        air(.001,.43,370,3490,.69,.57,1.68);
        metal(.195,1713,.099,.125);
        thump(.176,.39,.062);
        grit(.248,.34,18,.16);break;
      case 'heal':
        air(0,.49,310,1730,1.24,.37,1.31);
        air(.051,.41,2280,7500,.24,.42,-.42);
        for(let i=0;i<9;i++)
          knock(.05+rand()*.31,890+rand()*1020,2400,.013,.082,.004);
        break;
      case 'order':
        air(0,.192,450,4950,.46,.21,-1.51);
        thump(.024,.82,.047);
        knock(.022,490,206,.051,.5);
        break;
      case 'click':
        knock(0,1660,730,.011,.61);
        knock(0,430,198,.009,.55);
        air(0,.044,150,3400,.9,.03,-1.3);break;
      case 'open':
        air(0,.24,550,6850,.54,.29,-1.02);
        grit(.012,.14,16,.22);
        knock(.088,395,136,.032,.34);break;
      case 'coin':
        metal(.001,2494,.31,.053);
        metal(.063,3132,.16,.041);
        air(0,.052,990,10600,.94,.04,-1.25);
        break;
      case 'breach':
        // Crossbar snaps, doors swing, the broken ends land on stone.
        thump(0,1.08,.17);
        air(.008,.16,390,6800,.92,.018,-1.5);grit(.02,.28,23,.64);
        air(.055,.74,54,465,.89,.22,-1.64);
        for(const t of [.45,.535]){
          knock(t,203,85,.08,.49);
          air(t,.12,250,2100,.62,.015,-1.36)
        }
        grit(.47,.59,39,.46);break;
      case 'warn':
        thump(0,.93,.088);metal(.002,332,.31,.119);
        air(0,.43,93,1210,.83,.09,-1.63);break;
      case 'start':
        air(0,.43,230,2380,.87,.57,1.51);
        thump(.205,.88,.115);
        metal(.206,1001,.182,.092);
        grit(.24,.33,33,.28);break;
      case 'win':
        // Broad bell metal and scattering grit, like a single ceremonial gong.
        air(0,.65,147,1460,.97,.18,-1.68);
        thump(.061,.84,.15);metal(.063,366,.245,.279);
        metal(.064,1048,.12,.161);grit(.09,.85,50,.24);break;
      case 'lose':
        thump(.017,.74,.171);
        air(0,1.21,57,760,2.04,.047,-1.77);
        knock(.03,184,37,.231,.49,.022);
        grit(.1,.68,50,.43);break;
    }
    let peak=.001;
    for(let i=0;i<n;i++){
      pcm[i]*=min(1,(n-i-1)/(sr*.011),i/(sr*.0008));
      peak=max(peak,abs(pcm[i]));
    }
    const volume=.91/peak;
    for(let i=0;i<n;i++)pcm[i]*=volume;
    return buffer;
  }
  const soundRandom=randomSource(734992);
  function sound(type) {
    if(!enabled || !Object.hasOwn(cues,type) || !boot()) return;
    resumeAudio();
    if(ac.state!=='running')return;
    const now=ac.currentTime, spec=cues[type];
    const important=type==='drum'||type==='breach'||type==='win'||type==='lose'||type==='level'||type==='start';
    if(voices>=(important?18:14) || (last[type]!==undefined && now-last[type]<spec[1]))return;
    last[type]=now;
    const sample=cache[type] || (cache[type]=synth(type));
    const source=ac.createBufferSource(),gain=ac.createGain();
    source.buffer=sample;
    // Slight variation keeps identical strikes from phasing against each other.
    source.playbackRate.value=important?1:.957+soundRandom()*.086;
    gain.gain.value=spec[2]*(important?1:1/sqrt(1+voices*.16));
    source.connect(gain);gain.connect(output);
    voices++;
    source.onended=()=>{
      voices--;
      source.disconnect();gain.disconnect();
    };
    source.start();
  }
  root.Fx={audio,sound,emit,ground,draw,focus,clear};
})(window);
