'use strict';
(()=>{
const $=s=>document.querySelector(s),app=$('#app'),layer=$('#layer'),toast=$('#toast'),W=World,A=n=>'art/'+n+'.jpg';
const sprite={
  armor:'M8 3 3 5l-2 6 4 1 1-3v8l-1 4 7 2 7-2-1-4V9l1 3 4-1-2-6-5-2-4 4-4-4zM6 13l6 2 6-2M6 17l6 2 6-2M12 7v8M3 6l4 2m14-2-4 2',
  blade:'M5 15l4 4m-1-5L18 3l4-1-1 4-11 10M7 17l-4 4m-1-1 2 2M6 11l1 5 5 2',
  signet:'M4 13h16v7H4zM4 17h16M6 13V9l4-1-2-3 4-3 4 3-2 3 4 1v4M10 8l2 2 2-2M2 22h20',
  play:'M6 4l13 8-13 8z',right:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',cross:'M5 5l14 14M19 5 5 19',full:'M9 3H3v6m12-6h6v6M9 21H3v-6m12 6h6v-6',
  sound:'M3 9h4l5-5v16l-5-5H3zM15 8q4 4 0 8m3-11q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
  bow:'M3 4Q18 3 20 20L3 4ZM3 21 20 4m-5 0h5v5M3 17v4h4',
  book:'M12 6q-4-3-10-1v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14M5 9l4 1m6 0 4-1M5 13l4 1m6 0 4-1',
  user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 8 0 0 1 16 0H4M9 4l1-2h4l1 2',
  coin:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9h6v6H9z',
  food:'M10 6Q6 3 8 2l4 1 4-1q2 1-2 4m-6 1h8m-7 1Q-5 22 12 22T15 8m-4 4h2m-3 3h4m-2-3v6',
  drum:'M2 2l8 6m12-6-8 6M7 6Q2 7 2 10c0 5 20 5 20 0q0-3-5-4M2 10v8c0 5 20 5 20 0v-8M3 12l4 8 5-6 5 6 4-8',
  flag:'M5 22V3m0 2q3-4 8-1t8 0l-3 5 3 4q-3 3-8 0t-8 1',camp:'M12 2v5m0-4h6l-1 2h-5M2 19 12 7l10 12M5 16v5h14v-5M9 21l3-7 3 7',
  team:'M7 5l3-2h4l3 2m-1 1a4 4 0 1 1-8 0m-3 3a3 3 0 0 0 1 6m13-6a3 3 0 0 1-1 6M1 21q0-6 6-5m10 0q6-1 6 5M5 21q0-8 7-8t7 8z',
  sword:'M4 3l4 1 12 13-3 3L4 7zM14 20l6-6M3 3l2 5m16 13-2-2M4 21l6-6m-6 0 6 6M14 9l5-5 2-1-1 4-4 4',
  scroll:'M4 5a2 2 0 0 1 2-2h14a2 2 0 0 0-2 2v14q-1 4-4 1V17H2v2q0 2 2 2h12M4 5v12m4-9h6m-6 4h6',
  eye:'M1 12Q12-4 23 12 12 28 1 12zm15 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  tune:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 4h4v4H7zm6 6h4v4h-4zm-6 6h4v4H7z',
  crown:'M4 9l2 9h12l2-9-5 3-3-7-3 7zM6 21h12M3 6l1 1m17-1-1 1',
  lock:'M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4m-4 4v3',
  seal:'M8 3h8l-1 7 5 3v4H4v-4l5-3zM4 20h16',
  check:'M4 12l5 5L20 6',pause:'M7 5v14m10-14v14',moon:'M19 17A9 9 0 0 1 8 4a9 9 0 1 0 11 13Z',
  arrow:'M3 12h17m-5-5 5 5-5 5M8 7l5 5-5 5',burst:'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z',
  save:'M4 4h13l3 3v13H4ZM8 4v6h8V4M8 20v-6h8v6',home:'M2 11 12 3l10 8m-17 0v10h14V11M10 21v-6h4v6'
};
const ic=(n,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${sprite[n]||sprite.burst}"/></svg>`;
const btn=(a,t,cls='',attrs='')=>`<button data-a="${a}" class="${cls}" ${attrs}>${t}</button>`;
const icon=(name,tip,a=name)=>btn(a,ic(name,20),'icon',`aria-label="${tip}" title="${tip}"`);
const face=i=>`<span class="face f${i}"></span>`,seal=t=>`<span class="seal">${t}</span>`;
const cn='零一二三四五六七八九十',stages=['初入乱世','粮道伏兵','渡江取城','鄱阳烈焰','平江决战','开国大明'],modes=['游历','征战','铁血'];
const key='hongwu.campaign.v1';let s=null,prefs={music:true,fx:true,diff:1},view='title',modal='',match=null,frame=0,lastFocus,playing=false,soundtrack,toastID,storageFail='',selected=-1,over=null,returnToBattlePlan=null;
const esc=t=>String(t).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
// This optional bookmark belongs to one campaign. Never infer recency from best scores.
function lastMatch(data){
 const k=data.lastDuel;
 return Number.isInteger(k)&&k>=0&&k<32?W.duel(data,Math.floor(k/4),k%4):null
}
function loadSave(str){
 const o=JSON.parse(str);if(!o||o.version!==1||!Number.isInteger(o.chapter)||o.chapter<0||o.chapter>5||!Array.isArray(o.heroes)||o.heroes.length!==4||o.heroes.some((h,i)=>h.name!==W.heroNames[i]||h.kind!==W.kinds[i]||h.open!==(i<=o.chapter)||![-1,0,1,2].includes(h.path)||![-1,0,1,2].includes(h.gear)||!Array.isArray(h.feats))||!o.heroes[o.active]?.open||!Array.isArray(o.wins)||o.wins.length!==8||o.intel?.cases?.length!==o.chapter+1||!Array.isArray(o.decrees)||!Array.isArray(o.logs)||!Array.isArray(o.holdings)||!o.army||!o.lord||!Number.isInteger(o.troops)||o.troops<3||o.troops>18)throw Error('存档格式不符');
 const num=(n,max=W.progressLimit)=>Number.isInteger(n)&&n>=0&&n<=max;
 const valid=(a,length,check)=>Array.isArray(a)&&a.length===length&&a.every(check);
 if(o.duels!==undefined&&!W.validDuels(o.duels))throw Error('演武战绩格式不符');
 if(o.lastDuel!==undefined&&!lastMatch(o))delete o.lastDuel;
 const d=o.intel;
 if(!num(o.active,3)||!num(d.seed,4294967295)||d.v!==1||!num(d.focus,o.chapter)||!num(d.quietThrough??0,6)||
    !valid(o.wins,8,n=>num(n))||!valid(o.holdings,3,n=>num(n,3))||
    o.decrees.length>Math.min(o.chapter,4)||o.decrees.some(n=>!num(n,1))||
    ![o.silver,o.food,o.renown,o.morale,o.orders,o.time,o.defeats,o.lord.rule,o.lord.wit,o.lord.command,o.army.attack,o.army.hold,o.army.practice].every(n=>num(n))||
    o.heroes.some((h,i)=>![-1,0,1].includes(h.branch??-1)||h.trait!==W.traits[i]||![h.lead,h.wins,h.art,h.guard].every(n=>num(n))||h.feats.some(t=>!['踏风','护粮','破阵'].includes(t)))||
    !valid(d.officers,4,(v,i)=>i?num(v.loyal,100)&&num(v.power,10):v===null)||
    !valid(d.cases,o.chapter+1,(v,i)=>v.id===i&&num(v.officer,Math.min(i,3))&&num(v.truth,1)&&num(v.falseLead,2)&&num(v.seen,7)&&typeof v.name==='string'&&['','trust','punish'].includes(v.verdict))||
    o.logs.some(t=>typeof t!=='string'))throw Error('存档字段不符');
 const clean=v=>{if(typeof v==='string'&&/[<>]/.test(v)||typeof v==='number'&&(!Number.isFinite(v)||Math.abs(v)>4294967295))throw Error('内容异常');if(v&&typeof v==='object')Object.values(v).forEach(clean)};clean(o);
 for(const h of o.heroes)h.branch??=-1;
 W.norm(o);Intel.render(o);return o
}
// Old builds could award more than the v1 reader accepted. Only offer a
// repair for known counters on this device. Imported files always use the
// strict reader. The original string stays on disk until explicit consent.
function repairOffer(raw){
 try{
  const o=JSON.parse(raw),changes=[];
  function cap(obj,k,label,limit=W.progressLimit){
   const n=obj[k];
   if(Number.isInteger(n)&&n>limit&&n<=4294967295){
    changes.push({label,from:n,to:limit});obj[k]=limit
   }
  }
  for(const [k,label] of Object.entries({silver:'银两',food:'粮草',time:'征战时间',orders:'下令次数',defeats:'战败次数'}))cap(o,k,label);
  for(const [k,label] of Object.entries({rule:'内政',wit:'谋略',command:'统御'}))cap(o.lord,k,label);
  for(const [k,label] of Object.entries({attack:'攻坚',hold:'守备',practice:'军伍历练'}))cap(o.army,k,label);
  W.missions.forEach((m,i)=>cap(o.wins,i,m.name+'胜场'));
  W.heroNames.forEach((name,i)=>{
   for(const [k,label] of Object.entries({art:'武艺',lead:'统军',guard:'守御',wins:'胜场'}))cap(o.heroes[i],k,name+label);
   if(i)cap(o.intel.officers[i],'power',name+'兵权',10)
  });
  return changes.length?{data:loadSave(JSON.stringify(o)),changes}:null
 }catch{return null}
}
// Keep the exact string we read. Normalising a v1 save can add fields.
const backupKey=key+'.backup';
let baseline=null,damaged=false,repair=null;
function readCampaign(){
 try{const b=localStorage.getItem(key);
  baseline=b;repair=null;
  try{s=b===null?null:loadSave(b);damaged=false}
  catch{s=null;damaged=true;repair=repairOffer(b)}
  storageFail='';
  return true
 }catch{storageFail='unavailable';return false}
}
function backup(raw){
 try{if(raw===undefined)raw=localStorage.getItem(backupKey);return raw&&loadSave(raw)}catch{return null}
}
readCampaign();
try{const p=JSON.parse(localStorage.getItem(key+'.settings'));if(p&&[0,1,2].includes(p.diff))prefs=p}catch{}
if(window.frameElement?.dataset.muted==='true')prefs.music=prefs.fx=false;
function savePrefs(){
 try{localStorage.setItem(key+'.settings',JSON.stringify(prefs))}
 catch{tip('设置仅在本次游戏中生效')}
}
function outdated(){
 try{return localStorage.getItem(key)!==baseline}catch{return false}
}
// Rotating the backup is reserved for an explicit new game, import or restore.
function save(replacing=false){
 if(!s)return false;
 try{
  const current=localStorage.getItem(key),next=JSON.stringify(s);
  if(current!==baseline){storageFail='changed';return false}
  if(damaged&&!replacing){storageFail='damaged';return false}
  if(next!==current){
   // Never rotate a valid backup or replace the last good campaign with
   // data that cannot survive a reload.
   try{loadSave(next)}catch{storageFail='invalid';return false}
   const rotate=replacing&&current!==null&&!damaged;
   const prior=rotate?localStorage.getItem(backupKey):null;
   if(replacing&&pending&&pendingBackup!==undefined&&localStorage.getItem(backupKey)!==pendingBackup){
    storageFail='changed';return false
   }
   if(rotate)localStorage.setItem(backupKey,current);
   try{localStorage.setItem(key,next)}
   catch(e){
    if(rotate){
     if(prior===null)localStorage.removeItem(backupKey);
     else localStorage.setItem(backupKey,prior)
    }
    throw e
   }
   baseline=next
  }
  repair=null;damaged=false;storageFail='';return true
 }catch{storageFail='unavailable';return false}
}
function persist(){
 if(!save()){
  if(storageFail==='changed')setTimeout(conflict,0);
  else if(storageFail==='invalid')setTimeout(()=>tip('本次进度异常，已保留上次存档'),0);
  else setTimeout(()=>tip('本页未能自动保存，请在设置中导出存档'),0)
 }
}
function tip(t){if(!t)return;toast.innerText=t;toast.classList.add('show');clearTimeout(toastID);toastID=setTimeout(()=>toast.classList.remove('show'),2350)}
function music(){
 const tune=view==='battle'?'battle':'menu';
 if(!playing||!prefs.music||document.hidden){soundtrack?.pause();return}
 if(soundtrack?.dataset.tune!==tune){soundtrack?.pause();soundtrack=new Audio('art/'+tune+'.mp3');soundtrack.dataset.tune=tune;soundtrack.loop=true}
 soundtrack.volume=view==='battle'?.31:.41;
 if(soundtrack.paused)soundtrack.play().catch(()=>{})
}
function unlock(){if(!playing){playing=true;Fx.audio(prefs.fx);music()}}
function sound(k){if(prefs.fx)Fx.sound(k)}
function tools(){return `<div class="tools">${icon(prefs.music||prefs.fx?'sound':'mute',prefs.music||prefs.fx?'关闭声音':'开启声音','sound')+icon('full','切换全屏')+(view==='title'?'':icon('tune','游戏设置','settings'))}</div>`}
function journey(old){
 if(storageFail)return s?'进度未保存 · 请在设置中导出':'无法读取本机存档';
 if(repair)return '旧档数值超限 · 可修复';
 if(!s){
  if(old)return (damaged?'主档异常 · ':'')+'备份 · '+stages[old.chapter];
  return damaged?'存档异常 · 请在设置中导入':'至正十二年 · 濠州'
 }
 const chapter=s.chapter,place=chapter===5?stages[chapter]:W.missions[chapter].name;
 const route=Array.from({length:5},(_,i)=>'<i class="'+(i<chapter?'won':i===chapter?'now':'')+'"></i>').join('');
 const progress=s.decrees.length<Math.min(chapter,4)?'军帐待议 · ':'';
 return `<span class="journey-route" role="img" aria-label="主线已胜 ${chapter} 战">${route}</span>`+
  `<span>${W.ranks[chapter]} · ${progress}${place}</span>`
}
function title(){
 const returning=view==='map'||modal==='ending',old=!s&&!repair&&backup();
 clearBattle();hide();view='title';music();
 app.innerHTML=`<section class="cover scene"><div class="coverhead"><div class="imprint"><span>明</span>山河志</div>${tools()}</div>
 <div class="front"><div class="lockup"><div class="wordmark"><h1 aria-label="洪武">洪<span>武</span></h1>${seal('开国')}</div><div class="sub">从布衣到帝王</div></div>
 <nav class="menu">${btn(s?'map':repair?'repair':'start',ic(repair?'save':'sword',25)+(s?'继续征程':repair?'修复进度':'开启征程')+ic('right',21),'brush','aria-describedby="journey"')}
 <div class="coverfoot" id="journey">${journey(old)}</div>
 ${s||repair?btn('start',ic('flag')+'另启新局','simple'):old?btn('backup',ic('back')+'找回备份','simple'):''}
 ${btn('help',ic('book')+'征战指南','simple')+btn('settings',ic('tune')+'游戏设置','simple')}</nav></div>
 <div class="leaves" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i style="--i:${i};--x:${(i*37)%98}%;--s:${8+i%7}s"></i>`).join('')}</div></section>`
 if(returning){
  toast.classList.remove('show');
  app.querySelector('.menu .brush')?.focus({preventScroll:true})
 }
}
function hide(){inquiry=null;lesson=null;gearDraft=null;modal='';layer.hidden=true;layer.innerHTML='';app.inert=false;if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});lastFocus=null;match?.resetInput?.()}
function dialog(id,heading,content,narrow=false,close='close',back='',shortcut=''){
 if(id!=='lesson')lesson=null;
 if(id!=='gear')gearDraft=null;
 if(id!=='intel'&&id!=='ruling')inquiry=null;
 if(modal!==id)toast.classList.remove('show');
 const old=modal===id,top=old?($('.paperbody')?.scrollTop||0):0;
 if(!modal)lastFocus=document.activeElement;
 const focused=old&&document.activeElement.dataset?.a;
 modal=id;app.inert=true;layer.hidden=false;match?.resetInput?.();
 layer.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${heading}" class="paper ${narrow?'narrow':''} panel-${id}"><header><h2>${heading}</h2>${shortcut}${back?btn(close,ic('back',16)+back,'back-link'):close?icon('cross','关闭',close):''}</header><div class="paperbody">${content}</div></div>`;
 if(['mission','arena','ending','result','load','conflict','start','drill','heroes','lesson','gear','ruling','hire'].includes(id)||layer.querySelector('.duel-actions')){
  const panel=layer.firstElementChild,footer=panel.querySelector('.actions');
  if(!['mission','arena','ending'].includes(id))panel.classList.add('fixed-panel');
  if(old&&(id==='lesson'||id==='gear'))panel.classList.add('comparing');
  panel.append(footer)
 }
 if(old&&id==='intel')layer.firstElementChild.classList.add('reading');
 $('.paperbody').scrollTop=top;
 const selectedBtn=focused&&layer.querySelector('[data-a="'+focused+'"]:not(:disabled)');
 (selectedBtn||layer.querySelector(id==='mission'?'header .icon':'button:not(:disabled)'))?.focus({preventScroll:true})
}
let newDifficulty;
function start(diff=prefs.diff){
 newDifficulty=diff;
 dialog('start','烽火初起',`<div class="beginpic"></div><div class="eyebrow">元末　·　濠州钟离</div><h3>一介布衣，如何能坐天下？</h3><p>放过牛，做过游方僧，朱重八如今要去投军。临行前，村外火起。你将替他调兵用将，先接管乡勇沈砚，带回这批救命粮。</p><div class="pickmode">${modes.map((n,i)=>btn('diff:'+i,n,newDifficulty===i?'selected':'')).join('')}</div>
 <p class="dim">${['轻松体验故事，敌军的攻防较弱。','标准战局，善用闪避与军令可减少损失。','敌军精锐，善用军备、培养和志怪奇珍。'][newDifficulty]}</p>
 ${s?'<p class="dim">确认换档后，原进度会保留为备份。</p>':repair?'<p class="danger">开局将覆盖可修复的旧档。</p>':''}
 <div class="actions">${btn('new',ic('flag')+'起兵濠州','primary')}</div>`,true);
}
function settings(){
 const old=view!=='battle'&&backup();
 dialog('settings','游戏设置',`<div class="options">
 ${[['music','背景乐','山河 · 行军'],['fx','战斗音效','兵刃、军令与战鼓']].map(([k,n,d])=>`<div class="between"><div><b>${n}</b><small>${d}</small></div>${btn('opt:'+k,prefs[k]?'已开启':'已关闭',prefs[k]?'selected':'')}</div>`).join('')}
 <div class="between"><div><b>难度</b><small>下一场战役生效，演武台难度固定</small></div><div class="pickmode">${modes.map((n,i)=>btn('diff:'+i,n,prefs.diff===i?'selected':'')).join('')}</div></div></div>
 <p class="${storageFail||damaged?'danger':'dim'}">${repair?'旧档数值超限。回到首页选择「修复进度」，可先核对变动。':damaged?'当前存档无法读取，请恢复备份或导入存档。':storageFail?'当前进度未保存。请先导出本页存档。':s?'战后和处理军务时自动保存。对战中退出会回到战前。':'存档保留在当前浏览器。可从文件恢复已有进度。'}</p>
 ${old?btn('backup',ic('back',19)+'<span>找回备份<small>'+W.ranks[old.chapter]+' · '+stages[old.chapter]+'</small></span>'+ic('right',18),'recovery'):''}
 <div class="actions">${s?btn('export',ic('save')+'导出存档'):''}${view!=='battle'?btn('import','导入存档'):''}${btn('help','玩法指南')}</div>
 <div class="fine">本作采用架空演义。主公朱元璋以静态画面呈现，出战武将均为虚构人物。场景插画、人物立绘与配乐使用 AI 辅助制作。</div>`,true,view==='battle'?'pause':'close')
}
const guideTopics=[
 ['首战入门','flag','yard'],['闪避绝技','burst','yard'],['破招追击','sword','wall'],
 ['换将服药','user','yard'],['指挥战鼓','drum','wall'],['护粮截箭','food','yard'],
 ['攻城避枪','camp','wall'],['火雨避险','moon','water'],['招募操练','team','yard'],
 ['武学奇珍','blade','temple'],['审案扣兵','eye','temple'],['登基演武','crown','wall']
];
function guideStart(m){
 return m?.duel?11:[0,5,6,7,6,2,2,7][m?.id]??0
}
function guidePage(i,touch,mission){
 const input=(finger,keys)=>touch?finger:keys;
 const attack=input('长按「普攻」','按住 J'),cast=input('点绝技键','按 Q');
 const order=input('点「战场指挥」','按 Tab'),back=input('点「返回亲战」','再按 Tab');
 const roll=input('点「闪避」','按空格'),focus=input('点「集火」','按 G 集火');
 const rows=items=>'<dl class="field-keys">'+items.map(([k,d])=>'<div><dt>'+k+'</dt><dd>'+d+'</dd></div>').join('')+'</dl>';
 const section=(name,body)=>'<section><h4>'+name+'</h4><p>'+body+'</p></section>';
 const here=mission&&guideStart(mission)===i?mission:null;
 const tactic=here&&W.tactics[here.id];
 const column=(lead,...content)=>{
  const specific=here&&[4,5,6,7].includes(here.id)&&!here.duel;
  const text=specific?tactic[0]+'　'+tactic[1]:lead;
  return '<p class="field-lead">'+text+'</p>'+(specific?section(guideTopics[i][0],lead):'')+content.join('')
 };
 switch(i){
 case 0:
  return column(attack+'追击狼群。等两只狼进金圈，'+input('点亮起的「横扫」','按 Q 横扫')+'。出招后'+attack+'继续追击。',
   rows(touch?[
    ['拖动战场','移动武将，松手停步'],['轻点敌人','锁定按下时的目标'],['长按普攻','自动追击，另一指可拖动走位'],
    ['闪避','躲开红区，拖动可选方向'],['横扫等绝技','按武将招式名出招'],['击鼓','全军振奋七秒，回复气血'],
    ['药','战役两瓶，演武一瓶'],['点头像','切换在场武将'],['右上暂停','查看目标和招式']
   ]:[
    ['WASD / 方向键','移动武将'],['J / 点敌人','按住 J 追击连打，点敌锁定'],['空格','闪避，方向可自选'],
    ['Q','横扫、突斩、箭雨或护阵'],['E','击鼓，振奋七秒并治疗将士'],['R','服药，每战两瓶，演武一瓶'],
    ['1 – 4','切换在场武将'],['Tab / G','切换指挥，在指挥中集火'],['Esc','暂停或返回']
   ]),
   section('淮右烽烟','游历和征战难度的首战，追击中还有一次短暂慢放。横扫后可看到命中数。第二波尽量留好绝技，等黑风寨主举斧蓄力，'+cast+'破招。首胜前，沈砚中过裂地斧又败退，可从战报点「练一招」，单练破招或闪避，不计战绩。'),
   section('看清战场','拾取绿色药包回血。竖屏亲战时，点战场边缘的标记可追击画面外的敌人、攻城或回防粮车。切到指挥可看全场。'));
 case 1:
  return column('脚下见红，'+roll+'。青色箭头标出闪避落点。'+input('先拖动战场，再用另一指点闪避，可自行选方向。','按住方向键再按空格，可自行选方向。'),
   section('提前出招','闪避冷却剩 0.1 秒时可提前按一次，冷却结束就会闪避。暂停、换将或改用其他招式会取消这次闪避。'),
   section('绝技预按','绝技冷却剩 0.1 秒且目标有效时也可预按。看到「预按横扫」等提示，'+cast+'。出现「待横扫」表示已收到。原目标全部离开、破招或截箭时机已过，绝技会保留。闪避和绝技都预按时，只执行最后一个有效指令。'),
   section('看准范围','绝技就绪后，地面虚线标出攻击范围。横扫、突斩和箭雨会显示可击中的目标数。没有目标时不耗绝技，也不会获得短暂无敌。护阵显示可保护的人数，包含自己。「护车」表示粮车也在范围内。截箭和破招优先显示。'),
   section('荒祠虎啸','山君扑下时，整条红色区域都会受到攻击。侧闪后'+attack+'，山君落地收势的 0.6 秒内，武将会优先反击附近的山君。走位或点敌可自行选择目标。'),
   section('玄潭蛟影','伏渊兽先震地，0.7 秒后外浪扑来。先闪出小红圈，接着按住普攻，震地后主将会朝近的一侧避浪。若已在大圈外，等外浪过去再追。拖动或按方向键能自己走位。随军士兵会跟着躲浪，驻守和定点军令优先。紫色虚线是妖火，破招也不能打散。'),
   section('叠浪中救兵','士兵脚下的金菱标出下一击的危险位置。妖火和叠浪分开计数，同一人可能两边都在。主将能破招就'+input('点亮起的绝技','按 Q')+'。队伍执行集结令时，若绝技暂时无法破招，至少三人靠近首领且有士兵遇险，看到「集火破招」就能'+input('点它','按 G ')+'改下集火令。震地前破招能拦下两击，震地后仍可拦下外浪。'),
   section('古寺残钟','幽灯阵只烧红环，青色阵心和大圈外都安全。身在红环时，松开方向，闪避键会标出「入阵」或「出阵」。按住方向可自己选落点。近战追击伥鬼时会走到阵心。弓手点伥鬼脚下的青圈可边射边靠近，点上身可锁定远射。走过去需要时间，来不及时优先破招或闪避。火环落下后，伥鬼收灯 0.6 秒。弓手可趁机退开，躲开接下来的近身攻击。'),
   section('闪避后继续追击','松开方向时，闪避会尽量避开追兵和弓手。近战武将还有一半以上气血且正在连打时，会保持攻势。'+attack+'时，武将会等这招落下后再追击，期间仍能攻击和走位。单指点闪避后，按回普攻也会等。想马上追击可松开再按。'));
 case 2:
  return column('首领蓄力时，等「破招」亮起就'+cast+'。破招后的 1.6 秒内，首领多受五成伤害，立即'+attack+'。',
   section('看倒计时','绝技必须命中正在蓄力的首领。横屏时，顶端金线越短，下一击就越近。首战教学中，单指破招后会短暂慢放，按住普攻立即恢复常速。'),
   section('绝技没好怎么办','若有三名听令友军靠近首领，'+order+'进入指挥，再'+focus+'破招。慢速指挥时，武将会保留能命中首领的绝技，'+back+'可自己出招。'),
   section('抓住追击机会','青色倒计时内，普攻优先打攻击范围内的首领。距离不够且出现「追击首领」时，在亲战中'+input('点它上前锁定','按 F 上前锁定')+'，走位可取消。青色箭尾表示追击箭，须在倒计时结束前命中。战报会列出你亲自操控武将的追击次数和伤害。'),
   section('突斩和箭雨','陆骁和柳青鸾优先瞄准射程内正在蓄力的首领。若首领稍远，又没有手选目标，他们会先找能同时打到首领的敌兵。金色弧线标出箭雨的破招方向。上方警示显示遇险的士兵，箭雨破招提示显示能击中的敌人。瞄准的敌兵退阵时，箭雨可能会保留。想打其他敌人，再按一次即可。'),
   section('追兵时停步','为留出破招机会，主将连打追兵时可能停步四分之一秒。手动走位和闪避随时生效。'));
 case 3:
  return column('半血时药键亮起，'+input('点「药」','按 R')+'服药。战役全队共用两瓶，每瓶最多回复当前武将气血上限的 45%。',
   section('选将接管','亲战时'+input('点队友头像','按 1 – 4')+'换将。头像左上角显示绝技冷却秒数，金菱表示已就绪。换将会保留各人的冷却。'),
   section('主将退阵','亲战中主将退阵，下一位武将自动接管。若接管时气血不超过一半，战斗会短暂慢放，出招或走位即可恢复常速。从低血主将切到轻伤武将时，刚换将误点药键会保留药瓶，再点一次即可服药。'),
   section('查看药量','药键显示余量和可回复的点数。演武只有一瓶药，服药会失去疾战星。'));
 case 4:
  return column(order+'切到指挥，立即看全场，战斗放慢到一成速度。'+back+'，恢复亲战和常速。',
   section('暂停布阵',input('点调速栏的「暂停」可停下战斗，再选速度继续。右上角的暂停键则打开菜单。','指挥时按空格可在暂停布阵与 0.1 倍速之间切换。按 Esc 打开暂停菜单。')+'布阵时仍可下令和击鼓。按住普攻切换视角，回亲战后会继续连打，中途松开则停止。'+input('另一根手指可调速、换将或下令。','')),
   section('移师和集火','点地面立即移师。按住不放，拖动可调整同一面旗的位置，松手停在最后一处。头像挡住目的地时，可从旁边空地拖过去。青旗标出目的地，红旗表示这里有危险。「固守」守住旗位，「出击」恢复进攻。指挥时'+focus+'，可锁定主将附近的敌人，首领出现后改攻首领。首领蓄力时，等三名听令友军近身，再下集火令才能破招。'),
   section('把队伍召回来','移师后切回亲战，队友仍会赶往旗位。主将远离旗位、身边没有听令队友时，看到「向我集结」就能'+input('点它','按 V')+'召回队伍。按住普攻也能下令。青色短箭从援军来向指向主将。集结时，前一个数字是身边人数，后一个是听令总数，都不含主将和抗命者。遇险先闪避，也可随时切到指挥下令。'),
   section('回亲战后谁在集火','指挥键下行显示当前军令。青色双箭头是听令队友的集火目标，金色虚线圈是你追击的敌人。可以分头打。集火人数不含你接管的主将、抗命者和留守粮车的士兵。抗命期间仍能亲自接管该将。'),
   section('战鼓',input('点「击鼓」','按 E 击鼓')+'，亲战、指挥和暂停布阵时都能使用。绿色数字表示可治疗人数。将士立即回复自身气血上限的 15%，脚边亮起绿十字。七秒内我军普攻伤害提高 35%，所受伤害降低 22%。粮车只减伤。战鼓冷却十八秒，主将习得「擂鼓」可缩短到十二秒。'),
   section('何时击鼓','若前几波守得住，可把战鼓留到首领近身。鄱阳湖亲战时，士兵伤重会提示击鼓。可治疗人数包括负伤武将。先避火、破招，等战鼓冷却结束还可再用。战后展开「在册兵员」，对照振奋时段和退阵时刻。冷却中误按战鼓不会取消预按的绝技或闪避。'));
 case 5:
  return column(input('亲战出击时点「守粮」','亲战出击时按 H')+'，士兵围车列阵，全军和粮车减伤两成。也可'+order+'，再点「守粮」。改令会撤销减伤。',
   section('前两波守住粮道','士兵回防后，主将追得太远就会落单。别让弓手一直射车，校尉现身时留好绝技。胜利时粮车耐久超过六成，参战武将可觉醒「护粮」。'),
   section('闪到侧面再破招','守粮时，近战主将气血至少一半，长按普攻遇到第一箭，留意金色双箭头。看到「闪避近身」就'+input('点闪避','按空格')+'，落地后等绝技亮金再'+input('点绝技','按 Q')+'。自己选方向时按你的方向闪避。'),
   section('中箭后稳住阵脚','两箭落完后，'+input('点「击鼓」','按 E 击鼓')+'能回血减伤。看下方的拉弓倒计时，留好绝技等下一轮。气血不足时先服药。'),
   section('打不到校尉时截箭','断粮箭分两次落下。主将绝技能命中校尉时，回亲战破招可保留守粮。用集火破招后，要重新点「守粮」。若打不到校尉，在车旁'+input('点青色亮起的绝技','等绝技亮青色再按 Q')+'截箭。截箭只保护粮车，武将仍需避开红圈。'),
   section('回援粮车','末波粮车耐久降至 65% 或以下，有敌兵攻车时会亮起警示。先回亲战，出现「追击弓手」或「回援粮车」时，'+input('点该按钮','按 F')+'追击攻车敌人，移动可取消。校尉倒下后仍要清剿余敌。'),
   section('布阵避箭','守粮时，弓手还击敌方射手，武将在外围接敌。车上方显示已到位的士兵人数。金色折角标出落点内的士兵。截箭或守粮后，士兵会提前散开，箭落后再归队。点地移师时把旗插在圈外。战报按人次记录成功避箭。同一名士兵在预警时位于圈内、两箭都避开，这一轮计一次。'));
 case 6:
  return column('点城门，或'+attack+'攻城。城门一破，留好绝技，等守将蓄力时'+cast+'破招。',
   section('应天的贯阵枪','应天守将使出贯阵枪时，金色折线标出枪路上的士兵，他们会向红带两侧避让。来不及破招，主将在红带内尽早'+roll+'，可带队提前散开。移师和固守时，士兵听从旗令，把旗插在红带外。'),
   section('第一枪','首次攻取应天时，若第一枪瞄准至少三名士兵，亲战会短暂慢放。铁血难度和演武保持原速。'),
   section('平江的八方斩','扇形三刀同时落下，要避开全部刀路。轮斩先打外环，再打内圈。贴身时等外环落下，内圈转红再'+roll+'出圈。已在大圈外就留在外面。金色折线标出这一击威胁到的士兵。'),
   section('战报怎么看','战报单列避枪人次，只算蓄力时身处红带、出枪时仍在场且已脱离的士兵。破招另计。'));
 case 7:
  return column('鄱阳湖的连舟火按数字顺序引爆，金色编号是下一击。'+cast+'命中蓄力的首领可截断后续攻击，虚线圈里的火雨和妖火仍会落下。',
   section('弓手带队','柳青鸾带队时，开局可先'+order+'，再'+focus+'。切回亲战后，队友继续集火。你可以点后排弓手，分头迎敌。移师避火会替换集火令。'),
   section('亲战补令','已有集火令时，若主将无法用绝技破招，三名听令将士靠近首领后，可在亲战中'+input('点亮起的「集火破招」','按 G 补发集火令')+'，不用切换视角。若有人临阵抗命，出手时不足三人，破招就会失败。火雨先到时，先闪避。'),
   section('带队避火','金色折线标出遇险士兵。鄱阳湖出击或集火时，士兵会找空当躲火。队伍被堵住时，'+order+'进入指挥，尽早点队伍附近的圈外空地移师。青线和金箭标出主将的路线。火圈封路时，主将会等火落再前进。落火后点「出击」恢复进攻。'),
   section('火雨战报','展开「在册兵员」，可查士兵躲开火雨和受击的人次。同一轮走出所有火圈才算避开，换到另一个圈里仍会受伤。连舟火另算。'),
   section('先躲哪一招','同一轮落火，每人最多受伤一次。气血条上的条纹预告留在圈内最多会损失的气血。武将名旁出现「危」时，这一击可能让主将退阵。两招重叠时，亲战先用亮起的按键。若即将落火，施放绝技的短暂无敌能挡住这一击，集火没有这层保护。'));
 case 8:
  return column('军营会列出在册人数与实际随军人数。招募前先看谁会扣兵，点「查密报」可直达相关案卷。',
   section('选将出征','战报点「武将来投」可查看新将。出征时点画像更换主将，士兵气血和攻击随之更新。所有已招募武将都会随军。士兵属性和战鼓冷却取决于出征主将，战中换将不会改变。'),
   section('军营与军帐','军营里点「武将操练」可先择将查看收益。等级落后的武将多得 27 点历练。军帐议事时可对照两策的收支、随军人数和士兵战力。点选一策就会执行。'),
   section('战后清点','点战报中的「在册兵员」可看明细。每退阵 4 名士兵，兵员减少 1 人，其余归队。武将负伤不扣兵员。'));
 case 9:
  return column('二级可定流派，四级且胜两场可选进阶。首次免费，同派换招 15 两，换流派含重选进阶共 20 两。',
   section('修习武学','战报和出征页可直接修习，主将优先。修习副将不换主将。进「武将」可预览各派及进阶，确认后才修习。切换流派会保留各自预选的进阶。点「还原」清除本次预选，确认只结算眼前这一套。'),
   section('看懂对照','武学预览按当前装备对照修习前后。普攻间隔以未修习时为 100%，数值越小出手越快。「低血首领」指气血不足三成的首领。'),
   section('奇珍换装','通关志怪支线可得奇珍。初次获得时，点战报中的奇珍即可选人试穿，也可在「武将」中选好接收人，再点奇珍预览。两人都有奇珍时，「转赠」将接收人的原装备放回库中，「互换」则把它交给对方。确认前可随时取消。主将换装会影响士兵。定风古印最多让士兵按 100 军心计算攻击，不改变舆图上的军心。'));
 case 10:
  return column('战前点「查密报」直达扣兵案。三条线索有一条是假的，查齐三路共需 24 两。银两不足可稍后再查，已查的线索会保留。',
   section('核对后落印','可以提前选判词，核对出战人数和抗命率后再落印。积案和误判可能导致抗命、扣兵。明断任一案可让扣兵归队。急需兵力时可在密报阁安抚将领或收回兵符，原案仍可查阅。'),
   section('将领抗命','抗命率是将领在一次军令判定中拒绝听令的概率。开战超过 1.5 秒、且该将距上次接令超过 1.5 秒才会判定。抗命持续 5.5 秒，期间不会重复判定。头像会显示剩余秒数，可换将并切回亲战来接管。'));
 case 11:
  if(here?.duel)return column(here.boss+'　'+here.hint,
   section('本场三星目标',here.limit+' 秒内击败对手取得「独胜」。获胜时破招至少两次可得「破势」，在 '+here.par+' 秒内获胜且不服药可得「疾战」。'),
   section('单骑破甲','等对手蓄力时'+cast+'破甲，随即'+attack+'。演武只有一瓶药，不能换将、击鼓或切换指挥。胜负不耗兵粮。'),
   section('重温上次对阵','每位武将分别记录最高星级和最快时间。回到演武台后，可点「上次对阵」选回这组对手。'));
  return column('舆图红印是下一场主线，青印通往志怪秘境。完成五场主线，回到应天登基。败退保留历练，已克复的地点可再战。',
   section('演武台','通关后可在「演武台」单挑首领。单骑出战，只有一瓶药，不能换将、击鼓或切换指挥。趁首领蓄力时'+cast+'破甲。胜负不耗兵粮。'),
   section('争取三星','45 秒内击败首领取得「独胜」，获胜时破招至少两次取得「破势」。要拿「疾战」星，须在对手对应的时限内不服药取胜。半血时金色药键提醒服药会失去疾战星，气血告急时变红。暂停可查看剩余时间和破招进度。'),
   section('重温上次对阵','每名武将分别记录最高星级和最快时间。点「上次对阵」可选回上场武将和对手，战役主将不变。'));
 }
}
let guideFrom=null,guideTouch;
function help(){
 const parent=modal;
 guideFrom={parent,top:$('.paperbody')?.scrollTop||0};
 const touch=guideTouch??(navigator.maxTouchPoints>0);
 const index=guideStart(match?.m);
 const modes='<div class="field-modes" role="group" aria-label="操作方式">'+
  btn('device:1','触屏','', 'aria-pressed="'+touch+'"')+btn('device:0','键鼠','', 'aria-pressed="'+!touch+'"')+'</div>';
 const tabs=guideTopics.map(([name,symbol],i)=>btn('topic:'+i,ic(symbol,18)+name,'field-tab',
  'id="chapter-'+i+'" role="tab" aria-selected="'+(i===index)+'" tabindex="'+(i===index?0:-1)+'" aria-controls="field-page"')).join('');
 dialog('help','征战指南','<div class="field-nav" role="tablist" aria-label="指南目录">'+tabs+'</div>'+
  '<article id="field-page" role="tabpanel" tabindex="0"></article>',false,'close','',modes);
 const previous=parent==='settings'?'返回游戏设置':parent==='pause'?'返回战场暂停':'';
 if(previous){
  const close=$('.panel-help header .icon');
  close.title=previous;close.setAttribute('aria-label',previous);close.innerHTML=ic('back')
 }
 readGuide(index,touch);
 $('.field-tab[aria-selected="true"]').focus({preventScroll:true})
}
function readGuide(index,touch){
 if(modal!=='help'||!guideTopics[index])return;
 const page=$('#field-page');
 const [name,,scene]=guideTopics[index];
 const m=match?.m;
 const number=index<10?'一二三四五六七八九十'[index]:'十'+'一二'[index-10];
 const marker=m&&guideStart(m)===index?(m.duel?'本场演武':m.place):'第'+number+'篇';
 const from=guideFrom.parent;
 const label=from==='settings'?'返回设置':from==='pause'?'返回暂停':'我知道了';
 const tab=$('#chapter-'+index);
 const prior=$('.field-tab[aria-selected="true"]');
 prior.setAttribute('aria-selected','false');prior.tabIndex=-1;
 tab.setAttribute('aria-selected','true');tab.tabIndex=0;
 page.setAttribute('aria-labelledby',tab.id);
 page.innerHTML='<div class="field-title"><img src="'+A(scene)+'" alt=""><span>'+marker+'</span><h3>'+name+'</h3></div>'+
  guidePage(index,touch,m)+'<div class="field-end">'+btn('close',label+ic('right',16))+'</div>';
 page.scrollTop=0
}
function guideTopic(i){
 if(modal!=='help'||!guideTopics[i])return;
 readGuide(i,$('[data-a="device:1"]').getAttribute('aria-pressed')==='true');
 $('#chapter-'+i).focus({preventScroll:true})
}
function guideDevice(touch){
 if(modal!=='help')return;
 const next=$('[data-a="device:'+Number(touch)+'"]');
 if(next.getAttribute('aria-pressed')==='true')return;
 guideTouch=touch;
 const i=Number($('.field-tab[aria-selected="true"]').dataset.a.split(':')[1]);
 for(const b of document.querySelectorAll('.field-modes button'))b.setAttribute('aria-pressed',b===next?'true':'false');
 readGuide(i,touch);
 next.focus({preventScroll:true})
}
function guideKey(e){
 const tab=e.target?.closest?.('.field-tab');
 if(!tab)return;
 if(e.code==='PageUp'||e.code==='PageDown'){
  e.preventDefault();
  const page=$('#field-page');
  page.scrollTop+=(e.code==='PageDown'?1:-1)*Math.max(40,page.clientHeight-32);return
 }
 const i=Number(tab.dataset.a.split(':')[1]);
 const cols=getComputedStyle(tab.parentElement).gridTemplateColumns.split(' ').length;
 const last=guideTopics.length-1;
 const to={Home:0,End:last,ArrowUp:i-cols,ArrowDown:i+cols,ArrowLeft:i-1,ArrowRight:i+1}[e.code];
 if(to===undefined)return;
 e.preventDefault();guideTopic((to+last+1)%(last+1))
}
function closeGuide(){
 const {parent,top}=guideFrom;guideFrom=null;
 if(parent==='settings')settings();
 else if(parent==='pause')pause();
 else{hide();app.querySelector('[data-a="help"]')?.focus({preventScroll:true});return}
 const body=$('.paperbody'),button=layer.querySelector('[data-a="help"]');
 body.scrollTop=top;
 button?.focus({preventScroll:true});
 button?.scrollIntoView({block:'nearest'})
}
const coords=[[13.7,57],[30,29],[52,45],[71,29],[87,48],[19,20],[38,68],[73,70]];
const nav=[['user','主公','lord'],['team','武将','heroes'],['camp','军营','camp'],['eye','密报阁','intel'],['scroll','纪事','logs']];
function campaignReport(){return modal==='result'&&!over?.m.duel}
function map(){
 const focusDestination=view==='title'||modal==='decree'||campaignReport();
 returnToBattlePlan=null;drillState=null;parentCamp=null;clearBattle();hide();view='map';music();const end=s.chapter===5;
 const nodes=W.missions.map((m,i)=>{
  const off=s.chapter<W.unlocks[i],won=!!s.wins[i],cur=i===s.chapter&&!end;
  return `<button data-a="mission:${i}" class="pin ${cur?'now':won?'conquered':off?'locked':m.side?'myth':''}" style="--map-x:${coords[i][0]}%;--map-y:${coords[i][1]}%" aria-label="${m.place} · ${m.name}"><span>${ic(off?'lock':won?'check':m.side?'moon':'flag',cur?26:20)}</span><b>${m.place}</b></button>`
 }).join('');
 const pts=coords.slice(0,5).map(p=>p.join(',')).join(' ');
 app.innerHTML=`<section class="scene world">
 <div class="atlas"><svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="#fff4c2" stroke-width=".38" stroke-dasharray=".52 .6"/><polyline points="${coords.slice(0,s.chapter+1).slice(0,5).map(p=>p.join(',')).join(' ')}" fill="none" stroke="#9b261c" stroke-width=".42"/></svg>${nodes}</div>
 <header class="topline">${icon('home','返回首页','title')+btn('lord',seal('朱')+`<span><b>朱元璋</b><small>${W.ranks[s.chapter]} · ${W.lordLevel(s)} 级</small></span>`,'lordbutton')}
 <div class="resources">${[['coin','银两',s.silver],['food','粮草',s.food],['team','兵员',s.troops],['flag','军心',s.morale],['crown','威望',s.renown]].map(([sym,label,v])=>`<span aria-label="${label} ${v}" title="${label}">${ic(sym)}<em>${label}</em> ${v}</span>`).join('')}</div>${tools()}</header>
 <div class="sidebox"><b>山河舆图</b><small>${end?'洪武元年 · 1368':W.missions[s.chapter].age}</small></div>
 <div class="mapfooter"><div class="mapnav">${nav.map(([icn,name,a])=>btn(a,ic(icn,26)+name+((a==='intel'&&(s.intel.cases.some(c=>!c.verdict)||Intel.penalty(s)))||(a==='heroes'&&s.heroes.some(studyLabel))?'<i></i>':''),'navicon')).join('')}</div>
 ${end?`<div class="destination realm">${btn('ending',ic('crown')+'登基','coronate')}${btn('duels',ic('sword')+'演武台'+ic('right',18),'primary')}</div>`:`<div class="destination"><div><small>主线 · 第${cn[s.chapter+1]}战</small><strong>${W.missions[s.chapter].name}</strong></div>${btn('mission:'+s.chapter,ic('sword')+'出征'+ic('right',18),'primary')}</div>`}</div></section>`;
 if(s.decrees.length<Math.min(4,s.chapter))decree()
 else if(focusDestination)app.querySelector('.destination .primary')?.focus({preventScroll:true})
}
const displayCD=seconds=>Number(seconds.toFixed(1));
function artDescription(i){
 if(i===3&&match?.m.duel)return '震击身边敌人，自身减伤三成，持续 4 秒。';
 return W.arts[i].desc
}
function artInfo(i){
 const a=W.arts[i],cd=match?.m.duel?W.duelStats(i).cd:W.stats(s,i).cd;
 return `<div class="artinfo"><b>${a.name}</b><span>冷却 ${displayCD(cd)} 秒</span><small>${artDescription(i)}</small></div>`
}
function studyLabel(h){
 if(!h.open)return '';
 if(h.path<0)return W.level(h)>=2?'选流派':'';
 return W.canStudy(h)&&h.branch<0?'选进阶':''
}
// Study follows the hero who can learn, independently of who leads the party.
function studyIndex(){
 return studyLabel(s.heroes[s.active])?s.active:s.heroes.findIndex(studyLabel)
}
function studyButton(){
 const i=studyIndex(),h=s.heroes[i];
 if(!h)return btn('study','','study-now','hidden');
 const rank=W.level(h);
 return btn('study',face(i)+'<span><small>'+h.name+(rank<100?' · '+rank+' 级':'')+'</small><b>免费'+studyLabel(h)+'</b></span>'+ic('right',14),'study-now')
}
function memberButton(h,i,leader,chosen){
 const selected=i===chosen,study=studyLabel(h);
 const tag=h.open?(study?'可'+study:''):'主线第'+cn[i]+'战后加入';
 const rank=W.level(h),name=h.name+(h.open?' '+rank+' 级':'');
 const status=study?'<small>'+tag+'</small>':!h.open?ic('lock',14):'';
 const body=leader?'<span class="officer"><b>'+h.name+'</b><em>'+W.weapons[i]+(rank<100?' · '+rank+'级':'')+'</em>'+status+'</span>'+ic('check',14):
  '<span>'+h.name+status+'</span>';
 const label=(leader?'选择主将 '+name+' · '+W.weapons[i]:name)+(tag?' · '+tag:'');
 return btn((leader?'lead:':'hero:')+i,face(i)+body,selected?'selected':'',
  'aria-pressed="'+selected+'" aria-label="'+label+'"'+(!h.open?' disabled title="'+tag+'"':''))
}
function commandStats(){
 const h=s.heroes[s.active],st=W.stats(s,s.active);
 return '<div class="command-stats" aria-live="polite"><b>主将 '+h.name+' · '+st.lv+' 级</b><span>士兵气血 '+Math.ceil(st.troopHp)+'　攻击 '+st.troopDmg.toFixed(1)+'</span></div>'
}
// Keep the compact shortcut and native disclosure in sync. Restoring a
// preparation from camp must preserve the exact reading position.
function setScout(open,restore=false){
 const scout=$('.scout'),jump=$('.scout-jump');
 scout.open=open;
 if(jump){
  jump.textContent=open?'收起':'探报';
  jump.ariaExpanded=String(open)
 }
 if(restore)return;
 const body=$('.paperbody');
 if(!open)body.scrollTop=0;
 else if(scout.getBoundingClientRect().bottom>body.getBoundingClientRect().bottom||
         scout.getBoundingClientRect().top<body.getBoundingClientRect().top)scout.scrollIntoView({block:'start'})
}
function mission(i){
 const m=W.missions[i],off=W.unlocks[i]>s.chapter;
 if(off){tip('先完成「'+W.missions[W.unlocks[i]-1].name+'」');return}
 const hint=navigator.maxTouchPoints&&i===0?'长按普攻追击，拖动走位。等绝技键显示目标数再出招。首领蓄力时，点金色绝技键破招，或闪出红圈。':
  i===1?(navigator.maxTouchPoints?'亲战点「守粮」':'亲战按 H 守粮')+'，士兵围车，全军和粮车减伤两成。留好绝技，校尉拉弓时破招。车旁截箭只护粮车，自己仍要闪避。':
  i===3?'闪避穿过火场，柳青鸾可用角弓远射。':m.hint;
 const muster=W.deployment(s,m);
 selected=i;const reward=m.side&&!s.wins[i]?W.gear[i-5][0]:s.wins[i]?'银两、粮草与历练':i<3?'武将 · '+W.heroNames[i+1]:i===3?'晋封吴王':'应天登基';
 const cue=[
  navigator.maxTouchPoints?'长按普攻追击，首领蓄力时点绝技破招':'按住 J 追击，首领蓄力时按 Q 破招',
  navigator.maxTouchPoints?'点守粮让士兵回防，留绝技破招':'按 H 守粮，留 Q 破招',
  '先破城门，第三波留绝技破贯阵枪',
  '金色编号先炸，破招后仍要躲虚线火圈',
  '先破城门，轮斩先打外环再打内圈',
  '侧闪躲扑击，落地时长按普攻反击',
  '幽灯阵只烧红环，青圈内和大圈外都安全',
  navigator.maxTouchPoints?'震地前点闪避，再按住普攻躲浪':'震地前按空格，再按住 J 躲浪'
 ][i];
 const banner=`<div class="mission-sky" style="background-image:linear-gradient(90deg,#091b1aee,#12241e59 70%,#081813aa),url(${A(m.scene)})"></div><span class="mission-age">${m.place}　${m.age}</span>`+
  btn('scout','探报','scout-jump','aria-expanded="false" aria-controls="scout-report"');
 dialog('mission',m.name,`<section class="objective"><div class="rules">目标　<b>${m.goal}</b></div><p class="dim">${cue}</p></section>
 <section class="formation"><div class="march">随军兵员 ${muster.deployed} 人${muster.reserves?`　·　${muster.reserves} 人留守村口`:''}${muster.held?btn('intel','扣兵 '+muster.held+' 人 · 查密报'):''}</div>
 <div class="lineup-title"><b>选择主将</b><span>已招募武将全部随军</span></div>
 <div class="roster lineup" role="group" aria-label="选择主将">${s.heroes.map((h,j)=>h.open?memberButton(h,j,true,s.active):'').join('')}</div>
 ${commandStats()+artInfo(s.active)}</section>
 <section class="briefing"><div class="rules">战功　<b>${reward}</b></div><p>${m.story}</p>
 <p class="dispatch">${hint}</p><div id="scout-report"><details class="scout"><summary>探报 · ${m.boss}的「${W.tactics[i][0]}」</summary>
 <p class="scout-tip">${hint}</p><p>${W.tactics[i][1]}</p><p>蓄力时首领会格挡。亲战用绝技命中，或三名听令友军近身后切到指挥，点「集火」或按 G 破招。破招后有 1.6 秒反击时间。</p></details></div></section>
 <div class="actions">${studyButton()+btn('camp','整备')+btn('fight',ic('sword')+(s.wins[i]?'再战':'出战')+' · '+modes[prefs.diff],'primary')}</div>`,true,'close','',banner)
}
function campBalance(previous){
 const fields=[['silver','coin','银两'],['food','food','粮草'],['morale','flag','军心']];
 const amounts=fields.map(([key,glyph,name])=>{
  const value=s[key],delta=previous?value-previous[key]:0;
  const change=delta?`<b class="${delta>0?'credit':'cost'}">${delta>0?'+':'−'}${Math.abs(delta)}</b>`:'';
  return `<span>${ic(glyph,17)} ${name} ${value}${change}</span>`
 });
 return `<div class="balance${Math.max(s.silver,s.food)>9999?' large-stock':''}" role="status" aria-label="当前军资与本次变化">${amounts.join('')}</div>`
}
function compareStat(label,from,to,unit='',lowerIsBetter=false){
 const tone=to===from?'':(Number(to)>Number(from))!==lowerIsBetter?'gain':'loss';
 return `<span class="forecast ${tone}"><i>${label}</i> ${from}${tone?' → <b>'+to+'</b>':''}${unit}</span>`
}
function decree(){
 const index=s.decrees.length,[event,story]=W.decrees[index],place=W.missions[index];
 const plans=W.decreePreview(s),{before,after,rule}=plans.find(o=>!o.disabled);
 const stock=[['coin','银两',s.silver],['food','粮草',s.food],['flag','军心',s.morale],['crown','威望',s.renown]];
 const longStats=plans.some(({after:v})=>v.hp>=10000||Number(v.dmg)>=1000);
 const choice=({title,desc,disabled,after:v},i)=>{
  const heading='<span class="edict-name"><b>'+title+'</b>'+ic(disabled?'lock':'arrow',17)+'</span>';
  if(disabled)return btn('choose:'+i,heading+'<small class="edict-blocked">'+desc+'</small>','','disabled');
  const changes=desc.split('　').map(part=>'<span class="'+(part.includes('−')?'cost':'credit')+'">'+part+'</span>');
  if(v.armyLevel>before.armyLevel)changes.push('<span class="promote">军伍升至 '+v.armyLevel+' 级</span>');
  if(v.held&&v.held!==before.held)changes.push('<span class="notice-hold">'+v.officer+'将扣兵 '+v.held+' 人</span>');
  const effect=compareStat('随军',before.deployed,v.deployed,' 人')+
   compareStat('士兵气血',before.hp,v.hp)+compareStat('攻击',before.dmg,v.dmg);
  return btn('choose:'+i,heading+'<small class="edict-change">'+changes.join(' ')+'</small><span class="edict-effect">'+effect+'</span>')
 };
 const banner=`<div class="edict-banner" style="background-image:linear-gradient(90deg,#0c211f 0%,#12262492 56%,#07131384),url(${A(place.scene)})"></div>
  <h3>${event}</h3><span class="edict-rank">${W.ranks[s.chapter]}　·　${place.place}</span>`;
 const inventory=stock.map(([glyph,label,value])=>`<span aria-label="${label} ${value}" title="${label}">${ic(glyph,17)}<em>${label}</em> ${value}</span>`).join('');
 dialog('decree','军帐议事',`<div class="edict-info">${face(s.active)}
  <div><p>${story}</p><div class="edict-lead"><span>${s.heroes[s.active].name}领军</span><i>在册 ${s.troops} / 18</i>${before.held?'<i>'+before.officer+'扣兵 '+before.held+' 人</i>':''}</div></div></div>
  <div class="decree-stock${s.silver>999||s.food>999?' large-stock':''}">${inventory}</div>
  <div class="decisions${longStats?' large-stats':''}">${plans.map(choice).join('')}</div>
  <small class="edict-shared">${ic('signet',16)}${rule?(plans.some(p=>p.disabled)?'议事后':'两策均得')+'内政 +'+rule:'内政已满'}${after.lordLevel>before.lordLevel?'，主公升至 '+after.lordLevel+' 级':''}</small>`,true,'','',banner)
}
function experienceBar({xp,gap},old=0){
 const fraction=gap?100/(xp+gap):0;
 return `<span class="merit-bar" aria-hidden="true"><i style="width:${gap?xp*fraction:100}%"><i style="width:${gap&&xp?100*old/xp:0}%"></i></i></span>`
}
function lordService({kind,n,gain,cost}){
 const name=kind==='recruit'?'招募乡勇':kind==='feast'?'犒赏将士':'兴建'+['屯田','商铺','校场'][n];
 const {after}=W.campPlan(s,kind,n);
 const effect=kind==='feast'?'含军心加成，士兵攻击可达 '+after.dmg:'士兵攻击可达 '+after.dmg;
 return btn('lordCamp',`<span><b>${name}可升级</b><small>${kind==='recruit'?'统御':'内政'} +${gain}　需 ${price(cost)}</small><small>${effect}</small></span><em>前往军营 ${ic('right',15)}</em>`,'lord-route')
}
function lord(){
 const {now,next,service}=W.lordPlan(s),{lord:l}=now;
 const title=s.chapter<5?'赢下「'+W.missions[s.chapter].name+'」晋为'+W.ranks[s.chapter+1]:'已平定江南，可返回应天登基';
 const sources=[['内政',l.rule,'议事、营建、犒赏'],['统御',l.command,'招兵、军令、固守'],['谋略',l.wit,'断案、闪避、破招']];
 dialog('lord','主公志',`<div class="sovereign"><div><small>${W.ranks[s.chapter]}　·　${l.level} 级</small><h3>朱元璋</h3><span>濠州钟离人，初名重八</span></div></div>
 <section class="lord-merit">
  <div><b>主公历练 ${l.gap?l.xp+' / 55':''}</b><strong>${l.gap?'再得 '+l.gap+' 点升级':'已满级'}</strong></div>
  ${experienceBar(l)}
  <div><span>${W.heroNames[now.leader]}领军 · 士兵攻击</span><b>${now.dmg}${next?' → <strong>'+next+'</strong>':''}</b></div>
  <small>${next?'仅预估主公升级的效果。':''}武将攻击不受影响。</small>
 </section>
 ${service?lordService(service):''}
 <div class="lord-sources">${sources.map(([k,v,how])=>`<div><b>${k}　${v}</b><span>${how}</span></div>`).join('')}</div>
 <p class="lord-rule">三项每满 55 点升一级。威望 ${s.renown} 另计，可减少抗命。</p>
 <div class="ladder">${W.ranks.map((n,i)=>`<span class="${s.chapter===i?'on':''}">${n}</span>`).join('')}</div>
 <p class="lord-rank">${title}</p>`,true)
}
function visitLordCamp(){
 if(modal!=='lord'||view!=='map')return;
 const service=W.lordPlan(s).service;
 if(!service)return;
 const {kind,n}=service;
 camp();
 const target=layer.querySelector('[data-a="'+kind+(kind==='build'?':'+n:'')+'"]');
 target.classList.add('lord-target');
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'center'})
}
// Browsing or training a hero must not change which general leads the next fight.
let profile=0,drillState=null,parentCamp=null;
function officerCard(i,h,stats){
 const lead=i===s.active,current=lead?stats:W.stats(s,s.active);
 const drumTime=v=>v.skill===5?12:18;
 const large=stats.hp>=10000||h.wins>=1000;
 const wide=[current,stats].some(v=>v.troopHp>=1000||v.troopDmg>=100);
 return `<section class="profile-stage${large?' high-values':''}">
  <div class="portrait">${face(i)}<em>${lead?'主将':'副将'}</em></div>
  <div class="profile-core">
   <div class="identity"><b>${h.name}</b><span>${h.trait} · ${W.weapons[i]}</span><strong>${stats.lv} 级</strong></div>
   <div class="stats"><span>气血<b>${Math.ceil(stats.hp)}</b></span><span>攻击<b>${Math.round(stats.power)}</b></span><span>胜绩<b>${h.wins}</b></span></div>
  </div>
  ${artInfo(i)}
 </section>
 <div class="command-preview${wide?' wide-values':''}">
  <strong>${lead?'当前领军':'换将预览'}<small>${lead?h.name:s.heroes[s.active].name+'→'+h.name}</small></strong>
  ${compareStat('士兵气血',Math.ceil(current.troopHp),Math.ceil(stats.troopHp))}
  ${compareStat('士兵攻击',current.troopDmg.toFixed(1),stats.troopDmg.toFixed(1))}
  ${compareStat('战鼓冷却',drumTime(current),drumTime(stats),' 秒',true)}
 </div>`
}
function heroes(i=s.active,learned=''){
 profile=i;
 const h=s.heroes[i],stats=W.stats(s,i),lv=stats.lv;
 const earned=(h.art+h.lead+h.guard)%90,atMax=lv===1+Math.floor(3*W.progressLimit/90);
 const effects=h.path>=0?lessonEffects(i,h.path):null;
 const canTrade=h.gear>=0&&s.heroes.some(a=>a!==h&&a.open&&a.gear>=0);
 const perks={'破阵':'单场斩敌七人，攻击 +8%','踏风':'一战闪避三次，闪避冷却缩短','护粮':'粮车过关剩六成以上，减伤 7%'};
 dialog('heroes',h.name+' · 武将列传',`<div class="roster tabs">${s.heroes.map((a,j)=>memberButton(a,j,false,i)).join('')}</div>
 <div class="hero-layout">
 ${officerCard(i,h,stats)}
 <section class="profile-record">
 <div class="between"><h4>武将历练</h4><small>${atMax?'等级已满':'距下一级还需 '+(90-earned)+' 历练'}</small></div>
 <div class="xp"><i style="width:${atMax?100:earned/90*100}%"></i></div>
 <div class="practices"><span>武艺 ${h.art}</span><span>守御 ${h.guard}</span><span>统军 ${h.lead}</span></div>
 <h4>天赋</h4>${h.feats.map(t=>`<small class="talent"><b>${t}</b>${perks[t]}</small>`).join('')||'<small>击杀、闪避、护粮可在实战中觉醒天赋。</small>'}
 </section>
 <section class="profile-schools"><div class="between"><h4>武学流派</h4><small>${lv<2?'点选预览 · 二级解锁':h.path<0?'点选预览 · 首修免费':'点选预览 · 改修 20 两'}</small></div>
 <div class="choices">${W.styles[i].map(([title,d],j)=>btn('path:'+j,`<span>${title}</span><small>${d}</small>${h.path===j?ic('check'):''}`,h.path===j?'selected':'')).join('')}</div>
 ${h.path<0?'<small class="study">点流派查看进阶。四级且胜两场可免费选一招。</small>':`<div class="between"><h4>${W.styles[i][h.path][0]} · 进阶</h4><small>${W.canStudy(h)?h.branch<0?'二选一 · 首修免费':'改修需 15 两':'四级且胜两场可选'}</small></div>
 <div class="choices advanced">${W.branches[h.path].map(([name],j)=>btn('branch:'+j,`<span>${name}${h.branch===j?'　✓':''}</span><small>${effects[j+1]}</small>`,h.branch===j?'selected':'',W.canStudy(h)?'':'disabled')).join('')}</div>`}
 </section>
 <section class="profile-loot"><div class="between"><h4>志怪奇珍</h4>${canTrade?'<small>点选预览 · 可转赠或互换</small>':s.wins.slice(5).some(Boolean)?'<small>点选预览 · 确认后换装</small>':''}</div>
 <div class="gear-list">${W.gear.map(([title,,detail],j)=>{
  const owner=s.heroes.find(a=>a.gear===j),open=s.wins[5+j];
  const source=!open?'':owner?(owner===h?'已装备':owner.name+'持有'):'在库';
  const action=!open?ic('lock',16):owner===h?'卸下':owner?'转赠':'装备';
  return btn('equip:'+j,`${gearIcon(j)}<span><b>${title}</b><i>${source}</i></span><em>${action}</em>
   <small>${open?detail:'通关「'+W.missions[5+j].name+'」获得'}</small>`,owner===h?'selected':'',open?'':'disabled')
 }).join('')}</div></section></div>
 <div class="actions"><small role="status" class="leader-funds${s.silver>99999?' rich':''}">${learned?'<b class="lesson-receipt">'+ic('check',16)+learned+'</b>':''}<span>主将 ${s.heroes[s.active].name}</span><span>余银 ${s.silver} 两</span></small>
 ${i===s.active?'':btn('appoint:'+i,'设为主将')}${drillState?btn('close','返回操练'):btn('drill','前往军营训练')}</div>`,false,'close',
  drillState?'':parentCamp?'返回军营':returnToBattlePlan?.result?'返回战报':returnToBattlePlan?'返回战前':'')
}
const gearIcon=j=>`<span class="relic relic-${j}">${ic(['armor','blade','signet'][j],25)}</span>`;
const gearName=j=>W.gear[j]?.[0]||'无奇珍';
let gearDraft=null;
function previewGear(item){
 if(modal!=='heroes')return;
 const plan=W.gearPlan(s,profile,item,campMission());
 if(!plan)return;
 gearDraft={plan,top:$('.paperbody').scrollTop};
 renderGear()
}
// Reward choices are temporary. The report keeps the original award and
// scroll position even when the player changes recipients several times.
function rewardGear(){
 if(view!=='report'||!campaignReport())return;
 const prize=over.conclusion.rewards.treasure;
 if(!prize)return;
 const item=prize.index,owner=s.heroes.findIndex(h=>h.open&&h.gear===item);
 const plan=W.gearPlan(s,owner<0?s.active:owner,item,campMission());
 if(!plan)return;
 gearDraft={plan,from:{action:'rewardGear',...reportPosition()}};
 renderGear()
}
function chooseWearer(who){
 if(modal!=='gear'||!gearDraft?.from||who===gearDraft.plan.who&&!gearDraft.store)return;
 const plan=W.gearPlan(s,who,gearDraft.plan.item,campMission());
 if(!plan)return;
 gearDraft.plan=plan;gearDraft.store=false;
 renderGear('wear:'+who)
}
function storeGear(){
 if(modal!=='gear'||!gearDraft?.from||gearDraft.plan.action!=='remove')return;
 gearDraft.store=true;
 renderGear()
}
function switchGearMode(mode){
 if(modal!=='gear'||!gearDraft?.plan.canSwap||![0,1].includes(mode))return;
 const {item,who}=gearDraft.plan;
 const plan=W.gearPlan(s,who,item,campMission(),mode===1);
 if(!plan)return;
 gearDraft.plan=plan;renderGear('gearMode:'+mode)
}
function gearStat(label,from,to,unit='',lower=false){
 const tone=from===to?'':(Number(to)<Number(from))===lower?'gain':'loss';
 return `<span class="gear-stat">${label} <b>${from}${tone?' → <strong class="'+tone+'">'+to+'</strong>':''}${unit}</b></span>`
}
function gearHero({i,before:a,after:b}){
 const changed=(label,key,unit='')=>a[key]===b[key]?'':gearStat(label,a[key],b[key],unit,key==='cd');
 return `<section class="gear-hero">${face(i)}<div><b>${s.heroes[i].name}</b><i>${i===s.active?'主将':'副将'}</i>
 <div class="gear-route">${gearName(a.gear)} → <strong>${gearName(b.gear)}</strong></div></div>
 <div class="gear-numbers">${changed('气血','hp')}${changed('攻击','power')}${changed('冷却','cd',' 秒')}</div></section>`
}
function gearTroops({heroes,before:a,after:b,canSwap,old}){
 const lead=heroes.find(h=>h.i===s.active);
 const seal=lead&&(lead.before.gear===2||lead.after.gear===2||(canSwap&&old===2));
 const morale=seal?(s.morale>=100?'军心已满，古印不再提高士兵攻击':a.morale===b.morale?`古印入库，士兵军心仍为 ${a.morale}`:`士兵军心按 ${a.morale} → ${b.morale} 计算`):'';
 const m=campMission();
 const context=[m?.name||'营中',a.reserves?a.reserves+' 人留守村口':'',a.held?a.officer+'扣兵 '+a.held+' 人':''].filter(Boolean).join(' · ');
 return `<section class="gear-army"><div>${ic('flag',17)}<b>${s.heroes[s.active].name}领军 · 随军 ${a.deployed} 人</b></div>
 ${lead?`<div class="gear-numbers">${gearStat('每兵气血',a.hp,b.hp)}${gearStat('攻击',a.dmg,b.dmg)}</div>`:'<span>副将换装，士兵属性不变</span>'}
 ${context?'<small>'+context+'</small>':''}
 ${morale?'<small>'+morale+'</small>':''}</section>`
}
function rewardChoices(plan){
 const roster=s.heroes.map((h,i)=>{
  if(!h.open)return '';
  const current=h.gear===plan.item;
  const tag=current?'佩戴中':i===s.active?'主将':W.weapons[i];
  return btn('wear:'+i,face(i)+'<span>'+h.name+'<small>'+tag+'</small></span>',
   plan.who===i?'selected':'','aria-pressed="'+(plan.who===i)+'"')
 }).join('');
 const alone=s.heroes.filter(h=>h.open).length===1;
 return `<section class="reward-choices">
 <div class="reward-rule">${gearIcon(plan.item)}<span>${W.gear[plan.item][2]}</span></div>
 ${alone?'':'<div class="reward-wear" role="group" aria-label="选择佩戴武将">'+roster+'</div>'}
 </section>`
}
function renderGear(focus){
 const {plan,from,store}=gearDraft,{item,owner,old,action,heroes,canSwap}=plan;
 // A worn prize opens on its current benefit, never on a removal prompt.
 // Reverse the exact unequip comparison, including leadership modifiers.
 const worn=from&&action==='remove'&&!store;
 const reverse=p=>({...p,before:p.after,after:p.before});
 const army=worn?reverse(plan):plan,officers=worn?heroes.map(reverse):heroes;
 const label={remove:'卸下',transfer:'转赠',equip:'装备',swap:'互换'}[action];
 const mode=(n,title,detail)=>{
  const selected=n===Number(action==='swap');
  return btn('gearMode:'+n,`<b>${selected?ic('check',15):''}${title}</b><small>${detail}</small>`,selected?'selected':'',`aria-pressed="${selected}"`)
 };
 const choice=canSwap?`<div class="gear-modes">${mode(0,'转赠',gearName(old)+'入库')}${mode(1,'互换',gearName(old)+'给'+s.heroes[owner].name)}</div>`:'';
 const note=action==='remove'?'卸下后可从库中重新装备':action==='equip'&&old>=0?gearName(old)+'将放回库中':'';
 const recipient=from&&action!=='remove'?s.heroes[plan.who].name+' · ':'';
 const actions=worn?btn('storeGear','预览卸下')+btn('close','返回战报','primary'):
  (note?'<small>'+note+'</small>':'')+btn('close','取消')+btn('confirmGear',recipient+'确认'+label,'primary');
 const title=worn?'佩戴效果':from&&store?'卸下预览':'换装预览';
 dialog('gear',gearName(item)+' · '+title,`${from?rewardChoices(plan):''}${choice}
 <div class="gear-impact" aria-live="polite">
 ${officers.map(gearHero).join('')}${gearTroops(army)}</div>
 <div class="actions">${from?btn('gearBrowse','看属性','gear-browse','hidden'):''}${actions}</div>`,true);
 if(from){
  const body=$('.paperbody');
  if(!focus||focus.startsWith('wear:'))body.scrollTop=0;
  body.onscroll=gearBrowse;
  gearBrowse()
 }
 const control=layer.querySelector(focus?'[data-a="'+focus+'"]':'.actions [data-a="close"]');
 control?.focus({preventScroll:true});
 if(focus)control?.scrollIntoView?.({block:'nearest'})
}
// On a short screen place the comparison a single tap away. Scrolling
// by hand updates the same button. This control never changes a draft.
function gearBrowse(jump=false){
 if(modal!=='gear'||!gearDraft?.from)return;
 const button=layer.querySelector('[data-a="gearBrowse"]'),body=$('.paperbody');
 if(!button||!body.clientHeight)return;
 const box=body.getBoundingClientRect(),impact=$('.gear-impact'),army=$('.gear-army');
 const panel=impact.getBoundingClientRect(),soldiers=army.getBoundingClientRect();
 button.hidden=panel.bottom+body.scrollTop<=box.bottom+1;
 if(button.hidden)return;
 const readOfficers=soldiers.top>box.bottom+1&&panel.top>box.top+1;
 const more=panel.bottom>box.bottom+1&&soldiers.top>box.top+1;
 const label=readOfficers?'看属性':more?'看士兵':'回顶部';
 if(button.textContent!==label)button.textContent=label;
 if(jump===true)body.scrollTop=more?body.scrollTop+Math.ceil((readOfficers?panel.top:soldiers.top)-box.top):0
}
function returnFromGear(receipt=''){
 if(gearDraft.from){
  showResult(gearDraft.from);
  if(receipt)tip(receipt);
  return
 }
 const {plan:{who,item},top}=gearDraft;
 heroes(who,receipt);
 $('.paperbody').scrollTop=top;
 const button=layer.querySelector('[data-a="equip:'+item+'"]');
 button?.focus({preventScroll:true});
 button?.scrollIntoView({block:'nearest'})
}
function confirmGear(){
 if(modal!=='gear'||!gearDraft)return;
 const {who,item,old,action,heroes}=gearDraft.plan;
 if(gearDraft.from?(over?.conclusion?.rewards.treasure?.index!==item||action==='remove'&&!gearDraft.store):who!==profile)return;
 if(heroes.some(h=>s.heroes[h.i].gear!==h.before.gear))return;
 const msg=W.manage(s,action==='swap'?'swap':'equip',item,who);
 persist();
 const receipt=action==='remove'?' · 已入库':action!=='swap'&&old>=0?' · '+gearName(old)+'入库':'';
 returnFromGear(msg+receipt)
}
// The draft stays out of the campaign, including when the save is exported.
let lesson=null;
function previewLesson(kind,n){
 const i=profile,h=s.heroes[i];
 if(!h?.open||!['heroes','lesson'].includes(modal)||!Number.isInteger(n))return;
 const first=modal==='heroes',path=kind==='path'?n:first?h.path:lesson.path;
 if(!W.styles[i][path])return;
 if(kind==='branch'&&(!W.branches[path][n]||!W.canStudy(h)))return;
 if(first)lesson={i,oldPath:h.path,oldBranch:h.branch,start:path,picks:[],top:$('.paperbody').scrollTop,from:kind+':'+n};
 if(kind==='branch')lesson.picks[path]=n;
 lesson.path=path;
 lesson.branch=lesson.picks[path]??(path===h.path?h.branch:-1);
 renderLesson();
 const button=layer.querySelector('[data-a="'+kind+':'+n+'"]');
 button?.focus({preventScroll:true});
 // The fixed price bar can cover the chosen technique, especially when
 // entering from a report. Keep the comparison with it when both fit.
 revealLessonChoice(button)
}
function revealLessonChoice(button){
 const box=$('.paperbody'),delta=layer.querySelector('.lesson-effect');
 if(button?.getBoundingClientRect&&delta&&box.clientHeight){
  const area=box.getBoundingClientRect(),choice=button.getBoundingClientRect(),effect=delta.getBoundingClientRect();
  const top=Math.min(choice.top,effect.top),bottom=Math.max(choice.bottom,effect.bottom);
  if(bottom-top+6<=area.height){
   if(bottom>area.bottom-3)box.scrollTop+=Math.ceil(bottom-area.bottom+3);
   else if(top<area.top+3)box.scrollTop-=Math.ceil(area.top+3-top)
  }else button.scrollIntoView({block:'nearest'})
 }
}
function resetLesson(){
 if(modal!=='lesson'||!lesson)return;
 lesson.picks=[];
 previewLesson('path',lesson.oldPath<0?lesson.start:lesson.oldPath);
 $('.paperbody').scrollTop=0
}
function returnFromLesson(receipt=''){
 const {i,top,from,path,branch}=lesson;
 const target=receipt?(branch<0?'path:'+path:'branch:'+branch):from;
 heroes(i,receipt);
 const box=$('.paperbody'),button=layer.querySelector('[data-a="'+target+'"]');
 box.scrollTop=top;button?.focus({preventScroll:true});
 if(receipt&&button)button.scrollIntoView({block:'nearest'})
}
function learn(){
 if(modal!=='lesson'||!lesson)return;
 const {i,path,branch,oldPath,oldBranch}=lesson,h=s.heroes[i];
 if(profile!==i||h.path!==oldPath||h.branch!==oldBranch||!W.studyPlan(s,i,path,branch)?.allowed)return;
 const msg=W.study(s,i,path,branch);
 persist();returnFromLesson(msg);sound('level')
}
const artSize=['横扫半径','突斩半宽','箭雨半径','震击半径'];
function lessonEffects(i,path){
 const trained=W.studyStats(s,i,path),advanced=W.studyStats(s,i,path,path===2?0:1);
 const reach=artSize[i];
 if(path===0)return ['普攻和绝技对首领的伤害提高 <b>40%</b>',
  '首领气血低于三成时，伤害增至 <b>2.1 倍</b>',
  '每击杀一名敌军，回复 <b>24 气血</b>'];
 if(path===1)return [`普攻间隔缩短 <b>21%</b>，${reach}扩大`,
  '闪避重置普攻，绝技剩余冷却 <b>−2 秒</b>',
  `${reach} <b>${trained.splash} → ${advanced.splash}</b><br>绝技冷却 <b>${displayCD(trained.cd)} → ${displayCD(advanced.cd)} 秒</b>`];
 return ['以主将身份出征，部众伤害提高 <b>20%</b>',
  `任主将时，每名部众气血 <b>+${Math.round(advanced.troopHp-trained.troopHp)}</b>${s.heroes[i].gear===0?'（含赤霄战甲）':''}`,
  '任主将时，战鼓冷却 <b>18 → 12 秒</b>']
}
// A school card describes its own bonus. These values compare the equipped
// school and technique directly to the complete selection, including losses.
function lessonComparison(i,plan){
 const {after:b,leader,changed}=plan,rows=[];
 // For the equipped school show its live values, without a hypothetical gain.
 const a=changed?plan.before:W.studyStats(s,i,-1);
 function add(label,from,to,unit='',lower=false){
  if(from===to)return;
  const kind=!changed?'current':(Number(to)<Number(from))===lower?'gain':'loss';
  const prefix=changed?from+(unit==='%'?unit:'')+' → ':'';
  rows.push(`<span class="study-delta ${kind}"><span>${label}</span><b>${prefix}<strong>${to}${unit}</strong></b></span>`)
 }
 add('首领伤害',a.anti,b.anti,'倍');
 if(a.skill===0||b.skill===0)add('低血首领',a.skill===0?2.1:a.anti,b.skill===0?2.1:b.anti,'倍');
 add('击杀回血',a.skill===1?24:0,b.skill===1?24:0);
 add('普攻间隔',Math.round(a.tempo*100),Math.round(b.tempo*100),'%',true);
 add(artSize[i],a.splash,b.splash);
 add('绝技冷却',displayCD(a.cd),displayCD(b.cd),'秒',true);
 add('闪避减冷却',a.skill===2?2:0,b.skill===2?2:0,'秒');
 const personal=rows.length;
 add('士兵攻击',a.troopDmg.toFixed(1),b.troopDmg.toFixed(1));
 add('士兵气血',Math.ceil(a.troopHp),Math.ceil(b.troopHp));
 add('战鼓冷却',a.skill===5?12:18,b.skill===5?12:18,'秒',true);
 const reserve=!leader&&rows.length>personal;
 const title=changed?'当前 → 选后':'已修习 · 当前属性';
 const condition=reserve?`<small>下列属性须由${s.heroes[i].name}领军 · 现由${s.heroes[s.active].name}领军</small>`:'';
 const group=items=>items.length?`<div class="study-values">${items.join('')}</div>`:'';
 return `<div class="lesson-compare" aria-live="polite"><div class="study-caption">${title}</div>
  ${reserve?group(rows.slice(0,personal))+condition+group(rows.slice(personal)):group(rows)}</div>`
}
function renderLesson(){
 const {i,path,branch}=lesson,h=s.heroes[i],lv=W.level(h),ready=W.canStudy(h);
 const plan=W.studyImpact(s,i,path,branch);
 const {allowed,changed,cost,short}=plan;
 const school=p=>W.styles[i][p][0],move=(p,b)=>W.branches[p][b][0];
 const current=h.path<0?'尚未修习':school(h.path)+(h.branch<0?'':'·'+move(h.path,h.branch));
 const name=school(path)+(branch<0?'':' · '+move(path,branch));
 const [effect,...moves]=lessonEffects(i,path);
 if(path===1&&h.path===1)moves[1]=artSize[i]+'再加 <b>42</b>，绝技冷却缩短 <b>1 秒</b>';
 const rule=h.path===path&&changed?'保留'+school(path)+' · '+(h.branch<0?'加习':'改修')+'进阶招式':effect;
 const reset=path!==(h.path<0?lesson.start:h.path)||lesson.picks.some((pick,p)=>pick!==(p===h.path?h.branch:-1));
 const lost=changed&&h.path>=0&&h.branch>=0?'将失去「'+move(h.path,h.branch)+'」':'';
 const gate=[lv<4?'升至 4 级':'',h.wins<2?'再胜 '+(2-h.wins)+' 场':''].filter(Boolean).join('、');
 const hint=ready?(path===h.path&&h.branch>=0?'改修 15 两':cost?'可同时选一招':'免费选一招'):gate+'解锁';
 const price=lv<2?'2 级解锁流派':!changed?'已修习':short?'还差 '+short+' 两':cost?'确认改修 · '+cost+' 两':'免费修习';
 const balance=cost&&!short?'余银 '+s.silver+' → '+(s.silver-cost)+' 两':short?'余银 '+s.silver+' 两，需 '+cost+' 两':'余银 '+s.silver+' 两';
 dialog('lesson',h.name+' · 武学预览',`<div class="lesson-meta">${face(i)}<div><strong>${lv}级 · ${h.wins}胜</strong><small>${i===s.active?'出征主将':'随军副将'}</small></div>
 <div><small>当前武学</small><strong>${current}</strong></div>
 ${btn('resetLesson','还原','study-reset','title="清除本次预选，回到原有武学"'+(reset?'':' disabled'))}</div>
 <div class="schools">${W.styles[i].map(([title],j)=>btn('path:'+j,
  `${ic(['sword','burst','flag'][j],23)}<b>${title}</b><small>${['专克首领','连招破阵','领兵助战'][j]}</small>`,
  path===j?'selected':'',`aria-pressed="${path===j}"`)).join('')}</div>
 <div class="lesson-effect"><div class="school-rule">${rule}</div>${lessonComparison(i,plan)}</div>
 <div class="lesson-head"><b>进阶招式</b><span>${ready?'':ic('lock',15)}${hint}</span></div>
 <div class="techniques">${W.branches[path].map(([title],j)=>btn('branch:'+j,
  `<strong>${title}${branch===j?ic('check',18):''}</strong><small>${moves[j]}</small>`,
  branch===j?'selected':'',`aria-pressed="${branch===j}" ${ready?'':'disabled'}`)).join('')}</div>
 <div class="actions"><div class="lesson-quote" role="status"><strong>${name}</strong><small>${lost?'<em>'+lost+'</em> ':''}<b>${balance}</b></small></div>
 ${btn('close','取消')}${btn('learn',price,'primary',allowed?'':'disabled')}</div>`)
}
function drillStat(label,x,y){
 return `<div><span>${label}</span><b>${x}${x===y?'':' → <em>'+y+'</em>'}</b></div>`
}
// Use the same rounding as the officer and sortie screens. The army always
// follows the appointed commander, even when a different officer trains.
function drillMeter(plan,army,done){
 const {before:b,after:a,gain:g,bonus,morale}=plan;
 const [lv,next,xp,end,max,delta]=army?
  [b.armyLevel,a.armyLevel,b.armyXP,a.armyXP,100,g.practice]:
  [b.level,a.level,b.xp,a.xp,90,g.art+g.guard];
 const up=next>lv,ceiling=1+Math.floor(3*W.progressLimit/max);
 const capped=lv>=ceiling,finishes=next>=ceiling;
 const title=army?'军伍历练':'武将历练';
 const grade=up?`${lv} → <em>${next} 级</em>`:`${lv} 级`;
 const progress=capped?'等级已满':
  `<span>当前 ${xp}/${max}</span><span>${finishes?'练后满级':delta?'练后 '+end+'/'+max:'差 '+(max-xp)+' 点升级'}</span>`;
 const bar=capped?100:100*xp/max,advance=capped?0:100*Math.min(max-xp,delta)/max;
 const detail=army?drillStat('士兵气血',Math.ceil(b.troopHp),Math.ceil(a.troopHp))+
  drillStat('士兵攻击',b.troopDmg.toFixed(1),a.troopDmg.toFixed(1))+
  drillStat('军心',morale,morale+g.morale):
  drillStat('气血',b.hp,a.hp)+drillStat('攻击',b.power,a.power);
 const practice=[g.art?'武艺 +'+g.art:'',g.guard?'守御 +'+g.guard:''].filter(Boolean);
 return `<section class="drill-meter${up?' rising':''}">
  <div class="drill-title"><b>${title}${delta?' <em>+'+delta+'</em>':''}</b><strong>${grade}</strong>
   ${bonus&&!army?'<small class="drill-bonus">含追赶 +'+bonus+'</small>':''}</div>
  ${done?'':`<div class="drill-bar" aria-hidden="true"><i style="width:${bar}%"></i>${advance?'<i style="width:'+advance+'%"></i>':''}</div>`}
  <div class="drill-detail">${detail}
  ${army?'':`<small class="drill-calc">${practice.map(v=>'<span>'+v+'</span>').join('')||'武艺、守御已满'}</small>`}</div>
  ${done?'':`<small class="drill-progress">${progress}</small>`}
 </section>`
}
function drillBlock(plan,done,hint){
 const {cost,leader,full}=plan;
 const caption=done?'本次实得':full?'当前战力':drillState.report?'再练预览':'操练预览';
 const note=done?`已用 ${cost.silver} 银 · ${cost.food} 粮`:hint;
 const large=plan.after.level>=10000||plan.after.armyLevel>=1000;
 return `<section class="${done?'drill-outcome':'drill-preview'}${large?' long-values':''}"${done?' role="status"':''}>
  <div class="drill-head"><b>${done?ic('check',17):''}${caption}</b><span>${note}</span></div>
  <div class="drill-values">${drillMeter(plan,false,done)+drillMeter(plan,true,done)}</div>
  ${done&&leader!==s.active?'<small>操练时由'+W.heroNames[leader]+'领军</small>':''}
 </section>`
}
function drillGoal(h,after,study){
 if(study)return '现可免费'+study;
 if(h.path<0)return after.level>=2?'练后可选流派':'升至 2 级可选流派';
 if(h.branch>=0)return '已修习进阶';
 if(after.level<4)return '进阶需 4 级、2 胜';
 return h.wins<2?'进阶还需 '+(2-h.wins)+' 胜':'练后可选进阶'
}
function drillQuote({cost,affordable,full}){
 const lack=[s.silver<cost.silver?(cost.silver-s.silver)+' 银':'',s.food<cost.food?(cost.food-s.food)+' 粮':''].filter(Boolean);
 const funds=(icon,label,value,fee)=>`<span>${ic(icon,16)}${label} <b>${value}${affordable?' → <em>'+(value-fee)+'</em>':''}</b></span>`;
 const large=s.silver>9999||s.food>9999;
 return `<div class="drill-funds${large?' long-funds':''}">
  ${drillState.report&&affordable?'<i>再练</i>':''}${funds('coin','银两',s.silver,cost.silver)+funds('food','粮草',s.food,cost.food)}
  ${!full&&lack.length?'<small class="drill-short">还差 '+lack.join('、')+'，可重访旧战场补给</small>':''}</div>`
}
function drill(){
 const {index:i,report}=drillState,h=s.heroes[i];
 const plan={...W.trainingPlan(s,i),leader:s.active,morale:s.morale};
 const {after,cost,affordable,full}=plan;
 const study=studyLabel(h),hint=drillGoal(h,after,study);
 const leveled=report&&report.after.level>report.before.level;
 const armyUp=report&&report.after.armyLevel>report.before.armyLevel;
 const heading=h.name+' · '+(leveled?'武将升级':armyUp?'军伍升级':report?'操练完成':'武将操练');
 const roster=s.heroes.map((hero,j)=>{
  if(!hero.open)return '';
  const p=j===i?plan:W.trainingPlan(s,j),up=p.after.level>p.before.level;
  return btn('trainee:'+j,face(j)+`<span>${hero.name}<small>${p.before.level} 级${up&&p.affordable?' <em>可升级</em>':''}</small></span>`,i===j?'selected':'','aria-pressed="'+(i===j)+'"')
 }).join('');
 const banner=`<div class="drill-portrait">${face(i)}</div>
  <small class="drill-role">${W.weapons[i]} · ${W.arts[i].name}</small>
  <span class="drill-command">主将 ${s.heroes[s.active].name}<small>操练不换将</small></span>`;
 dialog('drill',heading,`
 <div class="drill-list" role="group" aria-label="选择操练武将">${roster}</div>
 ${report?drillBlock(report,true):''}
 ${drillBlock(plan,false,hint)}
 <div class="actions">
 ${drillQuote(plan)}
 ${btn('inspect',study||'武将列传',study?'learn':'')}
 ${btn('train',full?'已达操练上限':(report?'再练':'操练')+' · '+cost.silver+' 银 '+cost.food+' 粮','primary',affordable?'':'disabled')}
 </div>`,false,'close','',banner);
 if(report)layer.firstElementChild.classList.add('trained');
 $('.paperbody').scrollTop=0
}
function openStudy(i){
 const target=s.heroes[i].path<0?'.choices button':'.advanced button';
 heroes(i);
 const choice=layer.querySelector(target);
 if(choice){
  choice.focus({preventScroll:true});
  const group=choice.parentNode;
  group.scrollIntoView({block:group.offsetHeight+18>$('.paperbody').clientHeight?'start':'center'})
 }
}
// From the map use the next main battle. From a selected mission keep
// its deployment rules, especially the first defence at Haozhou.
function campMission(){
 if(view==='report'&&over?.r.win===false&&!over.m.duel)return over.m;
 return returnToBattlePlan&&!returnToBattlePlan.result?W.missions[selected]:s.chapter<5?W.missions[s.chapter]:null
}
function price({silver,food}){
 return [silver&&silver+' 银',food&&food+' 粮'].filter(Boolean).join(' · ')
}
function hireNotice({before,after}){
 const more=after.held-before.held;
 if(more>0)return after.officer+'将扣住 '+more+' 名新兵';
 if(after.reserves>before.reserves)return (after.reserves-before.reserves)+' 名新兵将留守村口';
 return ''
}
function campLineup(plan,m){
 const {before:v,after}=plan;
 const warning=hireNotice(plan),hold=v.held?v.officer+'扣兵 '+v.held+' 人':'';
 const lines=[hold,warning||v.reserves&&v.reserves+' 人留守村口'].filter(Boolean).join('，');
 const intel=v.held||after.held;
 return `<section class="camp-lineup" aria-label="出征兵力" aria-live="polite">
  <div class="troop-line">${face(s.active)}
   <div><b>${m?m.name+' · ':''}${s.heroes[s.active].name}领军</b><small>士兵气血 ${v.hp}　攻击 ${v.dmg}</small></div>
   <div><b>随军 ${v.deployed} 人</b><small>在册 ${v.before} / 18</small></div>
  </div>
  ${lines?`<div class="camp-warning${intel?' trouble':''}"><span>${lines}</span>${intel?btn('intel','查密报'+ic('arrow',15)):''}</div>`:''}
 </section>`
}
function campItem(plan,a,title,detail,glyph,cap){
 const {full,affordable,cost,short}=plan;
 const gap=price(short);
 const item=btn(a,`<b>${glyph?ic(glyph,20):''}${title}</b><small>${detail}</small>
  <em>${full?cap:price(cost)}</em>${gap?'<span class="shortage">还差 '+gap+'</span>':''}`,'',affordable?'':'disabled')
 return affordable?item:'<div class="camp-stop">'+item+'</div>'
}
function camp(previous){
 const m=campMission(),hire=W.campPlan(s,'recruit',0,m),meal=W.campPlan(s,'feast',0,m);
 const {before:v,after:r}=hire;
 const drafted=r.before-v.before,stays=r.deployed===v.deployed;
 const recruit=hire.full?'兵员已满':'在册 +'+drafted+' 人<br>'+(stays?'<span class="notice-hold">随军仍为 '+v.deployed+' 人</span>':compareStat('随军',v.deployed,r.deployed,' 人'));
 const feast=meal.full?'军心已满':'<span class="ration">军心 +'+Math.min(20,100-s.morale)+'</span>'+(s.renown<100?' <span class="ration">威望 +'+Math.min(2,100-s.renown)+'</span>':'')+'<br>'+compareStat('攻击',v.dmg,meal.after.dmg);
 const buildings=['屯田','商铺','校场'].map((name,i)=>{
  const plan=W.campPlan(s,'build',i,m),level=s.holdings[i];
  const info=i===2?compareStat('士兵气血',v.hp,plan.after.hp):compareStat(i?'胜利额外银两':'胜利额外粮草',level*(i?18:16),(level+Number(!plan.full))*(i?18:16));
  return campItem(plan,'build:'+i,name+' · '+level+' 级',info,'','已满级')
 });
 const training=W.trainingPlan(s),xp=training.before.armyXP;
 const trade=W.campPlan(s,'trade',0,m);
 const grain=trade.full?(s.food===W.progressLimit?'粮仓已满':'存放空间不足 35 份'):'粮草 +35<br>'+compareStat('库存',s.food,s.food+35);
 dialog('camp','军营 · '+W.campNames[s.chapter],`${campLineup(hire,m)}
  <h4>整军备战<span class="camp-bought" role="status"></span></h4><div class="service">
   ${campItem(hire,'recruit','招募乡勇',recruit,'team','无需招募')}
   ${btn('drill','<b>'+ic('sword',20)+'武将操练</b><small>择将查看收益<br>军伍历练'+(training.gain.practice?' +'+training.gain.practice:'已满')+'</small><em>20 银 · 8 粮</em>')}
   ${campItem(meal,'feast','犒赏将士',feast,'flag','无需犒赏')}
   ${campItem(trade,'trade','购入军粮',grain,'food','无法购入')}
  </div>
  <h4>营地建设<span class="camp-built" role="status"></span></h4><div class="service buildings">${buildings.join('')}</div>
  <div class="camp-drill"><b>军伍 ${v.armyLevel} 级</b><span>历练 ${xp} / 100</span><span>攻坚 ${s.army.attack}</span><span>守备 ${s.army.hold}</span></div>
  <div class="between footnote"><small>等级落后的武将额外获得最多 27 点历练</small>${btn('heroes','武将培养')}</div>`,
  false,'close',returnToBattlePlan?'返回战前':'返回舆图',campBalance(previous))
}
function rememberCamp(action){
 parentCamp={action,top:$('.paperbody').scrollTop}
}
function backToCamp(previous){
 const {top,action}=parentCamp;
 parentCamp=null;camp(previous);
 const body=$('.paperbody');
 body.scrollTop=top;
 const target=layer.querySelector('[data-a="'+action+'"]:not(:disabled)')||
  layer.querySelector('[data-a="recruit"]:not(:disabled)')||layer.querySelector('[data-a="close"]');
 target?.focus({preventScroll:true});
 target?.scrollIntoView({block:'nearest'})
}
function checkHire(plan){
 const {before,after,cost}=plan;
 rememberCamp('recruit');
 dialog('hire','招募乡勇',`<h3>随军仍为 ${before.deployed} 人</h3>
  <p>${hireNotice(plan)}。${after.held?'招募后可在密报阁安抚或收符，让被扣的士兵归队。':'守住村口后，留守的士兵才能随军。'}</p>
  <div class="hire-tally">${compareStat('在册',before.before,after.before,' 人')}${compareStat('银两',s.silver,s.silver-cost.silver)}${compareStat('粮草',s.food,s.food-cost.food)}</div>
  <div class="actions">${btn('close','返回军营')}${btn('confirmHire','仍要招募','primary')}</div>`,true,'')
}
function payCamp(k,n,confirm=false){
 if(confirm?modal!=='hire'||parentCamp?.action!=='recruit':modal!=='camp')return;
 const plan=W.campPlan(s,k,n,campMission());
 if(!plan?.affordable)return;
 const {before,after}=plan;
 if(k==='recruit'&&!confirm&&before.deployed===after.deployed){checkHire(plan);return}
 const previous={silver:s.silver,food:s.food,morale:s.morale};
 const msg=W.manage(s,k,n);
 persist();
 if(confirm)backToCamp(previous);else camp(previous);
 const change=before.deployed===after.deployed?'随军不变':'随军 +'+(after.deployed-before.deployed);
 const receipt=k==='recruit'?'在册 +'+(after.before-before.before)+' · '+change:
  k==='build'?msg+' · '+s.holdings[n]+' 级':k==='feast'?'军心升至 '+s.morale:'粮草 +35';
 const notice=$(k==='build'?'.camp-built':'.camp-bought');
 notice.textContent=receipt+(after.lordLevel>before.lordLevel?' · 主公升至 '+after.lordLevel+' 级':'');
 const paid=layer.querySelector('[data-a="'+k+(k==='build'?':'+n:'')+'"]');
 paid?.classList.add('just-paid');
 // A full or newly unaffordable order cannot take focus. Keep Tab next to it
 // without arming a different purchase for the next Enter.
 const stop=paid?.closest?.('.camp-stop');
 if(stop){
  stop.tabIndex=-1;
  stop.setAttribute('role','group');stop.setAttribute('aria-label',notice.textContent);
  stop.focus({preventScroll:true});
  stop.scrollIntoView({block:'nearest'})
 }
}
// Visiting a file is local UI state. Only a paid report or a ruling changes
// the saved case. A new chapter or imported campaign gets its own selection.
const browsedCases=new WeakMap();
let inquiry=null;
function rememberCase(){
 browsedCases.set(s,{chapter:s.chapter,id:inquiry.id})
}
function openIntel(id){
 const last=browsedCases.get(s);
 if(modal==='camp'){
  rememberCamp('intel');
  const {before,after}=W.campPlan(s,'recruit',0,campMission());
  id=before.caseId??after.caseId
 }else if(modal==='mission')id=Intel.standOff(s)?.id;
 inquiry={id:id??(last?.chapter===s.chapter?last.id:s.intel.focus)};
 showIntel('.ig-tab[aria-pressed="true"]',0)
}
function intelFocus(el){
 if(!el)return;
 el.focus({preventScroll:true});
 revealIntel(el)
}
function revealIntel(el){
 el.scrollIntoView({block:'nearest'});
 // Moving an unpaid clue under the last tap can buy another report.
 // Bring the verdict into view once there are no more affordable clues.
 const follow=el.matches('.ig-judgement')?'.ig-next,.ig-foot':
  el.matches('.ig-clue')&&!layer.querySelector('.ig-clue button:not(:disabled)')?'.ig-verdict':null;
 const end=follow&&layer.querySelector(follow);
 if(end&&end.getBoundingClientRect().bottom-el.getBoundingClientRect().top+18<=$('.paperbody').clientHeight){
  end.scrollIntoView({block:'nearest'})
 }
}
function showIntel(selector,top){
 dialog('intel','密报阁',Intel.render(s,inquiry.id,inquiry.receipt),false,'close',parentCamp?'返回军营':returnToBattlePlan?'返回战前':'');
 if(top!=null)$('.paperbody').scrollTop=top;
 intelFocus(layer.querySelector(selector))
}
function rulingImpact(r){
 const first=r.preview[0];
 if(!first.officer&&r.preview.every(v=>v.after===v.before))return '';
 const percent=risk=>Math.round(risk*1000)/10+'%';
 const row=(label,now,values,format,lower=false)=>`<tr><th scope="row">${label}</th><td>${format(now,true)}</td>${r.release?'<td aria-hidden="true"> → </td>':''}${values.map(v=>{
  const tone=v===now?'':(v<now)===lower?'gain':'loss';
  return `<td class="${tone}">${format(v)}</td>`
 }).join('')}</tr>`;
 const headings=r.release?[r.expense.heading]:['明断后','误判后'];
 const cost=r.expense;
 return `<table class="ruling-impact" aria-label="军令影响"><thead><tr><th scope="col">军情</th><th scope="col">当前</th>${r.release?'<td aria-hidden="true"></td>':''}${headings.map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead>
 <tbody>${row('可出战',first.before,r.preview.map(v=>v.after),(v,now)=>r.release&&now?v:v+' 人')}
 ${first.officer?row(esc(s.heroes[first.officer].name)+'抗命率',first.risk,r.preview.map(v=>v.nextRisk),percent,true):''}
 ${cost?row(cost.label,cost.amount,[cost.amount-cost.cost],v=>v+cost.unit):''}</tbody></table>`
}
function inquest(choice){
 if(modal!=='intel'||!inquiry)return;
 const id=inquiry.id;
 if(choice==='hold'){
  $('.paperbody').scrollTop=0;intelFocus(layer.querySelector('.ig-hold'));return
 }
 const tab=/^case-([0-5])$/.exec(choice);
 if(tab&&s.intel.cases[+tab[1]]){
  inquiry={id:+tab[1]};rememberCase();
  showIntel('.ig-tab[aria-pressed="true"]',0);return
 }
 const spy=/^spy-([0-5])-([0-2])$/.exec(choice);
 if(spy){
  const before=s.silver,msg=Intel.act(s,choice,id);
  if(s.silver===before){tip(msg);return}
  rememberCase();persist();sound('coin');inquiry.receipt=null;
  showIntel('.ig-clue:nth-child('+(Number(spy[2])+1)+')');return
 }
 const r=Intel.review(s,choice,id);
 if(!r)return;
 inquiry.pending={choice,top:$('.paperbody').scrollTop};
 dialog('ruling',r.title,`<div class="ruling-note">
 <div class="ruling-title">${r.officer?face(r.officer):ic('scroll',36)}<div><h3>${r.order}</h3><p>${r.summary.split(' · ').map(part=>'<span>'+part+'</span>').join(' ')}</p></div></div>
 ${rulingImpact(r)}
 ${r.release?'':`<div class="ruling-lines">${r.lines.map(([label,line],i)=>`<div class="${i?'risk':''}"><b>${label}</b><span>${line.split('　').map(t=>'<em>'+t+'</em>').join('')}</span></div>`).join('')}</div>`}
 <p class="ruling-caution">${ic('seal',19)}<span>${r.caution}</span></p></div>
 <div class="actions">${btn('close','返回案卷')}${btn('ratify',r.button,'primary')}</div>`,true);
 layer.querySelector('.actions [data-a="close"]')?.focus({preventScroll:true})
}
function cancelRuling(){
 const {choice,top}=inquiry.pending;
 inquiry.pending=null;
 showIntel('[data-intel="'+choice+'"]',top)
}
function ratify(){
 if(modal!=='ruling'||!inquiry?.pending)return;
 const {id,pending:{choice}}=inquiry,r=Intel.review(s,choice,id);
 if(!r){cancelRuling();return}
 const before=s.troops-Intel.penalty(s),message=Intel.act(s,choice,id);
 inquiry.pending=null;
 if(r.release?Intel.penalty(s)>0:!s.intel.cases[id].verdict){showIntel('.ig-tabs [aria-pressed="true"]');tip(message);return}
 inquiry.receipt={id,before,message,release:r.release};
 if(!r.release)rememberCase();
 W.norm(s);W.log(s,message);persist();sound(r.release?'order':s.intel.cases[id].right?'level':'warn');
 showIntel(r.release?'.ig-return':'.ig-judgement',0)
}
function logs(){dialog('logs','征战纪事',`<p>出战 ${s.wins.reduce((a,b)=>a+b,0)+s.defeats} 次 · 军令计功 ${s.orders} 道 · 平定 ${s.chapter} 地</p><div class="chronicle">${s.logs.map(t=>`<div>${esc(t)}</div>`).join('')}</div>`,true)}
const duelStars=()=>(s.duels||[]).reduce((n,d)=>n+(d?.stars||0),0);
function ending(){
 const wins=s.wins.reduce((a,b)=>a+b,0),tried=s.intel.cases.filter(c=>c.verdict);
 const right=tried.filter(c=>c.truth===Number(c.verdict==='punish')).length;
 const pending=s.intel.cases.length-tried.length,treasures=s.wins.slice(5).filter(Boolean).length;
 const side=W.missions.find(m=>m.side&&!s.wins[m.id]),score=duelStars();
 const next=side?btn('mission:'+side.id,ic('moon')+'探'+side.place+' · 取'+W.gear[side.id-5][0]+ic('right',16),'imperial-order'):
  pending?btn('intel',ic('scroll')+'密报阁 · '+pending+' 案待审'+ic('right',16),'imperial-order'):
  '<div class="imperial-order">'+ic(score===96?'signet':'sword')+(score===96?'三境皆平，六案已结，四将满星':'三境皆平，六案已结。赴演武台争星')+'</div>';
 const reign=`<span class="era">应天 · 洪武元年</span><span class="annals">${ic('signet')}主线已完成</span>`;
 dialog('ending','大明开国',`<div class="imperial-record${wins>=10000?' long-wins':''}">
  <span>征战胜场<b>${wins}</b></span><span>明断案件<b>${right}<small> 案</small></b></span>
  <span>志怪奇珍<b>${treasures}<small> / 3</small></b></span><span>演武星数<b>${score}<small> / 96</small></b></span>
 </div>
 <p class="epilogue">公元 1368 年正月，朱元璋登基，定国号大明，建元洪武。诏书从应天送到濠州，村口那条泥路上，乡人挑着新米赶集。</p>
 ${next}
 <div class="actions">${btn('title',ic('home',18)+'回到首页')+btn('duels',ic('sword')+'演武台')+btn('map',ic('flag')+'巡行天下','primary')}</div>`,false,'map','',reign)
}
function leaveEnding(action='ending'){
 map();
 if(!modal)app.querySelector('[data-a="'+action+'"]')?.focus({preventScroll:true})
}
let challenger=0,rival=0;
const elapsed=ms=>(ms/1000).toFixed(3)+' 秒';
const stars=n=>`<span class="duel-stars" aria-label="${n} 星">${'★'.repeat(n)}<i>${'☆'.repeat(3-n)}</i></span>`;
const mark=(id,hero)=>s.duels?.[4*id+hero];
const duelBest=d=>d?'最高 '+d.stars+' 星 · 最快 '+elapsed(d.ms):'尚未击败';
const doseCost='服药会失去疾战星';
// Match the inclusive deadline used by scoreDuel. Ignore frame accumulation
// error at whole tenths, keeping a final tenth visible while a win counts.
const tenths=left=>(Math.ceil(Math.max(0,left-1e-9)*10)/10).toFixed(1);
const sprintLeft=left=>left>3+1e-9?Math.ceil(left-1e-9):tenths(Math.max(.1,left));
function sprintLoss(m,r,time){
 if(r.doseAt<=m.par+1e-9)return '服药失去疾战星';
 return time>m.par+1e-9?'疾战已超时':''
}
function pausedTargets(b){
 const {m,report:r,view:v}=b,loss=sprintLoss(m,r,v.time);
 const hits=r.breaks>=2?'已破招 '+r.breaks+' 次 · 取胜得星':'已破招 '+r.breaks+' 次 · 还差 '+(2-r.breaks)+' 次';
 return `<div class="duel-targets">
  <div><b>★　独胜</b><span>剩 ${tenths(m.limit-v.time)} 秒取胜</span></div>
  <div class="${r.breaks>=2?'met':''}"><b>★　破势</b><span>${hits}</span></div>
  <div class="${loss?'missed':''}"><b>${loss?'☆':'★'}　疾战</b><span>${loss||'剩 '+sprintLeft(m.par-v.time)+' 秒 · 不服药取胜'}</span></div>
 </div>`
}
function duelTargets(m,r=null){
 const goals=[['独胜',m.limit+' 秒内取胜',r?.win],['破势','破招至少 2 次',r?.win&&r.breaks>=2],['疾战',m.par+' 秒内获胜且不用药',r?.win&&!r.medsUsed&&r.time<=m.par+1e-9]];
 return '<div class="duel-targets">'+goals.map(([name,desc,met])=>
  `<div class="${met?'met':''}"><b>${r&&!met?'☆':'★'}　${name}</b><span>${desc}</span></div>`).join('')+'</div>'
}
function arena(id=rival,hero=challenger){
 const m=W.duel(s,id,hero);if(!m)return;
 challenger=hero;rival=id;
 const best=mark(id,hero);
 const last=lastMatch(s),same=last?.id===id&&last.hero===hero;
 const previous=last?W.heroNames[last.hero]+' 对 '+last.boss:'';
 const shortcut=last?btn('lastduel',`<b>上次对阵</b><span>${previous}</span>${same?'<i aria-hidden="true">✓</i>':ic('right',16)}`,'duel-recall',
  `aria-pressed="${same}" aria-label="选用上次对阵，${previous}，${duelBest(mark(last.id,last.hero))}"`):'';
 const total=W.duelOrder.reduce((sum,j)=>sum+(mark(j,hero)?.stars||0),0);
 const field=`<div class="duel-scene" style="background-image:linear-gradient(90deg,#101d1ef2,#111c1b77 48%,#1421200c),url(${A(m.scene)})">
  <div><small>${m.place}　·　${W.tactics[id][0]}</small><strong>${m.boss}</strong>
   ${stars(best?.stars||0)}<small>${best?'最快 '+elapsed(best.ms):'尚未击败'}</small></div>
  <canvas width="460" height="380" aria-hidden="true"></canvas></div>`;
 dialog('arena','演武台',`<div class="duel-grid"><div class="duel-pick">
 <div class="between"><h4>出战武将</h4><small>${W.heroNames[hero]}　${total} / 24 星</small></div>
 <div class="roster" role="group" aria-label="选择出战武将">${s.heroes.map((h,i)=>{
   const d=mark(id,i);
   return btn('champ:'+i,face(i)+h.name+stars(d?.stars||0),i===hero?'selected':'',
    `aria-pressed="${i===hero}" aria-label="${h.name} 对 ${m.boss}，${duelBest(d)}"`)
  }).join('')}</div>
 <div class="between"><h4>选择对手</h4><small>${s.wins.some(w=>!w)?'打赢对应关卡后解锁':'四将共 '+duelStars()+' / 96 星'}</small></div>
 <div class="duel-list" role="group" aria-label="选择对手">${W.duelOrder.map((j,k)=>{
   const d=W.missions[j],open=s.wins[j]>0;
   const meta=open?stars(mark(j,hero)?.stars||0):'<small>先胜'+d.place+'</small>';
   return btn('rival:'+j,`<em>${open?cn[k+1]:ic('lock',16)}</em><span>${d.boss}${meta}</span>`,j===id?'selected':'',open?`aria-label="${d.boss}，${W.heroNames[hero]} · ${duelBest(mark(j,hero))}" aria-pressed="${j===id}"`:'disabled')
  }).join('')}</div></div>
 <div class="duel-card">${field}
 <p class="dim">${m.hint}</p>
 ${duelTargets(m)}
 </div></div>
 <div class="duel-rules"><b>单骑迎战</b>　统一八级武备，仅带一瓶药。趁首领蓄力用绝技破甲，解除其 55% 减伤。胜负不耗兵粮。</div>
 <div class="actions"><div class="duel-pair" id="duel-pair">${W.heroNames[hero]} 对 ${m.boss}<small>${best?duelBest(best):'暂无胜绩'}</small></div>${btn('duelfight',ic('sword')+'开始挑战','primary','aria-describedby="duel-pair"')}</div>`,false,'close','',shortcut);
 const canvas=$('.duel-scene canvas'),ctx=canvas.getContext('2d');
 const actor={kind:m.type,boss:true,face:-1,skin:id,x:230,y:304,seed:1.6};
 let lastPaint=-Infinity;
 function animate(t){
  if(!canvas.isConnected)return;
  if(t-lastPaint<32){requestAnimationFrame(animate);return}
  lastPaint=t;ctx.clearRect(0,0,460,380);ctx.save();
  const k=m.type==='general'?2.08:m.type==='wraith'?2:1.8;
  ctx.translate(230*(1-k),304*(1-k));ctx.scale(k,k);paintFighter(ctx,actor,t*.001);ctx.restore();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(animate)
 }
 animate(performance.now())
}
function enterArena(){
 if(s.chapter!==5)return;
 const hero=s.active;
 const next=W.duelOrder.find(id=>s.wins[id]&&!mark(id,hero));
 if(view!=='map'||modal)map();
 arena(next??W.duelOrder.find(id=>s.wins[id]),hero)
}
function followAdvice(){
 return '破招后，普攻没打中首领。趁青色倒计时还在，'+(navigator.maxTouchPoints?'长按普攻':'按住 J')+'追击，或点首领锁定。'
}
function duelAdvice(m,r,rec){
 if(!r.breaks)return '首领蓄力时，用亮起的绝技键破甲。';
 if(!r.win)return !r.followHits?followAdvice():'绝技冷却时，等红区快满再闪避。';
 if(rec.stars===3)return '三星齐获。换一名武将，也有独立战绩。';
 const late=rec.ms-m.par*1000;
 if(late>0){
  const reason=r.doseAt>m.par+1e-9?'服药前「疾战」已超时。':r.medsUsed?'本场已服药，也超过了疾战时限。':'';
  return reason+'下次不服药，再快 '+elapsed(late)+'就能拿到「疾战」星。'
 }
 if(r.medsUsed)return '用时已达标。下次在 '+m.par+' 秒内不服药取胜，就能拿到「疾战」星。';
 return '等对手再次蓄力，抓住第二次破招的机会。'
}
function duelResult(m,r,c){
 const rec=c.record;
 const next=W.duelOrder.slice(W.duelOrder.indexOf(m.id)+1).find(j=>s.wins[j]);
 const ms=rec?.ms??Math.ceil(r.time*1000);
 const past=mark(m.id,m.hero);
 const raised=rec?.past&&rec.stars>rec.past.stars;
 const title=!rec?'个人最佳':!rec.past?'首胜':raised?(rec.pb?'双项刷新':'星级提升'):rec.pb?'用时缩短':'个人最佳';
 const gains=[];
 if(raised)gains.push('提升 '+(rec.stars-rec.past.stars)+' 星');
 if(rec?.past&&rec.pb)gains.push('快了 '+elapsed(rec.past.ms-rec.ms));
 const advice=duelAdvice(m,r,rec);
 dialog('result','演武台 · 战报',`<div class="summary duel-summary">
  <div class="eyebrow">${W.heroNames[m.hero]}　对阵　${m.boss}</div>
  <h3>${r.win?'胜出':r.timeout?'时限已到':'惜败'}</h3>${stars(rec?.stars||0)}
  <div class="duel-tally"><span>${elapsed(ms)}</span><span>破招 ${r.breaks} 次</span><span>${r.medsUsed?'已服药':'未服药'}</span></div></div>
  ${past?`<div class="duel-best"><b>${title}</b><span>${duelBest(past)}</span>${gains.length?'<small>比原纪录'+gains.join('，')+'</small>':''}</div>`:''}
  ${r.followHits?'<div class="follow-report">破招追击 '+r.followHits+' 次 · 造成 '+Math.max(1,Math.round(r.followDamage))+' 点伤害</div>':''}
  ${duelTargets(m,r)}
  <p class="dim">${advice}</p>
  <div class="actions">${btn('arena','选对手')}${btn('duelfight','再挑战',r.win&&next!==undefined?'':'primary')}${r.win&&next!==undefined?btn('nextduel:'+next,'下一位'+ic('right',16),'primary'):''}</div>`,true,'arena')
}

function clearBattle(){cancelAnimationFrame(frame);if(match){match.resetInput?.();match.hudObserver?.disconnect();Fx.clear()}match=null}
function finish(m,r){
 const points=match?.closingTouches;
 const conclusion=W.settle(s,m,r);
 if(m.duel&&W.duel(s,m.id,m.hero))s.lastDuel=m.id*4+m.hero;
 over={m,r,conclusion};persist();clearBattle();view='report';music();showResult();
 // A held attack may also release after focus moves to this report.
 if(points)panelTap={panel:layer.firstElementChild,focus:document.activeElement,points}
}
function retreatAdvice(m,r){
 if(m.id===1&&r.cart<=0&&r.bossDefeated)return '校尉虽败，余敌仍能毁车。粮车受袭时，点「指挥」再点「守粮」，回到亲战后仍可减伤两成。点「回援粮车」追击攻车敌兵。';
 if(m.id===1&&r.cart<=0)return '粮车失守。下令「守粮」可减少两成车损。校尉蓄力时，在车旁用绝技截箭。';
 const touch=navigator.maxTouchPoints>0;
 const counter=touch?'点亮起的绝技键':'按 Q ';
 const heal=touch?'点药键':'按 R';
 const advice=[];
 if(m.id===1&&r.metBoss&&!r.intercepts&&!r.breaks)advice.push('在车旁'+(touch?'点亮起的青色绝技键':'按 Q')+'截箭，自己仍要闪避。');
 else if(m.id===0&&r.axe?.hits)advice.push(r.axe.cooling?
  '其中 '+r.axe.cooling+' 次横扫还在冷却。见红圈就'+(touch?'点闪避':'按空格闪避')+'。':
  '等寨主举斧，'+(touch?'点亮起的横扫':'按 Q 横扫')+'破招。');
 else if(!r.breaks&&r.metBoss)advice.push(m.boss+'蓄力时，'+counter+'破招。');
 else if(r.breaks&&!r.followHits&&!r.issued)advice.push(r.distantOpening?
  '破招时首领离得远。青色「追击首领」亮起时，'+(touch?'点它':'按 F ')+'上前锁定，走位可取消。':followAdvice());
 if(r.medsUsed<2)advice.push('本场还剩 '+(2-r.medsUsed)+' 瓶药，气血降到一半时'+heal+'。');
 if(!advice.length)advice.push('可回营招兵，或切到指挥下令集火。');
 return advice.join('')
}
// Keep the muster for this battle separate from campaign progress and
// the next mission's levy. Only soldiers count towards permanent losses.
const reportSeconds=t=>Number(t.toFixed(1));
const drumPhases={before:'击鼓前',active:'振奋中',cooling:'冷却中',ready:'再次就绪'};
function drumReport(r,counts){
 const times=r.drumTimes,hits=r.casualties,phases=Object.keys(drumPhases);
 if(!times?.length||times.length!==r.drums||!hits?.length||hits.length!==r.losses||!(r.time>0))return null;
 const total={before:0,active:0,cooling:0,ready:0};
 for(const [source,n] of counts){
  const group=r.drumLosses?.[source];
  if(!group||phases.some(k=>!Number.isInteger(group[k])||group[k]<0)||
     phases.reduce((sum,k)=>sum+group[k],0)!==n)return null;
  for(const k of phases)total[k]+=group[k]
 }
 const pct=t=>Math.min(100,Math.max(0,t*100/r.time))+'%';
 const when=times.length<=3?times.map(reportSeconds).join('、')+' 秒击鼓':'击鼓 '+times.length+' 次';
 const html=`<div class="drum-log">
  <div class="muster-caption"><b>战鼓与退阵</b><span>振奋 7 秒</span><span>退阵时刻</span></div>
  <div class="drum-track" aria-hidden="true">
   ${times.map(t=>`<i style="left:${pct(t)};width:${pct(Math.min(7,r.time-t))}"></i>`).join('')}
   ${hits.map(h=>`<b style="left:${pct(h.time)}"></b>`).join('')}
  </div>
  <div class="drum-scale"><span>0 秒</span><span>${when}</span><span>${reportSeconds(r.time)} 秒</span></div>
  <div class="drum-counts">${phases.filter(k=>total[k]).map(k=>`<span>${drumPhases[k]} <b>${total[k]} 人</b></span>`).join('')}</div>
 </div>`;
 return {html,boss:r.drumLosses.boss}
}
function drumAdvice(group,touch,bossRally,cart){
 const beat=touch?'点「击鼓」':'按 E 击鼓';
 if(!group)return ['击鼓减伤','与首领接战时'+beat+'，治疗将士，七秒内受到的伤害降低 22%。'];
 const {before,cooling,ready}=group;
 if(!before&&!cooling&&!ready)return ['乘势破招','这 '+group.active+' 人退阵时仍有战鼓减伤 22%。趁首领蓄力时'+
  (touch?'点亮起的绝技键':'按 Q ')+'破招，立即'+(touch?'长按「普攻」':'按住 J ')+'追击。'];
 const split=Object.keys(drumPhases).filter(k=>group[k]).map(k=>drumPhases[k]+' '+group[k]+' 人').join('，');
 const note='被首领普攻击退的士兵中，'+split+'。';
 if(ready&&ready>=Math.max(before,cooling))return ['再度击鼓',note+'冷却结束就能再次'+beat+'，为受伤的将士回血。'];
 if(before>=cooling)return ['提早击鼓',note+'首领刚接近队伍就'+beat+'，不用等到他蓄力。'];
 if(bossRally)return ['鼓后转守',note+'这场已在迎战首领时击鼓。振奋结束后，'+
  (touch?'点「战场指挥」':'按 Tab 进入指挥')+'，用「'+(cart?'守粮':'固守')+'」减伤两成。'];
 return ['留鼓迎敌',note+'若前几波守得住，等首领近身再'+beat+'，让七秒振奋赶上交锋。']
}
function tideReport(entries){
 if(!entries?.length)return '';
 const stopped=entries.some(a=>a.stopped);
 return `<section class="tide-log">
  <div class="muster-caption"><b>叠浪复盘</b><span>只计士兵 · 妖火另计</span></div>
  <ol>${entries.map(a=>`<li class="${a.stopped?'stopped':a.losses?'lost':''}">
   <span>${a.time.toFixed(2)} 秒</span><b>${a.phase==='shock'?'震地':'外浪'}</b>
   ${a.stopped?`<strong>已破招</strong><span>圈内 ${a.risk} 人</span>`:
    `<span>受击 ${a.hits} 人</span><strong>退阵 ${a.losses} 人</strong>`}
  </li>`).join('')}</ol>
  <p>退阵人数已计入受击。${stopped?'圈内人数按破招瞬间的站位统计。':''}</p>
 </section>`
}
function wagonReport(r){
 const w=r.wagon;
 if(!w||!Array.isArray(w.damage)||!Array.isArray(w.arrows))return '';
 const left=w.max-w.damage.reduce((a,b)=>a+b,0);
 const first=w.firstHold==null?'未下守粮令':'首次守粮 '+Number(w.firstHold.toFixed(1))+' 秒';
 const hint=w.firstHold==null?'开局可'+(navigator.maxTouchPoints?'点「守粮」':'按 H 守粮')+'，士兵回防，全军和粮车减伤两成。':
  !r.win&&left>0?'士兵留在车旁，主将别独自深入。校尉拉弓时用绝技破招。':'';
 return `<section class="wagon-report" aria-label="护粮复盘">
  <div class="between"><b>护粮复盘</b><span>耐久 ${left} / ${w.max}</span></div>
  <div class="wagon-waves">${w.damage.map((d,i)=>`<div><span>第${'一二三'[i]}波</span><strong>${i>=w.reached?'未至':d?'−'+d:'无损'}</strong><i aria-hidden="true" style="width:${100*d/w.max}%"></i></div>`).join('')}</div>
  <span>${first} · 共损失 ${w.max-left}</span>
  <span>其中断粮箭第一箭 ${w.arrows[0]}，第二箭 ${w.arrows[1]}</span>
  ${hint?`<p>${hint}</p>`:''}
 </section>`
}
function musterReport(m,r,t){
 const sources={special:W.tactics[m.id][0],boss:m.boss+'普攻',fire:m.id===3?'火雨':'妖火',archer:'敌军弓手',bandit:'刀兵',guard:'盾兵',wolf:'狼群',other:'其他攻击'};
 const totals=new Map(),waves=Array(m.waves).fill(0);
 for(const hit of r.casualties||[]){
  totals.set(hit.source,(totals.get(hit.source)||0)+1);
  waves[hit.wave-1]++
 }
 const drum=drumReport(r,totals);
 const priority={fire:2,special:1};
 const causes=[...totals].sort(([a,x],[b,y])=>y-x||(priority[b]||0)-(priority[a]||0));
 const [source,n]=causes[0]||[];
 const touch=navigator.maxTouchPoints>0,command=touch?'点「战场指挥」':'按 Tab 进入指挥';
 const [tip,hint]=source==='fire'?['向圈外移师',sources.fire+'落下前，'+command+'，点离队伍最近的圈外空地移师。落火后点「出击」恢复进攻。']:
  source==='special'&&m.id===1?['守粮避箭','截箭只护粮车。校尉拉弓前，'+command+'，点「守粮」让士兵提前散开，全军减伤两成。主将能打到校尉时，用绝技破招能打断余下的箭。']:
  source==='special'&&m.id===7&&r.tides?.length?['打断叠浪','震地前'+(touch?'点亮起的绝技':'按 Q ')+'破招能拦下两击。震地后还有 0.7 秒能拦外浪。集结时看到「集火破招」，可'+(touch?'点它':'按 G ')+'改下集火令。妖火仍要躲。']:
  source==='special'?['集火破招','首领蓄力时，'+command+'。等三人近身，'+(touch?'点「集火」':'按 G 集火')+'破招。抗命者不计入人数。'+(m.id===2?'亲战时若来不及破招，看到「带队闪避」就'+(touch?'点它':'按空格')+'，士兵会提早散开。':'')]:
  source==='archer'?['先攻后排','亲战时点后排弓手，主将会追击。移动可解除锁定。']:
  source==='boss'?drumAdvice(drum?.boss,touch,r.bossRally,m.id===1):
  source?[m.id===1?'守粮减伤':'固守减伤','敌军围攻时，'+command+'，点「'+(m.id===1?'守粮':'固守')+'」让全军受到的伤害降低两成。']:[];
 const notes=['战前 '+t.before+' 人',t.held?'扣兵 '+t.held+' 人':'',t.reserves?'留守 '+t.reserves+' 人':'','随军 '+t.deployed+' 人'].filter(Boolean);
 const line=t.losses?'退阵后归队 '+t.returned+' 人':'士兵全员归队';
 return `<details class="muster">
  <summary><span class="muster-title">${ic('team',18)}在册兵员 <b>${t.before} → ${t.after} 人</b><em>明细</em>${ic('right',14)}</span>
   <span class="muster-flow"><span>${line}</span>${t.lost?'<b>减员 −'+t.lost+'</b>':''}${t.recruits?'<b class="gain">新募 +'+t.recruits+'</b>':t.after===18?'<span>已满编</span>':''}</span>
   ${tip?`<span class="muster-tip"><b>${sources[source]||sources.other}致 ${n} 人退阵</b>　${tip}</span>`:''}</summary>
  <div class="muster-log">
   ${hint?'<p class="field-note">'+hint+'</p>':''}
   <div class="muster-units">${notes.map(text=>`<span>${text}</span>`).join('')}</div>
   <p>每退阵 4 名士兵，兵员减少 1 人，其余归队。武将负伤不扣兵员。</p>
   ${causes.length?`<div class="muster-caption"><b>退阵原因</b><span>按最后一击统计</span></div>
    ${causes.map(([source,n])=>`<div class="cause"><span>${sources[source]||sources.other}</span><i aria-hidden="true" style="--share:${100*n/t.losses}%"></i><b>${n} 人</b></div>`).join('')}
    <div class="muster-waves">${waves.map((n,i)=>n?`<span>第 ${i+1} 波　${n} 人</span>`:'').join('')}</div>`:''}
   ${m.id===3&&!m.duel&&(r.rainHits||r.rainEscapes)?`<section class="rain-tally">
    <div class="muster-caption"><b>士兵避火</b><span>只计火雨，不含连舟火</span></div>
    <div class="rain-counts"><span><em>避开</em><b>${r.rainEscapes||0}</b>人次</span><span><em>受击</em><b>${r.rainHits||0}</b>人次</span><span><em>退阵</em><b>${totals.get('fire')||0}</b>人</span></div>
    <p>同一轮每人只记一次。因火雨退阵也计入受击。</p>
   </section>`:''}
   ${m.id===7&&!m.duel?tideReport(r.tides):''}
   ${drum?.html||''}
  </div></details>
  ${r.wounded?.length?`<div class="injuries">负伤退阵　${r.wounded.map(esc).join('、')}<span>下场可出战</span></div>`:''}`
}
function newcomerIndex(){
 const name=over?.conclusion?.newcomers?.[0];
 return name?s.heroes.findIndex(h=>h.name===name&&h.open):-1
}
function battleBanner(m,r){
 return `<div class="battle-landscape" style="background-image:url(${A(m.scene)})"></div>
 <span class="battle-time">${m.place} · ${reportSeconds(r.time)} 秒</span>
 <h3 class="battle-seal${r.win?'':' retreat'}">${r.win?'大捷':'兵退重整'}</h3>
 <div class="battle-tally"><span>击退 ${r.kills} 人</span><span>士兵退阵 ${r.losses} 人</span><span>下令 ${r.issued} 次</span></div>`
}
function battlePay(c,win){
 const {silver,food,growth,treasure}=c.rewards;
 const promoted=growth.filter(h=>h.to>h.from).length,awakened=growth.reduce((n,h)=>n+h.feats.length,0);
 const honor=!win?'已保留本次历练':c.advanced?'主公晋为「'+W.ranks[s.chapter]+'」':
  treasure?'获得奇珍 · '+W.gear[treasure.index][0]:'再战告捷';
 return `<div class="battle-pay"><b>战功所得</b>
  <span>${ic('coin')}${silver?'银两 +'+silver:'银两已满'}</span><span>${ic('food')}${food?'粮草 +'+food:'粮草已满'}</span>
 </div>
 <div class="battle-honors"><strong>${ic(treasure?'signet':c.advanced?'crown':'flag',19)}${honor}</strong>
  ${promoted?'<span>武将 '+promoted+' 人升级</span>':''}${awakened?'<span>觉醒 '+awakened+' 项</span>':''}
 </div>`
}
function fieldReport({before,after}){
 const rows=[['lord','主公','crown',[['command','统御'],['wit','谋略']]],
             ['army','军伍','team',[['practice','操练'],['attack','攻坚'],['hold','守备']]]];
 const meters=rows.map(([k,name,glyph,stats])=>{
  const a=before[k],b=after[k],up=b.level>a.level;
  const gain=stats.reduce((v,[stat])=>v+b[stat]-a[stat],0);
  const level=(up?a.level+' → ':'')+b.level+' 级';
  return `<span class="merit-line${up?' promoted':''}">
   <b>${ic(glyph,16)}${name}</b><strong>${level}</strong>
   <span>历练 +${gain}</span><span>${b.gap?'还差 '+b.gap+' 点':'已满级'}</span>
   ${experienceBar(b,up?0:a.xp)}
  </span>`
 }).join('');
 const details=rows.map(([k,name,,stats])=>{
  const {xp,gap}=after[k];
  const gains=stats.map(([stat,label])=>{
   return compareStat(label,before[k][stat],after[k][stat])
  }).join('');
  return `<div class="merit-totals"><b>${name}　${gap?xp+' / '+(xp+gap):'已满级'}</b>${gains}</div>`
 }).join('');
 const long=after.army.level>=100||after.lord.level>=100;
 return `<details class="field-gains${long?' long-levels':''}">
  <summary><span class="merit-head">主公与军伍<em>历练明细 ${ic('right',14)}</em></span>${meters}</summary>
  <div class="merit-detail">
   ${details}
   <small>主公升级增加士兵攻击，军伍升级还增加士兵气血。破招、闪避所得已计入谋略。</small>
   <b>${W.heroNames[after.leader]}领军 · 本战结算时</b>
   <div>${compareStat('士兵气血',before.hp,after.hp)}${compareStat('士兵攻击',before.dmg,after.dmg)}</div>
   <div>${compareStat('军心',before.morale,after.morale)}${compareStat('威望',before.renown,after.renown)}</div>
   <small>已计入主将统军、流派、奇珍和军心。战后另行整备的变化不计入本表。</small>
  </div>
 </details>`
}
function rewardButton({index,wearer}){
 const [name,,effect]=W.gear[index],now=s.heroes.findIndex(h=>h.gear===index);
 const award=wearer<0?'战后入库':'战后由'+W.heroNames[wearer]+'佩戴';
 const status=now===wearer?'':now<0?'现已入库':'现由'+W.heroNames[now]+'佩戴';
 return btn('rewardGear',`${ic(['armor','blade','signet'][index],25)}
  <span><b>${name}</b><small>${award}</small>${status?'<strong>'+status+'</strong>':''}</span>
  <em>换装${ic('right',15)}</em><small>${effect}</small>`,'battle-loot')
}
function battleGrowth({growth,treasure}){
 return `<section class="battle-growth">
 ${treasure?rewardButton(treasure):''}
 ${growth.length?'<h4>武将历练</h4>':''}
 ${growth.map(({i,from,to,gains,feats})=>`<div class="growth-row">
  ${face(i)}<div class="officer-gains"><div class="growth-head"><b>${W.heroNames[i]}</b>
   ${to>from?`<strong>${from} 级 · 升至 ${to} 级</strong>`:`<span>${to} 级</span>`}</div>
   <div class="growth-gains">${gains.map(g=>'<span>'+g+'</span>').join('')}</div>
   ${feats.length?`<div class="growth-feats">${ic('burst',15)}天赋觉醒 · ${feats.join('、')}</div>`:''}
  </div></div>`).join('')}
 </section>`
}
function lossReview(m,r){
 if(r.win)return '';
 const a=m.id===0&&r.axe,advice=retreatAdvice(m,r);
 if(!a?.hits)return `<p class="battle-advice">${advice}</p>`;
 return `<section class="battle-advice axe-review">
  <div><b>裂地斧命中 ${a.hits} 次</b>　损失 ${Math.round(a.damage)} 气血</div>
  ${btn('axe-drill',ic('sword',17)+'练一招')}
  <span>${advice}</span></section>`
}
// Resolve movement, cooldowns and collisions in the same increments on
// every display. Round to the nearest tick and carry the signed remainder:
// a 16.6 / 16.7 ms display should take two steps every frame, not 1, 3, 2.
function combatClock(b){
 let carry=0;
 return (elapsed,rate=1)=>{
  if(!(elapsed>0)||rate<=0)return;
  // Keep slow command input responsive. Fast forward runs more steps
  // rather than lengthening the interval in which a hit can land.
  const step=Math.min(1,rate)/120;
  carry+=elapsed;
  const count=Math.floor(carry/step+.5+1e-9);
  if(count<=0)return;
  carry-=count*step;
  for(let i=0;i<count;i++)b.tick(step)
 }
}
// Keep practice outside the campaign battle lifecycle. Returning reopens
// the same settlement, without spending resources or granting rewards.
let axeLesson=null;
function openAxe(){
 if(!campaignReport()||over.m.id!==0||over.r.win||!over.r.axe?.hits)return;
 const from={action:'axe-drill',...reportPosition()};
 const image=new Image(),touch=navigator.maxTouchPoints>0;
 dialog('axe','裂地斧 · 练一招',`
  <div class="axe-field"><canvas aria-label="沈砚与黑风寨主交手"></canvas><i></i></div>
  <div class="axe-note" role="status"></div>
  <div class="axe-keys">${btn('axe-switch','')}${btn('axe-go','','primary')}</div>`,false,'close','战报');
 const canvas=$('.axe-field canvas'),meter=$('.axe-field i'),note=$('.axe-note');
 const go=$('[data-a="axe-go"]'),swap=$('[data-a="axe-switch"]');
 let b,advance,render,roll,last,raf,phase,spent,after,speed;
 function prepare(){
  cancelAnimationFrame(raf);
  b=Battle.axePractice(s,roll?'roll':'break',.7+Math.random()*.45);
  advance=combatClock(b);
  render=battlefield(canvas,b,image);
  go.classList.remove('lit')
 }
 function paint(dt=0){
  render.draw(dt,b.artPreview());
  const z=b.zones[0];
  meter.style.transform='scaleX('+(z?z.ttl/z.max:0)+')'
 }
 function reset(dodge){
  roll=dodge;phase='ready';speed=.5;
  prepare();
  note.className='axe-note';
  note.textContent=roll?'横扫冷却中，见红圈就闪避。不计战绩。':'等红圈出现，用横扫破招。不计战绩。';
  swap.textContent=roll?'改练横扫':'改练闪避';swap.disabled=false;
  go.textContent='开始 · 半速';
  paint()
 }
 function update(t){
  const dt=Math.max(0,Math.min(.1,(t-last)/1000))*(phase==='live'?speed:1);last=t;
  advance(dt);
  paint(dt);
  if(phase==='wait'&&b.zones.length){
   phase='live';go.classList.add('lit');
   note.textContent=roll?'趁落斧前闪出红圈！':'趁寨主蓄力，横扫破招！'
  }
  if(phase==='live'&&!b.zones.length){
   // Let the strike, labels and flash finish even after the result appears.
   phase='result';after=.9;
   const ok=roll?!b.report.axe.hits:b.report.breaks>0;
   note.className='axe-note '+(ok?'passed':'missed');
   note.textContent=ok?(roll?'闪避成功 · 裂地斧未命中':'破招成功 · 实战趁机追击，伤害提高 50%'):
    '中斧掉了 '+Math.round(b.report.axe.damage)+' 气血。红圈一亮就出招。';
   speed=ok?1:.5;
   go.classList.remove('lit');
   go.textContent=speed===1?'再练 · 原速':'再练 · 半速';
   swap.disabled=false
  }
  if(phase==='result'&&(after-=dt)<=0)return;
  raf=requestAnimationFrame(update)
 }
 function act(){
  // A late tap on the swing must not immediately restart the drill.
  if(phase==='result'&&after>.6)return;
  if(phase==='wait'){
   cancelAnimationFrame(raf);
   phase='result';speed=.5;after=0;
   note.className='axe-note missed';
   note.textContent='出手早了 · 等红圈亮起再'+(roll?'闪避':'横扫');
   swap.disabled=false;go.textContent='再练 · 半速';
   return
  }
  if(phase==='live'){
   if(!spent&&b.zones.length){
    spent=true;b.action(roll?'Space':'KeyQ');
    go.classList.remove('lit');
    if(roll)note.textContent='已闪避 · 等寨主落斧';
    paint()
   }
   return
  }
  if(phase==='result')prepare();
  phase='wait';spent=false;swap.disabled=true;
  go.focus({preventScroll:true});
  go.textContent=roll?(touch?'闪避':'空格 · 闪避'):(touch?'横扫':'Q · 横扫');
  note.className='axe-note';
  note.textContent='寨主逼近 · 等红圈亮起再'+(roll?'闪避':'横扫');
  last=performance.now();paint();raf=requestAnimationFrame(update)
 }
 function resize(){render.resize();paint()}
 function resume(){last=performance.now()}
 axeLesson={act,switchMode(){if(!swap.disabled)reset(!roll)},
  key(k){
   if(!swap.disabled)return false;
   if(k===(roll?'Space':'KeyQ'))act();
   else if(!spent)note.textContent=roll?'横扫还在冷却，见红圈按空格闪避。':'这次练横扫，见红圈按 Q。';
   return true
  },
  end(){
   cancelAnimationFrame(raf);image.onload=null;Fx.clear();
   window.removeEventListener('resize',resize);
   document.removeEventListener('visibilitychange',resume);
   axeLesson=null;showResult(from)
  }};
 reset(!!over.r.axe.cooling);
 image.onload=()=>paint();image.src=A(over.m.scene);
 window.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',resume);
 go.focus({preventScroll:true})
}
function reportPosition(){
 return {top:$('.paperbody').scrollTop,expanded:$('.muster').open,fieldOpen:!!$('.field-gains')?.open}
}
function showResult(from=null){
 const {m,r,conclusion:c}=over;
 if(m.duel){duelResult(m,r,c);return}
 const joined=newcomerIndex();
 dialog('result',m.name+' · 战报',`${battlePay(c,r.win)}
 ${lossReview(m,r)}
 <div class="battle-ledger"><div class="battle-officers">
 ${joined<0?'':btn('newcomer',face(joined)+'<span><b>武将来投 · '+s.heroes[joined].name+'</b><small>'+W.weapons[joined]+'　'+W.arts[joined].name+'</small></span><em><span>查看</span>列传</em>'+ic('right',15),'newcomer')}
 ${battleGrowth(c.rewards)}
 ${c.rewards.field?fieldReport(c.rewards.field):''}</div>
 <section class="battle-review"><h4>战场纪要</h4>
 ${musterReport(m,r,c.roster)}
 ${m.id===1?wagonReport(r):''}
 ${c.advanced?`<p>${s.chapter===5?'班师应天，准备登基。':'密报阁收到一封新的军情。'}</p>`:''}
 ${r.refusals?.length?`<div class="study-tip refused-tip">${ic('flag',17)}<span>${r.refusals.map(esc).join('、')}曾抗命。回营后可到密报阁查案、安抚或收符。</span></div>`:''}
 ${r.issued>r.orders?`<p class="dim">下令 ${r.issued} 次，${r.orders} 道计功。战场每过 1.2 秒可再计一道，上限九道。</p>`:''}
 <div class="reward">${c.rewards.tactics.map(([k,d])=>`<div class="between"><b>${k}</b><span>${d}</span></div>`).join('')}</div>
 </section></div>
 <div class="actions">${studyButton()}${!r.win?btn('map','返回舆图')+btn('fight','再战','primary'):btn(c.advanced&&s.chapter===5?'ending':'map',c.advanced&&s.chapter===5?'应天登基':c.advanced?'军帐议事':'返回舆图','primary')}</div>`,false,'','',battleBanner(m,r))
 const book=$('.muster'),body=$('.paperbody'),field=$('.field-gains');
 if(field){
  let restoring=!!from?.fieldOpen;
  if(restoring)field.open=true;
  field.ontoggle=()=>{
   if(restoring||!field.open){restoring=false;return}
   const bounds=field.getBoundingClientRect(),panel=body.getBoundingClientRect();
   body.scrollTop+=Math.min(bounds.top-panel.top-6,Math.max(0,bounds.bottom-panel.bottom+6))
  }
 }
 let reopening=!!from?.expanded;
 if(reopening)book.open=true;
 if(from)body.scrollTop=from.top;
 const next=layer.querySelector('.actions .primary');
 const resume=from&&layer.querySelector(from.action==='rewardGear'?'[data-a="rewardGear"]':from.action==='axe-drill'?'[data-a="axe-drill"]':from.action==='newcomer'?'.newcomer':'.actions [data-a="study"]:not([hidden])');
 (resume||next)?.focus({preventScroll:true});
 book.ontoggle=()=>{
  if(reopening&&book.open){reopening=false;return}
  if(!book.open){body.scrollTop=0;return}
  const panel=body.getBoundingClientRect(),bounds=book.getBoundingClientRect();
  // On a short screen keep the disclosure and as much of the ledger as fits.
  const delta=Math.min(bounds.top-panel.top-6,bounds.bottom-panel.bottom+6);
  if(delta>0)body.scrollTop+=delta
 }
}
function pause(){
 // The final animation still runs for a moment after the outcome is known.
 // Leave settlement to the running battle and keep retreat unavailable.
 if(!match||match.view.won!==null)return;
 if(match.m.duel){
  if(match.report.kills)return;
  const m=match.m;
  dialog('pause','演武暂停',`<p>${m.goal}</p>${pausedTargets(match)}${artInfo(m.hero)}<p class="dim">${m.hint}</p><div class="actions duel-actions">${btn('arena','返回演武台')+btn('duelfight','重新挑战')+btn('close','继续挑战','primary')}</div>`,true,'close','',btn('help',ic('book',16)+'演武指南','duel-help'));return
 }
 if(match)dialog('pause','战场暂停',`<p>${match.m.goal}</p>${artInfo(match.view.general.skin)}<div class="decisions">${btn('close','继续征战','primary')+btn('help','征战指南')+btn('settings','游戏设置')+btn('retreat','撤回营地')}</div>`,true)
}
function retreat(){dialog('retreat','鸣金收兵',`<p>放弃本场的战功与历练，回到出战前的进度。</p><div class="actions">${btn('pause','取消')+btn('map','确认撤回','primary')}</div>`,true,'pause')}
function fight(m=W.missions[selected]){
 if(!m)return;
 hide();toast.classList.remove('show');clearBattle();view='battle';music();
 // Slow the first axe tutorial and the first threatening spear before the
 // player takes Ying Tian. A command or roll always ends the lesson.
 let teaching=false,followSlow=0,lessonDone=m.duel||m.id!==0||!!s.wins[0]||!!s.defeats||prefs.diff===2;
 // The village drill belongs to this fight only. It never simulates input.
 const firstFight=!lessonDone;
 let triedAttack=false,sweepHits=0,sweepUntil=0,resumeAfterSweep=false,sweepSlow=null;
 let lanceLesson=m.id===2&&!m.duel&&!s.wins[2]&&prefs.diff!==2;
 let breachUntil=0;
 const convoy=m.id===1&&!m.duel;
 const pool=m.id===7&&!m.duel;
 const fieldFocus=(m.id===3||pool)&&!m.duel;
 const commandButtons=btn('push','出击')+btn('group','集结')+
  (convoy?btn('hold','<span>守粮</span><span class="order-note">减两成</span>','supply-order','aria-label="守粮，全军与粮车减伤两成" title="全军与粮车减伤两成，改令即撤"'):btn('hold','固守'))+
  btn('focus',convoy?'<span>集火</span><span class="order-note"></span>':'集火',convoy?'supply-order':'','aria-keyshortcuts="G" title="集火 · G"');
 const speedButtons=[0,.1,1,2].map(r=>btn('speed'+r,r===0?'暂停':r+'×')).join('');
 app.innerHTML=`<section class="theatre${m.duel?' single':m.scene==='wall'?' siege':''}"><div class="stage"><canvas aria-label="战场，点击地面移动，点击敌人追击"></canvas>
 <div class="hudtop">
 <div class="combatant"><div id="currentpic"></div><div><div class="fighter-name"><b id="bname"></b><span id="med-gain" role="status"></span></div><div class="hp"><i id="hpfill"></i></div><small id="bhealth"></small></div></div>
 <div class="aim"><b>${m.duel?m.boss:m.name}</b><small id="goal"></small><div id="bossLife" hidden><i></i></div></div>
 <div class="btools">${m.duel?'<div class="duel-clock"><b>45.0</b><small>秒</small></div>':btn('Tab','<span>指挥　Tab</span><span class="break-path" hidden></span>','changemode')}${icon('pause','暂停','pause')}</div>
 </div>
 ${m.duel?'<div class="duel-track"></div>':''}
 <div class="team">${m.duel?'':s.heroes.map((a,j)=>!a.open?'':btn('Digit'+(j+1),face(j)+`<small>${j+1}</small><i class="squad-vital"></i><i class="squad-art" aria-hidden="true"></i><i class="defiance" aria-hidden="true"></i>`,'teammate','title="'+a.name+'" aria-label="接管'+a.name+'"')).join('')}</div>
 <div class="cue" id="cue"></div>
 <div class="field-count"><span></span><b></b><span></span></div>
 <div class="joystick" aria-hidden="true" hidden><i></i></div>
 <div class="bottombar">
 <div class="speed strip" hidden>${speedButtons}</div>
 <div class="bhelp"><span>WASD 移动　·　按住 J 追击　·　空格闪避</span><span>拖动移动　·　长按普攻追击</span></div>
 <div class="wheel strip">${[['KeyJ','J','普攻','sword'],['Space','空格','闪避','arrow'],['KeyQ','Q','绝技','burst'],['KeyE','E','击鼓','drum'],['KeyR','R','药','food']].filter(([a])=>!m.duel||a!=='KeyE').map(([a,k,t,n])=>btn(a,`<small>${k}</small>${ic(n,22)}<span>${t}</span><i></i>`,'skill')).join('')}</div>
 <div class="orders strip" hidden>${commandButtons}</div>
 </div><div class="hintline"></div>
 ${m.duel?'':btn('KeyF','','chase-key'+(m.id===1?' chase-archer':''),'hidden aria-keyshortcuts="F"')}
 ${convoy?btn('KeyH',ic('food',19)+'<kbd>H</kbd><span>守粮<small>减伤两成</small></span>','chase-key guard-key','hidden aria-keyshortcuts="H" aria-label="守粮，全军与粮车减伤两成" title="守粮 · 全军与粮车减伤两成，改令即撤"'):''}
 ${fieldFocus?btn('KeyG',ic('flag',18)+'集火破招<span></span><kbd>G</kbd>','chase-key quick-focus','hidden aria-keyshortcuts="G"'):''}
 ${m.duel?'':btn('KeyV',ic('flag',18)+'向我集结<span></span><kbd>V</kbd>','chase-key recall','hidden aria-keyshortcuts="V" title="撤销移师，命队友向主将集结"')+
  '<div class="chase-key arrivals" hidden>'+ic('flag',18)+'<b></b><span></span></div>'}
 </div></section>`;
 const canvas=$('canvas'),image=new Image();image.src=A(m.scene);let cueUntil=0,stalled=0,receipt='',queuedBeat='',chaseMark=null;
 const relayWindow=.9;
 let relay=null;
 const alert=msg=>{
  if(m.duel&&msg.includes(m.boss)){cueUntil=0;return}
  if(msg.startsWith('城门已破')&&b.view.manual?.target===b.objective)breachUntil=b.view.time+3;
  // A fast G → E → Tab must leave time to read the rescue count.
  const now=performance.now();
  if(msg.endsWith('名士兵避开贯阵枪')&&now<cueUntil&&
     (receipt.endsWith('负伤退阵')||receipt.endsWith('接管')||receipt.startsWith('接管 · ')||receipt.includes('抗命')))return;
  if(relay?.hero.hp>0&&now<relay.until&&receipt.endsWith('接管')&&msg.endsWith('负伤退阵'))return;
  // A quick return to personal combat must not erase the order result.
  if(now<cueUntil&&receipt.includes('已撤守粮')&&msg.startsWith('亲战 · '))return;
  if(now<cueUntil&&receipt.startsWith('截断枪势')){
   if(msg.startsWith('亲战 · ')||msg.startsWith('指挥 · '))return;
   if(msg.startsWith('战鼓振奋')){
    queuedBeat=msg;cueUntil=Math.min(cueUntil,now+1050);return
   }
  }
  if(msg.startsWith('亲战 · ')){
   if(now<cueUntil&&receipt.endsWith('未破招'))return;
   const v=b.view;
   if(v.order==='focus'){
    // After a break, keep the old danger count off the pursuit prompt.
    const count=b.focusCount(),target=b.focusTarget();
    msg=(b.refusalNote()||'亲战')+' · '+(target?.broken>0?'乘势追击':
     !count?'集火待命':!target?'集火待敌':count+' 人集火')
   }else if(now<cueUntil&&receipt.includes('抗命'))return
  }
  chaseMark=msg.endsWith('走位可取消')?b.view.manual?.target:null;
  queuedBeat='';receipt=msg;cueUntil=now+1600
 };
 const scale=m.duel?1:[1.32,2.05,2.64,2.15,3.35,1.45,2.55,2.35][m.id]*[.76,1,1.12][prefs.diff];
 const b=Battle.create(s,m,r=>finish(m,r),alert,scale);match=b;
 b.closingTouches=[];
 const render=battlefield(canvas,b,image);
 const stage=$('.stage'),stick=$('.joystick'),thumb=stick.querySelector('i'),hit=$('[data-a="KeyJ"]'),hitLabel=hit.querySelector('span');
 hit.setAttribute('aria-keyshortcuts','J');
 const movement=['KeyA','KeyD','KeyW','KeyS','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
 // Only uninterrupted holds started in direct control survive a command.
 // Never replay the initial strike: that would override an evasive roll.
 const held=new Set();
 let drag=null,attackId=null,bowShot=null;
 const keptArrow='目标已退 · 箭雨保留';
 // Only guard a shot that the player actually saw light up. A disappearing
 // aim point must not turn a counter into a volley at an unrelated group.
 const directing=v=>v.command||v.manual||b.player.stick||movement.some(k=>b.keys.has(k));
 function trackShot(v,boss,p,now,offered){
  if(!p||!boss?.cast||v.general.kind!=='bow'||directing(v)||p.cover){bowShot=null;return}
  if(p.counter){
   const mark=offered&&b.units.find(u=>!u.ally&&u.hp>0&&u.x===p.shape.x&&u.y===p.shape.y);
   bowShot=mark&&mark!==boss?{mark,boss,turn:boss.turn,until:now+220}:null
  }else if(bowShot){
   if(bowShot.boss!==boss||bowShot.turn!==boss.turn||bowShot.mark.hp>0||now>=bowShot.until)bowShot=null;
   else if(p.count)p.lostAim=true
  }
 }
 const releaseMove=()=>{
  if(drag?.pin)stage.classList.remove('placing');
  drag=null;stick.hidden=true;b.player.stick=null
 };
 function syncHolds(){
  b.keys.clear();
  if(!b.view.command)for(const k of held)b.keys.add(k);
  const attacking=b.keys.has('KeyJ')||b.keys.has('mouse');
  if(attacking){triedAttack=true;followSlow=0}
  hit.classList.toggle('pressed',attacking);
  write(hitLabel,attacking?'连打':'普攻')
 }
 function releaseAttack(){attackId=null;held.delete('mouse');syncHolds()}
 // Releasing a held attack is not a new order. A deliberate action ends
 // the reaction window, but the incoming general stays identified.
 function resumeControl(){
  if(relay){relay.slow=0;relay.protect=0}
 }
 function afterArt(count,broken,keyboard){
  const v=b.view;
  if(firstFight&&!sweepHits&&count&&v.general.skin===0&&v.wave===1){
   sweepHits=count;sweepUntil=v.time+1.45;resumeAfterSweep=true
  }
  // Only slow the tutorial once a touch actually interrupts the first axe.
  if(m.id===0&&teaching&&broken&&!keyboard&&navigator.maxTouchPoints&&!held.size&&
     !v.manual&&!b.player.stick&&v.general.hp/v.general.max>=.32)followSlow=.8
 }
 b.resetInput=()=>{b.cancelRoll();b.cancelArt();releaseMove();held.clear();releaseAttack();b.player.stepUntil=0;b.player.pursuit=null;bowShot=null};
 b.keyUp=k=>{if(held.delete(k))syncHolds()};
 b.input=(k,keyboard=false)=>{
  if(b.view.won!==null)return;
  if(k!=='Space')b.player.stepUntil=0;
  if(k==='KeyH'){
   if(!guardKey||guardKey.hidden||!b.canEscort())return;
   b.action(k);guardKey.hidden=true;return
  }
  if(k==='KeyV'&&(!recall||recall.hidden||offeredPin!==b.player.pos||offeredHero!==b.view.general||!b.support()?.canCall))return;
  if(k==='KeyG'&&pool&&!b.view.command){
   const boss=focusWave?.src;
   if(quickKey.hidden||!boss?.cast||focusLeader!==b.view.general||!b.zones.includes(focusWave)||
      !b.fireOrder(boss,b.breakOptions(boss)).repeatFocus)return
  }
  // A disabled drum is not a new order. Keep relay protection and queued inputs.
  if(k==='KeyE'&&(m.duel||b.view.drum>0))return;
  if(k==='Space'){
   const {general:g,command}=b.view;
   if(!command&&(g.dodge>0||g.dash>0)&&!b.canQueueRoll())return
  }
  const earlyArt=k==='KeyQ'&&b.view.general.cd>0;
  if(earlyArt&&(b.view.artQueued||!b.canQueueArt()))return;
  if(relay){
   const v=b.view,now=performance.now();
   if(k==='KeyR'&&now<relay.protect&&relay.hero===v.general&&v.general.hp>.75*v.general.max&&b.medicineGain()){
    relay.protect=0;
    medNote={hero:v.general,text:'未耗药',until:now+1050};
    alert('已换将 · '+(navigator.maxTouchPoints?'再点':'再按 R ')+'服药');
    return
   }
   resumeControl();
   if(k==='Tab'||k.startsWith('Digit'))relay=null
  }
  if(keyboard&&(k==='KeyJ'||movement.includes(k))){
   if(b.view.command)return;
   held.add(k);syncHolds()
  }
  followSlow=0;
  if(bowShot&&(k==='Tab'||k==='Space'||k.startsWith('Digit')||movement.includes(k)))bowShot=null;
  if(k==='KeyQ'&&bowShot){
   const shot=bowShot;bowShot=null;
   if(shot.mark.hp<=0&&shot.boss.cast&&shot.boss.turn===shot.turn&&
      performance.now()<shot.until&&b.view.general.kind==='bow'&&!directing(b.view)){
    const live=b.artPreview();
    if(live?.count&&!live.counter&&!live.cover){alert(keptArrow);return}
   }
  }
  if(k==='KeyQ'&&receipt===keptArrow){receipt='';cueUntil=0}
  const beforeBreak=b.report.breaks;
  // Sample on contact, not at the previous paint. A wolf may have moved or fallen.
  const targets=firstFight&&!sweepHits&&k==='KeyQ'&&b.view.general.skin===0&&b.view.wave===1&&b.artPreview()?.count;
  const gain=b.action(k,earlyArt?result=>{
   if(result)afterArt(result.count,result.broken,keyboard);
   else artNote={hero:b.view.general,retained:true,until:performance.now()+900}
  }:undefined);
  if(k==='KeyV'&&b.view.order==='group'){
   recall.hidden=true;
   inbound={pin:b.player.pos,hero:b.view.general,until:b.view.time+9}
  }
  if(sweepSlow&&(k==='Tab'||k==='Space'||k==='KeyQ'||movement.includes(k)))sweepSlow=0;
  if(k==='KeyQ'&&!earlyArt&&b.view.general.cd>0)afterArt(targets,b.report.breaks>beforeBreak,keyboard);
  if(k==='KeyQ'&&gain)artNote={hero:b.view.general,until:performance.now()+1200};
  if(k==='KeyR'&&gain!==undefined){
   // Keep healing feedback off the shared boss and command announcements.
   const v=b.view;
   if(receipt.startsWith('已换将 · ')){receipt='';cueUntil=0}
   medNote={hero:v.general,text:gain?'+'+gain:v.meds?'已满':'药尽',until:performance.now()+1150}
  }
  if(drag?.pin&&(b.view.order!=='point'||b.player.pos!==drag.pin))releaseMove();
  if(k==='Tab'&&!m.duel){
   if(teaching&&b.view.command){teaching=false;lessonDone=true}
   releaseMove();syncHolds()
  }
 };
 // An order can put a different shortcut or bare terrain under the same fingertip.
 let shortcutTap=null;
 canvas.onpointerdown=e=>{
  if(modal||match!==b||e.button!==0||drag||b.view.won!==null)return;
  if(shortcutTap&&repeatsTap(e,shortcutTap))return;
  b.player.stepUntil=0;
  resumeControl();
  followSlow=0;
  const p=render.target(e.clientX,e.clientY);
  if(b.view.command){
   b.point(p.x,p.y);
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,pin:b.player.pos,active:false};
   canvas.setPointerCapture(e.pointerId);
   return
  }
  if(e.pointerType==='mouse'){b.point(p.x,p.y,p.mark);return}
  const rect=stage.getBoundingClientRect();
  const mark=p.mark===undefined?b.pick(p.x,p.y):p.mark;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,p,mark,active:false};
  stick.style.left=(e.clientX-rect.left)+'px';stick.style.top=(e.clientY-rect.top)+'px';
  canvas.setPointerCapture(e.pointerId)
 };
 canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y,d=Math.hypot(dx,dy);
  if(!drag.active&&d<7)return;
  if(drag.pin){
   const p=render.target(e.clientX,e.clientY);
   const pin=b.movePin(drag.pin,p.x,p.y);
   if(!pin){releaseMove();return}
   if(!drag.active)stage.classList.add('placing');
   drag.active=true;drag.pin=pin;
   return
  }
  if(!drag.active)resumeControl();
  drag.active=true;stick.hidden=false;
  const scale=Math.min(1,32/(d||1));
  thumb.style.transform='translate('+dx*scale+'px,'+dy*scale+'px)';
  b.player.stick=d>5?{x:dx/d,y:dy/d}:null
 };
 canvas.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  if(drag.pin){
   if(drag.active&&!modal&&match===b){
    const p=render.target(e.clientX,e.clientY);
    b.movePin(drag.pin,p.x,p.y)
   }
  }else if(!drag.active&&!modal&&match===b)b.point(drag.p.x,drag.p.y,drag.mark);
  releaseMove()
 };
 canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(drag?.id===e.pointerId)releaseMove()};
 // Browsers can omit a click for a second finger while the first is held.
 // Trigger combat actions on contact. Keyboard activation still uses click.
 for(const el of document.querySelectorAll('.stage button:not([data-a="KeyJ"])')){
  el.onpointerdown=e=>{
   if(e.button!==0||modal||match!==b||el.disabled)return;
   if(['KeyF','KeyG','KeyV','KeyH'].includes(el.dataset.a)&&shortcutTap&&repeatsTap(e,shortcutTap))return;
   if(['KeyG','KeyV','KeyH'].includes(el.dataset.a)){
    if(el.hidden||b.view.command)return;
    shortcutTap={x:e.clientX,y:e.clientY,time:e.timeStamp}
   }
   if(el.dataset.a==='pause')pause();else b.input(el.dataset.a)
  }
 }
 hit.onpointerdown=e=>{
  if(modal||match!==b||b.view.command||attackId!==null||e.button!==0||b.view.won!==null)return;
  b.player.stepUntil=0;
  resumeControl();
  // The attack button disappears during orders. Keep its contact on the stage.
  stage.setPointerCapture(e.pointerId);attackId=e.pointerId;
  held.add('mouse');syncHolds();b.action('KeyJ')
 };
 stage.onpointerup=stage.onpointercancel=e=>{
  if(e.pointerId!==attackId)return;
  // A thumb must leave attack before reaching roll. Retain the visible
  // exit for that transfer only. Neither pursuit nor attacks keep running.
  if(convoy&&e.type==='pointerup'&&e.pointerType==='touch'&&b.escapeGuide()?.counterStep)
   b.player.stepUntil=b.view.time+.25;
  releaseAttack()
 };
 stage.onlostpointercapture=e=>{if(e.target===stage&&e.pointerId===attackId)releaseAttack()};
 stage.oncontextmenu=e=>e.preventDefault();
 let prev=-1,prevMode=null;
 const bossBar=$('#bossLife'),hp=$('#hpfill'),info=$('#bhealth'),goal=$('#goal'),cue=$('#cue'),hint=$('.hintline');
 const chase=$('.chase-key'),modeKey=$('.changemode');
 const guardKey=convoy?$('.guard-key'):null;
 const quickKey=fieldFocus?$('.quick-focus'):null;
 let focusWave=null,focusLeader=null;
 const recall=m.duel?null:$('.recall'),arrivals=m.duel?null:$('.arrivals');
 let offeredPin=null,offeredHero=null,inbound=null,bearing=null;
 function supportHUD(v,free){
  if(!recall||!arrivals)return false;
  if(inbound&&(v.command||v.order!=='group'||inbound.pin!==b.player.pos||
    inbound.hero!==v.general||v.time>=inbound.until||v.won!==null))inbound=null;
  const squad=free&&(v.order==='point'||inbound)?b.support():null;
  const offer=!!squad?.canCall,show=!!(inbound&&squad?.total);
  bearing=show?squad.bearing:null;
  if(recall.hidden===offer)recall.hidden=!offer;
  if(arrivals.hidden===show)arrivals.hidden=!show;
  offeredPin=offer?b.player.pos:null;offeredHero=offer?v.general:null;
  if(offer)write(recall.querySelector('span'),squad.total+' 人在远处');
  if(show){
   const {total,near}=squad,joined=near===total;
   if(joined)inbound.until=Math.min(inbound.until,v.time+1.25);
   write(arrivals.querySelector('b'),joined?'已会合':'集结中');
   const count=arrivals.querySelector('span'),label=near+'/'+total+' 在侧';
   if(count.textContent!==label){
    write(count,label);
    arrivals.style.setProperty('--joined',near/total*100+'%')
   }
  }
  return offer||show
 }
 const medKey=$('[data-a="KeyR"]'),medCount=medKey.querySelector('span'),medText=medKey.querySelector('i');
 const medResult=$('#med-gain'),combatant=$('.combatant');
 const aim=$('.aim'),heading=$('.aim b');
 // Only read layout when a panel moves or changes size. Pass screen coordinates
 // to the canvas so its camera can apply the current pan and zoom independently.
 const wheel=$('.wheel');
 const mapTools=[$('.speed'),$('.orders'),hint];
 const panels=[aim,combatant,$('.btools'),$('.team'),$('.duel-track'),cue,wheel,guardKey,...mapTools].filter(Boolean);
 const allies=$('.field-count span:first-child'),battleTime=$('.field-count b'),enemies=$('.field-count span:last-child');
 let bounds=null,layoutKey='';
 if(typeof ResizeObserver!=='undefined'){
  b.hudObserver=new ResizeObserver(()=>{bounds=null});
  for(const el of panels)if(el!==hint)b.hudObserver.observe(el)
 }
 function panelBounds(){
  const key=[prev,prevMode,bossBar.hidden,bossBar.classList.contains('broken')?'broken':heading.textContent,cue.hidden?'':cue.textContent].join('|');
  if(bounds&&key===layoutKey)return bounds;
  const r=canvas.getBoundingClientRect();
  bounds=[];layoutKey=key;
  if(!r.width||!r.height)return bounds;
  for(const el of panels){
   if(!prevMode&&mapTools.includes(el))continue;
   const q=el.getBoundingClientRect();
   // In a short portrait layout the speed buttons flank the map. The
   // transparent grid between them is not an obstruction.
   if(el===mapTools[0]&&q.width>=r.width*.85)continue;
   if(!q.width||!q.height||q.bottom<=r.top||q.top>=r.bottom)continue;
   bounds.push({wheel:el===wheel,left:(q.left-r.left)*1280/r.width,right:(q.right-r.left)*1280/r.width,
    top:(q.top-r.top)*720/r.height,bottom:(q.bottom-r.top)*720/r.height})
  }
  return bounds
 }
 medKey.classList.add('medicine');medKey.setAttribute('aria-keyshortcuts','R');
 let medNote=null,artNote=null;
 const drumKey=$('[data-a="KeyE"]'),drumText=drumKey?.querySelector('i'),orders=$('.orders');
 const drumHelp='振奋七秒 · 普攻伤害提高 35%，受到的伤害降低 22%，将士回复至多 15% 气血';
 if(drumKey){
  drumKey.classList.add('drum');drumKey.title=drumHelp;
  drumKey.setAttribute('aria-keyshortcuts','E')
 }
 const artKey=$('[data-a="KeyQ"]'),artLabel=artKey.querySelector('span');
 const reach=document.createElement('b');
 reach.className='reach';artKey.append(reach);artKey.setAttribute('aria-keyshortcuts','Q');
 const rollKey=$('[data-a="Space"]'),leadNote=document.createElement('b');
 rollKey.setAttribute('aria-keyshortcuts','Space');
 rollKey.setAttribute('aria-label','闪避');
 if(convoy||m.id===2&&!m.duel||m.id===6||m.id===7){
  leadNote.className='reach';leadNote.dataset.verb=m.id===2?'带队':'闪避';
  rollKey.append(leadNote)
 }
 const clock=$('.duel-clock b'),tracker=$('.duel-track');
 const team=[...document.querySelectorAll('.teammate')],skill=[...document.querySelectorAll('.skill i')],opts=[...document.querySelectorAll('.speed button,.orders button')];
 const holdKey=$('.orders [data-a="hold"]'),focusKey=$('.orders [data-a="focus"]');
 function write(el,val){if(el.textContent!==val)el.textContent=val}
 function medicineHUD(v,g,now,fastDuel){
  if(medNote&&(medNote.hero!==g||v.command||now>=medNote.until))medNote=null;
  write(medResult,medNote?.text||'');
  const gain=b.medicineGain(),ratio=g.hp/g.max;
  const urgent=ratio<.32&&g.hp>0&&v.won===null;
  combatant.classList.toggle('wounded',urgent);
  const remind=gain>0&&ratio<=.5;
  medKey.classList.toggle('needs-med',remind);
  medKey.classList.toggle('star-cost',!!fastDuel&&remind);
  medKey.classList.toggle('critical-med',remind&&urgent);
  medKey.classList.toggle('spent',!v.meds);
  const count='药 ×'+v.meds,text=gain?count+'\n+'+gain:'';
  const effect=!v.meds?'已用尽':v.command?'切回亲战可用':v.won!==null?'战斗结束':
   !gain?'气血已满':(remind?(urgent?'气血告急，':'气血不超过一半，'):'')+'可回复 '+gain+' 点气血'+(fastDuel?'，'+doseCost:'');
  if(medCount.textContent!==count||medKey.title!=='金疮药 · '+effect){
   write(medCount,count);write(medText,text);
   medKey.title='金疮药 · '+effect;
   medKey.setAttribute('aria-label','R 金疮药，剩余 '+v.meds+' 瓶，'+effect);
   medKey.setAttribute('aria-disabled',String(!gain))
  }
  return remind?gain:0
 }
 let rallyUntil=0;
 function lakeOpener(v){
  return m.id===3&&!m.duel&&s.active===2&&v.general.skin===2&&v.time<3&&v.wave<=1&&
   !b.report.issued&&v.won===null&&b.units.some(u=>u.ally&&u!==v.general&&u.hp>0)
 }
 const enemyTypes={bandit:'刀兵',guard:'盾兵',archer:'弓手',wolf:'野狼'};
 function standingOrder(v){
  if(v.order==='focus'){
   if(!b.focusCount())return '集火待命';
   const foe=b.focusTarget();
   return '集火'+(!foe?'待敌':foe.boss?'首领':foe.fixed?'城门':enemyTypes[foe.kind]||'近敌')
  }
  if(v.order==='hold')return v.cart?'守粮减伤':'固守减伤';
  if(v.order==='point')return '移师旗位';
  return v.order==='group'?'向我集结':''
 }
 function ordersHint(v,boss,count,formation,threat,guarded,exposed,returnArt,fire,saveBoth,alarm,restoreGuard,returnCover){
  const defending=v.cart&&v.order==='hold';
  if(saveBoth)return (navigator.maxTouchPoints?'回亲战 · 点'+W.arts[v.general.skin].verb:'Tab 回亲战 · Q ')+'破招避火';
  if(defending&&(returnArt||returnCover))return (navigator.maxTouchPoints?'回亲战 · 点'+W.arts[v.general.skin].verb:'Tab 回亲战 · Q ')+(returnCover?'截箭':'破招');
  if(boss?.cast&&count>=3)return count+' 人近身 · '+(navigator.maxTouchPoints?'点集火破招':'按 G 集火破招');
  if(guarded)return formation?.danger&&!defending?'旗位遇险 · 点地移师':'截箭只护车 · 留意红圈';
  if(defending&&boss?.cast)return '近身 '+count+'/3 · 还差 '+(3-count)+' 人';
  if(restoreGuard)return '已破招 · 点守粮减伤';
  if(formation?.danger&&!defending)return '旗位遇险 · 点地移师';
  const failed=receipt.endsWith('未破招')&&boss?.cast;
  if(returnArt)return (failed?'未破招':'近身 '+count+'/3')+' · 回亲战'+(navigator.maxTouchPoints?'点'+W.arts[v.general.skin].verb:'按 Q');
  if(fire&&!formation)return (failed?'未破招':'主将遇险')+' · 点圈外移师';
  if(failed&&exposed)return '未破招 · 点圈外移师';
  if(formation?.path&&!boss?.cast)return (formation.path.length?'主将绕火':'主将等火落')+' · '+(exposed?exposed+' 人遇险':formation.ready+'/'+formation.total+' 到位');
  if(exposed)return formation?'撤离中 · 仍有 '+exposed+' 人遇险':exposed+' 人遇险 · 点圈外移师';
  if(threat)return '点守粮 · 粮车减伤两成';
  if(boss?.cast)return '近身 '+count+'/3 · 还差 '+(3-count)+' 人';
  if(alarm&&!defending)return alarm.count+' 人攻车 · 点守粮减伤';
  if(boss?.broken>0&&!v.rate)return '暂停布阵 · 选速度继续';
  if(v.general.refuse>0)return '抗命中 · 点亲战接管';
  if(alarm&&defending&&v.rate<=.1)return '已守粮 · 可回亲战';
  if(formation){
   if(v.order==='point'&&rallyUntil>v.time&&!b.zones.length)return formation.ready+'/'+formation.total+' 到位 · 可出击';
   if(formation.escort&&!formation.total)return '守粮 · 仅余武将';
   const name=v.order==='point'?'移师':formation.escort?'守粮':'固守';
   return name+' · '+formation.ready+'/'+formation.total+' 到位'
  }
  if(v.order==='focus'){
   if(!b.focusTarget())return '集火 · 等待接敌';
   if(!b.focusCount(false))return '集火 · 回亲战后待命';
   return standingOrder(v)+(v.cart?' · 留守 '+b.escortCount()+' 人':' · 回亲战仍有效')
  }
  if(v.order==='group')return '向'+v.general.name+'集结';
  if(lakeOpener(v))return (navigator.maxTouchPoints?'点集火':'按 G 集火')+' · 回亲战仍有效';
  return !v.rate?'暂停布阵　可拖旗':navigator.maxTouchPoints?'点地移师　按住拖旗':'拖旗移师　空格暂停'
 }
 // Update the label in place. The original button sets the hit area at all times.
 function artHUD(g,preview,now,counterVerb,queued){
  const a=W.arts[g.skin];
  const bufferable=!queued&&b.canQueueArt();
  artKey.classList.toggle('bufferable',bufferable);
  artKey.classList.toggle('queued',queued);
  if(!preview||preview.count&&!artNote?.retained||artNote?.hero!==g||now>=artNote.until)artNote=null;
  let note='',state='';
  if(preview){
   const {count,ward,cover,counter,cart,present}=preview;
   if(counter){note=counterVerb;state='counter'}
   else if(preview.lostAim){note='目标已退';state='held'}
   else if(cover){note='截箭';state='cover'}
   else if(artNote?.retained){note='已保留';state='held'}
   else if(count&&receipt===keptArrow&&now<cueUntil&&b.zones.some(z=>!z.src)){note='已保留';state='hit'}
   else if(ward){note=m.duel?'护自身':cart?'护车+'+ward:'护'+ward+'人';state='ward'}
   else if(count){note=count+'个目标';state='hit'}
   else{note=present?'再靠近':'待接敌';state=artNote?'held':'far'}
  }
  if(artKey.dataset.range!==state)artKey.dataset.range=state;
  write(reach,note);
  const cool=queued?' · 待'+a.verb:bufferable?' · 还剩 0.1 秒，可提前按绝技':g.cd>0?' · 冷却中':'';
  const label='Q 绝技 · '+a.name+(note?' · '+(state==='ward'&&preview.cart?'保护粮车及'+preview.ward+'人':note):cool);
  if(artKey.getAttribute('aria-label')!==label)artKey.setAttribute('aria-label',label)
 }
 // Read the current controls every frame. Releasing an input must never
 // restart an attack, and a deliberate move or enemy lock takes precedence.
 function followHint(v,boss,touch){
  const pressing=b.keys.has('KeyJ')||b.keys.has('mouse');
  const target=v.manual?.target;
  if(b.waiting()||v.general.rolling>0||b.player.stick||movement.some(k=>b.keys.has(k))||v.manual&&!target)return '';
  if(!pressing&&!target)return touch?(followSlow?'慢放 · ':'')+'长按普攻追击':'按住 J 追击';
  if(target&&target!==boss)return '点首领切换目标';
  if(boss.followHits)return '追击 '+boss.followHits+' 次 · '+Math.max(1,Math.round(boss.followDamage))+' 伤害';
  if(b.bolts.some(a=>a.src===v.general&&a.target===boss&&a.follow&&a.follow===b.report.breaks))return '追击首领 · 箭已离弦';
  if(!target&&b.player.pursuit&&b.player.pursuit!==boss)return '点首领锁定';
  return target?'已锁定首领':'追击首领中'
 }
 // Show only a next step that works right now. During the second wave
 // keep the basic-attack lesson available, but save Q for the first axe.
 function firstSteps(v,foes,preview,touch){
  const g=v.general;
  const heldAttack=b.keys.has('KeyJ')||b.keys.has('mouse');
  if(v.command||heldAttack||v.manual?.target?.hp>0)resumeAfterSweep=false;
  if(v.command||v.won!==null||v.wave>=m.waves||g.skin!==0||g.hp<=0||g.dash>0||g.rolling>0||b.waiting())return;
  const hold=touch?'长按普攻':'按住 J';
  if(sweepHits){
   if(v.time<sweepUntil)return {text:'横扫命中 '+sweepHits+' 只狼',done:true};
   if(resumeAfterSweep&&foes&&!directing(v))return {text:hold+' · 继续追击',key:hit};
   return
  }
  if(!foes&&v.wave)return;
  if(v.wave===1&&preview?.count>=2){
   return {text:(touch?'点横扫':'按 Q 横扫')+' · 可击中 '+preview.count+' 只狼',key:artKey}
  }
  const landed=b.report.performance[g.skin].damage>0;
  if(landed&&v.wave>1)return;
  if(b.player.stick||movement.some(k=>b.keys.has(k))){
   if(heldAttack)return {text:touch?'走位中 · 松开摇杆继续追击':'走位中 · 松开方向键继续追击'};
   return {text:touch?'走位中 · 另一指长按普攻':'走位中 · 按住 J 同时攻击',key:hit}
  }
  if(v.manual?.target?.hp>0)return {text:touch?'已锁定 · 拖动取消锁定':'已锁定 · 移动取消锁定'};
  if(v.manual)return;
  if(heldAttack){
   if(!foes)return {text:'已按住 · 待敌靠近'};
   if(!landed)return {text:'追击中 · 保持按住'};
   if(foes>1&&preview)return {text:'命中 · 等两只狼进入金圈'};
   return
  }
  return {text:!landed&&triedAttack?(foes?'还没打中':'未接敌')+' · '+(touch?'长按普攻追击':'按住 J 追击'):hold+' · 自动追击',key:hit}
 }
 let heroFill=-1,bossFill=-1;
 function hud(now,preview){
  if(queuedBeat&&now>cueUntil)alert(queuedBeat);
  const v=b.view,g=v.general;
  const finished=v.won!==null;
  stage.classList.toggle('settled',finished);
  if(prev!==g.skin){
   prev=g.skin;$('#currentpic').innerHTML=face(prev);$('#bname').innerHTML=esc(g.name)+'<span>  ·  '+g.st.lv+' 级</span>';
   const a=W.arts[prev];artLabel.textContent=a.verb;reach.dataset.verb=a.verb;
   skill[2].dataset.verb=a.verb;
   artKey.title=a.name+' · '+artDescription(prev)+' 冷却 '+displayCD(g.st.cd)+' 秒'
  }
  const friends=b.units.filter(u=>u.ally&&u.hp>0&&!u.fixed).length;
  const taking=relay&&relay.hero===g&&v.won===null;
  combatant.classList.toggle('relay',!!taking);
  combatant.classList.toggle('relay-slow',!!taking&&relay.slow>0);
  if(taking&&relay.slow>0)combatant.style.setProperty('--reaction',String(relay.slow/relayWindow));
  write($('#bname').lastChild,taking?' · 接管':'  ·  '+g.st.lv+' 级');
  const breaks=b.report.breaks;
  const health=100*g.hp/g.max;
  if(heroFill!==health){heroFill=health;hp.style.width=health+'%'}
  write(info,Math.ceil(g.hp)+' / '+Math.ceil(g.max)+(m.duel?'　破招 '+breaks+(breaks>=2?' ✓':'/2'):taking&&relay.slow>0?'　 慢放':'　　我军 '+friends));
  const boss=b.units.find(u=>u.boss&&u.hp>0);
  const foes=b.units.filter(u=>!u.ally&&!u.fixed&&u.hp>0).length;
  if(v.command){
   const seconds=Math.floor(v.time);
   write(allies,'我军 '+friends);write(enemies,'敌军 '+foes);
   write(battleTime,String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0'))
  }
  const raid=v.cart?b.cartAlert():null;
  const alarm=raid&&(raid.urgent||raid.cleanup)?raid:null;
  const clearing=v.cart&&b.report.metBoss&&!boss&&foes>0&&v.won===null;
  const progress=b.objective?.hp>0?b.objective.name+' '+Math.ceil(b.objective.hp/b.objective.max*100)+'%':foes?'余敌 '+foes:v.wave===m.waves?'战斗结束':v.wave?'重整阵脚':'迎敌准备';
  const next=boss?.cast?b.zones.filter(z=>z.src===boss).reduce((a,z)=>!a||z.ttl<a.ttl?z:a,null):null;
  const nextHit=Math.ceil((next?.ttl||0)*10)/10;
  // Keep both parts of a volley identifiable through orders, slow motion and pauses.
  const opening=v.won===null&&boss?.broken>0;
  const remaining=opening?(Math.max(1,Math.ceil(boss.broken*10-1e-8))/10).toFixed(1):'';
  bossBar.classList.toggle('broken',opening);
  if(opening){
   aim.style.setProperty('--opening',String(boss.broken/Battle.openingTime));
   if(receipt.startsWith('指挥 · 集火打断')||receipt.endsWith('未破招'))cueUntil=0
  }
  aim.classList.toggle('cart-alarm',!!alarm&&!boss?.cast&&!opening);
  const cut=next?.cut;
  const recovering=m.id===5&&v.won===null&&boss?.hold>0&&!boss.cast&&!opening;
  const resting=m.id===6&&boss?.lampRest&&boss.hold>0&&!boss.cast&&!opening&&!finished;
  const lamp=next?.lantern&&!finished&&!v.command?next:null;
  const lampDist=lamp?Battle.distanceToAxis(lamp,g):0;
  const burning=lamp&&Battle.contains(lamp,g);
  const side=lamp?(burning?'身在火环':lampDist<lamp.inner?'阵心安全':'阵外安全'):'';
  const options=b.breakOptions(boss);
  const {count,near,counter,other,canFocus,returnArt,returnCover}=options;
  const {fire,first:fireFirst,loss,rescue:saveBoth,repeatFocus}=b.fireOrder(boss,options);
  const shock=next?.tide==='shock';
  const tideCount=pool&&next?.tide?b.tideRisk():0;
  const tideName=shock?'震地':'外浪';
  const tide=next?.tide&&!finished&&!v.command?(shock?b.zones.find(z=>z.first===next):next):null;
  const distance=tide?Battle.distanceToAxis(tide,g):0;
  const far=tide&&distance>=tide.r;
  const middle=tide&&Battle.contains(tide,g);
  const inward=tide&&distance<(tide.inner+tide.r)/2;
  const footing=tide?(fire&&(fireFirst||!Battle.contains(next,g))?'避开妖火':far?'留在圈外':shock?(middle?'等震地':'先出内圈'):
   middle?(inward?'回到内圈':'退到圈外'):'留在内圈'):'';
  // Keep the named target at rest. Give a pursuing or returning
  // player the next step above the crowd and the two separate clocks.
  const returning=tide&&b.player.tide===tide&&b.waiting();
  const steerTide=tide&&(returning||b.player.pursuit||v.manual||b.player.stick||movement.some(k=>b.keys.has(k)));
  const tideOrder=pool&&boss?.cast&&!v.command&&(repeatFocus?'集火救兵':
   now<cueUntil&&receipt.endsWith('未破招')?'集火未破招':'');
  write(heading,tideOrder|| (steerTide?footing:(resting?'收灯 '+tenths(boss.hold)+'秒':side||(recovering?'山君收势 '+tenths(boss.hold)+'秒':opening?'破招 '+remaining+'秒 增伤50%':boss?.cast?boss.name+(v.cart||cut?' · '+boss.cast:''):
    alarm?alarm.count+' 人攻车':clearing?'护住粮车':m.duel?m.boss:m.name))));
  if(next){
   if(receipt==='首领现身 · '+boss.name)cueUntil=0;
   aim.style.setProperty('--windup',String(Math.max(0,next.ttl/next.max)))
  }
  if(!lessonDone&&boss?.turn){
   lessonDone=!!(boss.turn!==1||!boss.cast||v.command||g.rolling>0||v.won!==null);
   teaching=!lessonDone
  }
  const lance=boss?.cast&&m.id===2&&!m.duel?b.lanceRisk():0;
  if(lanceLesson&&boss?.turn){
   lanceLesson=false;
   teaching=boss.turn===1&&lance>=3&&!v.command&&g.rolling<=0
  }
  const phase=next?.salvo?' '+next.salvo+'/3':m.id===7&&next?(next.inner?' 外环':' 震地'):'';
  const attack=cut?(cut==='fan'?'扇形三刀':cut==='outer'?'外环 1/2':'内圈 2/2'):
   v.cart?(next?.wagon?'第二箭':'第一箭'):(boss?.cast||'')+phase;
  const exposed=v.won===null?b.fireRisk():0;
  const status=boss?.cast?(teaching?'慢放 · ':'')+attack+'　'+Math.max(.1,nextHit).toFixed(1)+' 秒':boss?boss.name+'　'+Math.ceil(boss.hp/boss.max*100)+'%':'';
  const lostStar=m.duel&&sprintLoss(m,b.report,v.time);
  const fastDuel=m.duel&&!lostStar&&v.meds>0;
  if(m.duel){
   const left=Math.max(0,m.limit-v.time);
   write(clock,tenths(left));clock.classList.toggle('urgent',left<10);
   write(goal,boss?boss.cast||opening?status:'气血 '+Math.ceil(boss.hp/boss.max*100)+'%':v.won===null?'迎敌准备':'挑战结束');
   write(tracker,(breaks?'已破甲':'护甲 55%')+'　'+(lostStar||'无药疾战 '+sprintLeft(m.par-v.time)+' 秒'));
   tracker.classList.toggle('shattered',breaks>0);
   tracker.classList.toggle('missed',!!lostStar&&v.won===null)
  }else write(goal,boss?status+(v.cart?' · '+progress:''):clearing?'余敌 '+foes+' · '+progress:
    v.cart&&v.won===false&&b.objective.hp<=0?'粮车失守':'第 '+Math.max(v.wave,1)+' / '+m.waves+' 波　'+progress);
  const gauge=boss||((v.gate||clearing)&&b.objective.hp>0?b.objective:null);
  if(bossBar.hidden!==!gauge)bossBar.hidden=!gauge;
  if(gauge){
   const fill=100*gauge.hp/gauge.max;
   if(bossFill!==fill){bossFill=fill;bossBar.firstChild.style.width=fill+'%'}
  }
  if(prevMode!==v.command){
   prevMode=v.command;$('.speed').hidden=orders.hidden=!v.command;wheel.hidden=$('.bhelp').hidden=v.command;
   if(drumKey){
    // Move the same control, keeping its pointer handler and both timers.
    drumKey.classList.toggle('skill',!v.command);
    if(v.command)orders.append(drumKey);
    else wheel.insertBefore(drumKey,wheel.lastElementChild)
   }
   if(modeKey)modeKey.firstChild.textContent=navigator.maxTouchPoints?(v.command?'返回亲战':'战场指挥'):(v.command?'亲战':'指挥')+'　Tab';
   stage.classList.toggle('strategic',v.command);
   // A portrait overview changes only the canvas, never the held buttons.
   render.resize();bounds=null
  }
  if(receipt===keptArrow&&(counter||!boss?.cast||g.kind!=='bow')){receipt='';cueUntil=0}
  const lethal=loss>0&&loss>=g.hp;
  const estimate=loss?(m.id===3?'火雨':'妖火')+'最多造成 '+loss+' 点伤害'+(lethal?'，主将可能退阵':''):'';
  if(hp.title!==estimate){
   hp.title=estimate;
   hp.classList.toggle('at-risk',!!loss);
   combatant.classList.toggle('fatal-fire',lethal)
  }
  if(loss){
   const width=Math.min(100,100*loss/g.hp).toFixed(2)+'%';
   if(hp.style.getPropertyValue('--risk')!==width)hp.style.setProperty('--risk',width)
  }
  const breakFirst=!!fire&&!fireFirst&&!v.command;
  const offerFocus=canFocus&&!fireFirst;
  const touch=navigator.maxTouchPoints>0;
  team.forEach(el=>{
   const i=Number(el.dataset.a.slice(-1))-1,unit=b.party[i];
   const pct=Math.ceil(100*unit.hp/unit.max),cool=Math.ceil(unit.cd),refuse=pct?Math.ceil(unit.refuse):0;
   el.classList.toggle('active',g===unit);
   el.classList.toggle('available',!!pct&&cool===0);
   el.classList.toggle('break-ready',unit===other&&!fire);
   if(el.dataset.hp!==String(pct)||el.dataset.cool!==String(cool)||el.dataset.refuse!==String(refuse)){
    el.dataset.refuse=refuse;el.classList.toggle('refusing',!!refuse);
    write(el.querySelector('.defiance'),refuse?'抗命'+refuse:'');
    write(el.querySelector('.squad-art'),pct&&cool?cool+'秒':'');
    el.disabled=!pct;el.dataset.hp=pct;el.dataset.cool=cool;
    el.style.setProperty('--life',pct+'%');el.classList.toggle('wounded',pct<=32);
    el.title=unit.name+'　'+(pct?pct+'% · '+W.arts[i].name+(cool?' '+cool+' 秒':' 就绪')+(refuse?' · 抗命剩余 '+refuse+' 秒，切回亲战可接管':''):'已退阵');
    el.setAttribute('aria-label','接管'+el.title)
   }
  });
  if(v.command)opts.forEach(el=>{el.classList.toggle('selected',[v.order,'speed'+v.rate].includes(el.dataset.a))});
  else [g.dodge,g.cd].forEach((cd,i)=>write(skill[i+1],cd>0?tenths(Math.max(.1,cd)):''));
  const bufferable=b.canQueueRoll()&&!v.rollQueued;
  rollKey.classList.toggle('bufferable',bufferable);
  rollKey.classList.toggle('queued',v.rollQueued);
  const rollState=v.rollQueued?'已接收，冷却结束时闪避一次':bufferable?'还剩 0.1 秒，可提前按闪避':
   g.dodge>0?'冷却中，剩余 '+skill[1].textContent+' 秒':g.dash>0?'移动中':'已就绪';
  if(rollKey.getAttribute('aria-description')!==rollState)rollKey.setAttribute('aria-description',rollState);
  let wounded=0,hurtSoldiers=0,criticalSoldier=false;
  if(drumKey){
   const active=v.war>0,seconds=Math.ceil(active?v.war:v.drum);
   if(!seconds&&!finished)for(const u of b.units)if(Battle.canHeal(u)){
    wounded++;
    if(!u.hero){
     hurtSoldiers++;
     if(u.hp<=u.max*.5)criticalSoldier=true
    }
   }
   const label=seconds?(active?'振奋':'冷却')+'\n'+seconds+'秒':wounded?'击鼓\n治'+wounded+'人':'';
   if(drumText.textContent!==label||!drumKey.hasAttribute('aria-disabled')){
    write(drumText,label);
    drumKey.classList.toggle('rallying',active);
    drumKey.classList.toggle('can-heal',wounded>0);
    drumKey.setAttribute('aria-disabled',String(v.drum>0));
    drumKey.setAttribute('aria-label','E 击鼓 · '+(seconds?label.replace('\n','剩余'):(wounded?'可治疗 '+wounded+' 人 · ':'')+drumHelp))
   }
   if(active){
    const pct=Math.ceil(v.war*100/7)+'%';
    if(drumKey.style.getPropertyValue('--remaining')!==pct)drumKey.style.setProperty('--remaining',pct)
   }
  }
  const dose=medicineHUD(v,g,now,fastDuel);
  const counterVerb=m.duel&&!b.report.breaks?'破甲':'破招';
  trackShot(v,boss,preview,now,counter&&!fireFirst);
  artHUD(g,preview,now,counterVerb,v.artQueued);
  const inDanger=!finished&&(!!fire||b.threatened(g,true));
  const inside=cut==='outer'&&b.zones.some(z=>z.cut==='inner'&&Battle.contains(z,g));
  const formation=v.command?b.formation():null;
  const threat=b.cartThreat(),guarded=b.cartGuarded(),cover=!!preview?.cover;
  const defending=v.cart&&v.order==='hold';
  const risk=!!formation?.danger&&!defending&&(!boss?.cast||!near);
  bossBar.classList.toggle('charging',!!boss?.cast);
  const holdingBack=!v.command&&!inDanger&&b.waiting()&&(b.keys.has('KeyJ')||b.keys.has('mouse'));
  const needsMed=g.hp/g.max<.32&&v.meds&&!fastDuel;
  const warnCart=!!alarm&&!v.command&&!boss?.cast&&!inDanger&&!needsMed&&!holdingBack;
  const relief=clearing?b.reliefTarget(raid):null;
  const helpCart=warnCart&&relief&&v.manual?.target!==relief&&!b.player.stick&&!movement.some(k=>b.keys.has(k));
  const offerHold=warnCart&&!defending&&!helpCart;
  const blockReady=!v.command&&!counter&&cover&&(!other||inDanger);
  const rally=exposed>0&&!v.command&&!inDanger&&!counter&&!other&&!canFocus&&!boss?.cast&&!(g.hp/g.max<.32&&v.meds);
  const backToArt=returnArt&&!fireFirst;
  const keepGuard=defending&&backToArt;
  const restoreGuard=v.command&&v.cart&&v.order==='focus'&&opening;
  const moving=(exposed>0||!!fire)&&v.command&&!risk&&!near&&!backToArt;
  if(v.order!=='point')rallyUntil=0;
  else if(b.zones.some(z=>!z.src))rallyUntil=v.time+2.5;
  if(modeKey){
   modeKey.classList.toggle('rally-call',offerFocus||offerHold||rally||saveBoth||keepGuard||returnCover||!!(v.command&&alarm&&defending&&v.rate<=.1&&!boss?.cast));
   // Keep the regular label in the layout so the button never moves under a finger.
   const callout=repeatFocus?(pool?(touch?'战场指挥\n集结中':'指挥 Tab\n集结中'):touch?'战场指挥\n可点集火':'指挥 Tab\nG 可破招'):
    offerFocus?(touch?'战场指挥\n再点集火':'指挥 Tab\n再按 G 破招'):
    offerHold?(touch?'战场指挥\n再点守粮':'指挥 Tab\n再点守粮'):'';
   const active=!v.command&&!finished&&!callout&&standingOrder(v);
   const call=finished?'':callout||(active?(touch?'战场指挥':'指挥 Tab')+'\n'+active:'');
   modeKey.classList.toggle('standing',!!active);
   if(modeKey.lastChild.hidden!==!call)modeKey.lastChild.hidden=!call;
   write(modeKey.lastChild,call)
  }
  const protectedCart=guarded&&!counter&&!other&&!inDanger&&!near;
  const saveLine=!!lance&&!v.command&&(canFocus||!!other);
  const waitAxe=holdingBack&&touch&&m.id===0&&!m.duel&&boss?.cast;
  // Stay on the chosen dodge route. As the tiger crosses Q range the
  // button remains live, without alternating between Q and focus orders.
  const waitTiger=holdingBack&&next?.jump&&!needsMed;
  const waitHint=waitTiger||holdingBack&&!counter&&!other&&(!canFocus||waitAxe);
  const waitText=waitTiger?'等山君落地 · 再追击':waitAxe?'落斧后追击 · 再点普攻可提前':'暂缓追击 · 仍可走位';
  const medHelp=touch?'气血告急 · 点药键':'气血告急 · R 服药';
  const waitMed=waitHint&&needsMed&&!blockReady;
  hint.classList.toggle('roll-wait',!!waitHint&&!blockReady&&!protectedCart&&!rally);
  hint.classList.toggle('escaped',!risk&&!rally&&(formation?.path&&!moving&&!boss?.cast||waitHint&&!waitMed||blockReady||protectedCart||restoreGuard||returnCover));
  const rollReady=g.dodge<=0&&g.dash<=0;
  // A short roll can clear the outer blade but land directly in the
  // delayed cut. Only light the button for a reachable, safe landing.
  const walkIn=cut==='outer'&&inDanger&&!v.command&&(!rollReady||!b.escapeGuide());
  // Label the same landing the arrow and Space use. A direction held
  // into the fire, a blocked exit or an unavailable roll gets no promise.
  const landing=(burning||(tide||defending)&&inDanger)&&rollReady&&b.escapeGuide();
  const flank=!!landing?.counterStep&&!other&&!canFocus&&!blockReady&&!taking;
  const exitName=convoy?(flank?'近身':''):!landing?'':lamp?(Battle.distanceToAxis(lamp,landing)<lamp.inner?'入阵':'出阵'):
   Battle.distanceToAxis(tide,landing)>=tide.r?'出圈':shock?(middle?'移位':'出圈'):'入圈';
  const leadTide=tide&&exitName&&!m.duel&&!far&&v.order!=='point'&&v.order!=='hold'&&
   b.units.some(u=>u.ally&&!u.hero&&!u.fixed&&u.hp>0);
  const rollNote=leadTide?'闪避':exitName;
  if((convoy||m.id===6||m.id===7)&&leadNote.textContent!==rollNote){
   rollKey.dataset.range=exitName?'ward':'';
   leadNote.dataset.verb=leadTide?'带队':'闪避';
   write(leadNote,rollNote);
   rollKey.setAttribute('aria-label',leadTide?'带队闪避，士兵散开避浪':'闪避'+exitName)
  }
  const warnEvade=!v.command&&!saveLine&&!breakFirst&&!walkIn&&inDanger&&(!counter||fireFirst)&&(!(lamp||tide)||!!landing);
  // Keep the focus shortcut and the personal counter in their usual
  // places. The secondary option uses the existing roll button.
  const leadRoll=!!lance&&!counter&&b.canLeadRoll();
  if(m.id===4){
   const label=inside?'闪避，等外环落下再出圈':walkIn?'闪避，先走出外环':cut==='inner'&&inDanger?'闪避，离开内圈':'闪避';
   if(rollKey.getAttribute('aria-label')!==label)rollKey.setAttribute('aria-label',label)
  }
  if(m.id===2&&!m.duel){
   const label=leadRoll?'带队闪避，士兵提前散开':'闪避';
   if(rollKey.getAttribute('aria-label')!==label){
    rollKey.dataset.range=leadRoll?'ward':'';
    write(leadNote,leadRoll?'闪避':'');
    rollKey.setAttribute('aria-label',label)
   }
  }
  const holdNow=restoreGuard||!!alarm&&v.command&&!defending&&!boss?.cast;
  if(holdNow&&receipt==='指挥 · 点击地面调兵')cueUntil=0;
  hint.classList.toggle('danger',risk||rally||moving||waitMed||warnEvade&&!blockReady||holdNow&&!restoreGuard||offerHold&&!clearing);
  hint.classList.toggle('opening',!waitHint&&!risk&&!moving&&!rally&&!!(keepGuard||v.command&&near||saveLine||breakFirst||!fire&&(counter||other&&!inDanger||!inDanger&&canFocus)));
  skill[1].parentElement.classList.toggle('evade',warnEvade&&rollReady);
  artKey.classList.toggle('pulse',!!counter&&!fireFirst);
  artKey.classList.toggle('intercept',blockReady);
  holdKey.classList.toggle('intercept',holdNow||v.command&&!!threat&&!defending&&!near&&!risk);
  focusKey.classList.toggle('pulse',!!near&&!saveBoth&&!keepGuard);
  if(v.command&&v.cart){
   const n=b.escortCount();
   write(focusKey.lastChild,defending?'撤守粮':n?'留'+n+'人':'无留守');
   focusKey.classList.toggle('drops-guard',defending);
   const effect='集火，'+(defending?'撤销守粮减伤，':'')+'留守 '+n+' 人'+(boss?.cast?'，近身 '+count+'/3':'');
   if(focusKey.getAttribute('aria-label')!==effect){
    focusKey.setAttribute('aria-label',effect);
    focusKey.title=effect+' · G'
   }
  }
  // The top clock belongs to the boss. Keep the separate fire clock in
  // view during orders and pause, including after a successful focus.
  const rain=fire||(exposed?b.zones.find(z=>!z.src):null);
  const rainTime=rain?(m.id===3?'火雨':'妖火')+' '+(Math.ceil(rain.ttl*10)/10).toFixed(1)+' 秒':'';
  const rainAlert=rainTime&&(v.command||boss?.cast)&&v.won===null?
   rainTime+' · '+(lethal?'主将恐退阵'+(exposed?' · '+exposed+' 兵遇险':''):
    (fire?'主将':'')+(fire&&exposed?'和 ':'')+(exposed?exposed+' 名士兵':'')+'遇险'):'';
  const evade=!rollReady?'移出红区':touch?'点闪避':'空格闪避';
  const dangerText=fireFirst&&!v.command?(rainAlert?'':rainTime+(lethal?' · 恐退阵':'')+' · ')+evade+
   (rainAlert&&(counter||canFocus)?' · 再破招':''):'';
  const focusHelp=canFocus?(touch?'指挥 → 集火破招':'Tab → G 集火破招'):'';
  const guardText=blockReady?(touch?'点'+W.arts[g.skin].verb+'截箭':'按 Q 截箭')+(inDanger?' · '+evade:' · 保护粮车'):
   guarded&&!counter&&!other&&!canFocus?(inDanger?'截箭只护车 · '+evade:'粮车有盾 · 留意红圈'):'';
  const cartHelp=threat?(defending?'守粮中 · 粮车减伤两成':touch?'点指挥 · 守粮减伤':'Tab 指挥 · 守粮减伤'):'';
  const fireHelp=rally?exposed+' 名士兵遇险 · '+(touch?'点指挥':'Tab 调兵'):'';
  const swapHelp=other?(touch?'换'+other.name+' · '+W.arts[other.skin].verb+'破招':'按 '+(other.skin+1)+' 换将 · Q 破招'):'';
  // Don't ask the player to chase through a fire zone or ignore a retreat.
  const advance=opening&&b.chaseBoss();
  // Only recommend the shortcut if it actually appeared and went unused.
  if(advance)b.report.distantOpening=true;
  else if(opening&&v.manual?.target===boss)b.report.distantOpening=false;
  const riposte=recovering&&b.canRiposte(boss)&&!v.command&&!needsMed&&!v.manual&&
   !b.player.stick&&!movement.some(k=>b.keys.has(k));
  const follow=riposte?(b.keys.has('KeyJ')||b.keys.has('mouse')?'已闪开 · 回身追击':touch?'已闪开 · 长按普攻反击':'已闪开 · 按住 J 反击'):
   opening&&!advance&&!v.command&&!inDanger&&!waitHint&&!guardText&&!fireHelp&&!needsMed&&!b.zones.length?
   followHint(v,boss,touch):'';
  // Releasing a tap is never a request for an automatic attack. Show where
  // to resume when the selected gate falls with defenders still in play.
  const idle=(!v.manual||v.manual.target?.hp===0)&&!b.keys.has('KeyJ')&&!b.keys.has('mouse');
  if(breachUntil){
   if(!idle||v.command||b.player.stick||movement.some(k=>b.keys.has(k))||boss?.turn||v.time>=breachUntil||v.won!==null)breachUntil=0;
   else if(!foes)breachUntil=v.time+3
  }
  const resumeAttack=!!breachUntil&&foes>0&&!needsMed&&!inDanger;
  if(resumeAttack&&receipt.startsWith('城门已破'))cueUntil=0;
  const prompt=!!follow&&idle||resumeAttack;
  hint.classList.toggle('follow',!!follow||resumeAttack);
  hit.classList.toggle('follow',prompt);
  const arrowCount=g.kind==='bow'&&!m.duel&&preview?.count>1;
  const counterText=counter?(touch?'点'+W.arts[g.skin].verb+counterVerb:'按 Q '+counterVerb)+
   (arrowCount?' · 可击中 '+preview.count+' 名敌人':''):'';
  const rescue=lance&&!v.command?counterText||focusHelp||swapHelp:'';
  let swordHelp='';
  if(cut&&!v.command&&!counter&&!v.artQueued&&!v.rollQueued&&v.won===null){
   const canWalkOut=walkIn&&Math.hypot(g.x-next.x,(g.y-next.y)*1.15)>(next.inner+next.r)/2;
   const exit=inside?'贴身等外斩 · 再出圈':
    walkIn?(canWalkOut?'向外走出红圈':'走进内圈 · 留闪避'):
    !inDanger?'':cut==='inner'?(rollReady?evade+'出圈':'走出内圈'):
    rollReady?evade+(cut==='fan'?' · 躲三刀':' · 出外环'):cut==='fan'?'走出刀路':'走出红圈';
   // The second strike leaves less than a second. Avoid suggesting a
   // two-step switch when a single roll would already clear the blade.
   swordHelp=(cut==='inner'&&inDanger&&rollReady?exit:'')||focusHelp||swapHelp||exit||(!needsMed&&!waitHint?
    (cut==='outer'?'原地等外斩落下':cut==='inner'?'留在圈外':'避开三道刀路'):'');
   if(inside&&exit===swordHelp)hint.classList.add('escaped')
  }
  let tideHelp='';
  if(tide&&!needsMed&&!v.artQueued&&!v.rollQueued&&!fire&&
     !(tideCount&&!inDanger&&(counter||canFocus||other))){
   const hold=touch?'长按普攻':'按住 J';
   if(returning){
    const held=b.keys.has('KeyJ')||b.keys.has('mouse');
    tideHelp=far||!middle&&!shock?'等外浪过去再追':
     (held?'连打中':hold)+(shock?' · 震后避浪':inward?' · 回内圈':' · 退到圈外')
   }else if(!counter){
    tideHelp=far?'留在大圈外':exitName?evade+(leadTide?' · 带兵散开':exitName):
     shock?(middle?'震后回内圈':'先走出红圈'):footing
   }
  }
  const closeLamp=resting&&!v.command&&!needsMed&&g.kind==='bow'&&
   Math.hypot(g.x-boss.x,(g.y-boss.y)*1.15)<=boss.range+5;
  let lampHelp=closeLamp?'拉开距离 · 当心反扑':'';
  if(lamp&&!counter&&!v.artQueued&&!v.rollQueued&&!g.dash&&!waitHint){
   if(burning){
    const steer=b.player.stick||movement.some(k=>b.keys.has(k));
    const walk=lampDist<(lamp.r+lamp.inner)/2?'向内走进青圈':'向外走出红环';
    lampHelp=exitName?evade+exitName:rollReady&&steer?'松开方向 · 查看落点':walk
   }else if(!needsMed&&!focusHelp&&!swapHelp){
    lampHelp=lampDist<lamp.inner?'留在青圈内':'留在大圈外'
   }
  }
  const cartAdvice=warnCart?(defending?'守粮中 · 车损减两成':touch?'粮车受袭 · 指挥 → 守粮':'粮车受袭 · Tab → 守粮'):'';
  const costTip=fastDuel&&dose?(g.hp/g.max<.32?'气血告急 · ':'')+(touch?'':'按 R ')+doseCost:'';
  const doseTip=costTip||(!m.duel&&dose?(touch?'点药键':'R 服药')+' · 回复 '+dose+' 气血':'');
  const step=firstFight&&firstSteps(v,foes,preview,touch);
  // Only suggest the drum as the gate defender reaches our line. Never
  // displace a dodge, counter, medicine cue or an input already accepted.
  const meetBoss=wounded>=2&&v.gate&&boss?.turn===0&&!boss.cast&&v.won===null&&
   !v.command&&!v.artQueued&&!v.rollQueued&&
   b.units.some(u=>u.ally&&u.hp>0&&!u.fixed&&Math.hypot(u.x-boss.x,u.y-boss.y)<=boss.range+boss.speed);
  // Soldiers trigger the call. The actual heal includes wounded officers too.
  const rescueBeat=m.id===3&&!m.duel&&(hurtSoldiers>=2||criticalSoldier)&&foes>0&&
   !v.command&&!boss?.cast&&!opening&&!inDanger&&!exposed&&!taking&&!g.rolling&&!g.dash&&
   !v.artQueued&&!v.rollQueued&&!dose;
  // Only the officer actually hit gets the recovery cue. Keep both arrow
  // warnings intact. If the player has spent the drum, show the next draw.
  const regroup=defending&&boss?.turn>0&&g.volleyHit===boss.turn&&!boss.cast&&!opening&&
   !finished&&!v.command&&!taking&&!inDanger&&!dose&&!g.rolling&&!g.dash&&!v.artQueued&&!v.rollQueued;
  const heal=regroup&&b.drumGain();
  const drawIn=regroup&&Math.max(boss.special,boss.hold);
  const prepare=drawIn>0&&g.cd<=drawIn?'距拉弓 '+tenths(drawIn)+'\u00a0秒 · 留'+(touch?W.arts[g.skin].verb:' Q'):'';
  const beatHint=heal?(touch?'点「击鼓」':'按 E 击鼓')+' · 主将 +'+heal:
   meetBoss||rescueBeat?(touch?'点「击鼓」':'按 E 击鼓')+
   (rescueBeat?' · 可治 '+wounded+' 人':preview?' · 留绝技破招':' · 迎战守将'):'';
  const brace=defending&&!finished&&!v.command&&(v.wave===2&&v.next>0||boss?.turn===0&&!boss.cast)&&
   !v.artQueued&&!v.rollQueued&&!guarded&&g.cd<=0;
  const basicHint=touch&&!firstFight&&v.time<7&&!v.cart?
   (held.has('mouse')?'连打中 · 另一指拖动走位':'拖动移动 · 长按普攻追击'):'';
  let advice=advance||helpCart?'':v.command?ordersHint(v,boss,count,formation,threat,guarded,exposed,backToArt,fire,saveBoth,alarm,restoreGuard,returnCover):dangerText||guardText||fireHelp||rescue||swordHelp||tideHelp||lampHelp||(waitHint?(waitMed?medHelp:waitText):follow?follow:counter?counterText+(m.id===0&&teaching&&inDanger&&rollReady?(touch?' 或点闪避':' 或空格闪避'):''):
    b.report.axe&&g.skin===0&&inDanger&&g.cd>nextHit&&!v.rollQueued?'横扫冷却 · '+evade:
    focusHelp?(inDanger&&!breakFirst?evade+' 或 ':'')+focusHelp:
    swapHelp?(inDanger?evade+' 或 ':'')+swapHelp:
    flank?(touch?'点闪避近身 · 再点'+W.arts[g.skin].verb:'空格近身 · 再按 Q'):
    inDanger?(!rollReady?'躲开红区':leadRoll?evade+' · 带兵散开':touch?'点闪避 · 拖动战场选方向':'空格闪避 · 可按方向键'):
    cartHelp?cartHelp:
    boss?.cast&&!v.cart&&g.cd<=0&&g.dash<=0?'靠近首领 · 绝技'+counterVerb:
    needsMed?medHelp:
    cartAdvice?cartAdvice:
    resumeAttack?(touch?'城门已破 · 长按普攻追击':'城门已破 · 按住 J 追击'):
    artNote?.retained?'目标有变 · 绝技保留':
    artNote?(preview.present?'再靠近些':'等待接敌')+' · 绝技未消耗':
    doseTip?doseTip:
    beatHint?beatHint:
    prepare?prepare:
    brace?'别追太远 · 留'+(touch?W.arts[g.skin].verb:' Q ')+'破招':
    boss?.turn===0&&preview&&!v.cart&&!m.duel?'先留绝技 · 等首领蓄力':
    g.ward>0?'护阵减伤三成 · '+Math.ceil(g.ward)+' 秒':
    step?step.text:
    v.war>0?'普攻 +35% · 承伤 −22%':
    lakeOpener(v)?(touch?'点战场指挥 · 可选集火':'Tab → G · 可下令集火'):
    m.duel&&!b.report.breaks&&v.won===null?(touch?'长按普攻 · 亮起时点'+W.arts[g.skin].verb+'破甲':'按住 J 追击 · 绝技亮起时按 Q 破甲'):
    basicHint);
  const supportShown=supportHUD(v,!finished&&!v.command&&(!advice||advice===basicHint)&&!advance&&!helpCart&&
   !repeatFocus&&!inDanger&&!taking&&!boss?.cast&&!alarm&&!needsMed&&(!v.cart||!b.raider()));
  if(supportShown)advice='';
  const coaching=step&&advice===step.text;
  if(firstFight){
   // A held attack can kill the second wolf before the player can reach Q.
   // Offer one short window, only when the matching prompt is visible.
   if(coaching&&step.key===artKey&&!b.player.stick&&!movement.some(k=>b.keys.has(k))){
    if(sweepSlow===null&&(b.player.pursuit||v.manual?.target))sweepSlow=1.2;
    if(sweepSlow)advice='慢放 · '+advice
   }else if(sweepSlow)sweepSlow=0;
   hint.classList.toggle('coach',!!coaching);
   hint.classList.toggle('confirmed',!!coaching&&!!step.done);
   hit.classList.toggle('coach',!!coaching&&step.key===hit);
   artKey.classList.toggle('coach',!!coaching&&step.key===artKey);
   if(b.keys.has('KeyJ')||b.keys.has('mouse')){
    write(hitLabel,!foes?'待敌':b.player.pursuit&&!b.report.performance[g.skin].damage?'追击':'连打')
   }
  }
  hint.classList.toggle('flag-tip',v.command&&advice.includes('拖旗'));
  write(hint,advice);
  if(quickKey){
   focusWave=pool&&repeatFocus?next:null;
   focusLeader=focusWave?g:null;
   if(hint.hidden!==!!repeatFocus)hint.hidden=!!repeatFocus;
   if(quickKey.hidden===!!repeatFocus)quickKey.hidden=!repeatFocus;
   if(repeatFocus){
    write(quickKey.querySelector('span'),count+' 人近身');
    if(pool){
     const label='集火破招，改集结为集火，'+count+' 人近身，'+tideName+'范围内有 '+tideCount+' 名士兵';
     if(quickKey.getAttribute('aria-label')!==label)quickKey.setAttribute('aria-label',label)
    }
   }
  }
  hint.classList.toggle('arrow-count',!!arrowCount&&!!counterText&&advice===counterText);
  drumKey?.classList.toggle('drum-call',!!beatHint&&advice===beatHint);
  hint.classList.toggle('drum-aid',!!(rescueBeat||heal)&&advice===beatHint);
  if(convoy){
   hint.classList.toggle('flank',flank&&warnEvade);
   hint.classList.toggle('next-draw',!!prepare&&advice===prepare)
  }
  const hitName=prompt||coaching&&step.key===hit?(touch?'普攻 · 长按追击':'普攻 · 按住 J 追击'):hitLabel.textContent;
  if(hit.getAttribute('aria-label')!==hitName)hit.setAttribute('aria-label',hitName);
  hint.classList.toggle('med-ready',!!doseTip&&!costTip&&hint.textContent===doseTip);
  hint.classList.toggle('star-cost',!!costTip&&hint.textContent===costTip);
  if(chase){
   const target=advance||relief||b.raider();
   const hide=supportShown||!target||v.manual?.target===target||!!hint.textContent||!!b.player.stick||movement.some(k=>b.keys.has(k));
   const role=advance?'boss':relief?'relief':'archer';
   if(!hide&&chase.dataset.role!==role){
    chase.dataset.role=role;
    chase.innerHTML=ic(advance?'sword':relief?'flag':'bow')+(advance?'追击首领':relief?'回援粮车':'追击弓手')+'<kbd>F</kbd>';
    chase.title=(advance?'靠近并锁定首领':relief?'追击正在攻击粮车的敌人':'追击瞄准粮车的弓手')+'，移动可取消'
   }
   if(chase.hidden!==hide)chase.hidden=hide
  }
  if(guardKey){
   const offer=!finished&&!v.command&&!supportShown&&!advance&&!helpCart&&!inDanger&&!taking&&
    !needsMed&&!hint.textContent&&!v.artQueued&&!v.rollQueued&&b.canEscort();
   if(guardKey.hidden===offer)guardKey.hidden=!offer
  }
  if(v.gate&&b.objective.hp>0&&b.units.every(u=>u.ally||u.fixed||u.hp===0)&&v.wave>0&&v.time-stalled>9){alert('城门未破 · 点击城门或命全军出击');stalled=v.time}
  if(finished){
   write(hint,'');hint.classList.remove('escaped','danger','opening');
   write(heading,m.duel?m.boss:m.name);
   write(goal,m.duel?'挑战结束':v.won?'战斗结束':v.cart&&b.objective.hp<=0?'粮车失守':'兵退重整');
   if(m.duel)write(tracker,v.won?'挑战成功':b.report.timeout?'时限已到':'挑战结束')
  }
  cue.classList.toggle('lance',!!lance);
  cue.classList.toggle('rain-alert',!!rainAlert);
  cue.classList.toggle('relief',!lance&&(receipt.startsWith('截断枪势')||receipt.endsWith('名士兵避开贯阵枪')));
  cue.classList.toggle('guard-ended',!!v.cart&&receipt.includes('已撤守粮'));
  if(chaseMark&&(v.manual?.target!==chaseMark||chaseMark.hp<=0||v.won!==null)){
   receipt='';cueUntil=0;chaseMark=null
  }
  // A rejected focus order only describes that cast, even on a long pause.
  const arrows=receipt==='断粮箭来袭';
  if(!boss?.cast&&(arrows||receipt.endsWith('未破招'))){receipt='';cueUntil=0}
  const warning=receipt.endsWith('未破招')&&v.command?'未破招 · '+lance+' 名士兵遇险':'枪路上有 '+lance+' 名士兵';
  // Keep explicit orders, refusal and takeover receipts readable. An
  // automatic warning can take the place of a generic camera-mode cue.
  const showVolley=now>cueUntil||arrows||receipt==='已替粮车截箭'||receipt.startsWith('亲战 · ');
  const volley=boss?.cast&&v.cart&&showVolley?b.volleyRisk():0;
  const arrowAlert=volley?(next?.wagon?'仍有 '+volley+' 名士兵遇险':'箭圈内有 '+volley+' 名士兵'):'';
  cue.classList.toggle('arrow-risk',!!volley);
  const endangered=cut&&v.won===null?b.units.filter(b.inCut).length:0;
  const bladeAlert=endangered?(cut==='fan'?'刀路':cut==='outer'?'外环':'内圈')+' · '+endangered+' 名士兵遇险':'';
  // Fire and the next impact may cover the same soldiers. Keep both
  // headcounts separate without dropping the fire clock or a lethal warning.
  const tideAlert=!tideCount?'':rainAlert?
   rainTime.replaceAll(' ','')+' '+(fire?(lethal?'主将恐退阵':'主将'):'')+
    (exposed?(fire?'+':'')+exposed+'兵':'')+' ｜ '+tideName+tideCount+'兵':
   tideName+' · '+tideCount+' 名士兵遇险';
  cue.classList.toggle('blade-risk',!!endangered||!!tideAlert&&!rainAlert);
  if(pool)cue.classList.toggle('tide-risk',!!tideAlert);
  const plan=arrows&&boss?.cast?(near?'指挥 · 先破招再守粮':'指挥 · 集火破招需三人近身'):receipt;
  const notice=tideAlert||rainAlert||arrowAlert||bladeAlert||(lance?warning:plan);
  cue.classList.toggle('order-receipt',notice===receipt&&/抗命|集火|军令|未破招|已撤守粮/.test(receipt));
  write(cue,notice);
  const hideNotice=!rainAlert&&!lance&&!volley&&!endangered&&!tideAlert&&now>cueUntil;
  if(cue.hidden!==hideNotice)cue.hidden=hideNotice;
  return loss
 }
 const advanceClock=combatClock(b);
 let last=performance.now(),frozen=null;
 b.resize=()=>{b.cancelRoll();b.cancelArt();releaseMove();releaseAttack();render.resize();bounds=null;frozen=null};
 function loop(t){
  if(match!==b)return;
  const dt=Math.min(.1,(t-last)*.001);last=t;
  if(modal){frame=requestAnimationFrame(loop);return}
  const v=b.view;
  if(teaching&&(v.command||v.general.rolling>0||!b.units.some(u=>u.boss&&u.cast))){
   teaching=false;lessonDone=true
  }
  if(followSlow&&(v.command||v.won!==null||!b.units.some(u=>u.broken>0&&u.hp>0)))followSlow=0;
  if(sweepSlow&&b.player.stick)sweepSlow=0;
  const slowed=teaching?dt:Math.min(sweepSlow||followSlow,dt);
  if(sweepSlow)sweepSlow=Math.max(0,sweepSlow-dt);
  followSlow=Math.max(0,followSlow-dt);
  const delta=Math.max(0,(dt-slowed*.5)*v.rate);
  if(relay&&(relay.hero!==v.general||t>=relay.until||v.won!==null)){relay=null;frozen=null}
  // A paused formation only needs a new frame after a command or an asset load.
  if(v.rate===0){
   if(frozen&&frozen.pos===b.player.pos&&frozen.order===v.order&&frozen.hero===v.general&&
      frozen.breaks===b.report.breaks&&frozen.time===cueUntil&&frozen.war===v.war&&frozen.ready===image.complete&&bounds&&(cue.classList.contains('lance')||cue.classList.contains('rain-alert')||cue.classList.contains('arrow-risk')||cue.classList.contains('blade-risk')||cue.hidden===(t>cueUntil))){
    frame=requestAnimationFrame(loop);return
   }
   frozen={breaks:b.report.breaks,pos:b.player.pos,order:v.order,hero:v.general,time:cueUntil,war:v.war,ready:image.complete}
  }else frozen=null;
  const slice=relay?Math.min(dt,relay.slow):0;
  if(slice)relay.slow=Math.max(0,relay.slow-slice);
  // Quarter speed replaces other slow motion instead of stacking with it.
  const elapsed=slice?delta*(1-slice/dt)+slice*.25:delta;
  // Use the general and health that were visible before this frame. A
  // single volley can retire more than one general before the next paint.
  const low=v.general.hp<=v.general.max*.5;
  advanceClock(elapsed,v.rate);
  if(match!==b)return;
  if(!m.duel&&v.general.hp<=0&&v.won===null){
   const after=b.view,next=after.general;
   if(after.won===null&&next!==v.general&&next.hp>0){
    const slow=!v.command&&next.hp<=next.max*.5;
    relay={hero:next,until:t+1650,slow:slow?relayWindow:0,
     protect:low&&!v.command&&next.hp>next.max*.75?performance.now()+300:0};
    bowShot=null;artNote=null;
    alert(v.general.name+'退阵 · '+next.name+'接管')
   }
  }
  const preview=b.artPreview();
  const loss=hud(t,preview);
  render.draw(elapsed,preview,panelBounds(),loss,Math.max(0,dt),bearing);
  // Keep the duel objective on the far side. A dead band around centre
  // prevents it bouncing back and forth as fighters trade places.
  if(m.duel&&(render.fighterX<560||render.fighterX>720)){
   const right=render.fighterX<560;
   if(tracker.classList.contains('far-side')!==right){
    tracker.classList.toggle('far-side',right);bounds=null
   }
  }
  frame=requestAnimationFrame(loop)
 }
 frame=requestAnimationFrame(loop)
}
function dismiss(){
 if(!modal)return;
 if(modal==='axe'){axeLesson.end();return}
 if(modal==='help'){closeGuide();return}
 if(modal==='result'&&over?.m.duel){map();arena();return}
 if(['decree','result','conflict'].includes(modal))return;
 if(modal==='load'){
  pending=null;
  if(pendingSource==='new')start(newDifficulty);
  else if(pendingSource==='repair'||backupFromHome){
   hide();
   if(backupFromHome)app.querySelector('[data-a="backup"]')?.focus({preventScroll:true})
  }else{
   settings();
   if(pendingSource==='backup')layer.querySelector('[data-a="backup"]')?.focus()
  }
  return
 }
 if(modal==='ending'){leaveEnding();return}
 if(modal==='ruling'){cancelRuling();return}
 if(modal==='gear'){returnFromGear();return}
 if(modal==='lesson'){returnFromLesson();return}
 if(modal==='heroes'&&drillState){
  drill();layer.querySelector('[data-a="inspect"]')?.focus({preventScroll:true});return
 }
 if(modal==='drill'){
  const {from,origin,top}=drillState;drillState=null;
  if(from==='heroes')heroes(origin);else camp();
  $('.paperbody').scrollTop=top;layer.querySelector('[data-a="drill"]')?.focus({preventScroll:true});return
 }
 if(match&&modal!=='pause'){pause();return}
 if(parentCamp&&['heroes','intel','hire'].includes(modal)){backToCamp();return}
 if(view==='report'&&returnToBattlePlan?.result&&['intel','camp','heroes'].includes(modal)){
  const from=returnToBattlePlan;returnToBattlePlan=null;
  showResult(from);return
 }
 if(view==='map'&&returnToBattlePlan&&['intel','camp','heroes'].includes(modal)){
  const from=returnToBattlePlan;returnToBattlePlan=null;mission(selected);
  setScout(from.scout,true);
  $('.paperbody').scrollTop=from.top;
  const origin=layer.querySelector('[data-a="'+from.action+'"]:not([hidden])');
  const target=origin||layer.querySelector('[data-a="lead:'+s.active+'"]');
  target?.focus({preventScroll:true});
  if(!origin)target?.scrollIntoView?.({block:'nearest'});
  return
 }
 if(view==='map'){
  // The portrait and the lower menu both open the lord. A pin and 出征
  // likewise share an action, so remember which copy launched the dialog.
  const trigger=modal==='arena'?'duels':lastFocus?.dataset?.a;
  const region=lastFocus?.closest?.('.mapnav')?'.mapnav ':lastFocus?.closest?.('.destination')?'.destination ':'';
  map();
  if(trigger&&!modal){
   const selector='[data-a="'+trigger+'"]';
   (app.querySelector(region+selector)||app.querySelector(selector))?.focus({preventScroll:true})
  }
  return
 }
 hide()
}
function send(action){
 const [a,val]=action.split(':'),n=Number(val);
 if(match&&!modal&&!['pause','sound','full'].includes(a)){match.input(a);return}
 if(['new','repair','load','map','hero','appoint','drill','lead','choose','fight','duelfight','duels','path','branch','learn','equip','rewardGear','wear','storeGear','gearMode','confirmGear','intel','inquest','ratify','recruit','confirmHire','train','feast','build','trade'].includes(a)&&outdated()){conflict();return}
 if(!['fight','close','sound','opt','train','ratify'].includes(a))sound('click');
 if(modal==='mission'&&['camp','intel','study'].includes(a))returnToBattlePlan={action:a,scout:$('.scout').open,top:$('.paperbody').scrollTop};
 switch(a){
 case 'title':title();break;
 case 'new':if(s||damaged)preview(W.init(),'new');else replaceCampaign(W.init());break;
 case 'map':if(modal==='ending')leaveEnding();else map();break;
 case 'start':start();break;
 case 'close':dismiss();break;
 case 'axe-drill':openAxe();break;
 case 'axe-switch':axeLesson?.switchMode();break;
 case 'axe-go':axeLesson?.act();break;
 case 'settings':settings();break;
 case 'full':if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>tip('当前浏览器不支持全屏'));else tip('当前浏览器不支持全屏');break;
 case 'sound':
  prefs.music=prefs.fx=!(prefs.music||prefs.fx);playing=true;Fx.audio(prefs.fx);music();savePrefs();$('.tools').outerHTML=tools();
  if(view==='title'||view==='map')app.querySelector('[data-a="sound"]')?.focus({preventScroll:true});
  break;
 case 'diff':if(modal==='start')start(n);else{prefs.diff=n;savePrefs();settings()}break;
 case 'opt':prefs[val]=!prefs[val];Fx.audio(prefs.fx);music();savePrefs();if($('.tools'))$('.tools').outerHTML=tools();settings();break;
 case 'export':if(s)download(s);break;
 case 'import':$('#importFile').click();break;
 case 'repair':if(repair&&damaged&&view==='title')preview(repair.data,'repair');break;
 case 'load':if(modal==='load'&&pending)replaceCampaign(pending);break;
 case 'backup':{const old=backup();if(old)preview(old,'backup');else tip('没有可用的备份');break}
 case 'exportOld':{
  const old=modal==='load'&&pending&&backup(pendingBackup);
  if(old)download(old,pendingBackup);break
 }
 case 'latest':if(readCampaign()){pending=null;over=null;if(s)map();else title()}else tip('暂时无法读取，请先导出本页进度');break;
 case 'help':help();break;
 case 'topic':guideTopic(n);break;
 case 'device':guideDevice(n===1);break;
 case 'duels':enterArena();break;
 case 'lastduel':{
  const prev=lastMatch(s);
  if(modal==='arena'&&prev)arena(prev.id,prev.hero);
  break
 }
 case 'arena':map();arena();break;
 case 'champ':arena(rival,n);break;
 case 'rival':arena(n);break;
 case 'duelfight':fight(W.duel(s,rival,challenger));break;
 case 'nextduel':map();arena(n);break;
 case 'mission':
  if(modal==='ending'){leaveEnding(action);if(modal)break}
  mission(n);break;
 case 'scout':if(modal==='mission')setScout(!$('.scout').open);break;
 case 'hero':
  if(s.heroes[n]?.open){
   heroes(n);
   $('.paperbody').scrollTop=0;
   layer.querySelector('[data-a="hero:'+n+'"]')?.focus({preventScroll:true})
  }
  break;
 case 'appoint':
  if(modal==='heroes'&&profile===n&&n!==s.active&&s.heroes[n]?.open){
   W.manage(s,'select',n);persist();heroes(n);
   const picked=layer.querySelector('[data-a="hero:'+n+'"]');
   picked?.focus({preventScroll:true});
   if(picked?.matches?.(':focus-visible'))picked.scrollIntoView?.({block:'nearest'})
  }
  break;
 case 'drill':{
  const origin=modal==='heroes'?profile:s.active;
  drillState={from:modal,origin,index:origin,top:$('.paperbody').scrollTop,report:''};
  drill();break
 }
 case 'trainee':
  if(modal==='drill'&&s.heroes[n]?.open&&n!==drillState.index){
   drillState.index=n;drillState.report='';drill()
  }
  break;
 case 'inspect':
  if(modal==='drill'){
   const i=drillState.index;
   if(studyLabel(s.heroes[i]))openStudy(i);else heroes(i)
  }
  break;
 case 'lead':{
  if(modal!=='mission'||!s.heroes[n]?.open)break;
  if(n!==s.active){W.manage(s,'select',n);persist()}
  for(const el of layer.querySelectorAll('.roster button')){
   const picked=el.dataset.a===action;
   el.classList.toggle('selected',picked);
   el.setAttribute('aria-pressed',String(picked))
  }
  $('.panel-mission .command-stats').outerHTML=commandStats();
  const info=$('.panel-mission .artinfo');
  info.outerHTML=artInfo(n);
  $('.panel-mission .study-now').outerHTML=studyButton();
  break
 }
 case 'choose':{const option=W.decreeOptions(s)[n];if(!option||option.disabled)break;W.choose(s,n);persist();map();tip(option.title+' · '+option.desc);break}
 case 'fight':fight();break;
 case 'pause':pause();break;
 case 'retreat':retreat();break;
 case 'ending':ending();break;
 case 'heroes':
  if(modal==='camp')rememberCamp('heroes');
  heroes();break;
 case 'path':case 'branch':previewLesson(a,n);break;
 case 'resetLesson':resetLesson();break;
 case 'learn':learn();break;
 case 'equip':previewGear(n);break;
 case 'rewardGear':rewardGear();break;
 case 'wear':chooseWearer(n);break;
 case 'storeGear':storeGear();break;
 case 'gearBrowse':gearBrowse(true);break;
 case 'gearMode':switchGearMode(n);break;
 case 'confirmGear':confirmGear();break;
 case 'newcomer':case 'study':{
  const recruit=a==='newcomer',i=recruit?newcomerIndex():studyIndex();
  if(i<0||!(modal==='result'||!recruit&&modal==='mission'))break;
  if(modal==='result')returnToBattlePlan={result:true,action:a,...reportPosition()};
  if(recruit)heroes(i);else openStudy(i);
  break
 }
 case 'logs':logs();break;
 case 'lord':lord();break;
 case 'lordCamp':visitLordCamp();break;
 case 'camp':camp();break;
 case 'recruit':case 'feast':case 'trade':case 'build':payCamp(a,n);break;
 case 'confirmHire':payCamp('recruit',0,true);break;
 case 'intel':
  if(modal==='ending'){
   leaveEnding(action);
   if(!modal)openIntel(s.intel.cases.find(c=>!c.verdict)?.id)
  }else openIntel();
  break;
 case 'inquest':inquest(val);break;
 case 'ratify':ratify();break;
 default:
  if(a==='train'){
   if(modal==='drill'){
    const plan=W.trainingPlan(s,drillState.index);
    if(!plan?.affordable)break;
    drillState.report={...plan,leader:s.active,morale:s.morale};
    W.manage(s,a,drillState.index);persist();drill();
    sound(plan.after.level>plan.before.level||plan.after.armyLevel>plan.before.armyLevel?'level':'coin');break
   }
   const msg=W.manage(s,a,n,modal==='heroes'?profile:s.active);
   tip(msg);persist();if(modal==='heroes')heroes(profile);else camp()
  }
 }
}
let pending,pendingSource='',pendingBackup,backupFromHome=false;
function download(data,raw=JSON.stringify(data)){
 const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download='洪武-'+W.ranks[data.chapter]+'-'+new Date().toISOString().slice(0,19).replace(/[-:T]/g,'')+'.json';
 a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
}
function saveCard(data,label){
 if(!data)return '';
 const hero=data.heroes[data.active],stars=(data.duels||[]).reduce((n,d)=>n+(d?.stars||0),0);
 const count=data.wins.reduce((a,b)=>a+b,0)+data.defeats;
 return `<div class="save-card"><div class="save-place"><small>${label}</small><b>${W.ranks[data.chapter]} · ${stages[data.chapter]}</b></div>
 <div class="save-detail">${face(data.active)}<div><div class="save-metrics"><span>${hero.name} ${W.level(hero)} 级</span><span>出战 ${count} 次</span>${data.chapter===5?'<span>演武 '+stars+' 星</span>':''}</div>
 <small class="save-metrics"><span>银两 ${data.silver}</span><span>兵员 ${data.troops}</span><span>军心 ${data.morale}</span></small></div></div></div>`
}
function preview(data,source){
 backupFromHome=source==='backup'&&view==='title'&&!modal;
 pending=data;pendingSource=source;
 // Another window may change the backup and then restore the very same
 // primary save. Compare both slots before accepting this preview.
 try{pendingBackup=localStorage.getItem(backupKey)}catch{pendingBackup=undefined}
 if(source==='repair'){
  const changes=repair.changes.map(({label,from,to})=>
   '<li><b>'+label+'</b><span>'+from.toLocaleString('zh-CN')+' → <strong>'+to.toLocaleString('zh-CN')+'</strong></span></li>');
  dialog('load','修复进度',saveCard(data,'当前战役')+
   '<p>将以下数值调回上限。战役进度和已有备份不变。</p>'+
   '<ul class="repair-list">'+changes.join('')+'</ul>'+
   '<div class="actions">'+btn('close','取消')+btn('load','确认修复','primary')+'</div>',true);
  return
 }
 const isNew=source==='new',old=source==='backup';
 const prior=old?data:s&&pendingBackup&&backup(pendingBackup);
 const same=s&&JSON.stringify(data)===baseline;
 const overwrite=!old&&!same&&s&&pendingBackup;
 const note=repair?'将覆盖可修复的旧档，备份不变。':damaged?'将替换损坏的存档，备份不变。':
  !s?'将从这份进度继续。':same?'与当前进度相同，备份不变。':old?'当前进度将与备份互换。':
  overwrite?'当前进度将覆盖'+(prior?'「'+stages[prior.chapter]+'」':'原')+'备份。':'当前进度将存为备份，可在游戏设置中找回。';
 const exportBtn=old||overwrite&&prior?btn('exportOld',old?'导出备份':'导出旧备份'):'';
 dialog('load',isNew?'另启新局':old?'找回备份':'恢复进度',
  saveCard(s,'当前进度')+saveCard(data,isNew?'新征程 · '+modes[newDifficulty]:old?'上次备份':'导入文件')+
  `<div class="actions"><small class="save-impact${overwrite||damaged?' warning':''}">${note}</small>${btn('close','取消')}${exportBtn}${btn('load',isNew?'确认开局':'确认恢复','primary')}</div>`,true)
}
function replaceCampaign(data){
 const previous=s,starting=modal==='start'||pendingSource==='new',repairing=pendingSource==='repair',priorError=storageFail;
 s=data;
 if(!save(true)){
  if(storageFail==='changed'){s=previous;conflict();return}
  if(previous||damaged){s=previous;storageFail=priorError;tip('写入失败，已保留原进度。请导出存档并检查可用空间');return}
 }
 if(starting&&prefs.diff!==newDifficulty){prefs.diff=newDifficulty;savePrefs()}
 pending=null;pendingSource='';pendingBackup=undefined;over=null;map();
 if(storageFail)tip('本页无法自动保存，请在游戏设置中导出存档');
 else if(!starting&&modal==='decree'){
  const status=document.createElement('small');status.textContent=repairing?'进度已修复':'进度已恢复';
  status.setAttribute('role','status');$('.panel-decree header').append(status)
 }else if(!starting)tip(repairing?'进度已修复':'进度已恢复')
}
function conflict(){
 let current=null;
 try{const raw=localStorage.getItem(key);if(raw)current=loadSave(raw)}catch{}
 const note=storageFail==='changed'?'本页的改动尚未保存。需要保留时，请先导出本页进度。':'本次操作未执行。读取最新进度后再继续。';
 dialog('conflict','存档已变更',`<p>${current?'另一个页面更新了进度。':'原存档已移除或无法读取。'}${note}</p>`+
  saveCard(s,'本页')+saveCard(current,'本机最新')+
  `<div class="actions">${s?btn('export','导出本页'):''}${btn('latest',current?'读取最新':'回到首页','primary')}</div>`,true,'')
}
window.addEventListener('storage',e=>{
 if(e.key!==key||storageFail||!outdated())return;
 // The idle menu can follow another tab. Never replace a running game.
 if(view==='title'&&!modal&&readCampaign())title()
});
$('#importFile').onchange=async e=>{
 const f=e.target.files?.[0];if(!f)return;
 e.target.value='';
 try{
  if(f.size>150000)throw Error('过大');
  const data=loadSave(await f.text());if(modal==='settings')preview(data,'file')
 }catch{tip('这个文件不是有效的洪武存档')}
};
// A held attack may end over a newly opened report. Ignore the synthetic
// click from that gesture, while allowing the next tap and keyboard input.
let downPanel=null,campTap=null,panelTap=null;
function rememberPanelTap(e){
 return {panel:layer.firstElementChild||app.firstElementChild,focus:document.activeElement,time:e.timeStamp,x:e.clientX,y:e.clientY}
}
// During the final animation the attack and dodge positions can both land
// on report actions. Secondary touch contacts don't always produce a click.
function rememberClosingTouch(e){
 if(e.button!==0||!e.target.closest?.('.stage'))return;
 const points=match&&!modal&&match.view.won!==null?match.closingTouches:
  e.type==='pointerup'&&modal==='result'&&panelTap?.panel===layer.firstElementChild?panelTap?.points:null;
 if(!points)return;
 while(points.length&&(points.length>=12||e.timeStamp-points[0].time>=450))points.shift();
 points.push({x:e.clientX,y:e.clientY,time:e.timeStamp})
}
function repeatsTap(e,p){
 return e.timeStamp-p.time<450&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<28
}
// A preview can put a paid action directly under the finger that opened it.
function changedOfficerPanel(previous){
 return modal!==previous&&[previous,modal].some(id=>id==='heroes'||id==='drill')
}
document.addEventListener('pointerdown',e=>{
 if(e.isPrimary)downPanel=layer.firstElementChild;
 rememberClosingTouch(e);
 if(!e.target.closest('[data-a="sound"]'))unlock()
},{capture:true});
document.addEventListener('pointerup',rememberClosingTouch,{capture:true});
document.addEventListener('click',e=>{
 if(e.detail>0&&downPanel!==layer.firstElementChild)return;
 // A newly opened panel, its backdrop or the map underneath can all
 // receive the second tap. Keep keyboard clicks and taps elsewhere live.
 if(e.detail>0&&panelTap&&panelTap.panel===(layer.firstElementChild||app.firstElementChild)&&
    (panelTap.points?panelTap.points.some(p=>repeatsTap(e,p)):repeatsTap(e,panelTap))){
  // Native pointer focus moves before click, even when its action is ignored.
  e.preventDefault?.();
  if(panelTap.focus?.isConnected)panelTap.focus.focus({preventScroll:true});
  return
 }
 const panelBefore=layer.firstElementChild,previous=modal,fromReport=campaignReport(),fromEnding=modal==='ending',fromCouncil=modal==='decree',homePanel=view==='title'?modal:null;
 if(modal==='mission'&&e.target.tagName==='SUMMARY'&&e.target.closest('.scout')){
  e.preventDefault();send('scout');return
 }
 const el=e.target.closest('button');
 if(!el){
  if(e.target===layer){
   dismiss();
   // Dismissing a narrow confirmation can expose a paid order underneath.
   if(e.detail>0&&(modal==='camp'||changedOfficerPanel(previous)||fromEnding||!fromReport&&campaignReport()||homePanel!==null&&modal!==homePanel))panelTap=rememberPanelTap(e)
  }
  return
 }
 if(el.dataset.a!=='sound')unlock();if(el.disabled)return;
 // A fresh report or the seal can open under the finger that chose it.
 // Ignore a repeated tap there without delaying other clues or keyboard input.
 if(el.dataset.intel){
  const spy=el.dataset.intel.startsWith('spy-'),last=inquiry?.clueTap;
  if(spy&&e.detail>0&&last?.panel===layer.firstElementChild&&e.timeStamp-last.time<450&&
     Math.hypot(e.clientX-last.x,e.clientY-last.y)<28)return;
  const panel=layer.firstElementChild;
  send('inquest:'+el.dataset.intel);
  if(spy&&e.detail>0&&modal==='intel'&&layer.firstElementChild!==panel){
   inquiry.clueTap={panel:layer.firstElementChild,x:e.clientX,y:e.clientY,time:e.timeStamp}
  }
  if(modal==='ruling'&&e.detail>0)inquiry.pending.tap={x:e.clientX,y:e.clientY,time:e.timeStamp};
  return
 }
 const tap=modal==='ruling'&&inquiry.pending?.tap;
 if(tap&&e.detail>0&&e.timeStamp-tap.time<450&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<28)return;
 if(e.detail>0&&el.matches('.stage button'))return;
 if(!el.dataset.a)return;
 const fromGear=modal==='gear',fromMission=modal==='mission';
 // The confirmation can disappear directly above another paid service.
 // Protect only a repeated tap on that spot in the newly rendered panel.
 const paid=/^(confirmHire|recruit|feast|trade|build)(:|$)/.test(el.dataset.a);
 if(paid&&e.detail>0&&campTap?.panel===layer.firstElementChild&&
    e.timeStamp-campTap.time<450&&Math.hypot(e.clientX-campTap.x,e.clientY-campTap.y)<28)return;
 send(el.dataset.a);
 // Continue, a battle report or an import can put a binding choice under
 // the very same fingertip. Only guard the newly opened panel at this spot.
 const homeTransition=homePanel!==(view==='title'?modal:null);
 const reportTransition=!match&&fromReport!==campaignReport();
 const officerTap=changedOfficerPanel(previous)||previous==='lord'||modal==='lord'||el.dataset.a.startsWith('appoint:')||el.dataset.a==='train'||
  (modal==='lesson'||modal==='gear')&&previous===modal&&panelBefore!==layer.firstElementChild;
 panelTap=e.detail>0&&(officerTap||homeTransition||reportTransition||fromEnding||modal==='ending'||fromCouncil||modal==='decree'||
  !fromMission&&modal==='mission'||modal==='load'||fromGear&&modal==='heroes'||!fromGear&&modal==='gear')?
  rememberPanelTap(e):null;
 campTap=e.detail>0&&(modal==='camp'||modal==='hire')?
  {panel:layer.firstElementChild,time:e.timeStamp,x:e.clientX,y:e.clientY}:null
});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 unlock();const k=e.code;
 if(e.repeat&&(k==='Escape'||k==='Enter'||k==='NumpadEnter')){e.preventDefault();return}
 if(modal){
  if(modal==='axe'&&(k==='KeyQ'||k==='Space'&&e.target.dataset?.a==='axe-go')){
   if(e.repeat||axeLesson.key(k))e.preventDefault();
   return
  }
  if(modal==='help')guideKey(e);
  if((modal==='lord'||campaignReport())&&(k==='PageDown'||k==='PageUp')){
   e.preventDefault();
   const panel=$('.paperbody');
   panel.scrollTop+=(k==='PageDown'?1:-1)*Math.max(30,panel.clientHeight-28);
   return
  }
  if(k==='Escape'){e.preventDefault();dismiss()}
  if(k==='Tab'){const tabbable=[...layer.querySelectorAll(modal==='help'?'button:not([tabindex="-1"]),#field-page':'button:not(:disabled),summary')].filter(el=>el.getClientRects().length);const first=tabbable[0],last=tabbable.at(-1);
   const beyond=modal==='intel'&&last&&(last.compareDocumentPosition(document.activeElement)&Node.DOCUMENT_POSITION_FOLLOWING);
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
   else if(!e.shiftKey&&(document.activeElement===last||beyond)){e.preventDefault();first?.focus()}}
  return
 }
 if(k==='Escape'){if(match)pause();else if(view==='map')title();return}
 if(match&&['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','KeyJ','KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','KeyR','KeyF','KeyG','KeyV','KeyH','Space','Tab','Digit1','Digit2','Digit3','Digit4'].includes(k)){
  e.preventDefault();if(!e.repeat)match.input(k,true)
 }
});
document.addEventListener('keyup',e=>match?.keyUp(e.code));
window.addEventListener('resize',()=>{
 match?.resize?.();
 const el=document.activeElement;
 if(modal==='intel'&&$('.paperbody').contains(el)&&!el.matches('.ig-tab'))revealIntel(el);
 if(modal==='heroes'&&el?.matches?.('[data-a^="path:"],[data-a^="branch:"]')){
  const group=el.parentNode;
  if(group.offsetHeight+18<=$('.paperbody').clientHeight)group.scrollIntoView({block:'nearest'});
  else el.scrollIntoView({block:'nearest'})
 }
 if(modal==='lesson'&&el?.matches?.('[data-a^="path:"],[data-a^="branch:"]'))revealLessonChoice(el);
 if(modal==='gear'){
  if(el?.matches?.('[data-a^="wear:"],[data-a^="gearMode:"]'))el.scrollIntoView({block:'nearest'});
  gearBrowse()
 }
 if(modal==='mission'&&el?.matches?.('[data-a^="lead:"]'))el.scrollIntoView({block:'nearest'})
});
window.addEventListener('blur',()=>{match?.resetInput?.();if(match&&!modal)pause()});
document.addEventListener('visibilitychange',()=>{music();if(document.hidden&&match&&!modal)pause()});
title()
})();
