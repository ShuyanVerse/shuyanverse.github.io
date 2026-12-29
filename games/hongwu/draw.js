'use strict';
function battlefield(canvas,battle,image){
 const c=canvas.getContext('2d',{alpha:false});
 const factor=Math.min(2,window.devicePixelRatio||1);
 canvas.width=Math.round(1280*factor);canvas.height=Math.round(720*factor);
 const {clamp}=World;const cam={x:0,y:0,k:1};
 const particles=Array.from({length:42},()=>[Math.random()*1280,Math.random()*720,Math.random()*.8+.2,Math.random()*6]);
 function text(msg,x,y,size=16,color='#fff2c8',align='center'){
  c.font='bold '+size+'px "Songti SC", "SimSun", serif';c.fillStyle=color;c.textAlign=align;c.lineWidth=4;c.lineJoin='round';c.strokeStyle='#101716de';c.strokeText(msg,x,y);c.fillText(msg,x,y);
 }
 function ellipse(x,y,w,h,fill,stroke,size=1){
  c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);
  if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=size;c.stroke()}
 }
 function target(x,y){
  let r=canvas.getBoundingClientRect();return {x:clamp(((x-r.left)*1280/r.width-cam.x)/cam.k,43,1237),y:clamp(((y-r.top)*720/r.height-cam.y)/cam.k,197,604)}
 }
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function prop(u){
  c.save();c.translate(u.x,u.y);
  if(u.kind==='gate'){
   if(!u.hp){box(-76,-8,152,14,'#140c0980');for(let a=-65;a<=65;a+=17)box(a,-17+Math.sin(a*14)*8,10,12,'#201811bf')}
   else{for(let i=-2;i<=2;i++){const x=i*26;box(x-5,-40,11,52,'#613920');box(x-4,-40,3,52,'#ad7344')}box(-76,-32,152,14,'#593219');box(-76,-32,152,4,'#b6834f');for(let i=-2;i<=2;i++)ellipse(i*26,-25,3,3,'#37221a')}
  }else{
   ellipse(0,1,56,13,'#2817116a');box(-52,-19,126,6,'#633e22');box(-54,-21,116,3,'#c28f55');
   for(let j=0;j<2;j++)for(let i=0;i<3-j;i++){const x=-31+i*33+j*15,y=-31-j*17;ellipse(x,y,20,14,'#c39458','#503118',2);ellipse(x-4,y-6,13,5,'#e7c486');box(x-3,y-12,4,24,'#876039')}
   box(-53,-31,106,14,'#684627');box(-53,-31,106,3,'#b88646');
   for(const x of [-34,34]){ellipse(x,-10,15,16,'#492c19','#b78442',3);ellipse(x,-10,9,10,'#745031','#1c130e');ellipse(x,-10,4,4,'#d3a15d');}
  }c.restore()
 }
 const placed=[];
 function bar(u,g){
  const current=u===g,sp=u.boss||u.hero||u.fixed;
  if(!sp&&u.hp>=u.max)return;
  const w=u.boss?108:u.fixed?125:current?76:u.hero?58:31,h=sp?6:4,x=clamp(u.x,w/2+2,1278-w/2);
  let y=u.y-(u.boss?112:u.hero?91:u.fixed?70:61);
  if(sp){
   const initial=y;
   while(placed.some(p=>Math.abs(p.x-x)<(w+p.w)/2+4&&Math.abs(p.y-y)<29))y-=30;
   placed.push({x,y,w:Math.max(w,(u.name.length+(u.refuse>0||u.broken>0?4:0))*17)});
   if(initial-y>12)box(x-1,y+7,2,initial-y-5,'#ffefb46e')
  }
  box(x-w/2-1,y-1,w+2,h+2,'#24150feb');box(x-w/2,y,w*u.hp/u.max,h,u.ally?current?'#fee396':'#81c9ae':'#fa6452');
  if(u.ward>0&&sp)box(x-w/2,y+h+2,w*u.ward/4,3,'#88f7ee');
  if(sp)text((u.refuse>0?'抗命 · ':u.broken>0?'破绽 · ':'')+u.name,x,y-5,sp&&u!==g&&!u.boss?14:17,current?'#fff2c2':u.ally?'#c0eacf':'#ffe3c1')
 }
 function warning(h,t,g){
  const k=clamp(1-h.ttl/h.max,0,1),danger=Battle.contains(h,g);
  const bright=h.ttl<.38,edge=bright?'#fff6b9':danger?'#ffcd83':'#ff9a5f';
  c.save();c.translate(h.x,h.y);c.scale(1,1/1.15);
  const paint=(color,width,fill)=>{
   if(fill){c.fillStyle=fill;c.fill('evenodd')}
   c.strokeStyle=color;c.lineWidth=width;c.stroke()
  };
  const fill=danger?'#b8161399':'#a32a255c';
  if(h.from){
   const dx=h.from.x-h.x,dy=(h.from.y-h.y)*1.15,len=Math.hypot(dx,dy);
   c.rotate(Math.atan2(dy,dx));
   function lane(r){
    c.beginPath();c.arc(0,0,r,Math.PI/2,3*Math.PI/2);
    c.arc(len,0,r,-Math.PI/2,Math.PI/2);c.closePath()
   }
   lane(h.r);paint(edge,2.4,fill);
   lane(Math.max(.5,h.r*k));paint('#ff7747',2,'#f14b2466');
   c.lineJoin='round';
   for(let x=(1-(t*2)%1)*53;x<len;x+=53){
    c.beginPath();c.moveTo(x+13,-14);c.lineTo(x,0);c.lineTo(x+13,14);paint('#ffdd93d9',4)
   }
  }else{
   const inner=h.inner||0;
   function ring(r){
    c.beginPath();c.arc(0,0,r,0,2*Math.PI);
    if(inner){c.moveTo(inner,0);c.arc(0,0,inner,0,2*Math.PI)}
   }
   ring(h.r);paint(edge,2,fill);
   ring(Math.max(.1,inner+(h.r-inner)*k));paint('#fe8652',2.5,'#ee452d77');
   if(inner)ellipse(0,0,inner-2,inner-2,'#41bd9940','#9de9cd',3)
  }
  c.restore();
  if(h.inner){
   const central=battle.zones.find(z=>z!==h&&z.src===h.src&&!z.inner&&Battle.contains(z,h));
   if(!central)text('内圈安全',h.x,h.y+Math.min(40,h.inner*.52),16,'#a9ffe5');
   else text(h.ttl<central.ttl?'先入内圈':'先到外圈',h.x,h.y+42,16,'#ffe5c6')
  }else text(h.from?'突':'危',h.x,h.y,20,'#ffe5c6')
 }
 // Marks are anchored at the cast position and age in simulation time.
 function paintArt(a){
  const k=1-a.ttl/a.max,fade=Math.min(1,(1-k)*2.2),tau=2*Math.PI;
  c.save();c.translate(a.x,a.y);c.globalAlpha=fade;
  if(a.kind==='bow'){
   const dir=a.x<a.origin.x?-1:1;
   const r=a.r*(.78+.22*Math.min(1,k*4));
   ellipse(0,0,r,r/1.15,'#61c6fa14','#9fdfff94',1.6);
   c.scale(dir,1);
   for(let i=0;i<17;i++){
    const d=r*.94*Math.sqrt(i/17),v=i*2.4;
    const t=k-(i%5)*.065;
    if(t<0)continue;
    const left=Math.max(0,1-t*3.7);
    c.save();c.translate(Math.cos(v)*d,Math.sin(v)*d/1.15);
    c.globalAlpha=fade*Math.max(0,Math.min(1,(.61-t)*3.5));
    if(left===0)ellipse(0,0,5+24*(t-.27),3+9*(t-.27),'#f0fcffbb','#acecff',2);
    c.rotate(-.45);c.translate(0,-(185+i%3*35)*left);
    const trail=c.createLinearGradient(0,-114,0,0);
    trail.addColorStop(0,'#59b1ff00');trail.addColorStop(1,'#c6f5ffb5');
    box(-3,-114,6,110,trail);box(-1,-61,2,59,'#f7fcff');
    c.beginPath();c.moveTo(0,2);c.lineTo(-5,-14);c.lineTo(0,-10);c.lineTo(5,-14);
    c.fillStyle='#eafaff';c.fill();c.restore()
   }
  }else if(a.kind==='blade'){
   const dx=a.x-a.origin.x,dy=a.y-a.origin.y,len=Math.hypot(dx,dy);
   c.translate(-dx,-dy-28);c.rotate(Math.atan2(dy,dx));
   const tip=len*Math.min(1,k*2.2);
   for(let i=-2;i<=2;i++){
    c.save();c.translate(0,i*a.r*.28);c.rotate(i*.027);
    c.beginPath();c.moveTo(-15,0);
    c.quadraticCurveTo(tip*.5,i*11-9,tip+54,0);
    c.quadraticCurveTo(tip*.58,i*11+13,tip,-2);c.closePath();
    c.fillStyle=i===0?'#fff8d2':'#f691409c';c.fill();
    c.strokeStyle=i===0?'#fff3af':'#ffbc66';c.lineWidth=1.4;c.stroke();c.restore()
   }
   c.beginPath();c.arc(tip-17,0,a.r*.84,-1.24,1.24);c.strokeStyle='#ffe6a0';c.lineWidth=6*fade;c.stroke()
  }else{
   c.scale(1,1/1.15);
   const r=a.r*(1-.81*(1-k)**4);
   ellipse(0,0,r,r,'#65e4be1c','#97ffe6',2);
   c.rotate(k*.6);c.setLineDash([r*.16,r*(tau/12-.16)]);
   ellipse(0,0,r*.95,r*.95,null,'#a4f4db',6*fade)
  }
  c.restore()
 }
 function draw(dt){
  const b=battle,v=b.view,g=v.general,t=v.time;
  if(b.m.duel){
   // Frame both fighters. Back off during a long charge or a ranged retreat.
   const rival=b.units.find(u=>u.boss)||{x:864,y:348};
   const dx=Math.abs(g.x-rival.x),dy=Math.abs(g.y-rival.y);
   const desired=clamp(Math.min(1060/(dx+165),495/(dy+108)),1,1.8);
   const ease=cam.set?1-Math.exp(-10*dt):1;
   cam.k+=ease*(desired-cam.k);
   const x=640-cam.k*(g.x+rival.x)*.5,y=415-cam.k*(g.y+rival.y)*.5;
   cam.x=clamp(cam.x+ease*(x-cam.x),1280*(1-cam.k),0);
   cam.y=clamp(cam.y+ease*(y-cam.y),720*(1-cam.k),0);
   cam.set=true
  }else{
   cam.k=v.command&&v.rate===0?1:cam.k+((v.command?1:1.16)-cam.k)*.16;
   cam.x=clamp(640-cam.k*g.x,1280*(1-cam.k),0);cam.y=clamp(360-cam.k*g.y,720*(1-cam.k),0)
  }
  const z=cam.k;
  c.setTransform(factor,0,0,factor,0,0);const shake=dt>0&&v.won===null?v.shake:0;c.save();c.translate(cam.x+(Math.random()-.5)*shake,cam.y+(Math.random()-.5)*shake);c.scale(z,z);
  box(-8,-8,1296,736,'#836d50');
  if(image.complete&&image.naturalWidth)c.drawImage(image,-4,-4,1288,728);
  if(v.gate&&b.objective.hp<=0){box(614,125,105,43,'#171614b8');prop(b.objective)}
  if(!v.command){
   const lock=v.manual?.target||b.player.pursuit;
   if(lock&&lock.hp>0){
    const r=lock.fixed?86:lock.boss?56:36;
    c.save();c.translate(lock.x,lock.y);c.scale(1,.48);c.rotate(t*1.4);c.setLineDash([r*1.12,r*(Math.PI/2-1.12)]);
    ellipse(0,0,r,r,'#f382411a','#ffcc80',4);c.restore()
   }else if(v.manual){ellipse(v.manual.x,v.manual.y,22+3*Math.sin(t*8),12,null,'#ffedb7',2)}
  }
  if(v.command){
   box(0,0,1280,720,'#10252530');
   const p=b.player.pos;if(p&&['point','hold'].includes(v.order)){
    c.setLineDash([8,9]);ellipse(p.x,p.y,104,66,'#c8d7aa21','#f5dda4',2);
    for(let u of b.units.filter(a=>a.ally&&!a.fixed&&a.hp>0)){c.strokeStyle='#f8ecbb75';c.lineWidth=1;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(u.x,u.y);c.stroke()}
    c.setLineDash([]);text(v.order==='hold'?'守':'令',p.x,p.y,26)
   }
  }
  for(const h of b.zones)warning(h,t,g);
  for(const l of b.loot){ellipse(l.x,l.y,20,8,'#8ac49066');let y=l.y-10-Math.sin(5*t)*4;ellipse(l.x,y,10,10,'#2b8661','#b7f7b2',2);box(l.x-5,y-1.5,10,3,'#f1fad7');box(l.x-1.5,y-5,3,10,'#f1fad7')}
  for(const a of b.strokes)if(a.kind==='guard')paintArt(a);
  for(const u of b.units)if(u.hp>0&&u.ward>0){
   const r=u.fixed?67:u.hero?32:20;
   c.globalAlpha=Math.min(1,u.ward*3);
   ellipse(u.x,u.y,r,r*.39,'#80ffca23','#86ffe0ab',2);
   c.globalAlpha=1
  }
  if(g.hp>0){ellipse(g.x,g.y,36,14,'#ffd57533','#ffecaa',2.3);ellipse(g.x,g.y,42,18,null,'#ffdfa78e',1)}
  const list=b.units.filter(u=>u.dead<1).sort((a,d)=>a.y-d.y);
  for(const u of list)if(u.fixed){if(u.hp>0)prop(u)}else paintFighter(c,u,t);
  for(const a of b.strokes)if(a.kind!=='guard')paintArt(a);
  for(const a of b.bolts){
   const k=1-a.ttl/a.full;c.save();c.translate(a.x+(a.ex-a.x)*k,a.y+(a.ey-a.y)*k-28*Math.sin(Math.PI*k));c.rotate(Math.atan2(a.ey-a.y-87*Math.cos(k*Math.PI),a.ex-a.x));
   box(-31,-1,32,2,'#2c1d11');box(-29,-2,5,4,a.src.ally?'#ffb43c':'#ac3430');box(-6,-2,7,4,'#f8eecc');c.restore()
  }
  Fx.draw(c,dt);
  placed.length=0;
  if(!b.m.duel)for(let i=list.length-1;i>=0;i--)if(list[i].hp>0)bar(list[i],g);
  // Reserve space for names, ability callouts and then damage. Move a
  // number only upwards during its lifetime so it doesn't snap back down.
  for(const ability of [true,false])for(const a of b.labels){
   if((a.z===20)!==ability)continue;
   const w=ability?a.t.length*20:Math.max(42,a.t.length*13);
   const base=a.y+(b.m.duel?22:0)-(.78-a.ttl)*56;
   let y=base-(a.lift||0);
   for(let n=0;n<5;n++){
    const mark=placed.find(q=>Math.abs(q.x-a.x)<(q.w+w)/2+4&&y>q.y-29&&y<q.y+34);
    if(!mark)break;
    y=mark.y-30
   }
   if(base-y>115||cam.y+cam.k*y<(b.m.duel?129:70))continue;
   a.lift=base-y;
   placed.push({x:a.x,y,w});
   c.globalAlpha=Math.min(1,a.ttl*4);text(a.t,a.x,y,a.z,a.col)
  }
  c.globalAlpha=1;
  const warm=b.m.scene!=='temple';
  for(const [x,y,d,i] of particles){c.globalAlpha=.58*d;c.fillStyle=warm?'#ffdb84':'#92fff3';const xx=(x+t*17*d)%1280,yy=720-((y+t*28*d)%720);c.fillRect(xx+12*Math.sin(t*d+i),yy,3*d,5*d)}
  c.globalAlpha=1;c.restore();
  const shade=c.createLinearGradient(0,0,0,720);shade.addColorStop(0,'#100e0cb0');shade.addColorStop(.20,'#05070100');shade.addColorStop(.8,'#05070100');shade.addColorStop(1,'#0d0d09bf');box(0,0,1280,720,shade);
  if(v.flash>0){c.globalAlpha=v.flash;box(0,0,1280,720,'#b52c15');c.globalAlpha=1}
  if(v.streak>1)text(v.streak+' 连斩',1225,167,26,'#ffd384','right')
 }
 return {target,draw}
}
