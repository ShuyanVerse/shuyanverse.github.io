// Routes start at the left edge and exit at the right. Every puzzle is a
// rotation of a known solution. Pieces carry two ports, indexed clockwise.
const levels=[
  [3,1,'RUR'],
  [3,0,'DRDR'],
  [4,2,'URURDDDRU'],
  [4,3,'RUULURRDRDD'],
  [5,0,'DDDRUURURDDDRU'],
  [5,4,'URDRRUULLURURRDDDD']
];
function ports(tile){
  return [tile.angle%4,(tile.angle+(tile.bent?1:2))%4];
}
function neighbor(i,d,n){
  const r=Math.floor(i/n)+[-1,0,1,0][d];
  const c=i%n+[0,1,0,-1][d];
  return r<0||r>=n||c<0||c>=n?-1:r*n+c;
}
function trace(board){
  const {n,source,target,tiles}=board;
  const wet=new Set();
  let i=source,from=3;
  while(i>=0&&!wet.has(i)){
    const pair=ports(tiles[i]);
    if(!pair.includes(from))break;
    wet.add(i);
    const out=pair[0]===from?pair[1]:pair[0];
    if(i===target&&out===1)return {wet,won:true};
    i=neighbor(i,out,n);
    from=(out+2)%4;
  }
  return {wet,won:false};
}
function garden(level){
  const [n,row,path]=levels[level];
  const source=row*n;
  const tiles=Array.from({length:n*n},(_,i)=>({angle:(i*7+level)%4,bent:(i+level)%3!==1}));
  let from=3,i=source;
  for(const direction of path+'R'){
    const d='URDL'.indexOf(direction);
    tiles[i]={bent:Math.abs(d-from)!==2,angle:(from+1)%4===d?from:d};
    from=(d+2)%4;
    i=neighbor(i,d,n);
  }
  const target=source+[...path].reduce((v,c)=>v+[-n,1,n,-1]['URDL'.indexOf(c)],0);
  return {n,source,target,tiles};
}
function scramble(level){
  const board=garden(level);
  board.tiles.forEach((tile,i)=>{
    const turns=1+(i*19+level*7+i*i)%3;
    tile.angle=(tile.angle+turns)%4;
  });
  const first=board.tiles[board.source];
  first.angle=first.bent?2:0;
  if(trace(board).won)first.angle=0;
  return board;
}

const styles=`
.sv-bloom{isolation:isolate;position:relative;padding:14px clamp(6px,2.4vw,18px) 16px;text-align:center;font-size:14px;color:#f4ffeb;line-height:1.5;border-radius:18px;overflow:hidden;background:radial-gradient(ellipse at 32% -10%,#386d45,transparent 70%),linear-gradient(155deg,#15493d,#113436)}
.sv-bloom:before{position:absolute;content:"";inset:0;z-index:-1;background:radial-gradient(ellipse at 47% 70%,transparent 40%,#18372677),radial-gradient(circle at 45% 40%,#d2ff7144 2px,transparent 3px) 0 0/91px 103px,radial-gradient(ellipse 7px 3px at 50% 40%,#8efb8b1f 80%,transparent) 0 0/57px 61px}
.sv-bloom .b-top,.sv-bloom .b-actions{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;font-variant-numeric:tabular-nums}
.sv-bloom .b-top{gap:clamp(12px,5vw,26px);font-weight:600}
.sv-bloom b{font-size:18px;color:#ddff98}
.sv-bloom .b-note{margin:7px auto 12px;font-size:14px;color:#edffe9}
.sv-bloom .b-pad{width:min(100%,518px,max(315px,65svh));margin:auto;display:grid;gap:clamp(3px,0.7vw,6px);align-items:center}
.sv-bloom svg{width:100%;display:block;overflow:visible}
.sv-bloom button{font:inherit;color:inherit;touch-action:manipulation;cursor:pointer;appearance:none;padding:0;border:none;background:none;-webkit-tap-highlight-color:transparent}
.sv-bloom button:focus-visible{outline:3px solid #ffe69a;outline-offset:1px;z-index:2}
.sv-bloom .b-tile{display:block;width:100%;aspect-ratio:1;min-width:0;position:relative;background:linear-gradient(145deg,#bbec75,#7ccc6d);box-shadow:inset 0 3px 0 #d0f89d88,0 3px 0 #3a864a,0 4px 6px #06170866;border-radius:14%;--pipe:#ffe2ac;--shade:#ba8744;--rim:#99723d}
.sv-bloom .b-tile:nth-child(3n){background:linear-gradient(120deg,#ace872,#70cb72)}
.sv-bloom .b-tile.wet{--pipe:#41d8ff;--shade:#2199d1;--rim:#2289ad}
.sv-bloom .b-tile svg{transition:transform .19s ease}
.sv-bloom .b-tile .b-fill{transition:stroke .18s ease}
.sv-bloom .b-goal svg{filter:grayscale(.65);opacity:.87}
.sv-bloom .b-pad.win .b-goal svg{filter:drop-shadow(0 0 7px #ffce4c);opacity:1;transform:scale(1.1)}
.sv-bloom .b-pad.win button{cursor:default}
.sv-bloom .b-actions{margin-top:18px}
.sv-bloom .b-actions button{background:#0f392e99;min-height:39px;padding:8px 20px;border-radius:24px;border:1px solid #89ffac60;font-weight:600}
.sv-bloom .b-actions button:disabled{cursor:default;color:#b5cfc1;background:#10362d77;border-color:#769e8a88}
.sv-bloom .b-actions .b-next{background:#d9ff83;color:#184522;min-width:130px}
.sv-bloom .b-actions button[hidden]{display:none}
@media(hover:hover){.sv-bloom button:enabled:hover{filter:brightness(1.09)}}
@media(max-width:410px){.sv-bloom .b-note,.sv-bloom .b-top{font-size:13px}.sv-bloom .b-top b{font-size:16px}}
@media(prefers-reduced-motion:reduce){.sv-bloom .b-tile svg,.sv-bloom .b-tile .b-fill{transition:none}}
`;

const svg=inner=>`<svg viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
function piece(bent){
  const path=bent?'M50 0 V25 Q50 50 75 50 H100':'M50 0 V100';
  return svg(`<g stroke-linecap="round" stroke-width="4" fill="none"><path d="M18 22l-6-8m6 8 6-10M79 85l-5-6m5 6 7-10" stroke="#51a452"/><path d="M19 80l-2-6m2 6 7-8" stroke="#dffba2"/></g>
    <circle cx="81" cy="18" r="4" fill="#faffbe"/><circle cx="75" cy="23" r="2" fill="#fcffbc"/>
    <g fill="none"><path d="${path}" stroke-width="42" stroke="var(--rim)"/><path d="${path}" stroke-width="35" stroke="var(--shade)"/>
      <path class="b-fill" d="${path}" stroke-width="29" stroke="var(--pipe)"/>
      <path d="${path}" transform="translate(-7 0)" stroke="#fff" opacity=".48" stroke-width="4" stroke-dasharray="11 17" stroke-linecap="round"/></g>`);
}
const drop=svg(`<path d="M78 47H100V56H78" fill="#53deff"/>
  <path d="M45 6C43 17 11 43 11 60a34 34 0 0 0 68 0C79 43 48 17 45 6Z" fill="#43cdff" stroke="#bafcff" stroke-width="5"/>
  <path d="M26 58q0-8 8-16" fill="none" stroke="white" stroke-width="8" stroke-linecap="round"/>`);
const flower=svg(`<path d="M0 51H40" stroke="#c8ff72" stroke-width="9"/>
  <g fill="#ff97a3" stroke="#ffc8ac" stroke-width="3">
    ${Array.from({length:6},(_,i)=>`<ellipse cx="53" cy="23" rx="15" ry="18" transform="rotate(${i*60} 53 50)"/>`).join('')}
  </g><circle cx="53" cy="50" r="19" fill="#ffe969"/><circle cx="47" cy="44" r="6" fill="#fffa95"/>`);

export function mount(root,api){
  root.innerHTML=`<section class="sv-bloom" aria-label="花园小径"><style>${styles}</style>
    <div class="b-top"><span>关卡 <b data-level></b> / ${levels.length}</span><span>旋转 <b data-turns>0</b> 次</span><span>得分 <b data-score>0</b></span></div>
    <p class="b-note" role="status"></p><div class="b-pad"></div>
    <div class="b-actions"><button data-undo>撤回</button><button data-reset>本关重置</button><button class="b-next" hidden>下一关</button></div></section>`;
  const $=sel=>root.querySelector(sel);
  const pad=$('.b-pad'),note=$('.b-note'),next=$('.b-next'),undo=$('[data-undo]'),reset=$('[data-reset]');
  let level=0,game,buttons,history,won,score=0;
  function place(el,pos,row){
    el.style.gridColumn=pos;
    el.style.gridRow=row;
    pad.append(el);
  }
  function render(){
    const {n,tiles,source,target}=game;
    const flow=trace(game);
    const words='上右下左';
    buttons.forEach((btn,i)=>{
      const tile=tiles[i],a=ports(tile);
      const accessible=[Math.floor(i/n)+1+' 行 '+(i%n+1)+' 列',words[a[0]]+'通'+words[a[1]]];
      if(i===source)accessible.push('左侧水源');
      if(i===target)accessible.push('右侧花朵');
      if(flow.wet.has(i))accessible.push('已通水');
      btn.setAttribute('aria-label',accessible.join('，'));
      btn.firstElementChild.style.transform='rotate('+tile.angle*90+'deg)';
      btn.classList.toggle('wet',flow.wet.has(i));
    });
    $('[data-turns]').textContent=history.length;
    undo.disabled=history.length===0;
    won=flow.won;
    pad.classList.toggle('win',won);
    next.hidden=!won;
    undo.hidden=reset.hidden=won;
    if(won){
      const earned=Math.max(20,300-history.length*5);
      const last=level===levels.length-1;
      score+=earned;
      buttons.forEach(btn=>btn.disabled=true);
      note.textContent=last?`全部花朵都开了！最终得分 ${score}`:`花开啦！本关获得 ${earned} 分。`;
      next.textContent=last?'再玩一轮':'下一关 →';
      next.focus({preventScroll:true});
      api.score(score);
      api.sound(last?'win':'good');
    }else{
      note.textContent='点击地块顺时针旋转，把左边的水引到右边的花。';
    }
    $('[data-score]').textContent=score;
  }
  function start(){
    game=scramble(level);
    history=[];
    buttons=[];
    const {n,tiles,source,target}=game;
    $('[data-level]').textContent=level+1;
    pad.replaceChildren();
    pad.style.gridTemplateColumns=`0.68fr repeat(${n},minmax(0,1fr)) 0.68fr`;
    for(const [col,index,icon,cls] of [[1,source,drop,'b-start'],[n+2,target,flower,'b-goal']]){
      const mark=document.createElement('div');
      mark.className=cls;
      mark.innerHTML=icon;
      place(mark,col,Math.floor(index/n)+1);
    }
    tiles.forEach((tile,i)=>{
      const btn=document.createElement('button');
      btn.className='b-tile';
      btn.dataset.index=i;
      btn.innerHTML=piece(tile.bent);
      place(btn,i%n+2,Math.floor(i/n)+1);
      buttons.push(btn);
    });
    render();
  }
  pad.onclick=e=>{
    const item=e.target.closest('.b-tile');
    if(!item||won)return;
    const i=Number(item.dataset.index);
    game.tiles[i].angle++;
    history.push(i);
    render();
    if(!won)api.sound('tap');
  };
  undo.onclick=()=>{
    if(won||!history.length)return;
    game.tiles[history.pop()].angle--;
    render();api.sound('tap');
  };
  reset.onclick=()=>{if(!won){start();api.sound('tap')}};
  next.onclick=()=>{
    if(!won)return;
    level=(level+1)%levels.length;
    if(!level)score=0;
    start();api.sound('tap');
    buttons[game.source].focus({preventScroll:true});
  };
  start();
  return ()=>{pad.onclick=undo.onclick=reset.onclick=next.onclick=null;root.replaceChildren()};
}
