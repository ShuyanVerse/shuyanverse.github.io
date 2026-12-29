// Each route describes an Euler trail, which is also a witness that the map is solvable.
const charts = [
  ['风筝', [[48,9],[76,25],[48,44],[20,25],[62,57],[81,63]], [0,1,2,3,0,2,4,5]],
  ['夜航帆船', [[12,40],[88,40],[71,61],[29,61],[38,40],[38,9]], [4,0,3,2,1,4,5,1]],
  ['星光小屋', [[22,63],[22,28],[50,8],[78,28],[78,63],[50,45]], [0,1,2,3,4,0,5,3,1,5,4]],
  ['双生蝴蝶', [[50,36],[12,13],[17,37],[26,60],[88,13],[83,37],[74,60],[39,17],[61,17]], [2,1,7,0,2,3,0,6,5,0,8,4,5]],
  ['月光王冠', [[9,14],[30,34],[50,9],[70,34],[91,14],[75,60],[50,60],[25,60],[50,34]], [2,3,4,5,6,7,0,1,2,8,1,6,3,8,6]],
  ['北极星', [[50,8],[63,26],[87,37],[63,48],[50,66],[37,48],[13,37],[37,26],[50,37]], [1,2,3,4,5,6,7,0,1,3,5,7,1,8,5]]
];
const edgeKey=(a,b)=>a<b?a+'-'+b:b+'-'+a;
const getEdges=walk=>walk.slice(1).map((v,i)=>[walk[i],v]);
const neighbors=(edges,v)=>edges.filter(e=>e.includes(v)).map(([a,b])=>a===v?b:a);

// A hint must leave a connected trail from the proposed next vertex. A
// visually adjacent star may lead to an island of unreachable edges.
function canFinish(edges,start){
  if(!edges.length)return true;
  const degree=new Map();
  for(const v of edges.flat())degree.set(v,(degree.get(v)||0)+1);
  const odd=[...degree.keys()].filter(v=>degree.get(v)%2);
  if(odd.length && (odd.length!==2 || !odd.includes(start)))return false;
  const seen=new Set([start]);
  for(const v of seen)for(const n of neighbors(edges,v))seen.add(n);
  return [...degree.keys()].every(v=>seen.has(v));
}
function suggestion(remaining,here){
  return neighbors(remaining,here).find(v=>canFinish(remaining.filter(e=>!e.includes(v)||!e.includes(here)),v));
}

const styles=`
.sv-stars{isolation:isolate;position:relative;overflow:hidden;background:radial-gradient(ellipse at 90% 70%,#963f9c39,transparent 60%),radial-gradient(ellipse at 5% 36%,#375aca55,transparent 72%),linear-gradient(157deg,#121c4c,#251c4e 57%,#101233);border-radius:18px;padding:15px clamp(9px,2vw,18px) 16px;color:#f7f6ff;font-size:14px;line-height:1.5;text-align:center}
.sv-stars .st-sky{position:absolute;inset:0;pointer-events:none;z-index:-1;width:100%;height:100%}
.sv-stars .st-top,.sv-stars .st-tools{display:flex;align-items:center;flex-wrap:wrap;justify-content:center;font-variant-numeric:tabular-nums}
.sv-stars .st-top{gap:6px clamp(12px,4vw,28px);font-weight:600}
.sv-stars b{font-size:17px;color:#ffe59e}
.sv-stars .st-note{color:#eeeaff;margin:8px auto 0;line-height:1.5;text-wrap:balance;font-size:14px}
.sv-stars .st-field{width:min(100%,560px,max(305px,66svh));position:relative;aspect-ratio:4/3;margin:5px auto;isolation:isolate}
.sv-stars .st-route{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.sv-stars .st-route line{stroke:#b6c6f6;stroke-width:.68;stroke-dasharray:1 1.4;stroke-linecap:round;opacity:.75}
.sv-stars .st-route .lit{opacity:1;stroke:#ffde85;stroke-width:.95;stroke-dasharray:none;filter:drop-shadow(0 0 1px #f6a637)}
.sv-stars button{appearance:none;position:relative;background:none;padding:0;color:inherit;cursor:pointer;border:none;font:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.sv-stars button:focus-visible{outline:3px solid #abedff;outline-offset:2px}
.sv-stars .st-dot{position:absolute;display:grid;place-items:center;width:clamp(38px,14%,60px);aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);color:#e6edff}
.sv-stars .st-dot svg{display:block;width:36%;fill:currentColor;transition:transform .18s ease;filter:drop-shadow(0 0 4px #97baff)}
.sv-stars .st-dot.on{color:#ffdf7d}
.sv-stars .st-dot.on svg{filter:drop-shadow(0 0 6px #f3a119)}
.sv-stars .st-dot.here svg{transform:scale(1.32);color:white}
.sv-stars .st-dot:before{position:absolute;inset:20%;content:"";border-radius:50%;background:#354387;border:1px solid #bdccff77;box-shadow:0 0 15px #95a8ff55}
.sv-stars .st-dot.on:before{background:#773f38;border-color:#ffd17499;box-shadow:0 0 18px #ffc15666}
.sv-stars .st-dot.here:before,.sv-stars .st-dot.target:before{border:2px solid #ffe18d;inset:15%}
.sv-stars .st-dot.here:before{background:#b76520;box-shadow:0 0 16px #fbb338ad}
.sv-stars .st-dot.target:before{background:#756040;box-shadow:0 0 22px #ffdc72bb}
.sv-stars .st-dot.target{color:#fff1ae}
.sv-stars .st-dot.target:after{content:"";position:absolute;inset:6%;border:1px solid #ffdd87;border-radius:50%;animation:sv-stars-glow 1.7s ease-in-out infinite}
.sv-stars .st-dot:disabled{cursor:default}
.sv-stars .st-tools{gap:10px}
.sv-stars .st-tools button{padding:8px 18px;min-height:40px;line-height:1.45;background:#343364;border-radius:24px;border:1px solid #beb4fa55;font-weight:600}
.sv-stars .st-tools button:disabled{cursor:default;color:#bfbed1;background:#242749}
.sv-stars .st-tools .st-hint{color:#ffe49b}
.sv-stars .st-tools .st-next{background:#ffdd81;color:#36224d;min-width:130px}
.sv-stars .st-tools button[hidden]{display:none}
@keyframes sv-stars-glow{50%{transform:scale(1.16);opacity:.45}}
@media(hover:hover){.sv-stars button:enabled:hover{filter:brightness(1.25)}.sv-stars .st-dot:enabled:hover svg{transform:scale(1.24)}}
@media(prefers-reduced-motion:reduce){.sv-stars .st-dot svg{transition:none}.sv-stars .st-dot.target:after{animation:none}}
@media(max-width:420px){.sv-stars .st-tools button{padding-inline:13px}.sv-stars .st-tools{gap:7px}.sv-stars .st-top,.sv-stars .st-note{font-size:13px}.sv-stars b{font-size:15px}}
`;

const icon='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 0Q13 13 0 16 13 19 16 32 19 19 32 16 19 13 16 0"/></svg>';
function sky(){
  const dust=Array.from({length:185},(_,i)=>{
    const x=(71*i+5)%593,y=(17*i*i+71)%427;
    return `<circle cx="${x}" cy="${y}" r="${.45+(i*3%13)/13}" opacity="${.14+i%6*.09}" fill="${i%4?'#dae7ff':'#ffd37e'}"/>`;
  }).join('');
  return `<svg viewBox="0 0 590 425" preserveAspectRatio="none" class="st-sky" aria-hidden="true">${dust}
    <path fill="#ffedab" opacity=".74" d="M47 78Q45 86 40 86Q46 87 47 94Q48 87 54 86Q48 85 47 78M552 321Q551 328 546 329Q551 330 552 337Q553 330 558 329Q553 328 552 321"/>
    <path d="M82 335l50-34-45 34M447 96l42-29-40 31" fill="#d8e2ff" opacity=".32"/></svg>`;
}

export function mount(root,api){
  root.innerHTML=`<section class="sv-stars" aria-label="星图一笔画"><style>${styles}</style>${sky()}
    <div class="st-top"><span data-name></span><span>连线 <b data-count>0</b></span><span>得分 <b data-score>0</b></span></div>
    <p class="st-note" role="status"></p><div class="st-field"></div>
    <div class="st-tools"><button class="st-undo" title="每撤回一条线扣 5 分">撤回</button><button class="st-reset">重画</button><button class="st-hint" title="起点免费，后续每条提示扣 15 分">提示</button><button class="st-next" hidden>下一关</button></div>
    </section>`;
  const $=s=>root.querySelector(s);
  const field=$('.st-field'),note=$('.st-note'),undo=$('.st-undo'),reset=$('.st-reset'),hint=$('.st-hint'),next=$('.st-next');
  let level=0,score=0,walk,edges,points,nodes,lines,remaining,won,hints,undos,mark;
  function feedback(msg){
    note.textContent=msg;
    api.sound('fail');
  }
  function draw(){
    const used=new Set(getEdges(walk).map(e=>edgeKey(...e)));
    remaining=edges.filter(e=>!used.has(edgeKey(...e)));
    const here=walk.at(-1);
    won=remaining.length===0;
    lines.forEach((line,i)=>line.classList.toggle('lit',used.has(edgeKey(...edges[i]))));
    nodes.forEach((node,i)=>{
      node.classList.toggle('here',i===here&&!won);
      node.classList.toggle('target',i===mark);
      node.classList.toggle('on',walk.includes(i));
      node.disabled=won;
      const adjacent=neighbors(remaining,i).map(j=>j+1);
      node.setAttribute('aria-label',`${i+1} 号星`+(i===mark?'，提示位置':'')+(here===i?'，当前位置':'')+(adjacent.length?'，可连至 '+adjacent.join('、')+' 号星':'，连线已满'));
    });
    $('[data-count]').textContent=`${used.size}/${edges.length}`;
    undo.disabled=!walk.length;
    undo.hidden=reset.hidden=hint.hidden=won;
    next.hidden=!won;
    if(won){
      const gain=Math.max(50,200-hints*15-undos*5);
      score+=gain;
      const last=level===charts.length-1;
      next.textContent=last?'再玩一轮':'下一关 →';
      note.textContent=last?`六幅星图全部点亮！共 ${score} 分。`:`星图点亮！本关获得 ${gain} 分。`;
      next.focus({preventScroll:true});
      api.score(score);
      api.sound(last?'win':'good');
    }else if(!walk.length){
      note.textContent='从金圈星星开始，沿虚线依次点亮所有线段，每条只走一次。';
    }else if(!canFinish(remaining,here)){
      note.textContent='这条路没法一笔画完，撤回一步试试。';
    }else if(mark!==undefined){
      note.textContent='下一颗星已用金圈标出。每次提示扣 15 分。';
    }else{
      note.textContent='从发光的白星继续。星星可重复经过，线段只能走一次。';
    }
    $('[data-score]').textContent=score;
  }
  function visit(i){
    if(won)return;
    if(!walk.length){
      if(!canFinish(edges,i))return feedback('请从带金圈的星星开始。');
    }else{
      const here=walk.at(-1);
      if(i===here)return;
      if(!neighbors(edges,here).includes(i))return feedback('请选一颗有虚线相连的星星。');
      if(!neighbors(remaining,here).includes(i))return feedback('这条线已点亮，请换一条虚线。');
    }
    walk.push(i);
    mark=undefined;
    draw();
    if(!won)api.sound(remaining.length<3?'good':'tap');
  }
  function start(){
    const [name,coords,route]=charts[level];
    points=coords;
    edges=getEdges(route);
    walk=[];
    mark=route[0];
    won=false;
    hints=undos=0;
    $('[data-name]').textContent=`${level+1}/${charts.length} · ${name}`;
    field.innerHTML=`<svg viewBox="0 0 100 75" class="st-route" aria-hidden="true">
      ${edges.map(([a,b])=>`<line x1="${points[a][0]}" y1="${points[a][1]}" x2="${points[b][0]}" y2="${points[b][1]}"/>`).join('')}</svg>
      ${points.map(([x,y],i)=>`<button class="st-dot" data-i="${i}" style="left:${x}%;top:${100*y/75}%">${icon}</button>`).join('')}`;
    lines=field.querySelectorAll('line');
    nodes=field.querySelectorAll('.st-dot');
    draw();
  }
  field.onclick=e=>{
    const star=e.target.closest('.st-dot');
    if(star)visit(Number(star.dataset.i));
  };
  field.onkeydown=e=>{
    const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
    const vector=dirs[e.key];
    if(!vector||!e.target.matches('.st-dot')||won)return;
    e.preventDefault();
    const [x,y]=points[Number(e.target.dataset.i)];
    let closest,minimum=Infinity;
    points.forEach(([vx,vy],i)=>{
      const along=(vx-x)*vector[0]+(vy-y)*vector[1];
      const cross=Math.abs((vx-x)*vector[1]-(vy-y)*vector[0]);
      if(along<=0)return;
      const cost=along+cross*2;
      if(cost<minimum){closest=i;minimum=cost;}
    });
    if(closest!==undefined)nodes[closest].focus({preventScroll:true});
  };
  undo.onclick=()=>{
    if(won||!walk.length)return;
    walk.pop();
    if(walk.length)undos++;
    mark=walk.length?undefined:charts[level][2][0];
    draw();api.sound('tap');
  };
  reset.onclick=()=>{if(!won){start();api.sound('tap')}};
  hint.onclick=()=>{
    if(won)return;
    const target=walk.length?suggestion(remaining,walk.at(-1)):charts[level][2][0];
    if(target===undefined)return feedback('当前路线无法完成，请先撤回或重画。');
    if(walk.length&&mark!==target)hints++;
    mark=target;
    draw();
    nodes[target].focus({preventScroll:true});
    api.sound('tap');
  };
  next.onclick=()=>{
    if(!won)return;
    level=(level+1)%charts.length;
    if(level===0)score=0;
    start();nodes[mark].focus({preventScroll:true});api.sound('tap');
  };
  start();
  return ()=>{
    field.onclick=field.onkeydown=undo.onclick=reset.onclick=hint.onclick=next.onclick=null;
    root.replaceChildren();
  };
}
