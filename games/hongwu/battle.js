'use strict';
const Battle=(()=>{
const C=World.clamp,D=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.15),R=(a,b)=>a+Math.random()*(b-a);
const life=u=>!!u&&u.hp>0;
// Warning markers and damage share the battleground's foreshortened coordinates.
function distanceToAxis(z,u){
 let x=z.x,y=z.y;
 if(z.from){
  const dx=z.from.x-x,dy=z.from.y-y;
  const t=C(((u.x-x)*dx+(u.y-y)*dy*1.15**2)/(dx*dx+(dy*1.15)**2||1),0,1);
  x+=dx*t;y+=dy*t;
 }
 return Math.hypot(u.x-x,(u.y-y)*1.15)
}
function contains(z,u){
 const d=distanceToAxis(z,u);
 return d<z.r&&d>=(z.inner||0)
}
const openingTime=1.6,artImmunity=.34,rollImmunity=.39;
const canHeal=u=>u.ally&&life(u)&&!u.fixed&&u.hp<u.max;
// The HUD rounds each endpoint up. Never spend a bottle or take a drop
// from a wounded teammate for a change invisible on that scale.
const missingHP=u=>Math.ceil(u.max)-Math.ceil(u.hp);
const afterDose=u=>Math.min(u.max,u.hp+u.max*.45);
const afterDrum=u=>Math.min(u.max,u.hp+u.max*.15);
function axePractice(s,mode,approach=0){
 if(mode!=='break'&&mode!=='roll')throw new RangeError('Unknown axe practice mode');
 return create({...s,active:0},World.missions[0],()=>{},()=>{},1.32,{mode,approach})
}
function create(s,m,finish,notify,difficulty=1,practice=null){
 const units=[],bolts=[],strokes=[],zones=[],loot=[],labels=[],party=[],keys=new Set(),player={};
 let rainId=0;
 const duel=!!m.duel,gate=!duel&&m.scene==='wall',cart=!duel&&m.id===1;
 const lanceWarning=.6;
 if(duel)difficulty=1;
 const report={drums:0,drumTimes:[],drumLosses:{},drumHealing:0,medHealing:0,warded:0,breaks:0,followHits:0,followDamage:0,intercepts:0,arrowEscapes:0,lanceEscapes:0,time:0,issued:0,orders:0,refusals:[],wounded:[],casualties:[],saved:0,kills:0,losses:0,dodges:0,cart:0,performance:s.heroes.map(()=>({used:false,taken:0,damage:0,dodges:0,kills:0,lead:0}))};
 let time=0,flash=0,shake=0,ready=1,fire=4,wave=0,next=-1,won=null,done=false,command=false,rate=1,order='push',manual=null,meds=duel?1:2,beat=null,drum=0,war=0,parry=0,zoom=1,streak=0,streakCD=0,holding=0,unitId=1,hover=null;
 const lake=m.id===3&&!duel;
 if(lake){report.rainHits=0;report.rainEscapes=0}
 const pool=m.id===7&&!duel;
 if(pool)report.tides=[];
 const resistance=s.heroes.map((h,i)=>h.open&&!duel?Intel.refuse(s,i):0);
 const active=duel?m.hero:s.active,stats=duel?World.duelStats(active):World.stats(s,active);
 if(practice||!duel&&m.id===0&&!s.wins[0]&&active===0)report.axe={hits:0,damage:0,cooling:0};
 let general,objective;
 function add(kind,x,y,hp,speed,pow,range,extra={}){
  const u={id:unitId++,kind,x,y,hp,max:hp,speed,pow,range,attack:0,dash:0,hurt:0,dead:0,vx:0,vy:0,face:-1,seed:R(1,100),cool:R(.1,.8),dodge:0,cd:0,special:2,ward:0,immune:0,rolling:0,refuse:0,hold:0,combo:0,comboT:0,skin:0,ally:false,hero:false,boss:false,...extra};
  units.push(u);return u
 }
 function say(u,t,col='#ffe9ad',z=18){
  let x=C(u.x+R(-15,15),42,1238),y=u.y-(u.hero?127:u.boss?151:u.fixed?100:61);
  if(z<20&&labels.some(a=>a.unit===u.id&&a.ttl>.72))return;
  for(let i=0;i<4&&labels.some(a=>Math.abs(a.x-x)<32&&Math.abs(a.y-y)<18);i++){x+=26*(x<640?1:-1);y-=10}
  labels.push({x,y,unit:u.id,t,col,z,ttl:.78})
 }
 function event(msg){notify(msg)}
 s.heroes.forEach((h,i)=>{
  if(!h.open||(duel||practice)&&i!==active)return;
  const st=duel?stats:World.stats(s,i);
  const u=add(h.kind,320+(i===active?110:0),360+(i===active?0:[65,-78,110,15][i]),st.hp,243,st.power,st.range,{hero:true,ally:true,face:1,skin:i,name:h.name,st,fast:!duel&&h.feats.includes('踏风'),protect:!duel&&h.feats.includes('护粮')});
  party[i]=u;report.performance[i].used=true
 });
 general=party[active];
 const num=duel||practice?0:World.deploy(s,m);
 for(let i=0;i<num;i++)add(i%4===3?'bow':i%2?'guard':'spear',215-Math.floor(i/6)*42,238+i%6*59,stats.troopHp,108+R(-9,12),stats.troopDmg,i%4===3?305:72,{ally:true,face:1,group:i%3});
 if(gate||cart)objective=add(gate?'gate':'cart',gate?664:357,gate?206:389,(gate?510+m.tier*86:560)*(gate?difficulty:1),0,0,0,{fixed:true,ally:cart,name:cart?'粮车':'城门'});
 if(cart)report.wagon={max:objective.max,reached:0,damage:[0,0,0],arrows:[0,0],firstHold:null};
 // Spread the escort beyond the wagon's own arrow circle, within the
 // 150-unit rally area. Assign once so a casualty never rotates the line.
 if(cart){
  const guard=units.filter(u=>u.ally&&!u.fixed&&!u.hero);
  const posts=guard.map((_,i)=>{
   const angle=2*Math.PI*(i+.5)/guard.length;
   return {x:objective.x+Math.cos(angle)*122,y:objective.y+Math.sin(angle)*122/1.15}
  }).sort((a,b)=>b.x-a.x);
  for(const u of guard)u.post=u.kind==='bow'?posts.shift():posts.pop();
 }
 const rivals=ally=>units.filter(u=>u.ally!==ally&&life(u));
 const closest=(u,a)=>{let v,min=1e6;for(const b of a){const d=D(u,b);if(d<min){min=d;v=b}}return v};
 function spawnBoss(x,y){
  const hp=duel?m.hp:(425+m.tier*185)*(m.side?1.15:1)*difficulty;
  const pow=duel?m.pow:(21+m.tier*3.8)*difficulty;
  report.metBoss=true;
  const boss=add(m.type,x,y,hp,duel?(m.type==='tiger'?209:168):m.type==='tiger'?156:107,pow,94,{boss:true,skin:m.id,special:1.25,name:m.boss,broken:0,cast:'',turn:0});
  boss.cool=.8;return boss
 }
 const waveSize=n=>duel?0:(m.side||m.id===0?3:4)+Math.round((m.tier-1)*1.3)+Math.min(3,n-1);
 function rankKind(n,i){
  const wild=m.id===0&&n===1||m.id===5||m.side&&i%2===1;
  return wild?'wolf':i%4===3?'archer':(i+n)%3===0?'guard':'bandit'
 }
 // Preview only the kinds that will move at the signal. No spawning,
 // random numbers or references to the live formation cross this boundary.
 function openingRanks(){
  if(duel||practice||wave)return [];
  const ranks=[];
  function include(kind,ally){
   if(!ranks.some(r=>r.kind===kind&&r.ally===ally))ranks.push({kind,ally})
  }
  for(let i=0;i<waveSize(1);i++)include(rankKind(1,i),false);
  for(const u of units)if(u.ally&&!u.fixed&&!u.hero)include(u.kind,true);
  return ranks
 }
 function spawn(){
  wave++;next=-1;const last=wave===m.waves;
  if(cart)report.wagon.reached=wave;
  const size=waveSize(wave);
  for(let i=0;i<size;i++){
   const kind=rankKind(wave,i),wild=kind==='wolf';
   const bow=kind==='archer',arm=kind==='guard',rear=(cart||m.id===3)&&i%3===1;
   const unit=add(kind,rear?56+R(0,58):850+R(0,330),195+((i*107+wave*57)%384),Math.round((64+15*m.tier+wave*5)*(wild?.93:arm?1.36:1)*difficulty),wild?145:bow?97:arm?82:108,(8+2.4*m.tier)*(wild?.87:1)*difficulty,bow?305:66,{face:rear?1:-1,ambush:rear,focus:cart&&i%2===1});
   unit.cool=R(.75,1.4)
  }
  if(last)spawnBoss(duel?864:1062,348);
  event(last?'首领现身 · '+m.boss:'第 '+wave+' 波 · '+(cart?'敌军正在包抄粮车':m.id===0&&wave===1?'狼群来袭':'敌军来袭'));
  Fx.sound(last?'warn':'start')
 }
 function creditDodge(u){
  if(u.evade===u.evadeCount)return;
  u.evade=u.evadeCount;report.dodges++;report.performance[u.skin].dodges++;say(u,'闪避','#cdeae6')
 }
 // The warning and the actual strike use the same modifiers and rounding.
 const hitSize=(u,atk,roll,after=0)=>Math.max(1,Math.round(atk*roll*(u.ally&&war>after+1e-9?.78:1)*
  (u.ally&&order==='hold'?.8:1)*(u.hero&&u.protect?.93:1)));
 const guardedHit=d=>Math.max(1,Math.round(d*.7));
 function receive(src,u,atk,crit=false,hazard=false){
  if(!u||!life(u)||done)return;
  if(u.immune>0){if(u.hero&&u.rolling>0)creditDodge(u);return}
  if(u.boss){
   const armored=duel&&!report.breaks;
   atk*=u.cast?.24:u.broken>0?1.5:armored?.45:1
  }
  if(u.boss&&u.hp<u.max*.3&&src?.st?.skill===0)atk*=1.5;
  let d=hitSize(u,atk,R(.89,1.09));
  if(u.ward>0){
   const reduced=guardedHit(d);
   report.warded+=Math.min(u.hp,d)-Math.min(u.hp,reduced);d=reduced
  }
  d=Math.min(d,u.hp);u.hp-=d;u.hurt=1;
  if(cart&&u===objective&&wave)report.wagon.damage[wave-1]+=d;
  if(cart&&hazard&&src?.boss&&u.hero)u.volleyHit=src.turn;
  if(report.axe&&hazard&&src?.boss&&u===party[0]){
   report.axe.hits++;report.axe.damage+=d;
   if(u.cd>0)report.axe.cooling++
  }
  if(u.hero)report.performance[u.skin].taken+=d;
  if(src?.hero){report.performance[src.skin].damage+=d;report.performance[src.skin].lead+=.22}
  if(u===general){flash=.28;shake=3;Fx.sound('hit')}
  if(src===general||u===general||u.boss||u.fixed||crit)say(u,(crit?'! ':'')+Math.ceil(d),u.ally?'#ffaaa0':crit?'#ffda6a':'#fff5d5',crit?24:17);
  if(src===general||u===general||u.hp<=0)Fx.emit(crit?'crit':'hit',u.x,u.y-(u.boss?51:31),src?.face||1);
  if(!life(u)){
   u.dead=.001;u.attack=0;u.vx=u.vy=0;Fx.emit('death',u.x,u.y);
   if(!u.ally){
    if(u.fixed){Fx.sound('breach');event('城门已破 · 扫清残军');return}
    if(src?.st?.skill===1&&life(src)&&src.hp<src.max){src.hp=Math.min(src.max,src.hp+24);Fx.emit('heal',src.x,src.y)}
    report.kills++;if(src?.hero){report.performance[src.skin].kills++;if(src===general){streak++;streakCD=3.4;Fx.sound('crit')}}
    if(!duel&&(report.kills%4===0||u.boss))loot.push({x:u.x,y:u.y,life:16});
    if(u.boss){if(cart)report.bossDefeated=true;clearCast(u);shake=9;event(m.boss+' 已败')}
   }else if(!u.fixed){
    if(!u.hero){
     // Only the final blow counts, even when several hazards land together.
     const source=hazard?(src?'special':'fire'):src?.boss?'boss':src?.kind||'other';
     report.losses++;report.casualties.push({wave,time,source});
     // A beat in paused command mode can share this timestamp but come
     // after the hit. Record the actual state here, not from the timeline.
     const losses=report.drumLosses[source]??={before:0,active:0,cooling:0,ready:0};
     losses[war>0?'active':!beat?'before':drum>0?'cooling':'ready']++
    }else{
     report.wounded.push(u.name);event(u.name+' 负伤退阵');
     if(u===general){const v=party.find(life);if(v)switchTo(v.skin)}
    }
   }
  }
 }
 function stride(u,x,y,speed,dt,stop=0){
  const dx=x-u.x,dy=y-u.y,f=Math.hypot(dx,dy);
  if(f<=stop)return;
  const k=Math.min(speed,(f-stop)/dt)/f;u.vx=dx*k;u.vy=dy*k;u.x+=u.vx*dt;u.y+=u.vy*dt;
  if(Math.abs(dx)>4)u.face=dx>0?1:-1
 }
 // Count only the player's normal attacks during a break, after mitigation
 // and the HP cap. An arrow must start and land in the same opening.
 function strike(u,v,dmg,heavy,follow){
  const before=v.hp;
  receive(u,v,dmg,heavy);
  if(follow&&v.broken>0&&before>v.hp){
   const dealt=before-v.hp;
   v.followHits++;v.followDamage+=dealt;
   report.followHits++;report.followDamage+=dealt
  }
 }
 const flight=(u,d)=>Math.max(.14,d/(u.hero?668:475));
 const arrowHits=(a,v)=>Math.hypot(v.x-a.ex,v.y-24-a.ey)<63;
 function arrow(u,v,dmg,follow){const t=flight(u,Math.hypot(v.x-u.x,v.y-u.y));bolts.push({x:u.x,y:u.y-34,ex:v.x,ey:v.y-24,src:u,target:v,ttl:t,full:t,dmg,follow:follow&&v.broken>0?report.breaks:0});if(u.hero||Math.random()<.25)Fx.sound('bow')}
 function swing(u,target,enemies,manualHit){
  if(u.cool>0||u.dash>.01||u.hold>0)return;
  const hero=u.hero,bow=u.range>240;
  if(target)u.face=target.x>=u.x?1:-1;
  if(!manualHit&&(!target||D(u,target)>u.range+7))return;
  u.attack=1;u.combo=u.comboT>0?(u.combo+1)%3:0;u.comboT=1.2;
  u.cool=hero?((bow?.57:.40)*(u.combo===2?1.25:1)*u.st.tempo*(manualHit?1:1.32)):u.boss?1.31:R(1.06,1.53);
  const heavy=hero&&u.combo===2,dmg=u.pow*(heavy?1.58:1)*(u.ally&&war>0?1.35:1)*(u===general&&!command?1.13:1);
  if(hero&&!bow){Fx.emit('slash',u.x,u.y,u.face,heavy?'#ffbc61':'#ffeda5');Fx.sound('slash')}
  if(bow&&target&&D(u,target)<=u.range+22){arrow(u,target,dmg*(target.boss&&hero?u.st.anti:1),manualHit);return}
  if(bow)return;
  if(hero){
   const hits=enemies.filter(v=>D(u,v)<=u.range+7&&((v.x-u.x)*u.face>=-24||heavy));
   for(const v of hits)strike(u,v,dmg*(v.boss?u.st.anti:1),heavy,manualHit);
   if(hits.length&&manualHit){shake=heavy?5:1.5;Fx.sound(heavy?'crit':'hit')}
  }else if(target&&D(u,target)<u.range+10)receive(u,target,dmg)
 }
 function thrust(u,target,r){
  const d=D(u,target)||1,scale=1+53/d;
  return {from:{x:u.x,y:u.y},x:C(u.x+(target.x-u.x)*scale,43,1237),y:C(u.y+(target.y-u.y)*scale,197,604),r}
 }
 // A ranged target may sit exactly on the reach boundary. A centred
 // sweep uses the same open outer edge as contains().
 function inReach(u,a,b){
  const d=D(a,b);
  return u.kind==='blade'||u.kind==='bow'?d<=u.st.reach:d<u.st.reach
 }
 // Plan once from live positions. The HUD, auto-caster and damage all use
 // the same footprint. A charging boss takes priority over a manual lock.
 function aimArt(u,enemies,plan){
  const r=u.st.splash;
  if(u.kind==='spear'||u.kind==='guard')return {x:u.x,y:u.y,r};
  const bow=u.kind==='bow',shape=v=>bow?{x:v.x,y:v.y,r}:thrust(u,v,r);
  const select=v=>{if(plan)plan.mark=v;return shape(v)};
  let options=enemies.filter(v=>inReach(u,u,v));
  if(!options.length)return null;
  const lock=u===general&&!command?manual?.target:null;
  const boss=enemies.find(v=>v.cast);
  if(boss&&options.includes(boss))return select(boss);
  if(life(lock))return options.includes(lock)?select(lock):null;
  // A legal aim point can catch a more distant boss in the actual blast
  // or dash lane. Preserve player locks and normal group scoring otherwise.
  if(boss&&(!command||rate<1)){
   const counters=options.filter(v=>contains(shape(v),boss));
   if(counters.length)options=counters
  }
  let target;
  if(bow){
   let best=-Infinity;
   for(const v of options){
    const score=enemies.filter(e=>D(v,e)<r).length+(v.boss?.75:0)-D(u,v)/1200;
    if(score>best){target=v;best=score}
   }
  }
  return select(target||closest(u,options))
 }
 function canHitCast(boss,u){
  if(!boss?.cast||!life(boss)||!u||!life(u)||u.cd>0||u.dash>0)return false;
  const z=aimArt(u,rivals(true));
  return !!z&&contains(z,boss)
 }
 function canCounter(boss,u=general){return !command&&canHitCast(boss,u)}
 function breakOptions(boss){
  const casting=!!boss?.cast&&won===null&&life(boss);
  const count=casting?nearby(boss):0,near=count>=3;
  const counter=casting&&canCounter(boss);
  const other=casting&&!command&&!counter&&party.find(u=>u&&u!==general&&canCounter(boss,u));
  // A ready ally is another option, not a reason to hide the focus order.
  const canFocus=near&&!command&&!counter&&!duel;
  // A personal counter keeps the escort order even when focus could break.
  const returnArt=casting&&command&&rate<1&&(!near||cart&&order==='hold')&&canHitCast(boss,general);
  const returnCover=casting&&command&&rate<1&&cart&&order==='hold'&&!near&&!returnArt&&canCover(general);
  return {count,near,counter,other,canFocus,returnArt,returnCover}
 }
 // A break cancels every remaining boss impact for the whole party. It
 // never clears ambient fire, even if two circles share the same centre.
 function fireOrder(boss,options){
  let fire=null,impact=Infinity;
  for(const z of zones){
   if(z.src){
    if(z.src===boss)impact=Math.min(impact,z.ttl)
   }else if((!fire||z.ttl<fire.ttl)&&contains(z,general)&&z.ttl+.04>general.immune)fire=z
  }
  // Allow a small margin for the end of the art's invulnerable frames.
  const art=options.counter||options.returnArt;
  const first=!!fire&&(!art&&!options.canFocus||
   fire.ttl<impact&&!(art&&fire.ttl<=artImmunity-.04));
  // No RNG in a preview. Include the final simulation step when checking
  // whether a timed buff will still be in force on the impact frame.
  let loss=0;
  if(fire&&life(general)&&won===null){
   const after=fire.ttl+1/60;
   if(general.immune<=after){
    loss=hitSize(general,fire.dmg,1.09,after);
    if(general.ward>after)loss=guardedHit(loss)
   }
  }
  // A focus order can break the cast but grants no invulnerability.
  // In slow orders keep the direct counter visible when it can save both.
  const rescue=!!(command&&rate<1&&options.near&&loss>0&&loss>=general.hp&&
   fire.ttl<=artImmunity-.04&&canHitCast(boss,general));
  // In the pool a grouped squad can be ordered to break the next impact.
  // Keep the personal counter, urgent roll and already buffered actions first.
  const repeatFocus=options.canFocus&&!first&&life(general)&&!pendingRoll&&!pendingArt&&
   (lake&&order==='focus'||pool&&order==='group'&&!fire&&!general.dash&&tideRisk()>0);
  return {fire,first,loss,rescue,repeatFocus}
 }
 // Both impacts can cover the cart. Show the next damaging hit, including
 // the first arrow if the boss targeted someone standing beside the cart.
 const repeated=(u,boss,when)=>boss&&u.struckBy===boss.id&&when-u.struckAt<.48;
 const coverRadius=180;
 function cartThreat(){
  if(!cart||!life(objective)||won!==null)return null;
  let first=null;
  for(const z of zones){
   if(!z.src?.boss||!life(z.src)||z.intercepted||!contains(z,objective))continue;
   if(repeated(objective,z.src,time+z.ttl))continue;
   if(!first||z.ttl<first.ttl)first=z
  }
  return first
 }
 function canCover(u){
  if(!cart||!life(u)||u!==general||u.cd>0||u.dash>0||D(u,objective)>coverRadius)return false;
  const z=cartThreat();
  return !!z&&!canHitCast(z.src,u)
 }
 function canIntercept(u=general){return !command&&canCover(u)}
 function cartGuarded(){
  return cart&&life(objective)&&zones.some(z=>z.intercepted)
 }
 // A blocked arrow still threatens the troops. The second impact cannot
 // hit a soldier who was already struck by this volley.
 let exposedAtDraw=null;
 function inVolley(u){
  return cart&&won===null&&soldier(u)&&zones.some(z=>z.src?.boss&&life(z.src)&&
    !repeated(u,z.src,time+z.ttl)&&contains(z,u))
 }
 function volleyRisk(){
  return cart&&zones.length?units.filter(inVolley).length:0
 }
 function escortCount(){
  return cart?units.filter(u=>u.ally&&u.group===0&&life(u)).length:0
 }
 // Mark the archer actually pursuing the cart. Don't pull the player away
 // from an active boss, or override movement or a command.
 function raider(){
  if(!cart||command||won!==null||!life(objective)||units.some(u=>u.boss&&life(u)))return null;
  return closest(objective,units.filter(u=>u.kind==='archer'&&u.focus&&!u.ally&&life(u)))||null
 }
 // A nearby soldier may be fighting the escort. Count only attackers
 // already in reach whose normal target selection points at the wagon.
 function cartAlert(){
  if(!cart||!report.metBoss||won!==null||!life(objective))return null;
  let target=null,count=0,soonest=Infinity;
  for(const e of units){
   if(e.ally||e.boss||e.fixed||!life(e)||!canHit(e,objective))continue;
   if(!e.focus&&closest(e,rivals(false))!==objective)continue;
   count++;
   const flightTime=e.range>240?flight(e,Math.hypot(e.x-objective.x,e.y-objective.y)):0;
   // A manual lock on an attacker stays put as cooldowns count down.
   const when=manual?.target===e?-1:Math.max(e.cool,e.hold)+flightTime;
   if(when<soonest){target=e;soonest=when}
  }
  if(!target)return null;
  const urgent=objective.hp<=objective.max*.65;
  const cleanup=!units.some(u=>u.boss&&life(u));
  return {count,target,urgent,cleanup}
 }
 function reliefTarget(alert=cartAlert()){
  return !command&&alert?.cleanup?alert.target:null
 }
 // Preview and cast share the ground footprint, including the sweep's true
 // radius after training. Recompute on input in case the target has moved.
 function artPlan(u,enemies){
  const plan={};
  const shape=plan.shape=aimArt(u,enemies,plan);
  plan.hits=shape?enemies.filter(v=>contains(shape,v)):[];
  plan.wards=u.kind==='guard'?units.filter(v=>v.ally&&life(v)&&contains(shape,v)):[];
  return plan
 }
 function artPreview(){
  const u=general;
  if(command||won!==null||done||duel&&report.kills||!life(u)||u.cd>0||u.dash>0)return null;
  const enemies=rivals(true),{shape,hits,wards}=artPlan(u,enemies);
  return {shape,count:hits.length,present:enemies.length>0,ward:wards.filter(v=>!v.fixed).length,
   cart:cart&&wards.includes(objective),counter:hits.some(v=>v.cast),cover:canIntercept(u)}
 }
 function art(u,enemies=rivals(true),ai=false,plan){
  if(!life(u)||u.cd>0||u.dash>0)return;
  const {shape:z,hits,wards}=plan||artPlan(u,enemies);
  const cover=!ai&&canIntercept(u);
  if(!hits.length&&!wards.length&&!cover){
   if(!ai)return enemies.length?'far':'empty';
   return
  }
  if(ai){
   // During slow planning, save interrupting arts for a return to direct control.
   if((!command||rate<1)&&hits.some(v=>v.cast))return;
   if(hits.length<2&&!hits.some(v=>v.boss))return
  }
  const spec=World.arts[u.skin],bow=u.kind==='bow',guard=u.kind==='guard',blade=u.kind==='blade';
  u.cd=u.st.cd;u.attack=1;u.immune=Math.max(u.immune,artImmunity);
  if(cover){
   const threat=cartThreat();
   // Cover applies to the wagon alone and only to this particular volley.
   for(const h of zones)if(h.src===threat.src&&contains(h,objective))h.intercepted=true;
   Fx.sound('order');
   if(!z)return
  }
  shake=Math.max(shake,ai?1:bow?2:5);
  if(z.x!==u.x)u.face=Math.sign(z.x-u.x);
  say(u,spec.name,guard?'#9feedd':bow?'#c8ecff':'#ffd489',20);
  const duration=blade?.4:guard?.72:.58;
  if(blade||bow||guard)strokes.push({...z,kind:u.kind,ttl:duration,max:duration,origin:{x:u.x,y:u.y}});
  if(blade){
   u.dash=1;u.dx=(z.x-u.x)/rollDistance;u.dy=(z.y-u.y)/rollDistance;
   if(!ai&&!manual?.target)manual=null;
   Fx.emit('dash',u.x,u.y,u.face,'#ffad60');Fx.sound('dash');Fx.sound('slash')
  }else if(bow){
   Fx.sound('bow');Fx.emit('arrowhit',z.x,z.y-25,1,'#bfe9fc')
  }else if(guard){
   for(const ally of wards)ally.ward=4;
   Fx.sound('order');Fx.emit('level',u.x,u.y,u.face,'#97ebdd')
  }else {Fx.sound('spin');Fx.emit('spin',u.x,u.y,u.face,undefined,z.r)}
  for(const v of hits){
   if(v.cast&&!ai&&!command)interrupt(v);
   receive(u,v,u.pow*spec.power*(v.boss?u.st.anti:1),true);
   if(!v.fixed&&!v.cast&&life(v)&&!blade&&!bow){
    v.cool=Math.max(.48,v.cool);
    if(!guard){
     const stretch=(v.boss?22:52)/(D(u,v)||1);
     v.x=C(v.x+(v.x-u.x)*stretch,43,1237);v.y=C(v.y+(v.y-u.y)*stretch,197,604);
     if(!v.boss)v.hold=Math.max(v.hold,.55)
    }
   }
  }
 }
 function dodge(u,dx,dy){
  if(u.dodge>0||u.dash>0)return;
  if(!(dx||dy))dx=u.face;const f=Math.hypot(dx,dy);
  if(u.st?.skill===2){u.cd=Math.max(0,u.cd-2);u.cool=0;u.attack=0}
  u.evadeFrom=u===general&&!command?zones.filter(z=>contains(z,u)):[];
  // A personal roll inside the lane cues the ranks to move immediately.
  for(const z of u.evadeFrom)if(z.lanceRanks)z.scatter=true;
  if(u===general){
   player.waitFor=u.evadeFrom.length?u:null;
   // Link the retreat to this cast only, even if the first footprint
   // missed the player and the second is the only threat at takeoff.
   player.tide=u.evadeFrom.some(z=>z.tide)?zones.find(z=>z.tide==='surge'):null;
   if(player.tide)player.tide.scatter=player.tide.first.scatter=true;
   // A single finger must leave the attack button to reach dodge.
   player.resumeOnHold=!!player.waitFor&&!keys.has('mouse')&&!keys.has('KeyJ')
  }
  u.dash=1;u.dx=dx/f;u.dy=dy/f;u.rolling=rollImmunity;u.immune=rollImmunity;u.dodge=u.fast?1.15:1.7;u.evadeCount=(u.evadeCount||0)+1;u.face=dx===0?u.face:Math.sign(dx);
  Fx.emit('dash',u.x,u.y,u.face);Fx.sound('dash')
 }
 function zone(u,p,rad,dmg,delay=.99,more={}){
  const z={x:p.x,y:p.y,r:rad,ttl:delay,max:delay,dmg,src:u,...more};
  zones.push(z);return z
 }
 function clearCast(u){
  if(cart&&u.boss)exposedAtDraw=null;
  if(u.pounce)u.pounce=0;
  for(let i=zones.length-1;i>=0;i--)if(zones[i].src===u)zones.splice(i,1);
  u.cast=''
 }
 // A snapshot of living soldiers in this spear lane, not a prediction of
 // fatalities. Count before clearCast removes the actual hit geometry.
 function inLance(u){
  return m.id===2&&!duel&&soldier(u)&&zones.some(z=>z.src?.boss&&life(z.src)&&z.from&&contains(z,u))
 }
 function lanceRisk(){
  return m.id===2&&!duel&&won===null&&zones.length?units.filter(inLance).length:0
 }
 function canLeadRoll(){
  const z=zones[0];
  return !!z?.lanceRanks&&!z.scatter&&!command&&life(general)&&general.dodge<=0&&general.dash<=0&&
   order!=='point'&&order!=='hold'&&z.ttl>lanceWarning&&contains(z,general)&&lanceRisk()>0
 }
 // The warning, the marks and the receipt refer to the SAME next hit.
 // The outer ring is visible before the shock but is not yet live.
 function nextTide(){
  return pool&&won===null&&zones.find(z=>z.tide&&life(z.src))
 }
 function inTide(u){
  const z=nextTide();
  return !!z&&soldier(u)&&contains(z,u)
 }
 function tideRisk(){
  const z=nextTide();
  if(!z)return 0;
  let n=0;
  for(const u of units)if(soldier(u)&&contains(z,u))n++;
  return n
 }
 function interrupt(u){
  const wave=nextTide();
  if(wave&&wave.src===u)report.tides.push({phase:wave.tide,time,stopped:true,risk:tideRisk()});
  const atRisk=lanceRisk();
  if(atRisk){
   report.lanceCover=Math.max(report.lanceCover||0,atRisk);
   event('截断枪势 · '+atRisk+' 名士兵脱险')
  }
  clearCast(u);report.breaks++;u.followHits=u.followDamage=0;
  u.hold=u.broken=openingTime;u.special=Math.max(u.special,3.6);
  Fx.emit('crit',u.x,u.y-35);Fx.sound('crit');shake=5;
 }
 function windup(u,p){
  const enraged=u.hp<u.max*.43;
  const delay=enraged?1.02:1.23,damage=u.pow*1.62;
  u.cast=World.tactics[m.id][0];u.turn++;
  u.special=enraged?3.35:4.55;u.hold=delay+.15;u.attack=1;
  u.face=p.x>u.x?1:-1;
  const start={x:u.x,y:u.y};
  const line=(length,r,angle=0,jump=false)=>{
   const a=Math.atan2(p.y-u.y,p.x-u.x)+angle;
   const target={x:C(u.x+Math.cos(a)*length,43,1237),y:C(u.y+Math.sin(a)*length,197,604)};
   return zone(u,target,r,damage,delay,{from:start,jump})
  };
  const circle=(center,r,mul=1,wait=0,inner=0)=>zone(u,center,r,damage*mul,delay+wait,{inner});
  // Multi-part attacks cannot hit a unit twice during the same impact.
  if(m.id===0)circle(p,134);
  if(m.id===1){
   circle(p,107);
   const target=life(objective)?objective:start;
   zone(u,target,92,damage*.62,delay+.4,{wagon:cart});u.hold+=.4;
   if(cart)exposedAtDraw=new Set(units.filter(inVolley))
  }
  if(m.id===2){
   const z=line(525,83);
   // Keep this snapshot on the cast itself. An interruption or a slain
   // commander removes it along with the telegraph, without scoring escapes.
   if(!duel)z.lanceRanks=new Set(units.filter(v=>soldier(v)&&contains(z,v)))
  }
  if(m.id===3){
   for(let j=-1;j<=1;j++)zone(u,{x:C(p.x+j*182,38,1242),y:p.y},91,damage*.92,delay+(j+1)*.18,{salvo:j+2});
   u.hold+=.36
  }
  if(m.id===4){
   if(u.turn%2){
    for(const z of [line(415,68),line(390,57,-.76),line(390,57,.76)])z.cut='fan'
   }else{
    const gap=.73;
    circle(start,290,1.15,0,102).cut='outer';
    const inner=circle(start,99,.83,gap);
    inner.cut='inner';inner.max=gap;u.hold+=gap
   }
  }
  if(m.id===5){
   u.riposte=null;
   line(C(Math.hypot(p.x-u.x,p.y-u.y)+55,130,450),82,0,true)
  }
  if(m.id===6)circle(start,320,1.18,0,102).lantern=true;
  if(m.id===7){
   const gap=.7,first=circle(start,143),surge=circle(start,315,1.08,gap,first.r);
   first.tide='shock';
   Object.assign(surge,{tide:'surge',first,max:gap});
   u.hold+=gap
  }
  // The HUD follows the active zones. A timed announcement would expire in slow motion.
  Fx.sound('warn')
 }
 // The four simultaneous circles are one attack. Preserve the order of
 // first contacts, and award an escape only outside the whole footprint.
 function rainImpact(z,ours,rain){
  const batch=rain.filter(h=>h.rainId===z.rainId);
  if(z!==batch[batch.length-1])return;
  Fx.sound('burst');shake=6;
  const hit=new Set();
  for(let i=batch.length-1;i>=0;i--){
   const h=batch[i];
   Fx.emit('burst',h.x,h.y);
   for(const u of ours)if(!hit.has(u)&&contains(h,u)){
    const hp=u.hp;
    hit.add(u);receive(null,u,h.dmg,true,true);
    if(lake&&!u.hero&&!u.fixed&&u.hp<hp)report.rainHits++
   }
  }
  // Walking out of one circle into another is not an escape. Count a
  // survivor only once, after the whole volley has landed.
  if(lake)for(const u of ours)if(soldier(u)&&!hit.has(u)&&batch.some(h=>h.exposed?.has(u)))report.rainEscapes++;
  for(const u of ours)if(u.hero&&life(u)&&!hit.has(u)&&u.evadeFrom?.some(h=>h.rainId===z.rainId))creditDodge(u)
 }
 // Travel inside the warning clock. Keep the lane fixed, but move the
 // actual target so an interrupt can still catch the tiger in mid-air.
 const pounceRecovery=.6,pounceFlight=.24;
 function pounce(z){
  const u=z.src;
  if(!life(u)||z.ttl>=pounceFlight)return;
  if(!z.launch){
   z.launch={x:u.x,y:u.y};
   Fx.emit('dash',u.x,u.y,u.face)
  }
  u.pounce=1-Math.max(0,z.ttl)/pounceFlight;
  u.x=z.launch.x+(z.x-z.launch.x)*u.pounce;
  u.y=z.launch.y+(z.y-z.launch.y)*u.pounce
 }
 function impact(z,ours,rain){
  if(!z.src&&z.rainId)return rainImpact(z,ours,rain);
  const boss=z.src;
  if(boss&&!life(boss))return;
  if(boss){
   boss.attack=1;
   if(!zones.some(h=>h.src===boss))boss.cast='';
   // The ring lasts 0.42s on the floor. Leave time to see the dim
   // lantern and step away before a normal strike can start again.
   if(z.lantern)boss.hold=boss.lampRest=.6;
   if(z.jump){
    boss.pounce=0;boss.attack=.57;
    boss.hold=pounceRecovery;
    // Only the officer who rolled through this particular warning gets
    // priority. An ordinary recovery is not a break or a damage bonus.
    if(life(general)&&general.evadeFrom?.includes(z)&&
       (!contains(z,general)||general.rolling>0&&general.immune>0))boss.riposte=general.id
   }
  }
  if(z.tide)Fx.emit('tide',z.x,z.y,1,undefined,z.r,z.inner);
  else if(z.lantern)Fx.emit('lantern',z.x,z.y,1,undefined,z.r,z.inner);
  else if(z.cut==='outer'||z.cut==='inner')Fx.emit('wheel',z.x,z.y,1,undefined,z.r,z.inner);
  else Fx.emit('burst',z.x,z.y);
  Fx.sound('burst');shake=6;
  if(z.from)Fx.emit('burst',(z.from.x+z.x)/2,(z.from.y+z.y)/2);
  let escaped=0;
  const tally=pool&&z.tide?{phase:z.tide,time,hits:0,losses:0}:null;
  for(const u of ours){
   if(!contains(z,u)){
    // Only a resolved threat counts. An interrupted cast never enters impact().
    if(u.hero&&life(u)&&u.evadeFrom?.includes(z)){
     // All three lanes land together. A different lane may have hit
     // already or still be waiting in the reverse-order impact loop.
     const caught=z.cut==='fan'&&(repeated(u,boss,time)||
      zones.some(h=>h.cut==='fan'&&h.src===boss&&contains(h,u)));
     if(!caught)creditDodge(u)
    }
    if(z.lanceRanks?.has(u)&&soldier(u))escaped++;
    continue
   }
   if(repeated(u,boss,time))continue;
   if(boss){u.struckBy=boss.id;u.struckAt=time}
   if(z.intercepted&&u===objective&&life(u)){
    report.intercepts++;u.blockedAt=time;
    Fx.emit('arrowhit',u.x,u.y-62,1,'#91fff2');Fx.sound('order');
    event('已替粮车截箭');continue
   }
   if(boss&&exposedAtDraw)exposedAtDraw.delete(u);
   const before=(tally&&soldier(u)||cart&&u===objective)?u.hp:0;
   receive(boss,u,z.dmg,true,true);
   if(cart&&u===objective&&boss)report.wagon.arrows[z.wagon?1:0]+=before-u.hp;
   if(tally&&before&&u.hp<before){
    tally.hits++;
    if(!life(u))tally.losses++
   }
  }
  if(tally)report.tides.push(tally);
  if(escaped){
   report.lanceEscapes+=escaped;
   event(escaped+' 名士兵避开贯阵枪')
  }
  // Only credit soldiers who were in danger at the start, survived both
  // impacts untouched by the volley, and actually saw the second arrow land.
  if(z.wagon&&exposedAtDraw){
   for(const u of exposedAtDraw)if(life(u))report.arrowEscapes++;
   exposedAtDraw=null
  }
 }
 function moveInput(){
  const x=+(keys.has('KeyD')||keys.has('ArrowRight'))-+(keys.has('KeyA')||keys.has('ArrowLeft'));
  const y=+(keys.has('KeyS')||keys.has('ArrowDown'))-+(keys.has('KeyW')||keys.has('ArrowUp'));
  return x||y?{x,y}:player.stick||{x:0,y:0}
 }
 const dashSpeed=835,dashRate=5.5,rollDistance=dashSpeed/dashRate;
 let route=null;
 function landing(dx,dy){
  return {x:C(general.x+dx*rollDistance,43,1237),y:C(general.y+dy*rollDistance,197,604)}
 }
 // The camera frames both extremes, independent of aim and cooldown.
 function rollBounds(){
  const min=landing(-1,-1),max=landing(1,1);
  return {left:min.x,right:max.x,top:min.y,bottom:max.y}
 }
 // Enemies choose their nearest target each tick. Estimate who can reach
 // a landing in the next second, allowing time for an archer's shot to fly.
 // This is only a tie-breaker between exits, never a damage prediction.
 function landingRisk(p,horizon=1){
  let risk=0;
  for(const a of bolts)if(a.target===general&&a.ttl>=rollImmunity&&arrowHits(a,p))risk+=2;
  for(const e of units){
   if(e.ally||e.fixed||!life(e)||cart&&e.focus&&life(objective))continue;
   const d=D(e,p),bow=e.range>240;
   // Target range uses foreshortening, but strides and projectiles use world units.
   const distance=Math.hypot(e.x-p.x,e.y-p.y);
   const walk=distance*Math.max(0,1-(e.range+5)/(d||1));
   const travel=bow?flight(e,distance-walk):0;
   const approach=walk?walk/e.speed:0;
   if(Math.max(e.cool,e.hold+approach)+travel>horizon)continue;
   if(units.some(a=>a.ally&&a!==general&&life(a)&&D(e,a)<d-10))continue;
   risk++
  }
  return risk
 }
 // A healthy officer already pursuing on foot can sidestep the first
 // arrow and still reach the bowman. Never trade an immediate break or
 // a cart interception for a roll. Leave time to press the art on landing.
 function volleyTarget(u){
  if(!cart||order!=='hold'||command||manual||u.range>240||u.hp<u.max*.5||
     u.cd>0||u.dash>0||!life(objective)||!life(u)||won!==null||
     !(keys.has('KeyJ')||keys.has('mouse')||player.stepUntil>time&&route?.counterStep&&route.hero===u))return null;
  const arrow=zones.find(z=>z.src?.boss&&!z.wagon&&z.ttl>1/dashRate+.2&&contains(z,u));
  if(!arrow||!life(arrow.src)||!arrow.src.cast||canHitCast(arrow.src,u)||canCover(u))return null;
  return arrow.src
 }
 // Preview and actual roll use the same destination. Stick, keys and an
 // explicit ground click always take priority over an assisted escape.
 function rollPlan(pressed=null){
  const u=general;
  let {x:dx,y:dy}=moveInput();
  if(!dx&&!dy&&pressed){dx=pressed.x;dy=pressed.y}
  if(!dx&&!dy&&manual&&!manual.target){dx=manual.x-u.x;dy=manual.y-u.y}
  const directed=!!(dx||dy);
  if(!directed){dx=manual?.target?manual.target.x-u.x:u.vx;dy=manual?.target?manual.target.y-u.y:u.vy}
  if(!dx&&!dy)dx=u.face;
  const start=Math.atan2(dy,dx);
  const assist=!directed&&zones.some(z=>contains(z,u));
  const later=m.id===7&&zones.find(z=>z.tide==='surge'&&zones.includes(z.first));
  // A healthy melee fighter holding attack is deliberately closing in.
  // Keep the usual forward exit in that case; don't kite on their behalf.
  const archer=assist&&cart&&volleyTarget(u);
  const attacking=assist&&(archer||keys.has('KeyJ')||keys.has('mouse')||life(manual?.target));
  const evadeEnemies=assist&&!(attacking&&u.range<=240&&u.hp>=u.max*.5);
  // Leave a small margin for bodies separating at the end of the dash.
  const reachable=p=>archer&&D(p,archer)<u.st.reach-12;
  let keep=null;
  if(assist&&route?.hero===u&&!route.directed&&(!route.counterStep||archer)){
   const p=landing(route.dx,route.dy);
   if((!archer||reachable(p))&&!zones.some(z=>contains(z,p)&&!(z===later&&D(z,p)<=z.inner+62))){
    const risk=evadeEnemies?landingRisk(p):0;
    keep={...route,...p,risk};
    if(archer)keep.counterStep=true;
    if(!risk||time<route.holdUntil)return keep
   }
  }
  let best,flank;
  for(let i=0;i<(assist?16:1);i++){
   const a=start+i*Math.PI/8,rx=Math.cos(a),ry=Math.sin(a);
   const p=landing(rx,ry),{x,y}=p;
   // A roll straight into the wall can move only by a rounding error.
   // Such a landing must not win over a real exit from a telegraph.
   if(assist&&Math.abs(x-u.x)+Math.abs(y-u.y)<1e-8)continue;
   let margin=Infinity,exposure=0,returnCost=0;
   for(const z of zones){
    const d=distanceToAxis(z,p);
    // If the far bank is out of reach, leave room for a return
    // stride after the shock. Never disregard a separate fire circle.
    if(z===later&&d>=z.inner&&d<z.r){
     returnCost=65+Math.abs(d-z.inner-30)*1.5;
     continue
    }
    const gap=Math.max(d-z.r,z.inner?z.inner-d:-Infinity);
    if(d<z.r&&d>=(z.inner||0))exposure+=1/(.15+z.ttl);
    margin=Math.min(margin,gap)
   }
   // A route out of all telegraphs beats any covered landing. Favour
   // space to keep attacking without falling straight into a nearby pack.
   const room=Math.min(45,x-43,1237-x,y-197,604-y);
   // New routes allow a little more approach time than the one on-screen,
   // so an enemy just crossing the boundary won't keep flipping the arrow.
   const safe=!exposure,risk=evadeEnemies&&safe?landingRisk(p,1.12):0;
   const inRange=evadeEnemies&&attacking&&safe&&units.some(e=>!e.ally&&life(e)&&D(e,p)<=u.range+5);
   const score=-1000*exposure-returnCost+Math.min(45,margin)+room*.45+Math.cos(a-start)*12-risk*90+(inRange?24:0);
   if(safe&&reachable(p)){
    // Prefer the side of the bowman facing the escort, outside his
    // normal swing when possible. A marked landing is always clear.
    const side=score-.32*D(p,objective)-Math.max(0,archer.range+15-D(p,archer));
    if(!flank||side>flank.score)flank={x,y,dx:rx,dy:ry,safe,score:side,risk,directed,hero:u,counterStep:true}
   }
   if(!best||(safe!==best.safe?safe:score>best.score))
    best={x,y,dx:directed?dx:rx,dy:directed?dy:ry,safe,score,risk,directed,hero:u}
  }
  if(flank)return flank;
  if(keep){
   if(!best.safe||keep.risk<=best.risk)return keep;
   // Give a changed arrow time to be read. Fresh red zones and manual
   // direction bypass this lock immediately.
   best.holdUntil=time+.1
  }
  return best
 }
 // During the outer cut the centre is a refuge. Still evaluate both
 // footprints when choosing a landing, so the next cut won't catch it.
 function threatened(u,attacksOnly=false){
  return zones.some(z=>(!attacksOnly||z.src)&&contains(z,u)&&
   (z.cut!=='inner'||!zones.some(h=>h.cut==='outer'&&h.src===z.src)))
 }
 function inCut(u){
  return m.id===4&&soldier(u)&&threatened(u,true)
 }
 function escapeGuide(){
  if(command||won!==null||general.dash>0||general.dodge>0||!threatened(general))return null;
  const plan=rollPlan();return plan.safe?plan:null
 }
 function tideReturn(){
  return player.waitFor===general&&player.tide&&zones.includes(player.tide)?player.tide:null
 }
 function waiting(){
  return player.waitFor===general&&(!!tideReturn()||general.evadeFrom.some(z=>zones.includes(z)))
 }
 // Only resume a held pursuit. A roll does not grant a free second
 // dash, speed bonus or immunity. Stop short of a live fire circle.
 function returnStride(u,z,dt){
  if(zones.includes(z.first)||!contains(z,u))return;
  const dir=D(u,z)<(z.inner+z.r)/2?1:-1;
  const dx=(z.x-u.x)*dir,dy=(z.y-u.y)*dir,k=u.speed*dt/Math.hypot(dx,dy);
  const step={x:u.x+dx*k,y:u.y+dy*k};
  if(!zones.some(h=>!h.src&&contains(h,step)&&!contains(h,u)))stride(u,step.x,step.y,u.speed,dt)
 }
 // Give a held attack one short reaction window when its next automatic
 // step would lose a live counter. Never steer toward the boss or cast Q.
 let checkStep=null;
 function chase(u,v,enemies,dt){
  const boss=u.cd<=0&&!v.boss&&enemies.find(e=>e.cast);
  const protect=boss&&canCounter(boss,u);
  const x=u.x,y=u.y,face=u.face;
  stride(u,v.x,v.y,u.speed,dt,u.range*.74);
  if(!protect||canCounter(boss,u))return;
  if(checkStep?.hero!==u||checkStep.boss!==boss||checkStep.turn!==boss.turn)
   checkStep={hero:u,boss,turn:boss.turn,until:time+.25};
  if(time+1e-9<checkStep.until)Object.assign(u,{x,y,face,vx:0,vy:0})
 }
 // A break can change aim, never the player's destination. Both a tap
 // and a held normal use the same reach, without creating a manual lock.
 const canHit=(u,v)=>D(u,v)<=u.range+5;
 const openingInReach=(u,enemies)=>enemies.find(v=>v.boss&&v.broken>0&&canHit(u,v));
 const canRiposte=v=>life(v)&&v.riposte===general.id&&v.hold>0&&D(general,v)<=general.range+general.speed*pounceRecovery;
 const afterPounce=enemies=>m.id===5&&enemies.find(canRiposte);
 // An art can reach past the normal attack. Offer an explicit advance
 // only when ordinary pursuit would lead to a different enemy.
 function chaseBoss(){
  if(duel||command||won!==null||manual||player.stick||general.dash>0||general.rolling>0||
     !life(general)||zones.length||waiting()||meds&&general.hp/general.max<.32)return null;
  const {x,y}=moveInput();
  if(x||y)return null;
  const boss=units.find(v=>v.boss&&v.broken>0&&life(v));
  if(!boss||canHit(general,boss))return null;
  const reach=D(general,boss);
  return units.some(v=>!v.ally&&life(v)&&D(general,v)<reach)?boss:null
 }
 // The casting point is fixed. The wraith can be nudged away from it.
 // Finish a close approach inside the eye instead of stopping at normal
 // weapon reach (108), just outside the safe radius (102).
 function enterEye(u,p){
  if(m.id!==6||!p.boss||!p.cast)return null;
  const z=zones.find(h=>h.lantern&&h.src===p);
  if(!z||D(u,z)>=z.r||u.range>240&&manual?.entry!==z)return null;
  return z
 }
 function control(u,dt,enemies){
  const {x:dx,y:dy}=moveInput(),moving=dx||dy,held=keys.has('KeyJ')||keys.has('mouse');
  if(moving||manual?.target&&!life(manual.target))manual=null;
  if(moving&&tideReturn())player.waitFor=null;
  const back=held&&!manual&&!moving&&tideReturn();
  const auto=held&&!manual&&!moving&&!waiting();
  const opening=auto&&openingInReach(u,enemies);
  const target=manual?.target||opening||auto&&afterPounce(enemies)||closest(u,enemies);
  player.pursuit=auto?target:null;
  if(moving)stride(u,u.x+dx*50,u.y+dy*50,u.speed*(u.attack>.48?.73:1),dt);
  else if(back)returnStride(u,back,dt);
  else if(manual||player.pursuit){
   const p=manual?.target||manual||target;
   const chasing=!!(manual?.target||player.pursuit);
   const eye=chasing&&enterEye(u,p);
   if(!chasing)stride(u,p.x,p.y,u.speed,dt,3);
   else if(eye){
    if(D(u,eye)>eye.inner*.73)stride(u,eye.x,eye.y,u.speed,dt,eye.inner*.55)
   }else if(!opening&&D(u,p)>u.range*.88){
    // An archer already in range can shoot from beyond the fire.
    // Do not spend the extra pursuit margin stepping back into the ring.
    const firing=m.id===6&&u.range>240&&canHit(u,p)&&
     zones.some(z=>z.lantern&&D(u,z)>=z.r);
    if(!firing){
     if(player.pursuit)chase(u,p,enemies,dt);
     else stride(u,p.x,p.y,u.speed,dt,u.range*.74)
    }
   }
   if(!chasing&&D(u,p)<8)manual=null;
  }
  if((held||manual?.target)&&target&&canHit(u,target))swing(u,target,enemies,true);
 }
 const obeys=u=>u.ally&&!u.fixed&&life(u)&&u.refuse<=0;
 // Only a player who left a move order behind can recall from the field.
 // Count the same radius as friendly support for a break, around the leader.
 function support(){
  if(command||duel||done||won!==null||!life(general)||(order!=='point'&&order!=='group'))return null;
  let near=0,total=0,dx=0,dy=0;
  for(const u of units)if(u!==general&&obeys(u)){
   total++;
   const d=D(u,general);
   if(d<210)near++;
   else if(order==='group'){
    dx+=(u.x-general.x)/d;
    dy+=(u.y-general.y)*1.15/d
   }
  }
  const canCall=order==='point'&&total>0&&!near&&D(general,player.pos)>=300&&
   !general.dash&&!general.rolling&&!waiting()&&!threatened(general);
  // Do not point at empty ground when the column is split to either side.
  const bearing=Math.hypot(dx,dy)>.82*(total-near)?Math.atan2(dy,dx):null;
  return {near,total,canCall,bearing}
 }
 function nearby(boss){
  return life(boss)?units.filter(u=>obeys(u)&&D(u,boss)<210).length:0
 }
 function focusTarget(){
  if(order!=='focus')return null;
  return units.find(u=>u.boss&&life(u))||(life(player.focus)?player.focus:closest(general,rivals(true)))||null
 }
 // Assignment, not the number in striking range. Returning to personal
 // combat gives the leader an independent target and leaves the escort home.
 function focusCount(includeLeader=command){
  if(order!=='focus'||won!==null)return 0;
  let count=0;
  for(const u of units){
   if(!obeys(u)||!includeLeader&&u===general||cart&&u.group===0&&life(objective))continue;
   count++
  }
  return count
 }
 const soldier=u=>u.ally&&!u.hero&&!u.fixed&&life(u);
 const inFire=u=>soldier(u)&&zones.some(z=>!z.src&&contains(z,u));
 function fireRisk(){
  if(!zones.some(z=>!z.src))return 0;
  let count=0;
  for(const u of units)if(inFire(u))count++;
  return count
 }
 // Only redirect the next ordinary step. A safe pin gives the column time to
 // skirt the danger. An explicit pin inside the hazard takes precedence.
 const headings=Array.from({length:12},(_,i)=>[Math.cos(i*Math.PI/6),Math.sin(i*Math.PI/6)]);
 function leavingRain(u,areas,ttl){
  // A rank at the centre may need twice the usual last 0.42s. Reserve
  // one soldier's spacing for a detour or a shove, at normal walking speed.
  const id=areas[0].rainId;
  if(!lake||!id||ttl>1.1||order!=='focus'&&order!=='push')return false;
  if(u.evadingRain===id)return true;
  const depth=Math.max(0,u.speed*ttl-36);
  if(!areas.some(z=>D(u,z)<z.r-depth))return false;
  // Keep steering for this rain even as the distance to the edge shrinks.
  u.evadingRain=id;
  return true
 }
 function skirtZones(u,dt,areas,speed=u.speed,goal=null,warning=.42){
  const directed=order==='point'||order==='hold'&&!cart;
  const ttl=areas[0].ttl;
  if(!goal){
   if(directed){
    if(ttl>Math.max(1.1,warning)||areas.some(z=>contains(z,player.pos)))return
   }else if(ttl>warning&&!leavingRain(u,areas,ttl))return
  }
  const x=u.x-u.vx*dt,y=u.y-u.vy*dt;
  const remaining=goal?Math.hypot(x-goal.x,y-goal.y)/speed:Infinity;
  // Trapped between the spear and a wall, a short step towards the
  // open side can initially bring a soldier closer to the spear's axis.
  const crossing=areas[0].lanceRanks&&contains(areas[0],{x,y});
  const horizon=Math.max(dt,Math.min(ttl,crossing?ttl:.45,remaining)),reach=speed*horizon;
  function clearance(a,b){
   let d=Infinity;
   for(const z of areas){
    const gap=z.from?distanceToAxis(z,{x:a,y:b}):Math.hypot(a-z.x,(b-z.y)*1.15);
    d=Math.min(d,z.inner?Math.max(z.inner-gap,gap-z.r):gap-z.r)
   }
   return d
  }
  const current=clearance(x,y);
  if(current>reach*1.15+5||current>=0&&clearance(x+u.vx*horizon,y+u.vy*horizon)>=(goal?0:4))return;
  const pace=Math.hypot(u.vx,u.vy);
  if(!pace&&current>=0)return;
  // Withdrawing ranks need an extra half-body of clearance to absorb
  // sideways shoves from neighbours moving into their formation slots.
  const buffer=directed?28:6;
  // Avoid converging on the same gap. Predict just the next stride, since
  // the other ranks can change direction as soon as they clear the flames.
  const crowd=lake&&areas[0].rainId&&!goal&&current<0&&(order==='focus'||order==='push')
   ?units.filter(v=>v!==u&&soldier(v)&&Math.abs(v.x-x)<108&&Math.abs(v.y-y)<95):null;
  let best=-Infinity,dx=0,dy=0;
  for(const [hx,hy] of headings){
   const a=C(x+hx*reach,43,1237),b=C(y+hy*reach,197,604);
   const gap=clearance(a,b);
   const advance=((a-x)*u.vx+(b-y)*u.vy)/(pace||1);
   const danger=!cart&&zones.some(z=>z.src&&!areas.includes(z)&&z.ttl<=ttl+.25&&contains(z,{x:a,y:b}));
   // Keep the same side of a circle when two tangents score nearly alike.
   const bias=u.evadeAt>=time-.09?(hx*u.evadeX+hy*u.evadeY)*18:0;
   let block=0;
   if(crowd)for(const v of crowd)block+=Math.max(0,37-Math.hypot(a-v.x-.12*v.vx,(b-v.y-.12*v.vy)*1.27));
   const score=Math.min(buffer,gap)*5+advance+bias-(danger?reach:0)-2*block;
   if(score>best){best=score;dx=hx;dy=hy}
  }
  u.evadeAt=time;u.evadeX=dx;u.evadeY=dy;
  u.vx=dx*speed;u.vy=dy*speed;
  u.x=x+u.vx*dt;u.y=y+u.vy*dt;
  if(u.attack<=0&&Math.abs(dx)>.1)u.face=dx>0?1:-1
 }
 // Visibility graph for the commander's route. The same waypoints are
 // drawn under the flag and walked at the officer's usual marching speed.
 let detour=null;
 const marchSpeed=u=>u.speed*(u.hero&&u.skin!==1?.75:1);
 function firePath(u,p,rain){
  if(!rain.length||u.hold>0||u.dash>0||!obeys(u)||zones.some(z=>contains(z,p)||contains(z,u)))return null;
  // Ignore distant hazards that will be gone before arrival. Once committed,
  // keep the same side until there is a clear line or the flames disperse.
  const active=detour?.pin===p&&detour.unit===u&&detour.fire===rain[0]&&detour.count===zones.length;
  const dx=p.x-u.x,dy=p.y-u.y;
  const k=active?1:Math.min(1,(rain[0].ttl*marchSpeed(u)+6)/(Math.hypot(dx,dy)||1));
  const reach={x:u.x+dx*k,y:u.y+dy*k};
  if(!rain.some(z=>distanceToAxis({x:u.x,y:u.y,from:reach},z)<Math.min(z.r+5,D(u,z),D(p,z))-.001))return null;
  // A detour must also stay clear of the boss's simultaneous blasts.
  const blocked=(a,b,pad=0)=>zones.some(z=>{
   if(z.inner&&D(a,z)<z.inner&&D(b,z)<z.inner)return false;
   return distanceToAxis({x:a.x,y:a.y,from:b},z)<z.r+pad
  });
  if(active){
   let via=detour.via;
   if(!via.length)return via;
   if(D(u,via[0])<5)via=via.slice(1);
   if(via.length&&!blocked(u,via[0]))return via
  }
  const points=[u,p];
  for(const z of rain)for(const [dx,dy] of headings){
   const q={x:C(z.x+dx*(z.r+13),43,1237),y:C(z.y+dy*(z.r+13)/1.15,197,604)};
   if(D(u,q)>=5&&!zones.some(a=>contains(a,q)))points.push(q)
  }
  // Dijkstra over at most four rings of twelve points, plus start and pin.
  const cost=points.map(()=>Infinity),prev=[],seen=[];
  cost[0]=0;
  for(;;){
   let i=-1;
   for(let k=0;k<points.length;k++)if(!seen[k]&&cost[k]<(i<0?Infinity:cost[i]))i=k;
   // A continuous line of fire can seal the deck. Wait on this side.
   // [] means hold until impact, null means no detour is needed.
   if(i<0)return [];
   if(i===1)break;
   seen[i]=true;
   const a=points[i];
   for(let j=1;j<points.length;j++){
    if(seen[j]||!i&&j===1)continue;
    const b=points[j],next=cost[i]+Math.hypot(a.x-b.x,a.y-b.y);
    if(next>=cost[j]||blocked(a,b,i&&j!==1?5:0))continue;
    cost[j]=next;prev[j]=i
   }
  }
  const via=[];
  for(let i=prev[1];i;i=prev[i])via.unshift(points[i]);
  return via
 }
 const radius=()=>order==='point'?85:150;
 function formation(){
  if(order!=='point'&&order!=='hold')return null;
  const p=player.pos,r=radius();
  const escort=cart&&order==='hold';
  const team=units.filter(u=>obeys(u)&&(!escort||u.post));
  const path=command&&zones.length?firePath(general,p,zones.filter(z=>!z.src)):null;
  return {p,r,path,escort,total:team.length,ready:team.filter(u=>D(u,p)<=r).length,danger:zones.some(z=>contains(z,p))}
 }
 // The leader heads for the pin, not the perimeter of the unit formation.
 // Prioritise leaving a telegraph over chasing or dashing back into it.
 function march(u,dt,v,enemies,rain){
  const p=player.pos,leader=u===general;
  const r=radius();
  const safe=zones.length&&!zones.some(z=>contains(z,p));
  const distance=D(u,p);
  if(leader&&distance<=10)u.arrived=p;
  const moving=distance>r||leader&&u.arrived!==p;
  const withdraw=safe&&(leader||zones.some(z=>contains(z,u)||v&&contains(z,v)));
  if(!moving&&!withdraw&&v&&D(v,p)<r+u.range*.6)return false;
  let goal=p;
  if(!leader){
   const size=order==='point'?64:105;
   for(let i=0;i<6;i++){
    const a=u.seed+i*Math.PI/3;
    const slot={x:C(p.x+Math.sin(a)*size,43,1237),y:C(p.y+Math.cos(a)*size/1.15,197,604)};
    if(!safe||!zones.some(z=>contains(z,slot))){goal=slot;break}
   }
  }
  const speed=marchSpeed(u);
  const walking=u.hero&&safe&&rain?.length&&u.hold<=0;
  const via=walking&&leader&&firePath(u,goal,rain);
  if(via){
   detour={unit:u,pin:p,fire:rain[0],count:zones.length,via};
   if(via.length)stride(u,via[0].x,via[0].y,speed,dt)
  }else{
   if(leader)detour=null;
   const dodgeFire=walking&&(!leader||rain.some(z=>contains(z,u)));
   stride(u,goal.x,goal.y,speed,dt,leader?3:8);
   if(dodgeFire)skirtZones(u,dt,rain,speed,goal)
  }
  if(v)swing(u,v,enemies,false);
  return true
 }
 // An escort has a fixed post, even between waves. Bowmen facing the
 // approaching column can answer a cart archer without pursuing it.
 function guardWagon(u,dt,v,enemies){
  const p=u.post,bow=u.kind==='bow';
  if(bow)v=closest(u,enemies.filter(e=>e.focus&&e.kind==='archer'&&D(e,u)<=u.range+7))||v;
  if(!bow&&v&&D(v,objective)<205&&D(v,u)<152){
   if(D(u,v)>u.range*.9)stride(u,v.x,v.y,u.speed,dt,u.range*.8)
  }else stride(u,p.x,p.y,u.speed,dt,5);
  if(v&&D(u,v)<=u.range+7)swing(u,v,enemies,false);
  if(!u.vx&&!u.vy&&!u.attack){
   u.face=v&&D(u,v)<u.range+50?(v.x>u.x?1:-1):p.x>objective.x?1:-1
  }
 }
 function auto(u,dt,enemies,rain){
  // One approach and one genuine windup. No pursuit during feedback.
  if(practice){
   if(!u.turn){
    stride(u,general.x,general.y,u.speed,dt,125);
    if(u.x-general.x<=125.001)windup(u,general)
   }
   return
  }
  let v=closest(u,enemies);
  let speed=u.speed,shouldFollow=false,goal=null;
  if(u.ally){
    if((order==='point'||order==='hold'&&!cart)&&u.refuse<=0&&march(u,dt,v,enemies,rain))return;
    if(u.post&&order==='hold')return guardWagon(u,dt,v,enemies);
    if(!u.hero&&order==='group'){
     goal=general;
     shouldFollow=D(u,goal)>140||D(u,v||u)>Math.max(130,u.range);
    }
    if(u.hero){
     if(u.refuse<=0){
       if(order==='hold'&&cart){
        // Pick a threat within one attack of the patrol boundary. A wider
        // recall radius keeps the officer from reversing direction every tick.
        goal=objective;
        const d=D(u,goal);
        const foe=closest(u,enemies.filter(e=>D(e,goal)<220+u.range*.85));
        if(foe&&d<=244)v=foe;
        else if(d<140)v=null;
        else shouldFollow=true
       }
       if(order==='group'&&u!==general){goal=general;shouldFollow=D(u,goal)>129}
       if(order==='focus')v=life(player.focus)?player.focus:focusTarget()||v;
     }
     if(!shouldFollow&&v&&u.cd<=0&&D(u,v)<=Math.min(u.st.reach,u.range+20)){
      art(u,enemies,true);
      if(u.dash>0)return;
      if(!life(v))v=closest(u,enemies.filter(life))
     }
     if(u.skin===2&&v&&D(u,v)<86&&u.dodge<=0)dodge(u,u.x-v.x,u.y-v.y);
     if(u.skin===0&&u.hp<u.max*.25&&loot.length&&!shouldFollow){
      if(cart&&order==='hold'){
       const pack=closest(u,loot.filter(l=>D(l,objective)<220));
       if(pack){
        // Approach the pack itself. A formation offset can miss the pickup.
        stride(u,pack.x,pack.y,u.speed*.75,dt);
        if(v)swing(u,v,enemies,false);
        return
       }
      }else{goal=closest(u,loot);shouldFollow=true}
     }
     speed*=u.skin===1? .92:.75;
    }else if(order==='focus'){
     // The escort keeps the supply wagon covered while the strike force focuses.
     if(cart&&u.group===0&&life(objective)){
      goal=objective;
      v=closest(u,enemies.filter(e=>D(e,objective)<265));
      // Enemy archers can fire from outside the melee escort's perimeter.
      // Return fire from the wagon, without pulling its defenders away.
      if(!v&&u.kind==='bow'&&D(u,goal)<=158){
       const archer=closest(u,enemies.filter(e=>e.kind==='archer'&&e.focus&&D(e,goal)<=e.range+7&&D(u,e)<=u.range+7));
       if(archer){swing(u,archer,enemies,false);return}
      }
      shouldFollow=D(u,goal)>158||!v
     }else v=life(player.focus)?player.focus:focusTarget()||v
    }
    if(shouldFollow&&goal){stride(u,goal.x+Math.sin(u.seed)*57,goal.y+Math.cos(u.seed)*50,speed,dt,8);if(v)swing(u,v,enemies,false);return}
  }else{
   if(cart&&u.focus&&life(objective))v=objective;
   if(u.boss&&v&&u.special<=0&&u.hold<=0){
    windup(u,D(u,general)<390?general:v);return;
   }
  }
  if(!v||u.hold>0)return;
  const d=D(u,v);
  if(d>u.range*.89)stride(u,v.x,v.y,speed*(u.attack>.42?.32:1),dt,u.range*.57);
  if(d<=u.range+5)swing(u,v,enemies,false);
 }
 // Only the current fighter owns the takeover cue, including in paused orders.
 let takeoverAt=-1;
 function switchTo(i){
  const v=party[i];if(!v||!life(v))return;
  cancelRoll();cancelArt();
  general=v;takeoverAt=time;detour=null;manual=null;player.waitFor=player.pursuit=null;
  event(command?v.name+' · 切回亲战接管':'接管 · '+v.name);Fx.sound('click')
 }
 function refusalNote(){
  const names=party.filter(u=>life(u)&&u.refuse>0);
  return names.length>1?names.length+' 将抗命':names.length?names[0].name+'抗命':''
 }
 function dispatch(o,p){
  if(command)issueOrder(o,p)
 }
 // Dragging refines the same order. Replace the pin so routes, arrival
 // checks and the paused map see the change, without rerolling obedience.
 function movePin(pin,x,y){
  if(!command||won!==null||order!=='point'||!pin||pin!==player.pos)return null;
  if(pin.x!==x||pin.y!==y)player.pos={x,y};
  return player.pos
 }
 function issueOrder(o,p){
  if(!['hold','group','point','push','focus'].includes(o))return;
  if(cart&&o==='hold'&&report.wagon.firstHold===null)report.wagon.firstHold=time;
  const dropGuard=cart&&order==='hold'&&o!=='hold';
  const pin=o==='hold'&&(order==='point'||order==='hold')&&player.pos;
  order=o;player.pos=cart&&o==='hold'?objective:p||pin||{x:general.x,y:general.y};
  player.focus=focusTarget();
  for(const u of party){if(!u||!life(u)||!u.skin||u.refuse>0)continue;
   if(Math.random()<resistance[u.skin]&&time>(u.lastOrder||0)+1.5){
    u.refuse=5.5;say(u,'抗命','#ff9270');
    if(!report.refusals.includes(u.name))report.refusals.push(u.name)
   }
   u.lastOrder=time
  }
  // Count every order sent, even when rapid revisions share one reward.
  report.issued++;
  if(!parry){report.orders=Math.min(report.orders+1,9);parry=1.2}
  const rejected=refusalNote();
  const prefix=(rejected?rejected+' · ':dropGuard?'':'军令 · ')+(dropGuard?'已撤守粮 · ':'');
  Fx.sound('order');
  const target=player.focus;
  if(target?.cast){
   const n=nearby(target);
   if(n>=3){
    interrupt(target);
    if(cart||!command)event(prefix+'集火破招')
   }
   else event(prefix+'近身 '+n+'/3 · 未破招');
   return
  }
  const focus=!target?'等待接敌':target.boss?'集火首领':target.fixed?'集火城门':'集火近敌';
  const escort=cart&&o==='focus'&&!dropGuard?' · 留守 '+escortCount()+' 人':'';
  event(prefix+({hold:cart?'守粮减伤两成':pin?'固守旗位':'就地固守',group:'向主将集结',point:'移师旗位',push:'全军出击',focus:focus+escort}[o]))
 }
 function medicineGain(){
  if(!meds||command||!life(general)||won!==null||done||duel&&report.kills)return 0;
  return Math.ceil(afterDose(general))-Math.ceil(general.hp)
 }
 function drumGain(){
  if(drum>0||duel||won!==null||done||!canHeal(general))return 0;
  return Math.ceil(afterDrum(general))-Math.ceil(general.hp)
 }
 // A tap in the last displayed tenth reserves one roll. Only keep the
 // player's direction, never an escape route that could go stale.
 let pendingRoll=null;
 function cancelRoll(){pendingRoll=null}
 function canQueueRoll(){
  return !command&&won===null&&!done&&!(duel&&report.kills)&&life(general)&&
   general.dash<=0&&general.dodge>0&&general.dodge<=.1+1e-9
 }
 function startRoll(){
  const {dx,dy}=rollPlan(pendingRoll?.direction);
  cancelRoll();manual=null;player.pursuit=null;dodge(general,dx,dy)
 }
 // A queued skill is tied to the intended strike, not just to a timer.
 // Keep normal previews and AI strictly limited to abilities that are ready.
 let pendingArt=null;
 function cancelArt(){pendingArt=null}
 function artIntent(){
  const enemies=rivals(true),plan=artPlan(general,enemies);
  const {hits,wards,mark}=plan;
  const counter=hits.find(v=>v.cast);
  const cover=!counter&&cart&&D(general,objective)<=coverRadius&&cartThreat()?.src;
  if(!hits.length&&!wards.length&&!cover)return null;
  return {hero:general,enemies,plan,mark,counter,cover,turn:(counter||cover)?.turn}
 }
 function queueTarget(){
  if(command||won!==null||done||duel&&report.kills||!life(general)||general.dash>0||
     general.cd<=0||general.cd>.1+1e-9)return null;
  return artIntent()
 }
 function canQueueArt(){return !!queueTarget()}
 function sameArt(a,b){
  if(!b)return false;
  // A missed interrupt or an expired volley must never become a normal hit.
  if(a.counter)return a.counter===b.counter&&a.turn===b.turn;
  if(a.cover)return a.cover===b.cover&&a.turn===b.turn;
  if(a.mark&&a.mark!==b.mark)return false;
  if(cart&&a.plan.wards.includes(objective)&&!b.plan.wards.includes(objective))return false;
  if(a.plan.hits.length)return a.plan.hits.some(v=>b.plan.hits.includes(v));
  // The guard can deliberately shield just himself. Do not silently trade
  // the last ally in the original formation for self protection.
  const allies=a.plan.wards.filter(v=>v!==general);
  return !allies.length||allies.some(v=>b.plan.wards.includes(v))
 }
 function finishArt(){
  const a=pendingArt;cancelArt();
  const now=artIntent();
  if(!sameArt(a,now)){a.onReady?.(null);return}
  const before=report.breaks;
  art(general,now.enemies,false,now.plan);
  a.onReady?.({count:now.plan.hits.length,broken:report.breaks>before})
 }
 // A field guard order is an explicit alternative to the default advance.
 // Only the command map can supersede another deliberate formation.
 function canEscort(){
  return cart&&!command&&order==='push'&&won===null&&!done&&life(objective)&&life(general)&&
   !units.some(u=>u.boss&&life(u)&&u.cast)
 }
 function action(k,onReady){
  if(k==='KeyH'){
   if(canEscort())issueOrder('hold');
   return
  }
  if(won!==null||done||duel&&report.kills)return;
  if(practice&&(!zones.length||k!=='KeyQ'&&k!=='Space'))return;
  if(duel&&(k==='Tab'||k==='KeyE'||k.startsWith('Digit')))return;
  if(k==='KeyE'&&drum>0)return;
  if(k==='KeyQ'&&general.cd>0){
   if(!pendingArt){
    const aim=queueTarget();
    if(aim){cancelRoll();pendingArt={...aim,onReady}}
   }
   return
  }
  if(pendingArt&&(['Tab','KeyJ','KeyE','KeyR','KeyF'].includes(k)||
     k==='Space'&&(general.dodge<=0||canQueueRoll())))cancelArt();
  if(pendingRoll&&['Tab','KeyJ','KeyQ','KeyE','KeyR','KeyF'].includes(k))cancelRoll();
  if(k==='Tab'){
   // Switching views is not a new attack. Keep waiting for a dodged strike.
   command=!command;detour=null;manual=null;player.pursuit=player.stick=null;keys.clear();rate=command?.1:1;
   const boss=command&&units.find(u=>u.boss&&life(u)&&u.cast);
   const cue=cart&&order==='hold'?'守粮减伤两成 · 改令即撤':cart&&boss?'断粮箭来袭':
    boss&&nearby(boss)>=3?'指挥 · 集火打断'+boss.cast:'指挥 · 点击地面调兵';
   event(command?cue:'亲战 · '+general.name);Fx.sound('order');return
  }
  if(k.startsWith('Digit')){switchTo(Number(k.slice(-1))-1);return}
  if(k.startsWith('speed')&&command){rate=Number(k.slice(5));return}
  if(k==='KeyE'){
   drum=stats.skill===5?12:18;war=7;Fx.sound('drum');
   // One beat at the original commander's feet, even if the player switches.
   beat={x:general.x,y:general.y,at:time,healed:0,count:0};
   for(const u of units){
    u.drumGain=0;
    if(!canHeal(u))continue;
    const before=u.hp;
    u.hp=afterDrum(u);
    u.drumGain=u.hp-before;
    beat.healed+=u.drumGain;beat.count++
   }
   report.drums++;report.drumTimes.push(time);report.drumHealing+=beat.healed;
   if(units.some(u=>u.boss&&life(u)))report.bossRally=true;
   event('战鼓振奋 · '+(beat.count?beat.count+' 人共回复 '+Math.max(1,Math.round(beat.healed)):'将士满血'));
   return
  }
  if(command){if(k==='Space')rate=rate===0?.1:0;else dispatch(k==='KeyG'?'focus':k);return}
  if(k==='KeyV'){
   // Use the regular order, including refusal and credit. No camera switch
   // or simulated attack to interrupt a held direction or a queued skill.
   if(support()?.canCall)issueOrder('group');
   return
  }
  if(k==='KeyG'){
   // Recheck at contact. The cast may have ended since the last paint.
   const boss=pool&&order==='group'?nextTide()?.src:focusTarget();
   if(boss?.cast&&fireOrder(boss,breakOptions(boss)).repeatFocus)issueOrder('focus');
   return
  }
  if(k==='KeyF'){
   const relief=reliefTarget(),target=relief||raider()||chaseBoss(),dir=moveInput();
   if(target&&!dir.x&&!dir.y&&manual?.target!==target){
    player.waitFor=player.pursuit=null;manual={target};
    event((relief?'回援粮车':target.boss?'追击首领':'追击弓手')+' · 走位可取消');Fx.sound('click')
   }
   return
  }
  if(k==='Space'){
   if(canQueueRoll()){
    const {x,y}=moveInput();
    pendingRoll={hero:general,direction:{x,y}}
   }else if(general.dodge<=0&&general.dash<=0&&life(general))startRoll();
   return
  }
  if(k==='KeyQ')return art(general);
  if(k==='KeyR'){
   const gain=medicineGain();
   if(!gain)return 0;
   meds--;general.hp=afterDose(general);report.medHealing+=gain;
   if(duel)report.doseAt=time;
   Fx.sound('heal');Fx.emit('heal',general.x,general.y);
   return gain
  }
  if(k==='KeyJ'){
   // Reconnecting that hold is like keeping J down. A second press,
   // a fresh keyboard attack or a manual target still overrides the wait.
   const resume=player.resumeOnHold&&keys.has('mouse')&&!keys.has('KeyJ')&&waiting();
   player.resumeOnHold=false;
   if(!resume)player.waitFor=null;
   const enemies=rivals(true),dir=moveInput();
   const opening=!manual&&!dir.x&&!dir.y&&(openingInReach(general,enemies)||afterPounce(enemies));
   const target=manual?.target||opening||closest(general,enemies);
   if(target&&canHit(general,target))swing(general,target,enemies,true)
  }
 }
 function pick(x,y){
  const mark=reliefTarget()||raider();
  const hits=rivals(true).filter(u=>Math.abs(x-u.x)<(u.fixed?96:48)&&y>=u.y-(u.fixed?99:u.boss||u===mark?114:83)&&y<u.y+33);
  // The caster's footprint can be covered by a smaller sprite. Reserve
  // the centre of the foot ring during this cast, not the whole hitbox.
  if(m.id===6){
   const caster=hits.find(u=>u.boss&&u.cast&&D({x,y},u)<31);
   if(caster)return caster
  }
  return hits.length?closest({x,y:y+26},hits):null
 }
 function point(x,y,marked){
  if(won!==null)return;
  if(command){dispatch('point',{x,y});return}
  // A stationary tap commits what the player saw at contact. Explicit null
  // is an empty patch of ground, even if an enemy runs under the finger.
  const target=marked===undefined?pick(x,y):marked;
  if(target&&(!life(target)||target.ally))return;
  cancelRoll();cancelArt();
  player.waitFor=player.pursuit=null;manual=target?{target}:{x,y};
  // Tapping the jade floor at the caster's feet expresses both destination
  // and lock. Body taps, offscreen pins and archers already outside keep
  // ordinary ranged targeting. Never carry this choice into another cast.
  if(m.id===6&&target?.boss&&y>=target.y-18){
   const eye=zones.find(z=>z.lantern&&z.src===target&&contains(z,general)&&D(z,{x,y})<z.inner);
   if(eye)manual.entry=eye
  }
 }
 function resolve(ok){cancelRoll();cancelArt();won=ok;ready=.75;rate=1;report.win=ok;report.cart=cart?100*objective.hp/objective.max:0;report.time=duel?Math.min(m.limit,time):time;report.medsUsed=(duel?1:2)-meds;report.saved=Math.floor(Math.min(30,holding));keys.clear();Fx.sound(ok?'win':'lose')}
 function tick(dt){
  if(done)return;
  if(won!==null){ready-=dt;if(ready<=0){done=true;finish(report)}return}
  if(dt===0)return;
  if(duel){
   if(wave&&report.kills){resolve(true);return}
   if(time>=m.limit-1e-8){report.timeout=true;resolve(false);return}
   dt=Math.min(dt,m.limit-time)
  }
  time+=dt;shake=Math.max(0,shake-dt*39);flash=Math.max(0,flash-dt*1.7);parry=Math.max(0,parry-dt);streakCD-=dt;if(streakCD<0)streak=0;
  drum=drum>dt+1e-9?drum-dt:0;
  war=war>dt+1e-9?war-dt:0;
  if(ready>0){ready-=dt;if(ready<=0)spawn()}
  const foes=rivals(true),ours=rivals(false);
  // Every attacker and projectile sees the same clock, even if the boss
  // acts last. Avoid a phantom extra hit at exactly 1.6 seconds.
  const boss=foes.find(u=>u.broken>0);
  if(boss){
   boss.broken=boss.broken>dt+1e-9?boss.broken-dt:0;
   if(!boss.broken&&boss.hold<=dt+1e-9)boss.hold=0
  }
  if(ready<=0&&foes.filter(u=>!u.fixed).length===0){
    if(wave===m.waves&&!foes.length){resolve(true);return}
    if(wave<m.waves&&(!gate||wave!==m.waves-1||!life(objective))){
     if(next<0){next=2.2;for(const u of ours)if(!u.fixed)u.hp=Math.min(u.max,u.hp+u.max*.08);event('重整阵脚 · 气血恢复')}
     next-=dt;if(next<=0)spawn()
    }else if(gate&&life(objective)&&next<0){next=0;event('击破城门，守将才会现身')}
    else if(gate&&next===0&&!life(objective)&&wave<m.waves)spawn()
  }
  if(m.id===3||m.id===7){
   fire-=dt;
   if(fire<=0){
    fire=4;rainId++;
    for(let j=0;j<4;j++)zone(null,j?{x:R(105,1175),y:R(220,570)}:general,84,39*difficulty,1.36,{rainId});
    Fx.sound('warn')
   }
  }
  const rain=zones.length?zones.filter(z=>!z.src):null;
  if(lake&&rain?.length)for(const h of rain){
   if(!h.rainId)continue;
   for(const u of ours)if(soldier(u)&&contains(h,u))(h.exposed??=new Set()).add(u)
  }
  // The same footwork works against the two arrows. A shield or a guard
  // order gives an earlier signal to scatter. A map pin takes precedence.
  const arrows=cart&&order!=='point'&&zones.length?zones.filter(z=>z.src?.boss&&life(z.src)):null;
  const scatter=arrows?.length&&(order==='hold'||arrows.some(z=>z.intercepted));
  // Ying Tian has one fixed spear lane per cast. Give a personal roll
  // the whole remaining windup, leaving ordinary movement and attacks live.
  const lane=zones[0]?.lanceRanks&&zones[0];
  // Ranks mirror a personal escape, one footprint at a time.
  // Pinned positions and explicit defensive orders retain priority.
  const tide=m.id===7&&order!=='point'&&order!=='hold'&&zones.find(z=>z.tide&&z.scatter);
  const hazards=tide?[tide,...rain]:lane?zones:arrows?.length?arrows:rain;
  const warning=tide?tide.max:lane?(lane.scatter?lane.max:lanceWarning):scatter ? .88 : .42;
  // When standing at the very edge of a ready art, let the crowd yield
  // the last fraction of a step. Actual movement and hit geometry stay live.
  const braced=!command&&!manual&&general.cd<=0&&!general.dash&&foes.find(e=>e.cast&&inReach(general,general,e));
  const stance=braced&&general;
  if(order==='focus')player.focus=focusTarget();
  if(order==='hold'||cart&&life(objective)&&D(general,objective)<145)holding+=dt;
  for(const u of units){
   if(!life(u)){u.dead=Math.min(1,u.dead+dt*2.1);continue}
   if(u.ward>0)u.ward=Math.max(0,u.ward-dt);
   if(u.fixed)continue;
   u.vx=u.vy=0;u.attack=Math.max(0,u.attack-dt*3.1);u.hurt=Math.max(0,u.hurt-dt*6.4);
   for(const k of ['cool','cd','immune','hold','special','refuse','rolling','comboT'])u[k]=Math.max(0,u[k]-dt);
   // A floating-point remainder must not cost the player another input
   // frame. Keep autonomous casts on their existing simulation clock.
   if(u===general&&!command&&u.cd<1e-9)u.cd=0;
   u.dodge=u.dodge>dt+1e-9?u.dodge-dt:0;
   if(u.dash>0){const step=Math.min(u.dash/dashRate,dt);u.dash=Math.max(0,u.dash-dt*dashRate);u.x+=u.dx*step*dashSpeed;u.y+=u.dy*step*dashSpeed}
   else if(u===general&&!command)control(u,dt,foes.filter(life));
   else{
    const face=u.face;
    auto(u,dt,(u.ally?foes:ours).filter(life),rain);
    if(hazards?.length&&soldier(u)&&u.hold<=0){
     skirtZones(u,dt,hazards,u.speed,null,warning);
     // Don't flip back on every stride during a detour. Attacks turn immediately.
     if(face!==u.face&&u.attack<.99){
      if(u.lastTurn>time-.14)u.face=face;
      else u.lastTurn=time
     }
    }
   }
   for(const v of units){
    if(v.id>=u.id||!life(v)||v.fixed||u.dash>0||v.dash>0||u.pounce||v.pounce)continue;
    const dx=u.x-v.x,dy=(u.y-v.y)*1.27,d=Math.hypot(dx,dy)||.01;
    const pad=(u.boss||v.boss)?59:(u.hero||v.hero)?48:37;
    if(d<pad){
     const away=(pad-d)*Math.min(.45,dt*8)/d,wx=dx*away,wy=dy*away;
     // Open a lane for the commander. Enemies still block movement normally.
     const yieldWay=command&&u.ally&&v.ally&&general.refuse<=0&&(order==='point'||order==='hold'&&!cart);
     let bias=yieldWay?(u===general?-.9:v===general?.9:0):0;
     if(stance===general&&!stance.vx&&!stance.vy&&life(braced)){
      const anchor=u===stance||v===stance?stance:u===braced||v===braced?braced:null;
      if(anchor){
       const sign=u===anchor?1:-1,peer=anchor===stance?braced:stance;
       const pushed={x:anchor.x+sign*wx,y:anchor.y+sign*wy};
       if(inReach(stance,anchor,peer)&&!inReach(stance,pushed,peer))bias=-sign
      }
     }
     // An ally squeezing past mustn't undo a completed escape while the
     // player waits for impact. Don't transfer the extra push to the ally.
     let stay=false;
     if((u===general||v===general)&&u.ally&&v.ally&&!command&&!manual&&
        !general.vx&&!general.vy&&waiting()){
      const step=u===general?1+bias:bias-1;
      const p={x:C(general.x+wx*step,43,1237),y:C(general.y+wy*step,197,604)};
      stay=zones.some(z=>!contains(z,general)&&contains(z,p))
     }
     if(!stay||u!==general){u.x+=wx*(1+bias);u.y+=wy*(1+bias)}
     if(!stay||v!==general){v.x-=wx*(1-bias);v.y-=wy*(1-bias)}
     // An earlier unit can get pushed off the field after its own turn.
     // Keep hazard checks and the escape plan on reachable ground.
     if(hazards?.length&&soldier(v)){v.x=C(v.x,43,1237);v.y=C(v.y,197,604)}
    }
   }
   u.x=C(u.x,43,1237);u.y=C(u.y,197,604);
  }
  for(const list of [zones,labels,bolts,loot,strokes])for(let i=list.length-1;i>=0;i--){
   const z=list[i];
   if(list===loot){z.life-=dt;const v=party.filter(h=>life(h)&&missingHP(h)>0&&D(h,z)<60).sort((a,b)=>(a===general?-1:a.hp/a.max)-(b===general?-1:b.hp/b.max))[0];
    if(v||z.life<0){if(v){const before=Math.ceil(v.hp);v.hp=Math.min(v.max,v.hp+57);say(v,'+'+(Math.ceil(v.hp)-before),'#b3f6ac');Fx.sound('heal');Fx.emit('heal',v.x,v.y)}list.splice(i,1)}continue}
   z.ttl-=dt;
   if(z.jump)pounce(z);
   if(z.ttl>0)continue;
   list.splice(i,1);
   if(list===zones)impact(z,ours,rain);
   if(list===bolts){const v=z.target;if(life(v)&&arrowHits(z,v)){strike(z.src,v,z.dmg,false,z.follow&&z.follow===report.breaks);Fx.emit('arrowhit',v.x,v.y-25)}}
  }
  if(duel&&report.kills)resolve(true);
  else if(!party.some(life)||cart&&!life(objective))resolve(false);
  else if(duel&&time>=m.limit-1e-8){report.timeout=true;resolve(false)}
  // Resolve hits due during the cooldown before starting immunity. Movement
  // starts on the next step, just like a press on the first ready frame.
  if(pendingRoll){
   if(command||general!==pendingRoll.hero||!life(general)||general.dash>0)cancelRoll();
   else if(general.dodge<=0)startRoll()
  }
  if(pendingArt){
   if(command||general!==pendingArt.hero||!life(general)||general.dash>0)cancelArt();
   else if(general.cd<=0){
    finishArt();
    if(duel&&report.kills)resolve(true)
   }
  }
  route=zones.length?escapeGuide():null;
 }
 if(practice){
  ready=0;wave=m.waves;
  general.x=578;general.y=380;general.cd=practice.mode==='roll'?4:0;
  const boss=spawnBoss(703,general.y);
  if(practice.approach)boss.x+=boss.speed*practice.approach;
  else windup(boss,general)
 }
 Fx.clear();return {s,m,units,party,openingRanks,bolts,strokes,zones,loot,labels,keys,player,report,medicineGain,artPreview,canCounter,breakOptions,fireOrder,canIntercept,cartThreat,cartGuarded,escortCount,cartAlert,reliefTarget,raider,chaseBoss,nearby,focusTarget,formation,fireRisk,inFire,lanceRisk,inLance,canLeadRoll,volleyRisk,inVolley,escapeGuide,waiting,action,pick,point,movePin,dispatch,tick,objective,
  drumGain,canEscort,canRiposte,threatened,inCut,inTide,tideRisk,rollBounds,cancelRoll,canQueueRoll,cancelArt,canQueueArt,focusCount,refusalNote,support,get view(){return {time,takeoverAt,flash,shake,ready,fire,wave,next,won,done,command,rate,order,manual,meds,beat,drum,war,streak,general,gate,cart,rollQueued:!!pendingRoll,artQueued:!!pendingArt}}}
}
return {create,axePractice,contains,distanceToAxis,canHeal,openingTime}
})();
