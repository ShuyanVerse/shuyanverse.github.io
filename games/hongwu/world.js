'use strict';
const World=(()=>{
const heroNames=['沈砚','陆骁','柳青鸾','秦烈'], traits=['沉稳','勇猛','谨慎','忠勇'],kinds=['spear','blade','bow','guard'];
const weapons=['长枪','环刀','角弓','铁盾'],ranks=['布衣','义军','千户','吴国公','吴王','皇帝'];
const campNames=['濠州乡勇','红巾义军','渡江先锋','应天水陆营','吴军精锐','大明禁军'];
const deeds=['武艺','统军','守御'];
const arts=[
 {name:'横扫千军',verb:'横扫',desc:'敌人进入金圈后横扫，击退并震慑杂兵。',power:2.85},
 {name:'烈风斩',verb:'突斩',desc:'提刀突进，斩穿沿途敌人。',power:3.12},
 {name:'流星矢',verb:'箭雨',desc:'远射箭雨，优先压制蓄力的首领。',power:2.42},
 {name:'震山河',verb:'护阵',desc:'震击周围敌人，自身、圈内友军和粮车减伤三成，持续 4 秒。',power:1.95}
];
const styles=[
 [['破军枪','对首领的普攻与绝技伤害 +40%'],['百战枪','普攻间隔缩短 21%，绝技范围扩大'],['镇军枪','任主将时，部众伤害提升两成']],
 [['断岳刀','对首领的普攻与绝技伤害 +40%'],['回风刀','普攻间隔缩短 21%，绝技范围扩大'],['陷阵刀','任主将时，部众伤害提升两成']],
 [['穿云箭','对首领的普攻与绝技伤害 +40%'],['连珠箭','普攻间隔缩短 21%，箭雨范围扩大'],['雁行阵','任主将时，部众伤害提升两成']],
 [['摧城盾','对首领的普攻与绝技伤害 +40%'],['回澜击','普攻间隔缩短 21%，绝技范围扩大'],['磐石阵','任主将时，部众伤害提升两成']]
];
const branches=[
 [['斩将','首领气血不足三成时，对其伤害 +50%'],['饮马','每击败一名敌人，恢复 24 气血']],
 [['追风','闪避重置普攻，绝技剩余冷却减 2 秒'],['长虹','绝技范围扩大，冷却缩短 1 秒']],
 [['列阵','任主将时，部众额外获得 28 气血'],['擂鼓','任主将时，战鼓冷却从 18 秒减至 12 秒']]
];
function canStudy(h){return level(h)>=4&&h.wins>=2}
const gear=[
 ['赤霄战甲','铁甲护身','气血 +80，领军时士兵气血 +25%'],
 ['破阵长锋','利刃催锋','攻击 +24%，领军时士兵攻击 +15%'],
 ['定风古印','旗鼓相应','绝技冷却 −2.1 秒，领军时士兵军心 +12']
];
const tactics=[
 ['裂地斧','寨主高举巨斧后猛砸一处，离开红圈再回身出枪。'],
 ['断粮箭','先射人，再射粮车。两处红圈重叠时，第一箭就可能命中粮车。绝技能打到校尉时优先破招，在车旁截箭只护粮车。守粮或截箭时，士兵会提前散开。'],
 ['贯阵枪','金色折线标出枪路上的士兵。优先用绝技破招，或等三人近身再下集火令。亲战时，看到「带队闪避」就尽早闪出红带，士兵会提前散开。'],
 ['连舟火','按 1、2、3 依次引爆，金圈先落。破招能截断余火，虚线圈里的火雨仍会落下。'],
 ['八方斩','扇形刀阵与内外轮斩交替。先贴身躲过外圈，再冲出内圈。'],
 ['饿虎扑','山君落地时会击中红区内所有人。侧闪后长按普攻，趁它收势反击。'],
 ['幽灯阵','红环同时起火。近战追击伥鬼可走入阵心，弓手在大圈外也能射击。'],
 ['叠浪','先闪出小圈，长按普攻，震地后回身避浪。大圈外也能躲浪。']
];
const missions=[
 ['淮右烽烟','濠州','至正十二年 · 1352','yard','黑风寨主','general','狼群趁着流民逃荒，扑向了村口。朱重八托你守住这最后一车粮。山匪已经闻风而来。','扫清村口，击败黑风寨主','按住 J 追击，方向键走位。等绝技键显示目标数再按 Q。首领蓄力时按 Q 破招，或按空格闪出红圈。',3,1],
 ['粮道伏兵','滁州','至正十三年 · 1353','yard','拦江校尉','general','滁州城外，运粮的车辙一路延伸到林子里，忽然断了。伏兵图的正是军粮。','守住粮车，击退三波伏兵','按 Tab 点「守粮」，士兵围车列阵、提早避箭。再按 Tab 回亲战仍减伤两成。车旁按青色 Q 键截箭只护粮车，自己要闪出红圈。',3,2],
 ['渡江取城','应天','至正十六年 · 1356','wall','守门都尉','general','江南春汛刚退。趁守军尚未增援，打开城门，应天就能成为立足江南的根基。','摧毁城门，击败守门都尉','破门后继续追击。第三波留好绝技，等守将蓄力时破招，护住枪路上的士兵。',3,3],
 ['鄱阳烈焰','鄱阳湖','至正二十三年 · 1363','water','连舟统领','general','湖上敌舟首尾相连。风向忽变，火借风势，烧上了甲板。一寸船板也不能退。','避开火雨，击败连舟统领','火雨落点会提前显现。用闪避穿过火场，弓手可以远射。',4,4],
 ['平江决战','平江','至正二十七年 · 1367','wall','镇城大将','general','平江城内最后一道防线仍在顽抗。拿下这座城，回到应天，便可告祭山河。','破门，平定守军，班师应天','破门后守将才会出战。击鼓振奋全军，保留绝技迎战大将。',4,5],
 ['荒祠虎啸','山君祠','志怪 · 壹','temple','赤睛山君','tiger','山里的猎户说，祠前石虎一到月圆便会转头。昨夜，村中又有耕牛失踪。','击退狼群，降伏山君','山君扑击很快。侧向闪避后回身反击。',2,1],
 ['古寺残钟','栖霞寺','志怪 · 贰','temple','执灯伥鬼','wraith','夜半的荒寺敲了三声钟，挑灯人的影子竟留在了墙上。找出操控狐火的伥鬼。','击败执灯伥鬼','身在红环时，松开方向看闪避落点。点伥鬼脚下的青圈可贴身，点上身可锁定远射。',3,3],
 ['玄潭蛟影','玄潭','志怪 · 叁','temple','伏渊兽','beast','渔人打捞出半方残印。潭底传来鼓声，许久没有回音的号角竟也响了。','避开妖火，击退伏渊兽','闪避叠浪可带兵散开。紫色虚线圈里会落妖火。',3,4]
].map(([name,place,age,scene,boss,type,story,goal,hint,waves,tier],id)=>({id,name,place,age,scene,boss,type,story,goal,hint,waves,tier,side:id>=5}));
const unlocks=[0,1,2,3,4,0,2,3];
const practiceTotal=h=>h.art+h.guard+h.lead;
const level=h=>1+Math.floor(practiceTotal(h)/90);
const lordTotal=s=>s.lord.rule+s.lord.wit+s.lord.command;
const lordLevel=s=>1+Math.floor(lordTotal(s)/55);
const armyTotal=s=>s.army.practice+s.army.attack+s.army.hold;
const armyLevel=s=>1+Math.floor(armyTotal(s)/100);
function init(){
 let s={version:1,chapter:0,active:0,food:120,silver:180,renown:12,troops:6,morale:72,army:{practice:0,attack:0,hold:0},lord:{rule:0,wit:0,command:0},heroes:heroNames.map((name,i)=>({name,trait:traits[i],open:i===0,kind:kinds[i],art:0,guard:0,lead:0,path:-1,branch:-1,gear:-1,feats:[],wins:0})),wins:Array(8).fill(0),defeats:0,logs:['濠州风急。沈砚提枪入伍，愿为主公守乡。'],decrees:[],arrived:[],holdings:[0,0,0],orders:0,time:0};
 Intel.init(s);return s
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// All permanent v1 counters have the same ceiling. Quote only what fits,
// so the preview, promotion thresholds, receipt and saved game agree.
const progressLimit=1e8;
const credit=(value,amount)=>Math.min(amount,Math.max(0,progressLimit-value));
function award(target,field,amount){
 const gain=credit(target[field],amount);
 target[field]+=gain;return gain
}
const rewardText=(name,value)=>value?name+' +'+value:name+'已满';
function log(s,msg){s.logs.unshift(msg);s.logs.length=Math.min(s.logs.length,45)}
function norm(s){s.morale=clamp(s.morale,20,100);s.renown=clamp(s.renown,0,100);s.food=clamp(s.food,0,progressLimit);s.silver=clamp(s.silver,0,progressLimit);s.troops=clamp(s.troops,3,18)}
function pay(s,cost,food=0){if(s.silver<cost||s.food<food)return false;s.silver-=cost;s.food-=food;return true}
const decrees=[
 ['流民叩营','暮色中数十户人家投奔义军。新募的兵也在等着分粮。',['开仓赈济',{food:-20,renown:12,morale:6}],['招募乡勇',{troops:3,morale:-5}]],
 ['缴获的车马','陆骁想把缴获的车马变卖犒军，沈砚想用它们把粮食运回仓里。',['留作军资',{silver:65,morale:4}],['运粮归仓',{food:85,renown:4}]],
 ['应天新政','城门重开，百姓盼着恢复市集。众将催促论功行赏。',['减赋兴市',{renown:15,food:40}],['犒赏三军',{morale:18,troops:2}]],
 ['战船余烬','鄱阳湖上，敌船残部举起白旗。',['收编水师',{troops:4,morale:-4}],['放归渔户',{renown:12,silver:35}]]
];
const decreeLabels={silver:'银两',food:'粮草',renown:'威望',morale:'军心',troops:'军士'};
// Preview and settlement use the same capped amounts. Excess recruits drill with the army.
function decreePlan(s){
 const event=decrees[s.decrees.length];
 if(!event||s.decrees.length>=s.chapter)return [];
 const rule=credit(s.lord.rule,20);
 const plans=event.slice(2).map(([title,reward])=>{
  const after={},parts=[];
  for(const k of Object.keys(decreeLabels))after[k]=s[k]+(reward[k]||0);
  const short=after.food<0,practice=credit(s.army.practice,Math.max(0,after.troops-18)*10);
  norm(after);
  for(const k of Object.keys(reward)){
   const delta=after[k]-s[k];
   if(delta)parts.push(decreeLabels[k]+(delta>0?' +':' −')+Math.abs(delta));
   else if(s[k]===progressLimit)parts.push(decreeLabels[k]+'已满');
   if(k==='troops'&&practice)parts.push((delta?'余员':'满员')+'转操练 +'+practice)
  }
  const gain=practice>0||Object.keys(reward).some(k=>after[k]>s[k]);
  const reason=short?'粮草不足，需 '+(-reward.food):gain?'':reward.food<0?'威望、军心已满':'收益已满';
  return {title,desc:reason||parts.join('　'),disabled:!!reason,after,practice,rule}
 });
 // A mandatory council must remain dismissible, even when neither order
 // has any benefit. Do not consume grain or morale just to continue.
 if(plans.every(p=>p.disabled))plans[1]={title:'结束议事',desc:'维持现状',disabled:false,after:{},practice:0,rule};
 return plans
}
function decreeOptions(s){return decreePlan(s).map(({title,desc,disabled})=>({title,desc,disabled}))}
function applyDecree(s,option){
 Object.assign(s,option.after);s.army.practice+=option.practice;s.lord.rule+=option.rule
}
function decreePreview(s){
 const choices=decreePlan(s);if(!choices.length)return [];
 const before=strength(s);
 return choices.map(option=>{
  const {title,desc,disabled}=option;
  if(disabled)return {title,desc,disabled,before,after:before};
  const next={...s,army:{...s.army},lord:{...s.lord}};
  applyDecree(next,option);
  return {title,desc,disabled,before,after:strength(next),rule:option.rule}
 })
}
function choose(s,i){
 if(![0,1].includes(i))return;
 const option=decreePlan(s)[i];if(!option)return;
 if(option.disabled)return option.desc;
 const event=decrees[s.decrees.length];
 applyDecree(s,option);
 s.decrees.push(i);log(s,event[0]+' · '+option.title);return option.title
}
const drillCost=Object.freeze({silver:20,food:8});
function drillStats(s,i){
 const h=s.heroes[i],hero=stats(s,i),unit=i===s.active?hero:stats(s,s.active);
 return {level:hero.lv,xp:practiceTotal(h)%90,armyLevel:armyLevel(s),armyXP:armyTotal(s)%100,
  hp:Math.ceil(hero.hp),power:Math.round(hero.power),troopHp:unit.troopHp,troopDmg:unit.troopDmg}
}
function applyDrill(s,i,gain){
 const h=s.heroes[i];
 h.art+=gain.art;h.guard+=gain.guard;
 s.army.practice+=gain.practice;s.morale+=gain.morale
}
function trainingPlan(s,i=s.active){
 if(!Number.isInteger(i)||!s.heroes[i]?.open)return null;
 const h=s.heroes[i],catchUp=s.heroes.some(other=>other.open&&level(other)>level(h));
 const art=credit(h.art,catchUp?65:38),bonus=Math.max(0,art-38);
 const gain={art,guard:credit(h.guard,8),practice:credit(s.army.practice,55),morale:Math.min(3,100-s.morale)};
 const full=!(gain.art||gain.guard||gain.practice);
 if(full)gain.morale=0;
 const next={...s,heroes:s.heroes.slice(),army:{...s.army}};
 next.heroes[i]={...h};applyDrill(next,i,gain);
 return {index:i,catchUp,bonus,cost:drillCost,gain,full,affordable:!full&&s.silver>=drillCost.silver&&s.food>=drillCost.food,
  before:drillStats(s,i),after:drillStats(next,i)}
}
// Quote a complete loadout first. Switching schools includes the new school's
// first technique, so a single confirmation can never charge both fees.
function studyPlan(s,i,path,branch=-1){
 const h=s.heroes[i];
 if(!Number.isInteger(i)||!h?.open||!Number.isInteger(path)||!styles[i]?.[path]||
    !Number.isInteger(branch)||branch< -1||branch>=branches[path].length)return null;
 const switching=path!==h.path,changed=switching||branch!==h.branch;
 const cost=switching?(h.path<0?0:20):(changed&&h.branch>=0&&branch>=0?15:0);
 const short=Math.max(0,cost-s.silver);
 const reason=!changed?'已修习':level(h)<2?'二级可选流派。参加战斗或在军营训练。':
  branch>=0&&!canStudy(h)?'四级且得胜两场后可选进阶':
  !switching&&branch<0?'请保留当前进阶或另选一招':short?'改修还差 '+short+' 两银':'';
 return {cost,short,reason,changed,allowed:!reason}
}
// Keep the actual loadout as the reference while comparing several drafts.
// A deputy's troop numbers only apply if appointed before battle.
function studyImpact(s,i,path,branch=-1){
 const plan=studyPlan(s,i,path,branch);
 if(!plan)return null;
 return {...plan,leader:s.active===i,before:stats(s,i),after:studyStats(s,i,path,branch)}
}
function study(s,i,path,branch=-1){
 const plan=studyPlan(s,i,path,branch);
 if(!plan?.allowed)return plan?.reason||'无法修习';
 const h=s.heroes[i],name=styles[i][path][0];
 s.silver-=plan.cost;h.path=path;h.branch=branch;
 const msg=h.name+' · '+(plan.cost?'改修':'修习')+name+(branch<0?'':' · '+branches[path][branch][0]);
 log(s,msg);return msg
}
// A quote and a purchase use the same price, limits and effect. Only a
// purchase charges the purse and records a log entry.
function campOrder(s,k,n){
 switch(k){
 case 'recruit':
  return {silver:26,food:10,full:s.troops>=18&&'军伍已满',need:'招募需 26 两银、10 粮草',
   apply(t){t.troops+=3;award(t.lord,'command',5);return '乡勇前来投军，兵员补充'}}
 case 'feast':
  return {silver:0,food:18,full:s.morale>=100&&'军心已满',need:'犒赏需 18 粮草',
   apply(t){t.morale+=20;t.renown+=2;award(t.lord,'rule',4);return '全军饱食，军心振奋'}}
 case 'trade':
  return {silver:20,food:0,full:s.food>progressLimit-35&&'粮仓余量不足 35 份',need:'购粮需 20 两银',
   apply(t){t.food+=35;return '购入 35 份粮草'}}
 case 'build':
  if(!Number.isInteger(n)||n<0||n>=3)return null;
  return {silver:35+s.holdings[n]*25,food:0,full:s.holdings[n]>=3&&'此处已升至最高等级',need:'银两不足，重访已通关地点可获得银两',
   apply(t){t.holdings[n]++;award(t.lord,'rule',12);return ['新垦良田','开设商铺','扩建校场'][n]}}
 default:return null
 }
}
function campPlan(s,k,n,m){
 const order=campOrder(s,k,n);if(!order)return null;
 const before=strength(s,m),full=!!order.full;
 const cost=full?{silver:0,food:0}:{silver:order.silver,food:order.food};
 const short={silver:Math.max(0,cost.silver-s.silver),food:Math.max(0,cost.food-s.food)};
 const affordable=!full&&!short.silver&&!short.food;
 let after=before;
 if(!full){
  const next={...s,lord:{...s.lord},holdings:s.holdings.slice()};
  order.apply(next);norm(next);after=strength(next,m)
 }
 return {before,after,cost,affordable,full,short}
}
// A transfer puts the recipient's previous relic in storage. Only an
// explicit swap equips it on the donor. Both operations keep the leader.
function gearOrder(s,who,item,swap=false){
 const h=s.heroes[who];
 if(!Number.isInteger(who)||!h?.open||!Number.isInteger(item)||!gear[item]||!s.wins[5+item])return null;
 const old=h.gear,others=[];
 s.heroes.forEach((hero,i)=>{if(i!==who&&hero.gear===item)others.push(i)});
 const owner=others[0],canSwap=others.length===1&&s.heroes[owner].open&&old>=0&&old!==item&&
  !!s.wins[5+old]&&!s.heroes.some((a,i)=>i!==who&&a.gear===old);
 if(swap&&!canSwap)return null;
 const action=swap?'swap':old===item?'remove':others.length?'transfer':'equip';
 const changes=[{i:who,gear:old===item?-1:item},...others.map(i=>({i,gear:swap?old:-1}))];
 return {who,item,old,owner,canSwap,action,changes}
}
const troopMorale=(s,item)=>Math.min(100,s.morale+(item===2?12:0));
function gearPlan(s,who,item,m,swap=false){
 const order=gearOrder(s,who,item,swap);
 if(!order)return null;
 const next={...s,heroes:s.heroes.slice()};
 for(const {i,gear} of order.changes)next.heroes[i]={...s.heroes[i],gear};
 const officer=(state,i)=>{
  const v=stats(state,i);
  return {gear:state.heroes[i].gear,hp:Math.ceil(v.hp),power:Math.round(v.power),cd:Number(v.cd.toFixed(1))}
 };
 const army=state=>({...strength(state,m),morale:troopMorale(state,state.heroes[state.active].gear)});
 const heroes=order.changes.map(({i})=>({i,before:officer(s,i),after:officer(next,i)}));
 return {...order,heroes,before:army(s),after:army(next)}
}
function manage(s,k,n,who=s.active){
 const h=s.heroes[who];let msg='';
 if(!Number.isInteger(who)||!h?.open)return '这名武将尚未加入';
 switch(k){
 case 'select':if(!Number.isInteger(n)||!s.heroes[n]?.open)return '这名武将尚未加入';s.active=n;return '';
 case 'path':return h.path===n?'':study(s,who,n);
 case 'branch':return h.branch===n?'':study(s,who,h.path,n);
 case 'equip':case 'swap':{
  const order=gearOrder(s,who,n,k==='swap');
  if(!order)return k==='swap'?'两人需各持一件奇珍':'请先通关相应志怪支线';
  for(const change of order.changes)s.heroes[change.i].gear=change.gear;
  msg=order.action==='swap'?h.name+'得'+gear[n][0]+' · '+s.heroes[order.owner].name+'得'+gear[order.old][0]:
   h.name+(order.action==='remove'?'卸下':'装备')+gear[n][0];
  break
 }
 case 'recruit':case 'feast':case 'trade':case 'build':{
  const order=campOrder(s,k,n);if(!order)return '';
  if(order.full)return order.full;
  if(!pay(s,order.silver,order.food))return order.need;
  msg=order.apply(s);break
 }
 case 'train':{
  const plan=trainingPlan(s,Number.isNaN(n)?s.active:n);
  if(!plan)return '这名武将尚未加入';
  const {index,cost,gain,before,after}=plan;
  if(plan.full)return '已达操练上限';
  if(!pay(s,cost.silver,cost.food))return '训练需 20 两银、8 粮草';
  applyDrill(s,index,gain);
  msg=s.heroes[index].name+'操练 · 历练 +'+(gain.art+gain.guard)+(after.level>before.level?'，升至 '+after.level+' 级':'')+
   ' · 军伍 +'+gain.practice+(after.armyLevel>before.armyLevel?'，升至 '+after.armyLevel+' 级':'')+(gain.morale?' · 军心 +'+gain.morale:'');break
 }
 default:return '';
 }norm(s);log(s,msg);return msg
}
function stats(s,i){
 const h=s.heroes[i];
 return studyStats(s,i,h.path,canStudy(h)?h.branch:-1)
}
// For comparison we can also show a locked technique at the hero's current
// level and equipment. Battles always go through stats() and its unlock check.
function studyStats(s,i,sp,branch=-1,l=lordLevel(s)){
 const h=s.heroes[i],lv=level(h),a=armyLevel(s),gear=h.gear;
 const skill=sp>=0&&branch>=0?sp*2+branch:-1;
 const rad=skill===3?258:sp===1?216:176;
 const reach=i===1?285:i===2?510:rad;
 const splash=i===1?rad-102:i===2?rad-40:rad;
 return {lv,skill,hp:295+lv*35+(gear===0?80:0)+Math.min(140,h.guard*.4)+(i===3?80:0),power:(29+lv*4+Math.min(12,h.art*.035))*(gear===1?1.24:1)*(h.feats.includes('破阵')?1.08:1)*(i===1?1.12:1),range:i===2?405:123,cd:(gear===2?4.9:7)-(skill===3?1:0),tempo:sp===1?.79:1,rad,reach,splash,anti:sp===0?1.4:1,
 troopHp:(76+9*a+s.holdings[2]*10+(skill===4?28:0))*(gear===0?1.25:1),
 troopDmg:(8+a*1.4+l*.8+Math.min(6,h.lead*.025))*(sp===2?1.2:1)*(gear===1?1.15:1)*(.69+troopMorale(s,gear)*.0045)}
}
// One-on-one exhibition matches never borrow campaign troops or experience.
const duelCards=[
 [2520,57,15,'裂地斧锁定脚下。横向闪出红圈再回身。'],
 [2780,60,17,'断粮箭先追人，再落在校尉脚边。留心第二箭。'],
 [3000,62,17,'贯阵枪横穿大半个擂台。往侧面闪开。'],
 [3190,66,19,'连舟火从左往右引爆。避开火雨再接近。'],
 [3850,76,21,'扇形刀阵与内外轮斩交替。留一手绝技破招。'],
 [2650,59,16,'闪开扑击后长按普攻，趁山君收势反击。'],
 [3100,64,18,'幽灯阵只烧红环。阵心和大圈外都安全。伥鬼收灯时，弓手可趁机退开。'],
 [3520,70,20,'先闪出内圈，长按普攻，震地后回身避浪。']
];
const duelOrder=[0,5,1,2,6,3,7,4];
const blankDuels=()=>Array(32).fill(null);
function validDuels(data){
 return Array.isArray(data)&&data.length===32&&data.every(d=>d===null||
   d&&Number.isInteger(d.stars)&&d.stars>=1&&d.stars<=3&&Number.isInteger(d.ms)&&d.ms>=1&&d.ms<=45000)
}
function duel(s,id,hero){
 if(s.chapter!==5||!Number.isInteger(id)||!missions[id]||!s.wins[id]||
    !Number.isInteger(hero)||!s.heroes[hero]?.open)return null;
 const [hp,pow,par,hint]=duelCards[id];
 return {...missions[id],duel:true,hero,hp,pow,par,hint,limit:45,waves:1,goal:'独战'+missions[id].boss+' · 45 秒内获胜'}
}
function duelStats(i){
 return {lv:8,skill:-1,hp:[655,595,560,755][i],power:[65,70,86,66][i],range:i===2?405:123,
  cd:6,tempo:i===2?.88:1,rad:176,reach:i===1?285:i===2?510:176,splash:i===1?74:i===2?136:176,anti:1}
}
function scoreDuel(s,m,r){
 const run=duel(s,m.id,m.hero);
 if(!m.duel||!run||!r.win||!(r.time>0&&r.time<=run.limit))return null;
 const ms=Math.max(1,Math.ceil(r.time*1000-1e-6)),fast=ms<=run.par*1000&&r.medsUsed===0;
 const stars=1+Number(r.breaks>=2)+Number(fast);
 const idx=m.id*4+m.hero;
 s.duels??=blankDuels();
 const past=s.duels[idx],pb=!past||ms<past.ms;
 s.duels[idx]={ms:pb?ms:past.ms,stars:Math.max(stars,past?.stars||0)};
 return {ms,fast,stars,pb,past}
}
function deployment(s,m){
 const before=s.troops,held=Intel.penalty?.(s)||0;
 const reserves=m.id===0&&!s.wins[0]?Math.min(3,Math.max(0,before-held-3)):0;
 return {before,deployed:clamp(before-held-reserves,3,18),held,reserves}
}
function deploy(s,m){return deployment(s,m).deployed}
// Recompute the holdback for each prospective roster. A new recruit may
// stay behind, just as army or lord promotion can affect all soldiers.
function strength(s,m){
 const roster=deployment(s,m||missions[Math.min(s.chapter,4)]);
 const hold=roster.held?Intel.standOff?.(s):null,unit=stats(s,s.active);
 return {...roster,officer:hold?.name||'',caseId:hold?.id??null,
  armyLevel:armyLevel(s),lordLevel:lordLevel(s),hp:Math.ceil(unit.troopHp),dmg:unit.troopDmg.toFixed(1)}
}
// Same leader, equipment and morale as the campaign, at the instant of settlement.
// Keep only numbers and display values, so later training cannot rewrite a report.
function fieldProgress(s){
 const unit=stats(s,s.active);
 function meter(values,total,level,step){
  const xp=total%step, gap=total+step-xp<=3*progressLimit?step-xp:0;
  return {...values,level,xp,gap}
 }
 return {leader:s.active,hp:Math.ceil(unit.troopHp),dmg:unit.troopDmg.toFixed(1),
  morale:s.morale,renown:s.renown,
  lord:meter(s.lord,lordTotal(s),lordLevel(s),55),
  army:meter(s.army,armyTotal(s),armyLevel(s),100)}
}
// Forecast just the contribution of one lord level. The optional camp
// shortcut only points to an affordable service that actually reaches it.
function lordPlan(s){
 const now=fieldProgress(s),h=s.heroes[s.active],{gap,level}=now.lord;
 const next=gap?studyStats(s,s.active,h.path,canStudy(h)?h.branch:-1,level+1).troopDmg.toFixed(1):null;
 const plan={now,next,service:null};
 if(!gap||gap>12)return plan;
 const builds=[0,1,2].sort((i,j)=>s.holdings[i]-s.holdings[j]);
 for(const [kind,n] of [['feast',0],['recruit',0],...builds.map(i=>['build',i])]){
  const order=campOrder(s,kind,n);
  if(order.full||order.silver>s.silver||order.food>s.food)continue;
  const copy={...s,lord:{...s.lord},holdings:s.holdings.slice()};
  order.apply(copy);
  if(lordLevel(copy)>level){
   plan.service={kind,n,gain:lordTotal(copy)-lordTotal(s),cost:{silver:order.silver,food:order.food}};
   break
  }
 }
 return plan
}
function settle(s,m,r){
 if(m.duel)return {duel:true,record:scoreDuel(s,m,r)};
 const before=fieldProgress(s);
 // Take the muster before promotion can change the number of troops withheld.
 const roster=deployment(s,m),beforeTroops=roster.before;
 let recruits=0;
 const advanced=r.win&&!m.side&&m.id===s.chapter,first=!s.wins[m.id],rows=[],newcomers=[];
 const report=(k,v)=>rows.push([k,v]);
 if(r.breaks)report('破招 '+r.breaks+' 次',rewardText('谋略',award(s.lord,'wit',5*Math.min(3,r.breaks))));
 if(m.id===2&&r.lanceCover)report('截断贯阵枪','单次最多护住 '+r.lanceCover+' 名士兵');
 if(m.id===2&&r.lanceEscapes)report('士兵避开贯阵枪',r.lanceEscapes+' 人次');
 if(r.followHits)report('破招追击 '+r.followHits+' 次','造成 '+Math.max(1,Math.round(r.followDamage))+' 点伤害');
 if(r.dodges)report('闪避 '+r.dodges+' 次',rewardText('谋略',award(s.lord,'wit',r.dodges)));
 if(m.id===1)report('粮车剩余 '+Math.ceil(r.cart)+'%',r.intercepts?'截下断粮箭 '+r.intercepts+' 次':r.cart<=0?'粮车失守':r.cart>60?'守住六成以上':'粮道告急');
 if(m.id===1&&r.arrowEscapes)report('士兵避开断粮箭',r.arrowEscapes+' 人次');
 if(r.drums)report('击鼓 '+r.drums+' 次',r.drumHealing?'共回复 '+Math.max(1,Math.round(r.drumHealing))+' 点气血':'将士满血 · 仅振奋');
 if(r.medsUsed)report('服药 '+r.medsUsed+' 次','共回复 '+r.medHealing+' 点气血');
 if(r.warded)report('震山河 · 护阵','为我方抵挡 '+Math.round(r.warded)+' 点伤害');
 // Snapshot this battle's gains. The roster and equipment may change while
 // the player inspects a new officer or studies before returning to the report.
 const rewards={tactics:rows.slice(),growth:[],treasure:null};
 award(s,'time',Math.round(r.time));award(s,'orders',r.orders);
 award(s.lord,'command',r.orders*3+Math.min(20,r.saved)+(r.win?9:2));award(s.lord,'wit',r.win?12:3);
 award(s.army,'attack',Math.round(r.kills*1.7));award(s.army,'hold',Math.min(35,r.saved)+(m.id===1&&r.win?40:0));award(s.army,'practice',r.win?27:10);
 for(const [i,d] of r.performance.entries()){
  const h=s.heroes[i];if(!h.open||!d.used)continue;const old=level(h),before=h.feats.length;
  const art=Math.min(120,Math.floor(d.damage/34)+d.kills*4+6),guard=Math.min(60,Math.floor(d.taken/17)+(i===3?Math.min(12,Math.ceil((r.warded||0)/15)):0)+d.dodges*6+(m.id===1&&r.win?24:2)),lead=Math.min(52,Math.round(d.lead/2)+r.orders*3+(r.win?12:3));
  const gains=[rewardText('武艺',award(h,'art',art)),rewardText('守御',award(h,'guard',guard)),rewardText('统军',award(h,'lead',lead))];
  if(r.win)award(h,'wins',1);
  if(d.kills>=7&&!h.feats.includes('破阵'))h.feats.push('破阵');
  if(d.dodges>=3&&!h.feats.includes('踏风'))h.feats.push('踏风');
  if(r.win&&m.id===1&&r.cart>60&&!h.feats.includes('护粮'))h.feats.push('护粮');
  const to=level(h),feats=h.feats.slice(before);
  rewards.growth.push({i,from:old,to,gains,feats});
  report(h.name+' · '+(old<to?'升至 '+to+' 级':'历练'),gains.join('　'));
  if(feats.length)report('天赋觉醒',feats.join('、'));
 }
 const coin=r.win?Math.floor((first?92+m.tier*14:41)+r.kills*1.3):18,grain=r.win?(first?43:20):8;
 const silver=award(s,'silver',coin+(r.win?s.holdings[1]*18:0)),food=award(s,'food',grain+(r.win?s.holdings[0]*16:0));
 Object.assign(rewards,{silver,food});
 report('战功所得',rewardText('银两',silver)+'　'+rewardText('粮草',food));
 s.morale+=r.win?5:-4;s.renown+=r.win?(first?7:1):0;s.troops-=Math.floor(r.losses/4);
 if(!r.win){award(s,'defeats',1);log(s,m.name+' · 兵退重整，保留历练');}
 else{
  award(s.wins,m.id,1);
  if(m.side&&first){
   const n=m.id-5,wearer=s.heroes[s.active].gear===-1?s.active:-1;
   rewards.treasure={index:n,wearer};
   report('获得奇珍',gear[n][0]+' · '+gear[n][2]);if(wearer!==-1)s.heroes[wearer].gear=n;
  }
  if(advanced){
   s.chapter++;recruits=Math.min(2,18-s.troops);s.troops+=recruits;
   if(s.chapter<=3){const h=s.heroes[s.chapter];h.open=true;h.art=25*s.chapter;h.lead=18*s.chapter;newcomers.push(h.name);report('武将来投',h.name+' · '+weapons[s.chapter]);}
   Intel.onWin(s);
  }
  log(s,m.name+' · 斩敌 '+r.kills+'，'+(advanced?'晋为'+ranks[s.chapter]:m.side&&first?'获得'+gear[m.id-5][0]:'凯旋'));
 }
 norm(s);
 if(r.losses||advanced)report('归营兵员',beforeTroops+' → '+s.troops+' 人'+(recruits?'　新募 '+recruits+' 人':advanced?'　已满编':''));
 const lost=beforeTroops+recruits-s.troops;
 Object.assign(roster,{losses:r.losses,lost,returned:r.losses-lost,recruits,after:s.troops});
 rewards.field={before,after:fieldProgress(s)};
 return {rows,advanced,newcomers,roster,rewards}
}
return {progressLimit,fieldProgress,lordPlan,duel,duelStats,duelOrder,validDuels,arts,tactics,branches,canStudy,deploy,deployment,strength,missions,heroNames,traits,kinds,weapons,ranks,campNames,deeds,styles,gear,level,lordLevel,armyLevel,init,log,norm,manage,gearPlan,campPlan,studyPlan,studyImpact,study,studyStats,trainingPlan,stats,settle,unlocks,decrees,decreeOptions,decreePreview,choose,clamp};
})();
