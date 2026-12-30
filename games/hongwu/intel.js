/* 洪武 · 密报阁。按卷保存案情，复读存档不重掷证据。 */
;(function () {
  'use strict';
  // 每个卷宗有两套相反的案情。传入一名将领后，@ 代表被指控人。
  const scrolls = [
    {
      title:'失粮', headline:'八袋米，为何只到了六袋？', fallback:'仓吏胡九',
      report:'粮头范四告发，@领走八袋赈米，粥棚却只收到六袋。范四呈上了按着红手印的收条。',
      paths:['比对收条','问粥棚伙计','查米铺后院'],
      versions:[
        ['“六”字盖在指印上，数目是按完手印才补的。','伙计看见范四从后门拉走两袋米，@当时已走远。','铺主的旧账里，收这两袋米的钱抵了范四的赌债。','范四趁粥棚开饭时偷走赈米，事后补写收条，想让@替他抵罪。'],
        ['数目在先，手印在后。库底还压着一张盖有@私印的卖粮契。','伙计看见@亲自把两袋米搬上米铺的骡车。','铺主交出了收米的账本，卖主正是@。','@半路将两袋赈米转手给了米铺，又怂恿伙计把亏空算作鼠耗。']
      ]
    },
    {
      title:'夜骑', headline:'辕门落锁后，谁调走了骑兵？', fallback:'骑队赵六',
      report:'副将贺宽说，@半夜私带十二骑出营，天亮前才回来。守门人坚称，出营的军令上有主帅的印。',
      paths:['勘验军令','问守门人','追马蹄印'],
      versions:[
        ['军令的骑缝印与底册相合，背后写着“夜救南村”。','门卒认出是中军传令，@还借了两辆空车去抬人。','蹄印通往受灾的南村祠堂，马鞍上还挂着救下的孩子的布鞋。','@奉密令赴南村救人。贺宽觊觎骑队兵权，悄悄撕掉了当夜的值簿。'],
        ['印记是从旧军令上割来的，纸背还能揭下干透的米糊。','门卒收过@一锭碎银，条件是别问十二骑的去向。','马蹄印止于私宅，院里挂着只认@私印的亲兵腰牌。','@挪用官马供养私兵，以一纸拼凑的军令骗开辕门，还许诺给亲随双饷。']
      ]
    },
    {
      title:'火信', headline:'山头三点火，照给谁看？', fallback:'哨官方五',
      report:'巡哨田奇呈报，敌军渡河前，@驻守的山头连闪三次火光。渡口的伏兵就此暴露。',
      paths:['复核灯号','访山中樵夫','搜渡口暗桩'],
      versions:[
        ['值簿记有三次灯号，都是奉令示警，落款比渡河还早一更。','樵夫见田奇下山时揣着一盏小灯，@的人始终守着山口。','渡口藏着绘有伏兵位置的信，封蜡上是田奇的牙印。','田奇在渡口留信出卖伏兵。@的三次灯号是紧急示警，传令的山路却被人截断。'],
        ['军中改用双火示警已有半月，@曾在新令上画押。','樵夫目睹@挥灯三次，对岸随即亮起了火把。','渡船底藏着收买@的金叶，随附的信约定以三火为号。','敌营以重金收买了@的耳目。@私下收了金叶，点亮约定的三火，放走渡船。']
      ]
    },
    {
      title:'空饷', headline:'营中多出的三十张嘴', fallback:'军吏邱盛',
      report:'督粮官汪保弹劾@，说名册上的三十名伤兵早已不在营中，钱粮却一月未断。',
      paths:['查伤兵册','访随营郎中','跟踪粮车'],
      versions:[
        ['册页标有“移往后营”，汪保呈上的抄本漏了这一行。','郎中掀开帐帘，三十个伤兵正在换药，碗里只剩清汤。','从后营截走的粮车进了汪保的小院，门前还留着带血的绷带。','汪保扣下了伤兵的口粮，抢先告发@，想借查空饷销掉原账。'],
        ['三十人都领过遣散银，@亲自签了批文。','郎中说伤兵早已回乡，@却令他每日照旧抓药。','本该去伤营的粮车停在了@的私仓，卸粮人领的是双份军饷。','@留下遣散兵的名字冒领军饷，把多出的粮食和药材分给了心腹。']
      ]
    },
    {
      title:'夺功', headline:'城门未破，捷报先至', fallback:'先锋齐平',
      report:'偏将祁山指控@冒领登城首功。两封捷报的时辰相差一刻，先锋营的旗已被收走。',
      paths:['对照更签','设宴探旗手','寻城头旧旗'],
      versions:[
        ['更签刻痕显示，祁山使人在自己的捷报上提前拨了一更。','酒过三巡，旗手说是@扶他登上城墙。祁山那时还在桥下。','首面旗被祁山的人拆了旗杆，破口里还缝着@营的布记。','祁山为夺首功藏起先锋营的旗，改了更签。@的捷报从头到尾都是真的。'],
        ['@的印落在报捷之前，空白捷报在开战前就已盖好。','席间旗手承认，@的亲随许他十两银子，要他改口指认祁山。','祁山营的旗藏在@的行帐中，断杆上还扎着城头的箭。','祁山先登城头。@取走他的旗，把预先盖印的捷报送出，想靠首功独领一军。']
      ]
    },
    {
      title:'兵符', headline:'半块兵符，调得动几营人？', fallback:'守将闻松',
      report:'幕僚罗俭声称，@拒交兵符，正在城外召集旧部。案上摆着一封邀诸将赴会的密函。',
      paths:['验兵符','试探信使','查城外会所'],
      versions:[
        ['营库内的半符与中军所持严丝合缝，@已如期交还。','你故意说错发信人，信使当即纠正。当天写信的是罗俭，@根本没见他。','旧部聚在城外修堤，清点工具的簿子上记着罗俭冒领的工钱。','罗俭挪走修堤的银子，为躲过追查伪造了密函。@早已交还兵符。'],
        ['交回的半符是新铜所铸，@的近卫仍拿正符出入辕门。','你故意说密函是假，信使急忙取出@的信物，称旧部已答应另立门户。','城外摆着只听@调遣的誓书，桌下堆着成箱的兵刃。','@铸假符、聚旧部，想趁朝廷整军时割据一方。密函是亲兵送出的。']
      ]
    }
  ];
  const num='一二三四五六';
  const costs=[6,8,10],easeCost=18;
  // v1 save limits. Intel can run on its own before World loads.
  const resourceLimit=1e8,powerLimit=10;
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
  const escape=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const fill=(c,str)=>escape(str.replace(/@/g,()=>c.name));
  const hero=(s,i)=>s.heroes && s.heroes[i];
  const known=(c,i)=>Boolean(c.seen & (1<<i));
  const count=c=>costs.filter((_,i)=>known(c,i)).length;
  const remaining=c=>costs.reduce((sum,cost,i)=>known(c,i)?sum:sum+cost,0);
  const peace=s=>s.chapter<5?'本章及下一章不再扣兵':'本章不再扣兵';
  const options=(s)=>s.intel.cases.filter(c=>!c.verdict);
  function nextRandom(d){
    // 一份存档中的案情固定，重新打开面板不会改变证人说法。
    d.seed=(Math.imul(d.seed,1664525)+1013904223)>>>0;
    return d.seed/4294967296;
  }
  function init(s){
    if(!s.intel || s.intel.v!==1){
      s.intel={v:1,seed:(Math.random()*4294967296)>>>0,focus:0,cases:[],officers:[null,{loyal:66,power:0},{loyal:72,power:0},{loyal:77,power:0}]};
    }
    const d=s.intel;
    const at=clamp(Math.trunc(s.chapter)||0,0,5);
    if(!Number.isInteger(d.quietThrough)||d.quietThrough<0||d.quietThrough>6)d.quietThrough=0;
    while(d.cases.length<=at){
      const id=d.cases.length;
      let accused=0;
      let candidates=[1,2,3].filter(i=>i<=id && hero(s,i)?.open);
      if(id && candidates.length){
        for(const i of candidates) if(i<id) d.officers[i].power=Math.min(powerLimit,d.officers[i].power+1);
        if(id<=3 && candidates.includes(id)) accused=id;
        else {
          const last=d.cases[id-1]?.officer;
          if(candidates.length>1) candidates=candidates.filter(i=>i!==last);
          const urgency=i=>d.officers[i].power+(72-d.officers[i].loyal)/10+nextRandom(d)*3;
          accused=candidates.map(i=>[i,urgency(i)]).sort((a,b)=>b[1]-a[1])[0][0];
        }
      }
      const p=d.officers[accused];
      const odds=p ? clamp(.42+p.power*.04+(70-p.loyal)*.006,.22,.84) : .5;
      let truth=Number(nextRandom(d)<odds);
      if(id>1 && d.cases[id-1].truth===truth && d.cases[id-2].truth===truth) truth=1-truth;
      const c={id,officer:accused,name:accused?hero(s,accused).name:scrolls[id].fallback,
        truth,falseLead:Math.floor(nextRandom(d)*3),seen:0,verdict:'',effects:''};
      d.cases.push(c);
      d.focus=id;
    }
    if(!d.cases[d.focus]) d.focus=0;
    return d;
  }
  function onWin(s){init(s);}
  // 扣兵由案卷与兵权推导，绝不改写在册兵数。冷静期覆盖平息当章和下一章。
  function standOff(s){
    const d=s.intel, cap=Math.min(4,Math.floor(s.troops||0)-3);
    if(!d || s.chapter<2 || s.chapter<=d.quietThrough || cap<1)return null;
    let worst=null;
    for(const c of d.cases){
      const i=c.officer;
      if(!i||!hero(s,i)?.open||!d.officers[i])continue;
      const late=!c.verdict&&s.chapter>c.id;
      const wrong=c.verdict&&c.right===false&&c.id>=d.quietThrough;
      if(!late&&!wrong)continue;
      const p=d.officers[i];
      const demand=1+Number(!!wrong)+Number(p.power>=2)+Number(p.loyal<60)+Number(s.chapter-c.id>=2);
      if(!worst||demand>worst.demand)worst={id:c.id,i,name:hero(s,i).name,late,demand,held:Math.min(demand,cap)};
    }
    return worst;
  }
  function penalty(s){return standOff(s)?.held||0;}
  function calm(s){
    s.intel.quietThrough=Math.min(6,s.chapter+1);
  }
  function release(s,op,i){
    const u=standOff(s);
    if(!u||u.i!==i)return '军情已变，暂缓发令';
    const p=s.intel.officers[i];
    let spent;
    if(op==='ease'){
      if(!(s.silver>=easeCost))return '需银 '+easeCost+' 两，可改收兵符';
      s.silver-=easeCost;
      p.loyal=Math.min(100,p.loyal+8);
      spent='安抚 · 银两 −'+easeCost;
    }else{
      const cost=sealCost(s);
      s.renown-=cost;
      p.power=Math.max(0,p.power-2);
      p.loyal=Math.max(15,p.loyal-4);
      spent=cost?'收符 · 威望 −'+cost:'收符 · 威望已尽';
    }
    calm(s);
    return spent+' · '+u.name+'部 '+u.held+' 人归队';
  }
  function brief(s){
    init(s);
    const u=standOff(s);
    if(u)return u.name+'据营 · '+u.held+' 人未归';
    const waiting=options(s);
    if(!waiting.length) return '卷宗已清 · 暂无新报';
    const c=waiting[waiting.length-1];
    return c.name+' · '+scrolls[c.id].title+'案'+(waiting.length>1?' 等'+waiting.length+'案':'待决');
  }
  function refuse(s,i){
    if(!(i>0 && i<4) || !hero(s,i)?.open || !s.intel?.officers?.[i]) return 0;
    const d=s.intel,p=d.officers[i];
    const temper=[0,.095,.045,.028][i];
    const unrest=d.cases.reduce((n,c)=>n+Number(c.officer===i&&!c.verdict&&s.chapter>c.id),0);
    const risk=temper+p.power*.017+(70-p.loyal)*.004+(35-(s.renown||0))*.001+unrest*.035;
    return Math.round(clamp(risk,0,.38)*1000)/1000;
  }
  // Both possible outcomes use the same rules as settlement. No preview reads
  // the culprit, or reveals which report is forged before all three arrive.
  function changesFor(s,c,right){
    const n=count(c), full=n===3;
    const delta=right?{silver:full?38:12+5*n,food:full?16:8,renown:full?6:3}:{silver:-10,food:-12,renown:-6};
    const labels={silver:'银两',food:'粮草',renown:'威望'};
    const values={},changes=[];
    for(const k of Object.keys(delta)){
      const prev=Number(s[k])||0;
      values[k]=clamp(prev+delta[k],0,k==='renown'?100:resourceLimit);
      const amt=values[k]-prev;
      if(amt)changes.push(labels[k]+(amt>0?' +':' −')+Math.abs(amt));
    }
    const wit=Number.isFinite(s.lord?.wit)?Math.min(resourceLimit,s.lord.wit+(right?8:2)):null;
    if(wit!==null&&wit>s.lord.wit)changes.push('谋略 +'+(wit-s.lord.wit));
    if(!changes.length)changes.push(right?'奖励已达上限':'府库已空');
    return {values,wit,changes};
  }
  const sealCost=s=>Math.min(5,Math.max(0,s.renown||0));
  // Only the selected file, officers and lord can change during settlement.
  // Construct the hypothetical culprit from the choice, never the hidden answer.
  function previewOrder(s,op,officer,c,right){
    const d=s.intel;
    const intel={...d,cases:d.cases.slice(),officers:d.officers.map(p=>p&&{...p})};
    const copy={...s,lord:{...s.lord},intel};
    if(c){
      const trial={id:c.id,seen:c.seen,officer,verdict:'',truth:Number((op==='punish')===right)};
      intel.cases[c.id]=trial;
      settle(copy,trial,op);
    }else release(copy,op,officer);
    return {before:s.troops-penalty(s),after:s.troops-penalty(copy),officer,
      risk:refuse(s,officer),nextRisk:refuse(copy,officer)};
  }
  function review(s,choice,visible){
    const m=/^(trust|punish|ease|seal)-([0-5])$/.exec(choice);
    if(!m)return null;
    const op=m[1],id=Number(m[2]),u=standOff(s);
    if(op==='ease'||op==='seal'){
      const ease=op==='ease',cost=ease?easeCost:sealCost(s);
      if(!u||u.i!==id||(ease&&s.silver<cost))return null;
      const amount=ease?s.silver:s.renown;
      const easeNote=s.intel.officers[u.i].loyal===100?'忠心已满。':'安抚提升忠心。';
      return {release:true,officer:u.i,title:scrolls[u.id].title+'案 · 调兵',
        order:ease?'安抚'+u.name:'收回'+u.name+'的兵符',button:ease?'确认安抚':'确认收符',
        summary:u.name+'部 '+u.held+' 人即刻归队'+(u.late?'，案卷仍待裁决。':'，原判保持不变。'),
        lines:[['出战兵员',(s.troops-u.held)+' → '+s.troops+' 人'],[ease?'余银':'威望',amount+' → '+(amount-cost)+(ease?' 两':'')]],
        preview:[previewOrder(s,op,u.i)],expense:{heading:ease?'安抚后':'收符后',label:ease?'余银':'威望',amount,cost,unit:ease?' 两':''},
        caution:(ease?easeNote:'收符削弱兵权，也会降低忠心。')+peace(s)+'。'};
    }
    const c=s.intel.cases[id];
    if(!c||id!==visible||c.verdict)return null;
    const a=scrolls[id],n=count(c),name=escape(c.name);
    const gap=remaining(c)-s.silver;
    const summary=n===3?'已查 3 / 3 · 「'+a.paths[c.falseLead]+'」为伪证':
      '已查 '+n+' / 3 · '+(gap>0?'查齐还差 '+gap+' 两':'查齐还需 '+remaining(c)+' 两');
    const forecast=right=>changesFor(s,c,right).changes.join('　');
    return {release:false,officer:c.officer,title:a.title+'案 · 核对判词',
      order:(op==='trust'?'信任':'问罪')+name,button:'确认落印',summary,
      lines:[['明断',forecast(true)],['误判',forecast(false)]],
      preview:[true,false].map(right=>previewOrder(s,op,c.officer,c,right)),
      caution:(u?'明断后'+u.name+'部归队，'+peace(s)+'。':'')+'落印后无法改判。'};
  }
  function settle(s,c,decision){
    const u=standOff(s);
    const right=c.truth===Number(decision==='punish');
    const p=s.intel.officers[c.officer];
    const {values,wit,changes}=changesFor(s,c,right);
    const grainFull=s.food===resourceLimit;
    Object.assign(s,values);
    if(wit!==null)s.lord.wit=wit;
    if(p){
      p.loyal=clamp(p.loyal+(right?(c.truth?6:13):(c.truth?-12:-20)),15,100);
      p.power=clamp(p.power+(right?(c.truth?-3:0):(c.truth?3:1)),0,powerLimit);
    }
    if(!right && !c.truth){
      for(const other of s.intel.officers) if(other && other!==p) other.loyal=Math.max(15,other.loyal-3);
    }
    if(right&&u){
      calm(s);
      changes.push(u.name+'部 '+u.held+' 人归队');
    }
    c.verdict=decision;
    c.right=right;
    c.effects=changes.join('　');
    const relief=grainFull?'民心渐安，粮仓已满。':'民心渐安，乡民送来一车粮食。';
    c.aftermath=p?(right?(c.truth?'兵权收归中军，军令更易推行。':'洗清嫌疑，今后更愿听令。'):(c.truth?'私党坐大，日后抗命的风险上升。':'无辜受罚，怨气已传到别营。')):(right?relief:'乡民怨声四起，赈济蒙受损失。');
    return (right?'明断':'误判')+' · '+c.effects;
  }
  function act(s,choice,visible=s.intel?.focus){
    const d=init(s);
    const decree=/^(ease|seal)-([1-3])$/.exec(String(choice));
    if(decree)return release(s,decree[1],Number(decree[2]));
    const m=/^(case|spy|trust|punish)-([0-5])(?:-([0-2]))?$/.exec(String(choice));
    if(!m || !d.cases[m[2]]) return '卷宗尚未送达';
    const [,op,id,path]=m;
    const c=d.cases[id];
    if(op!=='spy' && path!=null) return '查无此线索';
    if(op==='case'){
      d.focus=c.id;
      return '';
    }
    if(c.verdict) return '此案已结';
    if(visible!==c.id) return '请先调出此案';
    if(op==='spy'){
      if(path==null)return '查无此线索';
      const i=+path;
      if(known(c,i)) return '已经核查过了';
      if(!(s.silver>=costs[i])) return '银两不足，可稍后回查';
      d.focus=c.id;
      c.seen|=1<<i;
      s.silver-=costs[i];
      return ['','收到第一份回报','两份回报已到，可交叉比对','三路回报已齐，假证已标出'][count(c)];
    }
    d.focus=c.id;
    return settle(s,c,op);
  }

  const icons=[
    '<path d="M5 4H17a3 3 0 0 1 3 3v2h-4m0-5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2h10v2a2 2 0 0 0 2 2M5 4v12m3-8h5m-5 4h4"/>',
    '<path d="M8 12c-3-2-4-5-2-7s5-2 7 0c2 2 1 5-2 7m-9 8c0-5 3-7 7-7s8 2 8 7M16 4q5 3 1 7m0 2q5 1 5 6"/>',
    '<path d="M2 12Q12-2 22 12Q12 26 2 12ZM12 2V1M4 5 3 4m17 1 1-1M12 22v1"/><circle cx="12" cy="12" r="3.6"/>'
  ];
  const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45" aria-hidden="true">'+icons[i]+'</svg>';
  function guidance(c){
    const n=count(c);
    if(n===0)return '三路回报中有一路被人动过手脚。查齐可识破假证，也可提前裁决。';
    if(n===1)return '孤证难凭。可再寻一条线索，核对双方说辞。';
    if(n===2)return known(c,c.falseLead)?'两份回报相互矛盾，最后一路可辨真伪。':'两份回报彼此印证。再查一路可揪出作假者，明断另有赏银。';
    return ['书吏临摹旧印，伪造了这份文书。','证人被人买通，所述与另两份回报相悖。','暗探私收银钱，交来一份假密报。'][c.falseLead]+' 其余两路互证。';
  }
  function alertBar(s,waiting,u,receipt){
    if(!u){
      const quiet=s.chapter>=2&&s.chapter<=s.intel.quietThrough;
      if(receipt?.release)return '<div class="ig-return" role="status" tabindex="-1"><b>'+escape(receipt.message)+'</b><p>可出战 '+receipt.before+' → '+s.troops+' 人 · '+peace(s)+'</p></div>';
      return '<p class="ig-watch">'+(quiet?'兵符已合，部众归队。下一战可全军出动。':'若将领的案子久拖不决或判错，将领可能扣兵不发。')+'</p>';
    }
    const why=scrolls[u.id].title+'案'+(u.late?'积压':'误判');
    const cost=sealCost(s);
    return '<div class="ig-hold" tabindex="-1"><div><b>'+escape(u.name)+'扣兵 '+u.held+' 人 · 可出战 '+(s.troops-u.held)+' / '+s.troops+' 人</b>'+
      '<p>'+why+'。'+(waiting.length?'明断任一案，扣兵即归队。':'收回兵符会招致怨言。')+'</p></div>'+
      '<button type="button" data-intel="ease-'+u.i+'" '+(s.silver<easeCost?'disabled':'')+'>'+(s.silver<easeCost?'安抚 · 差 '+(easeCost-s.silver)+' 两':'安抚 · '+easeCost+' 两')+'</button>'+
      '<button type="button" data-intel="seal-'+u.i+'">收符 · '+(cost?'威望 −'+cost:'威望已尽')+'</button></div>';
  }
  function budget(s,c,u){
    const due=remaining(c),left=s.silver-due;
    if(c.verdict||!due)return '';
    const reserve=u&&s.silver>=easeCost&&left<easeCost;
    return '<div class="ig-budget" role="status"><b>查齐还需 '+due+' 两</b>'+
      (left<0?'<strong>还差 '+(-left)+' 两</strong>':'<span>查齐后余 '+left+' 两</span>')+
      (reserve?'<small>若留 '+easeCost+' 两安抚'+escape(u.name)+'，查证可用 '+(s.silver-easeCost)+' 两。</small>':
       left<0?'<small>已查线索会保留，可先出征赚取银两。</small>':'')+'</div>';
  }
  function render(s,visible,receipt=null){
    const d=init(s),c=(Number.isInteger(visible)&&d.cases[visible])||d.cases[d.focus];
    const a=scrolls[c.id],n=count(c),done=!!c.verdict;
    const waiting=options(s),u=standOff(s),next=u?.late?d.cases[u.id]:waiting[0];
    const current=s.troops-(u?.held||0);
    const change=receipt?.id===c.id&&!receipt.release&&receipt.before!==current?receipt.before+' → ':'';
    const strength='<div class="ig-strength"><b>可出战 '+change+current+' / '+s.troops+' 人</b>'+
      (u?'<button type="button" data-intel="hold">处置'+escape(u.name)+'扣兵 ↑</button>':'')+'</div>';
    const buttons=d.cases.map(v=>
      '<button type="button" data-intel="case-'+v.id+'" aria-pressed="'+(v===c)+'" class="ig-tab'+(v.verdict?' ig-record':'')+'"><span aria-hidden="true">'+(v.verdict?'✓':'◆')+'</span>'+scrolls[v.id].title+'案'+(v.id===u?.id?'<em>扣兵</em>':'')+'</button>'
    ).join('');
    const clues=a.paths.map((label,i)=>{
      const seen=known(c,i);
      const fake=i===c.falseLead&&(done||n===3);
      const reported=i===c.falseLead?1-c.truth:c.truth;
      const text=seen?fill(c,a.versions[reported][i]):'';
      return '<div tabindex="-1" class="ig-clue'+(seen?' ig-open':'')+(fake&&seen?' ig-false':'')+'">'+
          '<div class="ig-line">'+icon(i)+'<b>'+label+'</b></div>'+
          (seen?'<p>'+text+'</p><small>'+(fake?'伪证':done||n===3?'已核实':'待比对')+'</small>':done?'<small>结案前未查</small>':
           '<button type="button" data-intel="spy-'+c.id+'-'+i+'" aria-label="'+label+'，花费'+costs[i]+'两" '+(s.silver<costs[i]?'disabled':'')+'>'+(s.silver<costs[i]?'还差 '+(costs[i]-s.silver):'查证 <span>·</span> '+costs[i])+' 两</button>')+'</div>';
    }).join('');
    const result=done?
        '<div tabindex="-1" role="group" aria-label="结案回执" class="ig-judgement'+(c.right?'':' ig-error')+'"><div class="ig-seal">'+(c.right?'明断':'误判')+'</div><div><b>案情始末 <i>已'+(c.verdict==='punish'?'问罪':'采信')+escape(c.name)+'</i></b><p>'+fill(c,a.versions[c.truth][3])+escape(c.aftermath)+'</p><strong>'+escape(c.effects).split('　').map(t=>'<span>'+t+'</span>').join('')+'</strong>'+strength+'</div></div>'+
        (next?'<div class="ig-next"><button type="button" data-intel="case-'+next.id+'">查阅'+scrolls[next.id].title+'案 →</button></div>':'<p class="ig-foot">'+(d.cases.length===6?'诸案已结，卷宗存档。':'现有卷宗已清，主线推进后可调阅新案。')+'</p>'):
        '<div class="ig-guide"><b>'+['未查','初查','复核','辨伪'][n]+'</b><span>'+guidance(c)+'</span></div>'+
        '<div class="ig-verdict"><div>'+(c.officer?'积案拖过一战，该将更易抗命。':'误判会损失钱粮和威望。')+'<br>选定判词后，可核对再落印。</div>'+
        '<button type="button" data-intel="trust-'+c.id+'">信任'+escape(c.name)+'</button><button class="ig-punish" type="button" data-intel="punish-'+c.id+'">问罪'+escape(c.name)+'</button></div>';
    return '<section class="ig-sheet" aria-label="密报案卷">'+alertBar(s,waiting,u,receipt)+'<nav class="ig-tabs" aria-label="调阅卷宗">'+buttons+'</nav>'+
      '<div class="ig-dispatch"><div class="ig-seal">'+(done?'已结':'密呈')+'</div><div><div class="ig-kicker"><span>卷'+num[c.id]+'　涉案人 · '+escape(c.name)+'</span><span>现银 '+Math.floor(s.silver)+' 两</span></div><h3>'+a.headline+'</h3><p>'+fill(c,a.report)+'</p></div></div>'+
      budget(s,c,u)+'<div class="ig-evidence">'+clues+'</div>'+result+'</section>';
  }
  window.Intel={init,onWin,render,act,brief,refuse,penalty,standOff,review};
})();
