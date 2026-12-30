'use strict';
// The masonry stays in the backdrop. Coordinates below are local to the lintel.
const siegeStates=new WeakMap();
function paintSiegeGate(c,u,t){
 let state=siegeStates.get(u);
 if(!state||t<state.time||u.hp>state.hp){
  state={hp:u.hp,time:t,hit:-1,breach:Infinity};siegeStates.set(u,state)
 }
 if(u.hp<state.hp)state.hit=t;
 state.hp=u.hp;state.time=t;
 if(u.hp<=0&&state.breach===Infinity)state.breach=t;
 const age=t-state.breach,hit=Math.max(0,1-(t-state.hit)*6),lost=1-u.hp/u.max;
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const shape=(col,...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fillStyle=col;c.fill()};
 const glow=(x,y,r,col)=>{
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#ffaf5300');rect(x-r,y-r,r*2,r*2,g)
 };
 const grad=(y,h,a,b,d)=>{
  const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);if(d)g.addColorStop(.6,b);g.addColorStop(1,d||b);return g
 };
 // A vanishing point at the far tower, with tiled roofs on both sides of the street.
 function street(){
  rect(-89,0,178,108,grad(0,78,'#1b2437','#ba7060','#ffcb79'));
  glow(0,71,53,'#ffde95');
  rect(-89,65,178,15,'#473236');
  rect(-12,48,24,18,'#5b3330');
  rect(-9,38,18,10,'#432c31');
  for(let i=-8;i<=8;i+=4)rect(i-1,52,2,8,'#ffbf61');
  for(const y of [38,49,65]){
   const w=y===65?38:y===49?20:15;
   shape('#201d29',-w,y-4,-w*.8,y-3,-w*.35,y-8,w*.35,y-8,w*.8,y-3,w,y-4,w-4,y+1,4-w,y+1);
   rect(-w+4,y,w*2-8,1,'#ba623a')
  }
  rect(-6,69,12,9,'#211e29');
  rect(-89,77,178,31,grad(77,31,'#c08653','#584044','#372e30'));
  shape('#f9b46750',-2,77,3,77,35,108,-32,108);
  for(let i=-4;i<=4;i++)shape('#2d222b6e',i*4,77,i*20,108,i*20+1,108);
  for(const y of [79,82,87,95,106])rect(-88,y,176,1,'#251a2166');
  for(const side of [-1,1]){
   c.save();c.scale(side,1);
   for(let i=0;i<3;i++){
    const x=9*2**i,d=x*2.25,y=76+x*.38;
    shape('#30202a',x,74-x,d,74-d,d,76+d*.4,x,y);
    shape('#242332',x-2,74-x,d-2,74-d,d+4,62-d*1.8,x,66-x);
    shape('#170f1d',x-3,74-x,d,73-d,d,77-d,x,76-x);
    for(let j=0;j<4;j++){
     const a=x+j*x*.3;
     rect(a,78-a,a*.18,a*1.29,j%2?'#87402b':'#552728');
     rect(a,78-a,a*.035,a*1.29,'#e69342')
    }
    glow(x+1,77-x,x*.58,'#ff8a2499');rect(x,77-x,x*.1,x*.2,'#ffdf86')
   }
   c.restore()
  }
  rect(-89,0,178,108,grad(0,72,'#080912ee','#130d1e00'));
  rect(-89,102,178,6,grad(102,6,'#281e1e00','#2f2221bb'))
 }
 // A door swings around each outer jamb. The inner edge recedes towards the street.
 function door(side,k){
  const depth=24*Math.sin(k),w=89*Math.cos(k)+depth,top=depth*.7;
  c.save();c.scale(side,1);c.translate(-89,0);
  shape('#100e18',0,0,w+5,top,w+5,107-depth,0,107);
  shape(grad(0,106,'#15131a','#3c2929','#1b171e'),0,0,w,top,w,107-depth,0,107);
  for(let j=0;j<9;j++){
   const f=j/9;
   rect(f*w,top*f,.8,107-(depth+top)*f,'#130e177d')
  }
  for(const y of [10,34,70,97]){
   const end=y+(top-(top+depth)*y/107);
   shape('#17141a',0,y-3,w,end-2,w,end+2,0,y+3);
   for(let j=1;j<=9;j++){
    const f=j/10;rect(f*w,y+(end-y)*f,1.65,1.45,'#b58b52')
   }
  }
  const y=53+(top-depth)*.45;
  c.strokeStyle='#ac854c';c.lineWidth=2;c.beginPath();c.ellipse(w*.75,y,w*.069,7,0,0,2*Math.PI);c.stroke();
  rect(w-1,top,1.4,107-top-depth,'#b67b42');c.restore()
 }
 function brace(side,p){
  c.save();c.scale(side,1);
  c.translate(4+p*58,94+p*39-66*p*(1-p));
  c.rotate(.24*p+side*.14*p);
  shape('#221713',-2,9,76,9,79,12,0,13);
  rect(0,-3,77,13,grad(-3,13,'#a86937','#563222','#2e1c19'));
  rect(0,-3,77,1,'#e2aa69');rect(1,3,76,.9,'#2a191b93');
  for(const x of [17,61]){
   rect(x,-4,8,15,'#292329');rect(x+1,-3,1,14,'#9f805d');rect(x+3,1,2,2,'#d1ab6b')
  }
  if(lost>.35)shape('#201821',-2,-3,12,-1,3,0,16,6,4,5,9,10,-2,10);
  c.restore()
 }
 c.save();c.translate(704,54);
 if(age<0){
  if(lost>.18)for(let i=0;i<Math.floor(lost*7);i++){
   c.save();c.translate(-1,84);c.rotate((i%2?-1:1)*(.28+i*.26));
   const end=24+lost*39;
   shape('#d49b59',0,0,-6,-15,1,-20,-4,-end,-2,-20,-8,-15);
   shape('#0d0c13',0,2,-7,-15,0,-20,-4,-end,4,-19,-2,-15,4,0);
   c.restore()
  }
  c.translate(Math.sin(t*92)*hit*2,0);
  if(hit>0)glow(0,92,65,'rgba(255,158,66,'+hit*.8+')');
  for(const side of [-1,1])brace(side,0);
  rect(-19,90,38,15,'#382623');rect(-18,91,36,12,'#866438');
  for(const x of [-14,11])rect(x,95,3,3,'#ffcf79');
  if(lost>.55)shape('#160f16',-3,90,5,90,-1,96,4,98,-5,105,0,98,-6,96);
  if(lost>.78)glow(0,97,14,'#ffb84ddd')
 }else{
  const open=Math.min(1,age/.82),swing=1-(1-open)**3;
  if(!state.city&&typeof OffscreenCanvas==='function'){
   const tile=new OffscreenCanvas(356,216),ctx=tile.getContext('2d');
   if(ctx){
    const parent=c;c=ctx;c.scale(2,2);c.translate(89,0);street();c=parent;state.city=tile
   }
  }
  c.save();c.beginPath();c.rect(-89,0,178,108);c.clip();
  if(state.city)c.drawImage(state.city,-89,0,178,108);else street();
  for(const side of [-1,1])door(side,swing*(side===1?1.45:1.38));
  c.restore();
  c.save();c.globalAlpha=.6*swing;
  shape(grad(105,74,'#ffc06885','#d4772800'),-51,105,51,105,110,179,-110,179);
  c.translate(0,104);c.scale(1,.55);glow(0,0,72,'#ffb95c80');
  c.restore();
  const p=Math.min(1,age/.53);
  for(const side of [-1,1])brace(side,p);
  for(let i=0;i<22;i++){
   const f=Math.min(1,age/(.4+i%7*.07)),x=Math.sin(i*2.4)*(33+i*4)*f,y=96+(19+i%5*10)*f-(109+i%4*38)*f*(1-f);
   c.save();c.translate(x,y);c.rotate((i-11)*f);rect(0,0,4+i%5*2,3,'#422823');rect(0,0,4+i%5*2,1,'#b97a3f');c.restore()
  }
  if(age<1.35){
   const a=age/1.35;c.globalAlpha=1-a;
   if(age<.25)glow(0,87,78*(1-age/.25),'#fff6ba');
   for(let i=0;i<11;i++)glow(Math.sin(i*2.6)*(44+a*87),109-i%3*12-a*(i%4)*22,23+46*a,'#d7ae7b9d')
  }
 }
 c.restore()
}

function battlefield(canvas,battle,image){
 const c=canvas.getContext('2d',{alpha:false});
 // The simulation stays in 1280 × 720 world units regardless of CSS size.
 let factor=1,compact=false,dirty=true,cut=0,span=1280,pixel=1;
 let panX=0,panY=0;
 function resize(){dirty=true}
 function fit(){
  const rect=canvas.getBoundingClientRect(),width=rect.width||1280;
  // Keep the vertical world scale. On tall phones allocate only the visible
  // columns, centered in the same 1280-unit frame as the panoramic view.
  const height=rect.height||width*9/16;
  span=height>width*9/16+1?720*width/height:1280;
  cut=(1280-span)/2;pixel=span/width;
  const steps=Math.max(60,Math.min(160,Math.ceil(width*(window.devicePixelRatio||1)*80/span)));
  compact=width<660;
  factor=steps/80;
  const columns=Math.round(span*factor);
  if(canvas.width!==columns||canvas.height!==9*steps){
   canvas.width=columns;canvas.height=9*steps
  }
  streakSlot=null;
  flankRows.clear();
  dirty=false
 }
 const {clamp}=World;const cam={x:0,y:0,k:1};
 // Dust and camera motion must never consume the next combat roll.
 let dustSeed=(battle.view.general.seed*65536)|0;
 const dust=()=>((dustSeed=Math.imul(1664525,dustSeed)+1013904223)>>>0)/4294967296;
 const particles=Array.from({length:42},()=>[dust()*1280,dust()*720,dust()*.8+.2,dust()*6]);
 function text(msg,x,y,size=16,color='#fff2c8',align='center'){
  c.font='bold '+size+'px "Songti SC", "SimSun", serif';c.fillStyle=color;c.textAlign=align;c.lineWidth=4;c.lineJoin='round';c.strokeStyle='#101716de';c.strokeText(msg,x,y);c.fillText(msg,x,y);
 }
 function ellipse(x,y,w,h,fill,stroke,size=1){
  c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);
  if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=size;c.stroke()}
 }
 let bowPin=null;
 const flanks=[],flankRows=new Map();
 function target(x,y){
  const r=canvas.getBoundingClientRect();
  const sx=cut+(x-r.left)*canvas.width/(factor*r.width),sy=(y-r.top)*720/r.height;
  const wx=(sx-panX)/cam.k,wy=(sy-panY)/cam.k;
  // The lintel is above the playable floor. Translate taps to the gate's hit point.
  const v=battle.view,door=battle.objective;
  if(!v.command){
   for(const f of flanks)if(Math.abs(sx-f.x)<=f.w/2&&Math.abs(sy-f.y)<=22*pixel){
    const u=f.u;
    return {x:u.x,y:u.ally?u.y:u.y-26,mark:u.ally?null:u}
   }
   if(bowPin&&bowPin.u.hp>0&&Math.hypot(wx-bowPin.x,wy-bowPin.y)<=bowPin.r)
    return {x:bowPin.u.x,y:bowPin.u.y-26,mark:bowPin.u};
   if(v.gate&&door.hp>0&&wx>=615&&wx<=793&&wy>=54&&wy<=166)return {x:door.x,y:door.y-26,mark:door}
  }
  return {x:clamp(wx,43,1237),y:clamp(wy,197,604)}
 }
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function prop(u){
  c.save();c.translate(u.x,u.y);
   ellipse(0,1,56,13,'#2817116a');box(-52,-19,126,6,'#633e22');box(-54,-21,116,3,'#c28f55');
   for(let j=0;j<2;j++)for(let i=0;i<3-j;i++){const x=-31+i*33+j*15,y=-31-j*17;ellipse(x,y,20,14,'#c39458','#503118',2);ellipse(x-4,y-6,13,5,'#e7c486');box(x-3,y-12,4,24,'#876039')}
   box(-53,-31,106,14,'#684627');box(-53,-31,106,3,'#b88646');
   for(const x of [-34,34]){ellipse(x,-10,15,16,'#492c19','#b78442',3);ellipse(x,-10,9,10,'#745031','#1c130e');ellipse(x,-10,4,4,'#d3a15d');}
  c.restore()
 }
 const placed=[];
 // Keep a streak in its current slot until the battle needs that space.
 // These anchors sit below the command buttons, away from the central cue.
 const streakSlots=[[1248,121],[1132,121],[1248,166],[1016,121],[1132,166],[1248,211],[1016,166],[900,121],[1132,211],[1248,256],[1016,211]];
 let streakSlot=null;
 const blocked=(x,w,top,bottom)=>placed.some(q=>
  Math.abs(x-q.x)<(w+q.w)/2+3&&bottom>q.top-3&&top<q.bottom+3);
 function reserve(x,w,top,bottom){placed.push({x,w,top,bottom})}
 function bar(u,g,tip,loss=0){
  const current=u===g,sp=u.boss||u.hero||u.fixed,important=current||u.boss||u.fixed;
  if(!sp&&(u.hp>=u.max||compact&&u.ally))return;
  const w=u.boss?108:u.fixed?125:current?82:u.hero?55:30,h=sp?6:4;
  const simple=compact&&!important&&!u.refuse;
  const watch=u.fixed&&u.ally&&battle.formation();
  const lethal=loss>0&&loss>=u.hp;
  const name=lethal?u.name+' · 危':watch?.escort?(watch.total?'守粮 '+watch.ready+' 人':'守粮中'):
   sp&&!simple?(u.refuse>0?'抗命 · ':u.broken>0?'破绽 · ':'')+u.name:'';
  const size=compact?22:important?17:14;
  const width=Math.max(w,name.length*size),top=name?size+8:0,bottom=h+(u.ward>0?6:1);
  const left=cut?(cut+5-panX)/cam.k:4,right=cut?(1275-cut-panX)/cam.k:1276;
  if(cut&&(u.x<left||u.x>right))return;
  let x=clamp(u.x,left+width/2,right-width/2);
  // Lift the selected name just enough for the extra guard stripe.
  const home=u.y-(u.boss?112:current?96+bottom:u.hero?89:u.fixed?70:61);
  let y=home,side=0;
  // An upward landing can be directly behind the name. Move just this
  // plate to the clear side, leaving the landing and camera untouched.
  if(current&&tip&&Math.abs(tip.x-x)<(width+tip.w)/2+3&&home+bottom>tip.top&&home-top<tip.bottom){
   const first=tip.x<u.x-1?1:-1;
   for(const dir of [first,-first]){
    const next=dir<0?Math.min(u.x-20,tip.x-tip.w/2-6)-width/2:Math.max(u.x+20,tip.x+tip.w/2+6)+width/2;
    if(next-width/2<left||next+width/2>right||blocked(next,width,home-top,home+bottom))continue;
    x=next;side=dir;break
   }
  }
  // Keep labels close to the actual fighter. Omit low-priority bars in a melee.
  for(let i=0;i<=(important?3:sp?1:0);i++){
   if(!blocked(x,width,y-top,y+bottom))break;
   y-=top+bottom+5
  }
  if(home-y>(important?115:sp?45:0)||blocked(x,width,y-top,y+bottom)||cam.y+cam.k*(y-top)<(compact?7:83)){
   // At the top edge, lifting a plate moves it farther under the HUD. Try
   // the near shoulder instead, with a short leader back to its owner.
   if(!important)return;
   const first=u.x>=g.x?1:-1;
   side=0;
   for(const row of [home,u.y-74,u.y-48,u.y-22,u.y+9]){
    if(cam.y+cam.k*(row-top)<7)continue;
    for(const dir of [first,-first]){
     const next=u.x+dir*((u.fixed?73:48)+width/2);
     if(panX+cam.k*(next-width/2)<4+cut||panX+cam.k*(next+width/2)>1276-cut)continue;
     if(tip&&Math.abs(tip.x-next)<(width+tip.w)/2+3&&row+bottom>tip.top&&row-top<tip.bottom)continue;
     if(blocked(next,width,row-top,row+bottom))continue;
     x=next;y=row;side=dir;break
    }
    if(side)break
   }
   if(!side)return
  }
  reserve(x,width,y-top,y+bottom);
  if(side){
   c.beginPath();c.moveTo(x-side*w/2,y+bottom);c.lineTo(u.x+side*(u.fixed?40:11),u.y-(u.fixed?42:86));
   c.strokeStyle='#2e1816';c.lineWidth=4;c.stroke();
   c.strokeStyle='#ffde9d';c.lineWidth=1.7;c.stroke()
  }
  if(home-y>12&&important)box(x-1,y+bottom,2,home-y-bottom,'#ffefb47a');
  const life=clamp(u.hp/u.max,0,1);
  box(x-w/2-1,y-1,w+2,h+2,'#24150feb');
  box(x-w/2,y,w*life,h,u.ally?current?'#fee396':'#81c9ae':'#fa6452');
  if(loss){
   const threatened=w*Math.min(life,loss/u.max),start=x-w/2+w*life-threatened;
   box(start,y,threatened,h,lethal?'#e7341d':'#b84b18');
   for(let i=0;i<threatened;i+=8)box(start+i,y,Math.min(3,threatened-i),h,'#ffe4a4')
  }
  if(u.ward>0&&sp)box(x-w/2,y+h+2,w*u.ward/4,3,'#88f7ee');
  if(name)text(name,x,y-5,size,lethal?'#ffad83':current?'#fff2c2':u.ally?'#c0eacf':'#ffe3c1')
 }
 // Rasterize the controlled pose once at the same pixel phase as the scene.
 // Keep its normal place in the depth sort. After foreground units and sparks,
 // bring back just the head and torso, fading into the cape and long weapons.
 let focusLayer;
 function surface(w,h){
  let tile;
  if(typeof OffscreenCanvas==='function')tile=new OffscreenCanvas(w,h);
  else if(typeof document!=='undefined'){
   tile=document.createElement('canvas');tile.width=w;tile.height=h
  }
  return tile?.getContext('2d')
 }
 function paintSelected(u,t){
  const {a:k,e,f}=c.getTransform();
  if(!focusLayer||focusLayer.factor!==factor){
   const size=Math.ceil(factor*1.16*208);
   const pose=surface(size,Math.ceil(size*.66)),rim=surface(size,Math.ceil(size*.66));
   focusLayer={factor,pose,rim}
  }
  const {pose,rim}=focusLayer;
  if(!pose||!rim)return false;
  const {width:w,height:h}=pose.canvas;
  const x=Math.floor(e+k*u.x-w/2),y=Math.floor(f+k*u.y-h*.85);
  pose.setTransform(1,0,0,1,0,0);pose.clearRect(0,0,w,h);
  pose.setTransform(k,0,0,k,e-x,f-y);
  paintFighter(pose,u,t);
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(pose.canvas,x,y);c.restore();
  focusLayer.x=x;focusLayer.y=y;focusLayer.k=k;
  focusLayer.cx=e-x+k*(u.x+u.face*3);focusLayer.cy=f-y+k*(u.y-45);
  return true
 }
 function revealSelected(danger){
  const {pose,rim,x,y,k,cx,cy}=focusLayer,{width:w,height:h}=pose.canvas;
  const d=Math.max(1,Math.round(factor*(compact?3:1.8)));
  rim.clearRect(0,0,w,h);rim.save();
  // Outline the complete silhouette first. Feathering each stamp separately
  // would leave bright seams across the cape, legs and shaft.
  rim.drawImage(pose.canvas,-d,0);rim.drawImage(pose.canvas,d,0);
  rim.drawImage(pose.canvas,0,-d);rim.drawImage(pose.canvas,0,d);
  rim.globalCompositeOperation='source-in';
  rim.fillStyle=danger?'#ff9947dd':'#ffe585d0';rim.fillRect(0,0,w,h);
  rim.globalCompositeOperation='source-over';rim.drawImage(pose.canvas,0,0);
  rim.translate(cx,cy);rim.scale(k,k*1.14);
  const mask=rim.createRadialGradient(0,0,19,0,0,43);
  mask.addColorStop(0,'#fff');mask.addColorStop(.38,'#ffffffda');mask.addColorStop(1,'#fff0');
  rim.globalCompositeOperation='destination-in';rim.fillStyle=mask;rim.fillRect(-150,-150,300,300);
  rim.restore();
  c.save();c.setTransform(1,0,0,1,0,0);
  c.globalAlpha=.94;c.drawImage(rim.canvas,x,y);
  c.restore()
 }
 function leader(g,danger,age){
  const x=g.x,y=g.y;
  c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round';
  const color=danger?'#ff9366':'#ffda64';
  if(age>=0&&age<.42){
   // Twin arcs collapse onto the foot marker. No leftover pillars on the map.
   const f=1-age/.42,r=39+32*f*f,arc=.31+.52*f;
   c.save();c.globalAlpha=Math.min(1,f*2.5);
   for(const a of [0,Math.PI]){
    c.beginPath();c.ellipse(0,0,r,r*.43,0,a-arc,a+arc);
    c.strokeStyle='#3c241aea';c.lineWidth=7;c.stroke();
    c.strokeStyle=color;c.lineWidth=4;c.stroke();
    c.strokeStyle='#fff9cf';c.lineWidth=1.5;c.stroke()
   }
   c.restore()
  }
  c.beginPath();c.ellipse(0,0,39,16,0,.18,Math.PI-.18);
  c.lineWidth=6;c.strokeStyle='#2c1b18e0';c.stroke();
  c.lineWidth=3.5;c.strokeStyle=color;c.stroke();
  const point=(offset,dir)=>{
   c.save();c.translate(0,offset);c.scale(compact?1.35:1,dir*(compact?1.35:1));
   c.beginPath();c.moveTo(-11,-11);c.lineTo(0,-8);c.lineTo(11,-11);c.lineTo(0,1);c.closePath();
   c.strokeStyle='#27150d';c.lineWidth=3;c.stroke();c.fillStyle=color;c.fill();
   c.beginPath();c.moveTo(-7,-9);c.lineTo(0,-7);c.lineTo(7,-9);c.strokeStyle='#fff4c1';c.lineWidth=1.7;c.stroke();c.restore()
  };
  point(-76,1);point(15,-1);c.restore()
 }
 function nameplates(list,g,tip,next,command,loss){
  // No text over the controlled fighter, boss or the selected fighter's markers.
  for(const u of list){
   if(u.hp<=0)continue;
   if(u===g)reserve(u.x,66,u.y-93,u.y+31);
   else if(u.boss)reserve(u.x,76,u.y-94,u.y+4)
  }
  if(!battle.m.duel&&g.hp>0)bar(g,g,tip,loss);
  if(tip)reserve(tip.x,tip.w,tip.top,tip.bottom);
  if(!battle.m.duel)for(const u of list)if(u.hp>0&&(u.boss||u.fixed))bar(u,g);
  if(next)for(const h of battle.zones)if(h.salvo)salvoMark(h,h===next,command);
  if(battle.m.duel)return;
  for(const u of list)if(u.hp>0&&u.hero&&u!==g)bar(u,g);
  for(const u of list)if(u.hp>0&&!u.boss&&!u.hero&&!u.fixed)bar(u,g)
 }
 // Two fixed edges bound the entire strike. The advancing fire is a
 // countdown, not a second, moving damage collider.
 function lanternRing(h,k,t,bright){
  const gold=bright?'#fff9cf':'#ffdd8b';
  c.save();
  ellipse(0,0,h.inner-2,h.inner-2,'#127b6aa3','#acffe5',4);
  c.setLineDash([9,8]);
  ellipse(0,0,h.inner-10,h.inner-10,null,'#c2ffe7',2);
  ellipse(0,0,h.r+6,h.r+6,null,'#b5ffe9',2.4);
  c.setLineDash([]);
  const r=h.inner+23+(h.r-h.inner-46)*k;
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8+.19*k;
   const x=r*Math.cos(a),y=r*Math.sin(a);
   const sway=3*Math.sin(t*9+2*i),height=14+3*k+2*Math.cos(11*t+i);
   c.save();c.translate(x,y);
   c.beginPath();c.moveTo(0,7);
   c.bezierCurveTo(-14,1,-3,-7,sway,-height);
   c.bezierCurveTo(3+sway,-6,14,1,0,7);
   c.fillStyle=bright?'#ffb12a':'#ff7333';c.fill();
   c.strokeStyle='#912b14';c.lineWidth=1.6;c.stroke();
   ellipse(0,1,3.3,5.5,gold);
   c.restore()
  }
  c.restore()
 }
 function warning(h,t,g,next){
  // The delayed cut shares the centre, but not the impact time. Painting
  // it now would cover the only refuge inside the first strike in red.
  if(h.cut==='inner'&&battle.zones.some(z=>z.cut==='outer'&&z.src===h.src))return;
  const k=clamp(1-h.ttl/h.max,0,1),danger=Battle.contains(h,g);
  const bright=h.ttl<.38,edge=bright?'#fff6b9':h.wagon?'#ffda75':danger?'#ffcd83':'#ff9a5f';
  const fireInside=h.inner&&battle.zones.some(z=>!z.src&&Math.hypot(h.x-z.x,(h.y-z.y)*1.15)<h.inner+z.r);
  c.save();c.translate(h.x,h.y);c.scale(1,1/1.15);
  const paint=(color,width,fill)=>{
   if(fill){c.fillStyle=fill;c.fill('evenodd')}
   c.strokeStyle=color;c.lineWidth=width;c.stroke()
  };
  const fill=danger?'#b8161399':'#a32a255c';
  // The outer wave is dormant until the shock lands. Preview its
  // far edge in blue, without filling the temporary escape band red.
  if(h.tide==='surge'&&battle.zones.includes(h.first)){
   c.setLineDash([24,9,4,9]);
   ellipse(0,0,h.r,h.r,null,'#173b51c4',6);
   ellipse(0,0,h.r,h.r,null,'#a9e6f8',3);
   c.restore();return
  }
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
   const lead=h===next,spirit=!h.src&&battle.m.id===7;
   if(!h.src)c.setLineDash([14,7]);
   ring(h.r);paint(lead?'#ffed9c':spirit?'#e7cbff':edge,lead?5:!h.src||h.wagon?3.5:2,spirit?'#94339975':fill);
   if(!h.src)c.setLineDash([]);
   ring(Math.max(.1,inner+(h.r-inner)*k));paint('#fe8652',2.5,'#ee452d77');
   if(h.tide){
    // A moving white crest doubles as the clock for the active hit.
    const front=inner+(h.r-inner)*k;
    if(front>16){
     c.save();c.rotate(t*.55);
     c.setLineDash([18,12,6,12]);
     ellipse(0,0,front,front,null,'#fff5dd',3.5);
     c.restore()
    }
    if(inner){
     if(!fireInside)ellipse(0,0,inner-3,inner-3,'#168f777a','#98ffe6',4);
     else ellipse(0,0,inner-3,inner-3,null,'#fff3c3',3);
     c.setLineDash([12,8]);ellipse(0,0,inner-12,inner-12,null,fireInside?'#faedc9':'#bfffe4',2.5);c.setLineDash([])
    }
   }else if(h.lantern)lanternRing(h,k,t,bright);
   else if(h.cut==='outer'){
    ellipse(0,0,inner-2,inner-2,'#16796496','#a4ffe1',5);
    c.setLineDash([12,9]);
    ellipse(0,0,inner-12,inner-12,null,'#b8ffec',3);
    c.setLineDash([])
   }else if(inner&&!fireInside)ellipse(0,0,inner-2,inner-2,'#41bd9940','#9de9cd',3);
   if(h.cut){
    // Blade teeth belong to the active red band. The safe centre never
    // carries the same markings, even without the red / jade contrast.
    c.save();c.rotate(t*.43);
    const count=inner?20:10;
    for(let i=0;i<count;i++){
     c.rotate(2*Math.PI/count);c.beginPath();
     c.moveTo(h.r-5,-3);c.lineTo(h.r-29,10);c.lineTo(h.r-13,-6);
     c.fillStyle=bright?'#fff7cd':'#ffcc82';c.fill()
    }
    c.restore()
   }
  }
  c.restore();
  if(h.lantern){
   if(battle.m.duel)text('阵心',h.x,h.y+50,compact?20:17,'#bcffe6');
   return
  }
  if(h.cut==='outer'||h.cut==='inner')return;
  if(h.inner){
   const central=battle.zones.find(z=>z!==h&&z.src===h.src&&!z.inner&&Battle.contains(z,h));
   if(!central)text(fireInside?'回内圈 · 避妖火':'内圈安全',h.x,h.y+Math.min(40,h.inner*.52),compact?21:16,fireInside?'#ffe5c6':'#a9ffe5');
   else text(h.ttl<central.ttl?'先入内圈':'先到外圈',h.x,h.y+42,16,'#ffe5c6')
  }else if(h.src&&!h.salvo)text(h.cut==='fan'?'斩':h.from?'突':'危',h.x,h.y,h.cut&&compact?26:20,'#ffe5c6')
 }
 // The first and last circle may be clipped to the deck edge. Offset
 // their badges from the middle one without ever renumbering a survivor.
 function salvoMark(h,lead,command){
  const r=compact?(command?25:19):15,s=r+3;
  const inset=h.salvo===2?(h.x<100?65:h.x>1180?-65:0):0;
  let x=h.x+inset,y=h.y+(inset?42:71);
  if(blocked(x,2*s,y-s,y+s)){
   // Keep the controlled hero, boss, orders and escape arrow visible.
   const side=x<640?65:-65;
   for(const [dx,dy] of [[side,48],[-side,48],[side,16],[-side,16],[0,60],[0,-65]]){
    const cx=h.x+dx,cy=h.y+dy;
    if(cx<s||cx>1280-s||blocked(cx,2*s,cy-s,cy+s))continue;
    x=cx;y=cy;break
   }
   if(blocked(x,2*s,y-s,y+s))return
  }
  reserve(x,2*s,y-s,y+s);
  const gold=lead?'#ffe794':'#ffc38b';
  ellipse(x,y,r+3,r+3,'#32170eef','#34170a',2);
  ellipse(x,y,r,r,lead?'#ffdc82':'#6e2415',gold,2.5);
  c.save();c.font='bold '+Math.round(r*1.58)+'px Georgia,serif';
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=lead?'#4f200d':'#fff0d2';
  c.fillText(String(h.salvo),x,y+1);c.restore()
 }
 // Projectiles and their warning circles share the simulation clock, including
 // slow motion and pause. They finish exactly at the advertised point of impact.
 // A short chevron at each threatened soldier's feet, visible even when
 // the rank in front obscures their body. Never cover a leader's marker.
 function troopMarks(list,g,threatened,tide=false){
  c.save();
  c.lineJoin='round';c.lineCap='round';
  for(const u of list){
   if(!threatened(u)||Math.abs(g.x-u.x)<34&&u.y-g.y>-109&&u.y-g.y<25)continue;
   const x=u.x,y=u.y+7,w=compact?10:8;
   if(tide){
    // A separate diamond clears the fire chevron on the command map.
    const cy=y+12;
    c.beginPath();c.moveTo(x,cy-w);c.lineTo(x+w*.84,cy);
    c.lineTo(x,cy+w);c.lineTo(x-w*.84,cy);c.closePath();
    c.lineWidth=compact?5:4;c.strokeStyle='#3c1310';c.stroke();
    c.fillStyle='#ffdb63';c.fill();
    c.beginPath();c.moveTo(x,cy-w*.42);c.lineTo(x,cy+w*.4);
    c.lineWidth=2.8;c.stroke();continue
   }
   c.beginPath();c.moveTo(x-w,y);c.lineTo(x,y+w*.6);c.lineTo(x+w,y);
   c.strokeStyle='#691920';c.lineWidth=compact?10:8;c.stroke();
   c.strokeStyle='#fff1a6';c.lineWidth=compact?5:4;c.stroke()
  }
  c.restore()
 }
 function fireRain(h,spirit){
  const k=clamp(1-h.ttl/h.max,0,1);
  const start=spirit?'#b28aff':'#ff9639',hot=spirit?'#f6eaff':'#fff5ac';
  const progress=clamp((k-.28)/.72,0,1);
  const direction=h.x>1020?-1:1;
  c.save();c.translate(h.x,h.y);c.scale(direction,1);
  c.globalAlpha=.45+.5*k;
  ellipse(0,0,11+25*k,4+10*k,start+'44',hot,1.7);
  if(progress>0){
   const offset=1-progress,angle=Math.atan2(126,460*(.52+progress*.96));
   c.translate(126*offset,-460*(1-progress*(.52+.48*progress)));
   c.rotate(angle);c.globalAlpha=Math.min(1,progress*6);
   const height=80+progress*92;
   const trail=c.createLinearGradient(0,-height,0,9);
   trail.addColorStop(0,start+'00');trail.addColorStop(.68,start+'a0');trail.addColorStop(1,hot);
   c.beginPath();c.moveTo(0,-height);c.lineTo(13,-7);c.quadraticCurveTo(0,23,-13,-7);c.closePath();
   c.fillStyle=trail;c.fill();
   for(let j=0;j<8;j++){
    const f=(progress*2.5+j*.217)%1;
    c.globalAlpha=(1-f)*Math.min(1,progress*6);
    ellipse(Math.sin(j*2.4+f*2)*(6+20*f),-height*f,1.8,3+3*f,j%2?hot:start)
   }
   c.globalAlpha=Math.min(1,progress*6);
   ellipse(0,-3,18,23,start+'42');ellipse(0,-3,9,14,hot,start,2);ellipse(0,-2,4,7,'#fff')
  }
  c.restore()
 }
 // The painted footprint and hit test both measure y at 1.15 times x.
 // Draw under warnings and actors, with a broken line distinct from danger.
 function artRange(p,g){
  if(!p?.shape||p.lostAim||!p.present&&!p.ward)return;
  const z=p.shape,r=z.r,active=p.count||p.ward||p.cover;
  const ink=p.counter?'#fff4a5':p.ward?'#96ffe3':g.kind==='bow'?'#c4efff':'#ffdd85';
  const k=(compact?1.36:1)/Math.sqrt(cam.k);
  c.save();c.scale(1,1/1.15);
  const start=z.from||z,dx=z.x-start.x,dy=(z.y-start.y)*1.15,len=Math.hypot(dx,dy);
  c.translate(start.x,start.y*1.15);c.rotate(Math.atan2(dy,dx));
  c.beginPath();
  if(z.from){
   c.arc(0,0,r,Math.PI*.5,Math.PI*1.5);
   c.arc(len,0,r,-Math.PI*.5,Math.PI*.5)
  }else c.arc(0,0,r,0,2*Math.PI);
  c.closePath();
  const step=(2*Math.PI*r+2*len)/(z.from?20:24);
  c.lineCap='round';c.setLineDash([step*(active?.72:.42),step*(active?.28:.58)]);
  c.globalAlpha=active?.82:.6;
  c.strokeStyle='#24150999';c.lineWidth=4.2*k;c.stroke();
  c.strokeStyle=ink;c.lineWidth=(p.counter?3:1.85)*k;c.stroke();
  c.setLineDash([]);
  if(active){c.fillStyle=ink+'0d';c.fill()}
  // Bronze arrowheads point into the circle. Dash has a directional tip.
  c.fillStyle=ink;c.strokeStyle='#261602';c.lineWidth=1.5*k;
  for(let j=0;j<4;j++){
   c.save();c.translate(j===0?len:j===2?0:len*.5,0);c.rotate(j*Math.PI*.5);c.translate(r,0);c.scale(k,k);
   c.beginPath();c.moveTo(-9,0);c.lineTo(0,-5);c.lineTo(4,0);c.lineTo(0,5);c.closePath();
   c.stroke();c.fill();c.restore()
  }
  c.restore()
 }
 // At long range the entire arrow circle can lie beyond the portrait
 // camera. Trace the current shot in gold, even when J faces another foe.
 function arrowSight(g,z,t){
  const x=g.x,y=g.y-41,dx=z.x-x,dy=z.y-y,len=Math.hypot(dx,dy);
  if(len<170)return;
  const k=(compact?1.25:1)/cam.k,lift=Math.min(108,len*.25);
  c.save();c.translate(x,y);c.lineCap='round';
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(dx*.5,dy*.5-2*lift,dx,dy);
  c.lineWidth=5*k;c.strokeStyle='#451f13ab';c.stroke();
  c.setLineDash([10*k,7*k]);c.lineDashOffset=-t*34*k;
  c.lineWidth=2.2*k;c.strokeStyle='#ffe39b';c.stroke();c.setLineDash([]);
  for(const f of [.26,.59]){
   c.save();c.translate(dx*f,dy*f-4*lift*f*(1-f));
   c.rotate(Math.atan2(dy-4*lift*(1-2*f),dx));c.scale(k,k);
   c.beginPath();c.moveTo(11,0);c.lineTo(-9,-6);c.lineTo(-4,0);c.lineTo(-9,6);c.closePath();
   c.strokeStyle='#462515';c.lineWidth=3;c.stroke();c.fillStyle='#fff1ad';c.fill();c.restore()
  }
  c.restore()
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
 // Replace the commander's straight spoke with the actual detour.
 // Dotted spokes still show the rest of the formation.
 function fireTrail(u,via,p,t){
  const route=[...via,p],k=compact?1.4:1;
  c.save();c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.moveTo(u.x,u.y);
  for(const q of route)c.lineTo(q.x,q.y);
  c.strokeStyle='#102625dc';c.lineWidth=7*k;c.stroke();
  c.strokeStyle='#75edcb';c.lineWidth=3*k;c.stroke();
  c.strokeStyle='#fff4c4';c.lineWidth=2*k;c.setLineDash([14,45]);c.lineDashOffset=-t*85;c.stroke();
  c.setLineDash([]);
  let a=u,at=35*k;
  for(const q of route){
   const x=q.x-a.x,y=q.y-a.y,d=Math.hypot(x,y);
   for(;at<d;at+=56*k){
    if(q===p&&d-at<17)break;
    c.save();c.translate(a.x+at*x/d,a.y+at*y/d);c.rotate(Math.atan2(y,x));c.scale(k,k);
    c.beginPath();c.moveTo(-5,-6);c.lineTo(3,0);c.lineTo(-5,6);
    c.strokeStyle='#162c27';c.lineWidth=7;c.stroke();c.strokeStyle='#ffe39e';c.lineWidth=3.5;c.stroke();
    c.restore()
   }
   a=q;at-=d
  }
  c.restore()
 }
 let occupiedPin=null;
 function commandMark(b,v,t){
  const formation=b.formation(),guard=v.order==='hold';
  if(!formation)return;
  const {p,r}=formation,risk=guard&&v.cart?!!b.cartThreat():formation.danger;
  if(formation.path?.length)fireTrail(v.general,formation.path,p,t);
  const rim=risk?'#ffab73':'#90f2d6',gold='#ffda86',ink='#24170f';
  c.save();c.translate(p.x,p.y);c.lineJoin='round';c.lineCap='round';
  c.save();c.scale(1,1/1.15);
  ellipse(0,0,r,r,risk?'#ee44251a':'#42c6ad15',ink+'77',4);
  c.setLineDash([12,6]);c.lineDashOffset=-t*17;
  ellipse(0,0,r,r,null,rim,compact?3.7:2);
  c.setLineDash([]);c.lineDashOffset=0;
  // Keep the same station marks when the wagon is under fire. They show
  // where soldiers will return, without painting over the incoming volley.
  if(formation.escort){
   for(const u of b.units){
    if(!u.post||u.hp<=0)continue;
    const x=u.post.x-p.x,y=(u.post.y-p.y)*1.15;
    c.save();c.translate(x,y);c.rotate(Math.atan2(y,x));
    c.beginPath();c.moveTo(7,-9);c.lineTo(15,0);c.lineTo(7,9);
    c.strokeStyle=ink+'b0';c.lineWidth=6;c.stroke();
    c.strokeStyle=u.kind==='bow'?gold:rim;c.lineWidth=3;c.stroke();c.restore()
   }
  }
  // One approach arrow per sector, prioritising officers over foot soldiers.
  let sectors=0;
  for(const u of b.units){
   if(!u.ally||u.fixed||u.hp<=0||u.refuse>0||formation.path&&u===v.general)continue;
   const dx=u.x-p.x,dy=(u.y-p.y)*1.15,d=Math.hypot(dx,dy);
   if(d<r+23||formation.escort&&u.hero&&d<=244)continue;
   const a=Math.atan2(dy,dx),bit=1<<(Math.round(a*3/Math.PI)+6)%6;
   if(sectors&bit)continue;
   sectors|=bit;c.save();c.rotate(a);
   c.strokeStyle=rim+'ad';c.lineWidth=compact?3:1.8;c.setLineDash([8,9]);c.lineDashOffset=t*36;
   c.beginPath();c.moveTo(r+13,0);c.lineTo(d-9,0);c.stroke();
   c.setLineDash([]);c.fillStyle=rim;c.beginPath();c.moveTo(r+2,0);c.lineTo(r+14,-6);
   c.lineTo(r+11,0);c.lineTo(r+14,6);c.closePath();c.fill();c.restore()
  }
  c.restore();
  // Once troops reach the pole, keep the pennant on the rim of the formation.
  if(b.units.some(u=>u.hp>0&&Math.abs(u.x-p.x)<55&&Math.abs(u.y-p.y)<53))occupiedPin=p;
  const offset=occupiedPin===p,dir=p.x>1020?-1:1,k=compact?1.36:1;
  const dx=offset?dir*r*.81:Math.max(0,99-p.x);
  const dy=offset?r*(p.y>285?-.47:.43):0;
  ellipse(0,0,16,6,ink+'99',gold,2);
  if(dx){c.beginPath();c.moveTo(0,0);c.lineTo(dx,dy);c.strokeStyle=gold+'ae';c.lineWidth=1.5;c.stroke()}
  c.restore();
  return {x:p.x+dx,y:p.y+dy,k,dir,risk,guard}
 }
 function banner({x,y,k,dir,risk,guard},t){
  const gold='#ffda86',ink='#24170f';
  // The pin and its hazard check stay on the chosen ground, even
  // under a portrait or speed control. Offset only the cloth and pole.
  const clear=(a,b)=>a>6&&a<1274&&b>76*k&&b<710&&
   !blocked(a+dir*28*k,68*k,b-75*k,b+4*k);
  if(!clear(x,y)){
   const ox=x,oy=y;
   find:for(let i=1;i<=6;i++){
    const d=i*26;
    for(const [dx,dy] of [[dir*d,0],[0,-d],[0,d],[-dir*d,0],[dir*d,-d],[dir*d,d]]){
     if(clear(x+dx,y+dy)){x+=dx;y+=dy;break find}
    }
   }
   c.save();c.beginPath();c.moveTo(ox,oy);c.lineTo(x,y);
   c.strokeStyle=ink;c.lineWidth=4;c.stroke();
   c.strokeStyle=gold;c.lineWidth=2;c.stroke();c.restore()
  }
  reserve(x+dir*28*k,66*k,y-73*k,y-16*k);
  c.save();c.translate(x,y);c.scale(k*dir,k);c.lineJoin='round';c.lineCap='round';
  ellipse(0,1,9,3,ink+'aa');
  c.beginPath();c.moveTo(0,1);c.lineTo(0,-70);c.strokeStyle=ink;c.lineWidth=6;c.stroke();
  c.strokeStyle='#e1b366';c.lineWidth=2;c.stroke();ellipse(0,-70,4,4,gold,ink,1.5);
  const wave=Math.sin(5*t)*3,tail=Math.sin(5*t-1.3)*5;
  const silk=c.createLinearGradient(1,0,55,0);
  const dyes=risk?['#81291c','#dc5030','#8b2015','#bc4220']:['#10524a','#269782','#10524a','#0d7868'];
  dyes.forEach((col,i)=>silk.addColorStop([0,.26,.74,1][i],col));
  c.beginPath();c.moveTo(1,-64);c.bezierCurveTo(24,-72+wave,33,-53+tail,59,-63+tail);
  c.lineTo(47,-43+tail);c.lineTo(59,-25+tail);
  c.bezierCurveTo(33,-16+tail,24,-35+wave,1,-27);c.closePath();
  c.strokeStyle=ink;c.lineWidth=5;c.stroke();c.fillStyle=silk;c.fill();
  c.strokeStyle=gold;c.lineWidth=1.8;c.stroke();
  c.scale(dir,1);text(guard?'守':'令',23*dir,-36+wave*.35,24,'#fff3c8');
  c.restore()
 }
 function windStep(g,guide,t){
  if(!guide)return;
  const dx=guide.x-g.x,dy=guide.y-g.y,d=Math.hypot(dx,dy);
  if(!(d>40))return;
  const k=Math.min(compact?1.35:1,d/82),pulse=(t*1.85)%1;
  const ink='#102c30e6',jade='#8effdc',gold='#ffdf8c';
  c.save();c.translate(guide.x,guide.y);c.rotate(Math.atan2(dy,dx));c.scale(k,k);
  c.lineCap='round';c.lineJoin='round';
  const stroke=(color,w)=>{
   c.strokeStyle=ink;c.lineWidth=w+3;c.stroke();
   c.strokeStyle=color;c.lineWidth=w;c.stroke()
  };
  c.beginPath();c.ellipse(0,0,17+pulse*5,21+pulse*6,0,-1.07,1.07);
  c.globalAlpha=.82-.6*pulse;stroke(jade,2);
  const length=(d-34-54*Math.pow(Math.max(0,-dy/d),4))/k;
  if(length>48){
   c.globalAlpha=.82;c.beginPath();
   for(const side of [-1,1]){
    c.moveTo(-length,4*side);c.quadraticCurveTo(-length*.6,17*side,-28,4*side)
   }
   stroke(jade,2);
   c.globalAlpha=Math.sin(pulse*Math.PI);
   const x=-length+(length-31)*pulse;
   c.beginPath();c.moveTo(x,0);c.lineTo(x+12,0);stroke('#fffad9',2.5)
  }
  c.globalAlpha=.97;c.beginPath();c.moveTo(0,0);c.lineTo(-33,-13);
  c.lineTo(-23,0);c.lineTo(-33,13);c.closePath();
  c.fillStyle=guide.counterStep?'#ca6a22':'#137968';c.fill();stroke(gold,2.4);
  if(guide.counterStep){
   c.beginPath();c.moveTo(-45,-12);c.lineTo(-35,0);c.lineTo(-45,12);stroke(gold,4)
  }
  c.beginPath();c.moveTo(-3,0);c.lineTo(-28,-9);c.lineTo(-21,0);
  c.fillStyle='#fff5c2';c.fill();c.restore();
  const mx=guide.x-16*k*dx/d,my=guide.y-16*k*dy/d,r=23*k;
  return {x:mx,w:r*2,top:my-r,bottom:my+r}
 }
 // Stagger the two flights by their impact times. Each feathered shaft
 // follows the tangent of its own arc all the way to the marked ground.
 function volley(h,t){
  const flight=Math.min(1.08,h.max),wagon=h.wagon;
  if(h.ttl>=flight)return;
  const x=h.src.x,y=h.src.y-64;
  for(let i=-1;i<=1;i++){
   const k=1-h.ttl/(flight-.055*(i+1));
   if(k<=0)continue;
   const center=i===0,blocked=center&&wagon&&h.intercepted;
   const dx=h.x-x+i*h.r*.65,dy=h.y-y+(center?(blocked?-73:wagon?-32:18):i*16);
   const arc=4*(clamp(y+dy*.5-147,82,178)-i*25);
   const ink='#301a13',glint=blocked?'#adffdf':wagon?'#fff29b':'#ffe1bf';
   c.save();c.translate(x+dx*k,y+dy*k-arc*k*(1-k));
   c.rotate(Math.atan2(dy+arc*(2*k-1),dx));
   const size=(compact?1.13:1)*(center?1:.86);
   c.scale(size,size);c.globalAlpha=Math.min(1,k*6)*(.94-.45*clamp((k-.83)*6,0,1));
   const tail=c.createLinearGradient(-104,0,-25,0);
   tail.addColorStop(0,'#ffb04800');tail.addColorStop(.65,'#ff833599');tail.addColorStop(1,glint);
   box(-104,-1.5,78,3,tail);box(-79,-5,39,1.3,tail);
   box(-44,-2,37,4,ink);box(-39,-1.5,33,1.4,'#e0a064');
   c.lineJoin='round';c.strokeStyle=ink;c.lineWidth=1.6;
   c.beginPath();c.moveTo(-27,0);c.lineTo(-33,5);c.lineTo(-45,5);c.lineTo(-40,0);
   c.lineTo(-45,-5);c.lineTo(-33,-5);c.closePath();
   c.fillStyle=wagon?'#e1961e':'#d73520';c.fill();c.stroke();
   box(-40,-1,13,1.6,glint);
   c.beginPath();c.moveTo(1,0);c.lineTo(-13,5);c.lineTo(-10,0);c.lineTo(-13,-5);c.closePath();
   c.fillStyle='#928e89';c.fill();c.stroke();
   c.beginPath();c.moveTo(-1,0);c.lineTo(-11,-3.5);c.lineTo(-9,0);c.fillStyle=glint;c.fill();
   ellipse(-14,0,1.6,2.2+.4*Math.sin(t*17+i),glint);
   c.restore()
  }
 }
 // The red and gold flights target different spots. Only the wagon gets a
 // shield. Keep the ground underneath it red for any fighters in the blast.
 let noticeShift=0;
 function cartCover(b,t,guide){
  const u=b.objective;
  if(u.hp<=0||b.view.won!==null)return;
  const threat=b.cartThreat(),guarded=b.cartGuarded();
  const since=t-(u.blockedAt??-1),hit=since<.72;
  if(!guarded&&!threat&&!hit){noticeShift=0;return}
  const scale=compact?1.42:1;
  const gold='#ffe6a5',jade='#9cffe1',ink='#162422',hot='#ffba83';
  const tone=threat?hot:jade;
  c.save();c.translate(u.x,u.y);c.lineJoin='round';c.lineCap='round';
  if(!threat){
   const impact=Math.max(0,1-since/.72);
   c.save();c.translate(15,-57);c.rotate(.29-.11*impact);
   c.scale(1+impact*.12,1+impact*.12);c.globalAlpha=guarded?1:impact;
   const edge=c.createLinearGradient(-35,-30,32,10);
   edge.addColorStop(0,'#d7ffe9');edge.addColorStop(.26,'#408e77');
   edge.addColorStop(.55,'#176a63');edge.addColorStop(1,'#082e34');
   c.beginPath();c.moveTo(-32,-19);c.lineTo(0,-28);c.lineTo(32,-19);
   c.bezierCurveTo(32,8,17,23,0,31);c.bezierCurveTo(-17,23,-32,8,-32,-19);
   c.closePath();c.fillStyle=edge;c.fill();
   c.strokeStyle=ink;c.lineWidth=6;c.stroke();c.strokeStyle=gold;c.lineWidth=2.5;c.stroke();
   c.beginPath();c.moveTo(-24,-12);c.quadraticCurveTo(-19,9,0,22);
   c.quadraticCurveTo(19,9,24,-12);c.strokeStyle=jade;c.lineWidth=1.8;c.stroke();
   for(const sign of [-1,1])ellipse(sign*21,-15,2.4,2.4,gold,ink,1);
   ellipse(0,-3,12,12,ink,gold,2);ellipse(0,-3,7,7,'#c98e45',gold,1.5);
   ellipse(-2,-6,3,2,'#ffffdf');
   if(hit){
    c.globalAlpha=impact;
    for(let i=0;i<9;i++){
     const a=i*2.4,r=35+since*93;
     c.save();c.rotate(a);box(r,-1,6+impact*17,3,i%2?gold:jade);c.restore()
    }
   }
   c.restore()
  }
  const g=b.view.general;
  // A stable label must not jump between opposite sides of the wagon as
  // a roll begins. Hide it after contact, leaving the shield and hit sparks.
  if(hit){c.restore();return}
  const y=b.view.order==='hold'?(b.view.command?137:126):115;
  const clear=p=>Math.abs(p.x-u.x)>135||p.y<u.y+52;
  if(!noticeShift&&(!clear(g)||guide&&!clear(guide))){
   const near=!clear(g)?g:guide;
   noticeShift=near.x>u.x?-158:158
  }
  let dx=noticeShift;
  if(cut){
   const x=panX+cam.k*u.x;
   if(x<cut||x>1280-cut){c.restore();return}
   dx=clamp(dx,(cut-x)/cam.k+78*scale,(1280-cut-x)/cam.k-78*scale)
  }
  if(Math.abs(g.x-u.x-dx)<120&&g.y>u.y+70&&guarded){c.restore();return}
  if(dx){
   c.beginPath();c.moveTo(0,30);c.lineTo(dx,y);c.strokeStyle=tone+'bb';c.lineWidth=1.5;c.stroke()
  }
  c.translate(dx,y);c.scale(scale,scale);
  reserve(u.x+dx,152*scale,u.y+y-19*scale,u.y+y+19*scale);
  c.beginPath();c.moveTo(-74,0);c.lineTo(-62,-16);c.lineTo(62,-16);c.lineTo(74,0);
  c.lineTo(62,16);c.lineTo(-62,16);c.closePath();
  c.fillStyle=threat?'#541d10f5':'#0b3736f7';c.fill();
  c.strokeStyle='#1d1512';c.lineWidth=4;c.stroke();c.lineWidth=1.6;c.strokeStyle=tone;c.stroke();
  text(threat?'粮车 '+(Math.ceil(threat.ttl*10)/10).toFixed(1)+' 秒':'护车中',0,6,18,threat?'#fff0bf':jade);
  if(threat)box(-57,12,114*threat.ttl/threat.max,3,gold);
  c.restore()
 }

 function markAttacker(u,lock,t){
  bowPin=null;
  if(!u)return;
  // Pin a distant attacker to the nearest visible edge of the zoomed view.
  const k=compact?1.55:1.15;
  const top=(174-panY)/cam.k,edgeX=(1280-cut-panX)/cam.k-36*k;
  const side=u.y-91<top;
  const x=clamp(u.x-(side?55*k:0),(cut-panX)/cam.k+36*k,edgeX),y=side?Math.max(top,u.y-36):u.y-91;
  bowPin={x,y,r:29*k,u};
  const lit=u===lock,edge=lit?'#a2ffe0':'#ffe4a4';
  c.save();c.translate(x,y);c.scale(k,k);
  reserve(x,40*k,y-20*k,y+22*k);
  c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.moveTo(0,-20);c.lineTo(20,0);c.lineTo(0,20);c.lineTo(-20,0);c.closePath();
  c.fillStyle=lit?'#124639':'#872515';c.fill();
  c.strokeStyle='#311a11';c.lineWidth=5;c.stroke();c.strokeStyle=edge;c.lineWidth=2;c.stroke();
  c.beginPath();
  if(u.kind==='archer'){
   c.moveTo(-9,-8);c.quadraticCurveTo(7,-9,8,9);c.lineTo(-9,-8);
   c.moveTo(-8,8);c.lineTo(8,-8);c.lineTo(4,-8);c.moveTo(8,-8);c.lineTo(8,-4)
  }else{
   c.moveTo(-9,9);c.lineTo(-4,4);c.moveTo(-9,0);c.lineTo(0,9);
   c.moveTo(-6,2);c.lineTo(4,-8);c.lineTo(9,-9);c.lineTo(8,-4);c.lineTo(-2,6)
  }
  c.stroke();
  const pulse=Math.sin(t*6)*2;
  c.rotate(Math.atan2(u.y-36-y,u.x-x)-Math.PI/2);
  c.beginPath();c.moveTo(-5,23+pulse);c.lineTo(0,28+pulse);c.lineTo(5,23+pulse);c.stroke();
  c.restore()
 }
 // The two drum strokes spread along the ground, below enemy warnings.
 // Batch each pass so a full squad costs the same number of paints.
 function rally(beat,age,units){
  c.save();c.translate(beat.x,beat.y);c.scale(1,.44);
  for(let i=0;i<2;i++){
   const k=(age-i*.165)/.55;
   if(k<0||k>=1)continue;
   const r=46+(i?226:145)*k*(2-k);
   c.globalAlpha=(1-k*k)*(i?.94:.76);
   c.beginPath();
   for(let j=0;j<8;j++){
    const a=(j+.5)*Math.PI/4,lo=a-.32,hi=a+.32;
    c.moveTo(r*Math.cos(lo),r*Math.sin(lo));c.arc(0,0,r,lo,hi);
    c.arc(0,0,r-5*(1-k),hi,lo,true);c.closePath();
    const x=Math.cos(a),y=Math.sin(a);
    c.moveTo(x*(r+17),y*(r+17));
    c.lineTo(x*(r+4)-y*6,y*(r+4)+x*6);
    c.lineTo(x*(r+4)+y*6,y*(r+4)-x*6);c.closePath()
   }
   c.strokeStyle='#a35618';c.lineWidth=3;c.stroke();
   c.fillStyle=i?'#fff4b7':'#ffca67';c.fill();
   ellipse(0,0,r-9,r-9,null,'#ffe7a4aa',2)
  }
  c.restore();
  if(!beat.count)return;
  c.save();c.globalAlpha=Math.min(1,(.8-age)*4);
  c.beginPath();
  for(const u of units)if(u.drumGain>0&&u.hp>0){
   const x=u.x+(u.hero?33:20),y=u.y-7-18*age;
   c.moveTo(x-7,y);c.lineTo(x+7,y);c.moveTo(x,y-7);c.lineTo(x,y+7)
  }
  c.lineWidth=9;c.strokeStyle='#12392e';c.stroke();
  c.lineWidth=5;c.strokeStyle='#95ffca';c.stroke();c.restore()
 }
 // A cropped battle still needs a way to reach threats behind the camera.
 // One pennant per flank selects the boss or nearest foe, with a separate
 // destination for the cart or gate. The touch area is at least 44 CSS px.
 function flankPins(b,v,alert){
  const g=v.general;
  for(const dir of [-1,1]){
   const outside=u=>u.hp>0&&dir*(cam.x+cam.k*u.x-640)>span/2-4;
   let foe=null,count=0;
   for(const u of b.units)if(!u.ally&&!u.fixed&&u!==bowPin?.u&&outside(u)){
    count++;
    if(!foe||u.boss||!foe.boss&&Math.abs(u.x-g.x)<Math.abs(foe.x-g.x))foe=u
   }
   let inset=3;
   function pin(u,label){
    const lock=v.manual?.target===u||b.player.pursuit===u,good=lock||u.ally;
    const danger=alert&&u===b.objective;
    const tint=danger?'#ffd39a':good?'#9cffe2':'#ffcd81',w=64,h=30;
    const x=640+dir*(span/2-(inset+w/2)*pixel);
    // On short screens the lower corners are still playable ground. Find
    // room for the full touch rectangle, not just the lettering. Keep that
    // row until the pin disappears or someone enters the reserved area.
    const mid=(x-panX)/cam.k,wide=w*pixel/cam.k;
    const key=dir*(u.fixed?2:1),last=flankRows.get(key);
    const rows=[720-22*pixel,22*pixel,720-68*pixel,68*pixel,360];
    const open=row=>{
     const top=(row-22*pixel-panY)/cam.k,end=top+44*pixel/cam.k;
     return !blocked(mid,wide,top,end)&&!b.units.some(a=>a.hp>0&&
      Math.abs(a.x-mid)<wide/2+(a.fixed?58:31)&&a.y+10>top&&a.y-(a.hero||a.boss?84:58)<end)
    };
    const y=last&&open(last)?last:rows.find(open)??rows[0];
    flankRows.set(key,y);
    flanks.push({x,y,w:w*pixel,u});inset+=w+4;
    c.save();c.translate(x,y);c.scale(pixel,pixel);c.lineJoin='round';
    c.beginPath();c.moveTo(dir*31,0);c.lineTo(dir*21,-h/2);
    c.lineTo(-dir*30,-h/2);c.lineTo(-dir*30,h/2);c.lineTo(dir*21,h/2);c.closePath();
    c.fillStyle=danger?'#981e0df5':good?'#0d3733f5':'#521f16f2';c.fill();
    c.lineWidth=3;c.strokeStyle='#160f0cc9';c.stroke();c.lineWidth=1;c.strokeStyle=tint;c.stroke();
    c.beginPath();c.moveTo(dir*16,-5);c.lineTo(dir*21,0);c.lineTo(dir*16,5);
    c.lineWidth=2;c.stroke();
    text(danger?'救粮':label,-dir*7,5,13,danger?'#fff5d7':good?'#cbffec':'#ffebbe');c.restore()
   }
   if(foe)pin(foe,foe.boss?'首领':(foe.kind==='wolf'?'狼':'敌')+' ×'+count);
   else flankRows.delete(dir);
   if(b.objective&&outside(b.objective))pin(b.objective,v.cart?'粮车':'城门')
   else flankRows.delete(dir*2)
  }
 }
 // Frame a duel or a close encounter with the tiger. Leave room to roll away from
 // the opponent even when the two fighters are rapidly moving apart.
 function duelFrame(dt,g,rival,reach,ceiling,floor,limit=1.8){
  const left=Math.min(reach.left,rival.x),right=Math.max(reach.right,rival.x);
  const head=Math.min(g.y-96,rival.y-(rival.kind==='tiger'?143:110)),feet=Math.max(reach.bottom,rival.y);
  const dx=Math.abs(g.x-rival.x),dy=Math.abs(g.y-rival.y);
  const desired=Math.min(limit,1060/(dx+165),495/(dy+108),
   (floor-ceiling)/(feet-Math.min(reach.top,head)));
  const ease=cam.set?1-Math.exp(-10*dt):1;
  // Ease towards the preferred composition, with hard stops for the
  // first frame after rotation and for dashes faster than the follow camera.
  const cap=Math.min(1196/(right-left),(floor-ceiling)/(feet-reach.top),(floor-ceiling)/(feet-head));
  cam.k=Math.min(cap,Math.max(1,cam.k+ease*(desired-cam.k)));
  const z=cam.k;
  const x=640-z*(g.x+rival.x)*.5,y=415-z*(g.y+rival.y)*.5;
  cam.x=z<1?640*(1-z):clamp(cam.x+ease*(x-cam.x),1280*(1-z),0);
  cam.y=clamp(cam.y+ease*(y-cam.y),720*(1-z),0);
  cam.set=true;
  const bottom=floor-z*feet;
  const top=ceiling-z*Math.min(reach.top,head);
  return {left:42-z*left,right:1238-z*right,top,bottom}
 }
 // Never delay the first visible frame. On subsequent ready frames the
 // sprite cache can absorb a small part of the first wave's painting cost.
 let prepare=null,started=false;
 // Read the direction of the approaching column even when the camera
 // crops it out. Short inward pennants stay distinct from a roll target.
 function approach(g,angle,t){
  const k=compact?1.16:1;
  c.save();c.translate(g.x,g.y);c.scale(1,1/1.15);c.rotate(angle);c.lineJoin='round';
  const glow=c.createLinearGradient(84,0,209,0);
  glow.addColorStop(0,'#48ffd500');glow.addColorStop(.45,'#63ffda66');glow.addColorStop(1,'#48ffd500');
  c.fillStyle=glow;c.beginPath();c.moveTo(84,-6);c.lineTo(209,-16);
  c.lineTo(209,16);c.lineTo(84,6);c.closePath();c.fill();
  for(let i=0;i<4;i++){
   const phase=(t*1.35+i/4)%1;
   const x=204-114*phase,w=k*(11+phase*4);
   c.globalAlpha=Math.min(1,phase*6,(1-phase)*5);
   c.beginPath();c.moveTo(x-9*k,0);c.lineTo(x+6*k,-w);c.lineTo(x+3*k,0);
   c.lineTo(x+6*k,w);c.closePath();c.strokeStyle='#0b342e';c.lineWidth=3.5*k;c.stroke();
   c.fillStyle=phase>.65?'#f9f6b5':'#91ffdd';c.fill()
  }
  c.restore()
 }
 function draw(dt,preview,panels=[],loss=0,wallDt=dt,bearing=null){
  if(dirty)fit()
  const b=battle,v=b.view,g=v.general,t=v.time;
  // Reserve a stable strip for the controls. Portrait controls lie outside
  // the canvas. Keep the breach in view while the gate can still be targeted.
  const wheel=!v.command&&panels.find(p=>p.wheel&&p.top>450&&p.top<720);
  const reach=(wheel||b.m.duel)&&b.rollBounds();
  const floor=wheel?Math.min(560,wheel.top-(compact?30:24)):680;
  const ceiling=wheel?150:40;
  let frame;
  // After a downward roll, the top status panel would cover the leap.
  // Use the same bounds as a duel but keep a group shot for the wolves.
  const tiger=!b.m.duel&&b.m.id===5&&wheel&&!cut&&b.units.find(u=>u.boss&&u.hp>0);
  if(v.command){
   // A map is a pointing surface. Its first frame must use exactly the
   // same transform as a paused order, even in the middle of a hit.
   cam.k=1;cam.x=cam.y=0
  }else if(tiger){
   cam.set=true;
   frame=duelFrame(wallDt,g,tiger,reach,ceiling,floor,1.16)
  }else if(b.m.duel){
   const rival=b.units.find(u=>u.boss)||{x:864,y:348};
   frame=duelFrame(dt,g,rival,reach,ceiling,floor)
  }else if(cut){
   // At full portrait height the framing itself supplies all the zoom.
   // Preserve the whole vertical play area and the room to dodge at either edge.
   cam.k=clamp(1.16-cut/1800,1,1.16);
   cam.x=clamp(640-cam.k*g.x,1280*(1-cam.k)-cut,cut);
   cam.y=clamp(360-cam.k*g.y,720*(1-cam.k),0);
   if(v.gate)cam.y*=clamp((g.y-418)/120,0,1)
  }else{
   // Preserve the 60 Hz follow shot independently of display refresh.
   cam.k+=(1.16-cam.k)*(1-Math.pow(.84,Math.max(0,wallDt)*60));
   cam.x=clamp(640-cam.k*g.x,1280*(1-cam.k),0);cam.y=clamp(360-cam.k*g.y,720*(1-cam.k),0);
  }
  const z=cam.k;
  const shake=!v.command&&dt>0&&v.won===null?v.shake:0;
  panX=cam.x+Math.sin(t*109)*shake*.5;panY=cam.y+Math.sin(t*137)*shake*.5;
  // Apply to the whole scene, including hit testing. Never move just the
  // arrow: the point under its tip is the actual destination of the roll.
  if(frame){
   panX=clamp(panX,frame.left,frame.right);
   panY=clamp(panY,frame.top,frame.bottom)
  }else if(!cut){
   // The gate's destruction animation lasts half a second of battle time.
   const progress=v.gate?b.objective.dead:1;
   const entrance=v.gate?cam.y*clamp((g.y-418)/120,0,1):cam.y;
   const field=reach?Math.min(cam.y,floor-z*reach.bottom):cam.y;
   panY+=entrance-cam.y+(field-entrance)*progress*progress*(3-2*progress)
  }
  c.setTransform(factor,0,0,factor,-cut*factor,0);c.save();c.translate(panX,panY);c.scale(z,z);
  // A wide duel can require less than 1× zoom. Keep the scenery covering
  // the viewport while every fighter and telegraph uses the world transform.
  const backScale=Math.max(1,1/z);
  const backX=z<1?-panX/z:0,backY=frame?-Math.max(0,panY)/z:0;
  box(backX-8,backY-8,1296*backScale,736*backScale,'#836d50');
  if(image.complete&&image.naturalWidth)c.drawImage(image,backX-4,backY-4,1288*backScale,728*backScale);
  // At the south boundary the camera may reveal a narrow strip below the
  // artwork. Fade the unplayable foreground into the existing dark vignette.
  const edgeY=backY+720*backScale,bleed=(720-panY)/z-edgeY;
  if(bleed>-40){
   const edge=c.createLinearGradient(0,edgeY-80,0,edgeY+3);
   edge.addColorStop(0,'#0d0d0900');edge.addColorStop(1,'#0d0d09');
   c.globalAlpha=Math.min(1,1+bleed/40);
   box(backX-8,edgeY-80,1296*backScale,82+bleed,edge);c.globalAlpha=1
  }
  if(v.gate)paintSiegeGate(c,b.objective,t)
  if(v.beat&&t-v.beat.at<.8)rally(v.beat,t-v.beat.at,b.units);
  if(!v.command){
   const lock=v.manual?.target||b.player.pursuit;
   if(lock&&lock.hp>0){
    const r=lock.fixed?86:lock.boss?56:36;
    c.save();c.translate(lock.x,lock.y);c.scale(1,.48);c.rotate(t*1.4);c.setLineDash([r*1.12,r*(Math.PI/2-1.12)]);
    ellipse(0,0,r,r,'#f382411a','#ffcc80',4);c.restore()
   }else if(v.manual){ellipse(v.manual.x,v.manual.y,22+3*Math.sin(t*8),12,null,'#ffedb7',2)}
  }
  if(v.command)box(0,0,1280,720,'#10252530');
  else artRange(preview,g);
  if(bearing!==null&&!b.zones.length&&!v.command&&v.order==='group'&&!g.dash)approach(g,bearing,t);
  const next=b.zones.find(h=>h.salvo);
  for(const h of b.zones)warning(h,t,g,next);
  if(preview?.counter&&g.kind==='bow')arrowSight(g,preview.shape,t);
  const flag=v.command&&commandMark(b,v,t);
  // The troop order survives a camera change. Keep this separate from
  // the current fighter's gold pursuit arc, even when both target one foe.
  if(v.order==='focus'&&b.focusCount()){
   const target=b.focusTarget();
   if(target)Fx.focus(c,target,t,compact)
  }
  for(const h of b.zones)if(!h.src)fireRain(h,b.m.id===7);
  Fx.ground?.(c);
  for(const l of b.loot){ellipse(l.x,l.y,20,8,'#8ac49066');let y=l.y-10-Math.sin(5*t)*4;ellipse(l.x,y,10,10,'#2b8661','#b7f7b2',2);box(l.x-5,y-1.5,10,3,'#f1fad7');box(l.x-1.5,y-5,3,10,'#f1fad7')}
  for(const a of b.strokes)if(a.kind==='guard')paintArt(a);
  for(const u of b.units)if(u.hp>0&&u.ward>0){
   const r=u.fixed?67:u.hero?32:20;
   c.globalAlpha=Math.min(1,u.ward*3);
   ellipse(u.x,u.y,r,r*.39,'#80ffca23','#86ffe0ab',2);
   c.globalAlpha=1
  }
  if(g.hp>0){ellipse(g.x,g.y,36,14,'#ffd57533','#ffecaa',2.3);ellipse(g.x,g.y,42,18,null,'#ffdfa78e',1)}
  const danger=g.hp>0&&b.threatened(g);
  let selected=false;
  const list=b.units.filter(u=>u.dead<1&&u.kind!=='gate').sort((a,d)=>a.y-d.y);
  for(const u of list){
   if(u.fixed){if(u.hp>0)prop(u);continue}
   if(u===g&&g.hp>0&&!v.command&&!b.m.duel&&paintSelected(u,t)){
    selected=true;continue
   }
   const front=u!==g&&u.ally&&u.y>=g.y&&u.y-g.y<61&&g.hp>0;
   if(front){
    const d=Math.hypot(u.x-g.x,(u.y-g.y)*.72);
    c.globalAlpha=clamp((d-19)/36,.36,1)
   }
   paintFighter(c,u,t);if(front)c.globalAlpha=1
  }
  for(const a of b.strokes)if(a.kind!=='guard')paintArt(a);
  for(const a of b.bolts){
   const k=1-a.ttl/a.full,dx=a.ex-a.x,dy=a.ey-a.y;
   const x=a.x+dx*k,y=a.y+dy*k-28*Math.sin(Math.PI*k);
   const pursuit=a.follow&&a.follow===b.report.breaks&&a.target.broken>0&&a.target.hp>0;
   c.save();
   if(pursuit){
    // Trace the last fraction of the actual flight, never beyond the bow.
    const start=Math.max(0,k-.16/a.full),sx=a.x+dx*start,sy=a.y+dy*start-28*Math.sin(Math.PI*start);
    const trail=c.createLinearGradient(sx,sy,x,y);
    trail.addColorStop(0,'#32f4cf00');trail.addColorStop(.68,'#4cf6d5ce');trail.addColorStop(1,'#faffde');
    c.beginPath();c.moveTo(sx,sy);
    for(let i=1;i<=6;i++){
     const f=start+(k-start)*i/6;
     c.lineTo(a.x+dx*f,a.y+dy*f-28*Math.sin(Math.PI*f))
    }
    c.strokeStyle=trail;c.lineWidth=compact?13:10;c.globalAlpha=.44;c.stroke();
    c.lineWidth=compact?6:4;c.globalAlpha=1;c.stroke()
   }
   c.translate(x,y);c.rotate(Math.atan2(dy-87*Math.cos(k*Math.PI),dx));
   if(pursuit){
    c.scale(compact?1.45:1.18,1.36);
    ellipse(-4,0,11,6,'#8bffe2b0');box(-29,-2,29,4,'#163f38');box(-30,-1,31,2,'#fff5af');
    c.beginPath();c.moveTo(6,0);c.lineTo(-8,-5);c.lineTo(-4,0);c.lineTo(-8,5);c.closePath();
    c.fillStyle='#faffde';c.fill();c.restore();continue
   }
   if(v.cart&&!a.src.ally&&a.target===b.objective){
    const trail=c.createLinearGradient(-95,0,-12,0);
    trail.addColorStop(0,'#ff581900');trail.addColorStop(.76,'#fd611ede');trail.addColorStop(1,'#fff1b2');
    box(-95,-2.5,86,5,trail);c.scale(compact?1.6:1.32,1.45)
   }
   box(-31,-1,32,2,'#2c1d11');box(-29,-2,5,4,a.src.ally?'#ffb43c':'#ac3430');box(-6,-2,7,4,'#f8eecc');c.restore()
  }
  if(v.cart)for(const h of b.zones)if(h.src?.boss)volley(h,t);
  Fx.draw(c,dt);
  if((v.command||b.m.id===3&&!b.m.duel)&&b.zones.some(z=>!z.src))troopMarks(list,g,b.inFire);
  if(v.cart&&b.zones.length)troopMarks(list,g,b.inVolley);
  if(b.m.id===2&&!b.m.duel&&b.zones.length)troopMarks(list,g,b.inLance);
  if(b.m.id===4&&b.zones.length)troopMarks(list,g,b.inCut);
  if(b.m.id===7&&!b.m.duel&&b.zones.some(z=>z.tide))troopMarks(list,g,b.inTide,true);
  if(selected)revealSelected(danger);
  const guide=b.escapeGuide();
  placed.length=0;
  // DOM panels are fixed to the screen. Invert the same transform (including
  // shake) used to paint units before claiming space for names and hit numbers.
  for(const q of panels)reserve((cut+(q.left+q.right)*.5*span/1280-panX)/z,(q.right-q.left)*span/1280/z,(q.top-panY)/z,(q.bottom-panY)/z);
  if(v.cart)cartCover(b,t,guide);
  const tip=windStep(g,guide,t);
  if(flag)banner(flag,t);
  const raid=v.cart?b.cartAlert():null;
  if(v.cart)markAttacker(b.reliefTarget(raid)||b.raider(),v.manual?.target,t);
  if(!b.m.duel||next)nameplates(list,g,tip,next,v.command,loss);
  else if(tip)reserve(tip.x,tip.w,tip.top,tip.bottom);
  if(!b.m.duel&&g.hp>0)leader(g,danger,t-v.takeoverAt);
  // Reserve space for names, ability callouts and then damage. Move a
  // number only upwards during its lifetime so it doesn't snap back down.
  for(const ability of [true,false])for(const a of b.labels){
   if((a.z===20)!==ability)continue;
   const w=ability?a.t.length*20:Math.max(42,a.t.length*13);
   const base=a.y+(b.m.duel?22:0)-(.78-a.ttl)*56;
   let x=a.x+(a.slide||0),y=base-(a.lift||0);
   if(cut){
    const pos=panX+z*x;
    if(pos<cut||pos>1280-cut)continue;
    x=clamp(x,(cut+5-panX)/z+w/2,(1275-cut-panX)/z-w/2)
   }
   const collides=()=>blocked(x,w,y-a.z,y+3);
   while(collides()&&base-y<115)y-=30;
   if(base-y>115||panY+z*y<(b.m.duel?129:compact?34:106)){
    // Start beside a crowded nameplate, then rise in one lane for the rest
    // of the animation. Don't move a number to a different fighter mid-hit.
    // In a barrage, don't spread incidental hits across the entire fight.
    if(a.lift!==undefined||(!ability&&b.labels.length>6&&a.unit!==g.id))continue;
    const first=a.x>g.x?1:-1;
    let found=false;
    for(const offset of ability?[68,106,148]:[45,73]){
     for(const dir of [first,-first]){
      x=a.x+dir*offset;
      if(panX+z*(x-w/2)<5+cut||panX+z*(x+w/2)>1275-cut)continue;
      for(y=base;y<=base+(ability?105:70);y+=24){
       if(panY+z*y<(b.m.duel?129:34)||collides())continue;
       a.slide=x-a.x;found=true;break
      }
      if(found)break
     }
     if(found)break
    }
    if(!found)continue
   }
   a.lift=base-y;
   reserve(x,w,y-a.z,y+3);
   c.globalAlpha=Math.min(1,a.ttl*4);text(a.t,x,y,a.z,a.col)
  }
  c.globalAlpha=1;
  const warm=b.m.scene!=='temple';
  for(const [x,y,d,i] of particles){c.globalAlpha=.58*d;c.fillStyle=warm?'#ffdb84':'#92fff3';const xx=(x+t*17*d)%1280,yy=720-((y+t*28*d)%720);c.fillRect(xx+12*Math.sin(t*d+i),yy,3*d,5*d)}
  c.globalAlpha=1;c.restore();
  const shade=c.createLinearGradient(0,0,0,720);shade.addColorStop(0,'#100e0cb0');shade.addColorStop(.20,'#05070100');shade.addColorStop(.8,'#05070100');shade.addColorStop(1,'#0d0d09bf');box(0,0,1280,720,shade);
  if(v.flash>0){c.globalAlpha=v.flash;box(0,0,1280,720,'#b52c15');c.globalAlpha=1}
  if(v.streak>1){
   // Transform the HUD bounds into world space, including camera shake.
   const free=([x,y])=>!blocked((x-cut-47-panX)/z,104/z,(y-29-panY)/z,(y+8-panY)/z);
   if(!streakSlot||!free(streakSlot))streakSlot=streakSlots.find(free);
   if(streakSlot)text(v.streak+' 连斩',streakSlot[0]-cut,streakSlot[1],26,'#ffd384','right')
  }else streakSlot=null
  flanks.length=0;
  if(cut&&!v.command&&!b.m.duel&&v.won===null)flankPins(b,v,raid?.urgent||raid?.cleanup);
  if(!started){
   started=true;
   if(!v.wave&&!b.m.duel&&b.openingRanks&&paintFighter.prepare){
    const kinds=b.openingRanks();
    if(kinds.length)prepare=paintFighter.prepare(kinds)
   }
  }else if(prepare&&(v.wave||v.won!==null||dt>0&&prepare()))prepare=null
 }
 return {target,draw,resize,get fighterX(){return cam.x+cam.k*battle.view.general.x}}
}
