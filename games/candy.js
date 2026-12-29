// 星糖消消乐 · keep each candy's previous row so gravity also animates new pieces.
const SIZE=7, moves=18;
const treats=[
  ['红色爱心糖','#ff6289','#c53471','M32 56 C27 52 4 36 4 22 A15 15 0 0 1 32 14 A15 15 0 0 1 60 22 C60 36 37 52 32 56Z','M12 22 Q14 13 22 15'],
  ['黄色星星糖','#ffcd43','#ec801e','M27 7 Q32 -2 37 7 L44 18 56 20 Q65 21 58 30 L49 39 50 52 Q50 60 42 56 L32 51 21 56 Q13 60 14 51 L15 39 6 30 Q0 21 8 20 L20 18Z','M24 21 30 11'],
  ['蓝色方块糖','#5ed5ff','#4374ca','M18 6H46Q58 6 58 18V44Q58 56 46 56H18Q6 56 6 44V18Q6 6 18 6Z','M14 22 Q13 13 23 13'],
  ['绿色水果糖','#5ae1bb','#1e9c8a','M7 29 Q6 9 22 9 Q30 9 32 13 Q39 7 47 10 Q64 16 55 39 Q49 60 34 55 Q31 53 27 55 Q10 58 7 29Z','M14 25 Q14 17 21 16'],
  ['紫色葡萄糖','#c9a2ff','#8859c7','M32 5 A26 26 0 1 1 31.9 5Z','M15 23 Q18 15 26 14']
];
const sweets=treats.map(([label,base,edge,shape,shine],i)=>`
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="${shape}" fill="${edge}" stroke="${edge}" stroke-width="2" transform="translate(0 3)"/>
    <path d="${shape}" fill="${base}" stroke="${edge}" stroke-width="1.5"/>
    ${i===3?'<path d="M31 14Q30 2 45 3Q45 14 31 14" fill="#158068"/>':''}
    <path d="${shine}" stroke="#fff" fill="none" stroke-width="4.5" opacity=".8" stroke-linecap="round"/>
    <g fill="#411d55">
      ${i===2?'<path d="M17 32q4-7 8 0m13 0q4-7 8 0" stroke="#411d55" stroke-width="3" fill="none" stroke-linecap="round"/>':'<ellipse cx="22" cy="31" rx="2.5" ry="3.7"/><ellipse cx="42" cy="31" rx="2.5" ry="3.7"/>'}
      ${i===4?'<circle cx="32" cy="36" r="3.5"/>':'<path d="M28 35q4 6 8 0" stroke="#411d55" stroke-width="2.6" fill="none" stroke-linecap="round"/>'}
    </g>
    <g fill="#ff6983" opacity=".75"><ellipse cx="17" cy="36" rx="4" ry="2.4"/><ellipse cx="47" cy="36" rx="4" ry="2.4"/></g>
  </svg>`);
const index=(row,col)=>row*SIZE+col;
const randomKind=()=>Math.floor(Math.random()*treats.length);
function group(board,id){
  const found=new Set([id]);
  for(const n of found){
    const candidates=[n+SIZE,n-SIZE];
    if(n%SIZE>0)candidates.push(n-1);
    if(n%SIZE<SIZE-1)candidates.push(n+1);
    for(const adj of candidates)if(board[adj]===board[id])found.add(adj);
  }
  return [...found];
}
function largest(board){
  const seen=new Set();
  let best=[];
  for(let i=0;i<board.length;i++){
    if(seen.has(i))continue;
    const cluster=group(board,i);
    cluster.forEach(id=>seen.add(id));
    if(cluster.length>best.length)best=cluster;
  }
  return best;
}
function settle(board,selected){
  const removed=new Set(selected), next=[], previous=[];
  for(let x=0;x<SIZE;x++){
    let dest=SIZE-1;
    for(let y=SIZE-1;y>=0;y--){
      const id=index(y,x);
      if(removed.has(id))continue;
      const to=index(dest--,x);
      next[to]=board[id];previous[to]=y;
    }
    const count=dest+1;
    for(let y=0;y<count;y++){
      next[index(y,x)]=randomKind();previous[index(y,x)]=y-count;
    }
  }
  // Give every new board a legal move, including after the last pair disappears.
  if(largest(next).length<2)next[1]=next[0];
  return {next,previous};
}

export function mount(root,api){
  root.innerHTML=`
    <style>
      .sv-sugar{position:relative;overflow:hidden;isolation:isolate;border-radius:18px;width:100%;background:radial-gradient(ellipse at top,#ffe6e0,transparent 60%),linear-gradient(#fc97c3,#ffd0dc 55%,#f4a7d2);font:650 14px/1.5 system-ui,sans-serif;color:#64275c;text-align:center;user-select:none;-webkit-user-select:none;box-sizing:border-box;padding:14px 10px}
      .sv-sugar *{box-sizing:border-box}
      .sv-sugar:before{content:"";position:absolute;z-index:-2;inset:0;background:radial-gradient(circle at 15px 15px,#ffffff77 2px,transparent 2.5px)0 0/35px 35px}
      .sv-sugar:after{content:"";position:absolute;z-index:-1;bottom:-70px;height:170px;left:-4%;right:-4%;background:radial-gradient(ellipse at 50% 100%,#fff4e8 65%,transparent 66%)0 0/135px 170px}
      .sv-sugar .sg-cloud{position:absolute;top:21%;left:-46px;width:154px;height:154px;border:6px solid #fff3f7;border-radius:50%;background:repeating-conic-gradient(#ffeff5 0 20deg,#ff7fac 20deg 40deg);box-shadow:0 6px #ec91b2;transform:rotate(12deg);z-index:-1;opacity:.75}
      .sv-sugar .sg-cloud:before{content:"";position:absolute;left:45%;top:100%;height:500px;border-radius:3px;width:15px;background:#fff3f7}
      .sv-sugar .sg-cloud:nth-child(2){top:40%;left:auto;right:-37px;transform:rotate(-15deg);background:repeating-conic-gradient(#ffeff5 0 20deg,#bb91f7 20deg 40deg)}
      .sv-sugar [hidden]{display:none!important}
      .sv-sugar button{cursor:pointer;font:inherit;color:inherit;appearance:none;touch-action:manipulation;background:none;border:0;padding:0;-webkit-tap-highlight-color:transparent}
      .sv-sugar button:focus-visible{outline:3px solid #572584;outline-offset:1px;z-index:2}
      .sv-sugar .sg-wrap{margin:auto;width:min(100%,475px,max(285px,calc(100vh - 258px)));width:min(100%,475px,max(285px,calc(100dvh - 258px)))}
      .sv-sugar .sg-line{display:flex;align-items:center;gap:6px;margin:0 0 10px;justify-content:space-between}
      .sv-sugar .sg-line b{display:block;font-size:clamp(16px,3vw,21px);font-weight:850;line-height:1.1;font-variant-numeric:tabular-nums}
      .sv-sugar .sg-line span{min-width:43px;font-size:12px}
      .sv-sugar .sg-line button,.sv-sugar .sg-end button{min-height:42px;padding:0 clamp(9px,2vw,17px);border-radius:22px;background:#fffbf4;box-shadow:0 3px #ea94ae;font-weight:800}
      .sv-sugar .sg-line button:hover,.sv-sugar .sg-end button:hover{background:#fff3a8}
      .sv-sugar .sg-line button:active,.sv-sugar .sg-end button:active{transform:translateY(2px)}
      .sv-sugar .sg-shell{position:relative;width:100%;aspect-ratio:1;border-radius:24px;padding:7px;background:#fff9;box-shadow:0 5px #d96e9e66,inset 0 0 0 2px #fffbf4;overflow:hidden}
      .sv-sugar .sg-grid{width:100%;height:100%;display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:repeat(7,1fr);gap:0}
      .sv-sugar .sg-grid button{min-width:0;min-height:0;border-radius:30%;display:grid;place-items:center;position:relative;background:#d86a9918;box-shadow:inset 0 0 0 1px #fff8}
      .sv-sugar .sg-grid button:nth-child(even){background:#fff3}
      .sv-sugar .sg-grid svg{width:95%;height:95%;pointer-events:none;transition:scale .15s;overflow:visible}
      @media(hover:hover){.sv-sugar .sg-grid button:hover svg{scale:1.09}}
      .sv-sugar .sg-grid button.sg-match{background:#fff690;box-shadow:inset 0 0 0 2px #d85782}
      .sv-sugar .sg-grid button.sg-match svg{scale:.9}
      .sv-sugar .sg-note{margin:14px 0 0;display:block;font-size:13px;line-height:1.4;min-height:19px}
      .sv-sugar .sg-bonus{position:absolute;transform:translate(-50%,-50%);z-index:4;background:#772763;font-size:18px;font-weight:900;color:#fff0a6;border-radius:28px;line-height:1.2;padding:6px 12px;pointer-events:none;box-shadow:0 2px 8px #5d124140}
      .sv-sugar .sg-end{position:absolute;inset:0;background:#551e436b;display:grid;place-items:center;backdrop-filter:blur(4px)}
      .sv-sugar .sg-end section{width:81%;display:grid;justify-items:center;gap:11px;background:#fff5f2;padding:18px 10px;border-radius:22px;box-shadow:0 5px #d76295}
      .sv-sugar .sg-end strong{font-size:23px}
      .sv-sugar .sg-end button{background:#932e67;color:white;padding:0 35px}
      .sv-sugar .sg-end button:hover{background:#71204e}
      @media(prefers-reduced-motion:reduce){.sv-sugar .sg-grid svg{transition:none}}
    </style>
    <div class="sv-sugar">
      <i class="sg-cloud"></i><i class="sg-cloud"></i>
      <div class="sg-wrap">
        <div class="sg-line">
          <span>得分<b>0</b></span>
          <span>剩余步数<b>18</b></span>
          <button type="button">提示</button>
          <button type="button">重开</button>
        </div>
        <div class="sg-shell">
          <div class="sg-grid" role="group" aria-label="糖果盘，方向键移动，空格或回车消除"></div>
          <div class="sg-end" hidden><section><strong></strong><span></span><button type="button">再来一局</button></section></div>
        </div>
        <output class="sg-note">点掉相邻的同色糖果，连得越多分越高！</output>
      </div>
    </div>`;
  const box=root.querySelector('.sv-sugar'), grid=box.querySelector('.sg-grid');
  const shell=box.querySelector('.sg-shell'), end=box.querySelector('.sg-end'), again=end.querySelector('button');
  const [scoreEl,leftEl]=box.querySelectorAll('.sg-line b'),[hint,redo]=box.querySelectorAll('.sg-line button');
  const note=box.querySelector('.sg-note'), message='点击相连的同色糖果，至少 2 颗才能消除。';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let board=[],cells=[],left=moves,score=0,best=Number(api.best)||0,locked=false;
  let record=best,round=0,focused=0;
  const controller=new AbortController(), on=(el,k,f)=>el.addEventListener(k,f,{signal:controller.signal});
  const bounce=(el,frames,ms)=>reduce||!el.animate?null:el.animate(frames,{duration:ms,easing:'ease-out'});
  const finished=arr=>Promise.allSettled(arr.filter(Boolean).map(a=>a.finished));
  function clearHints(){
    for(const cell of cells)cell.classList.remove('sg-match');
  }
  function draw(previous){
    const actions=[];
    cells.forEach((cell,i)=>{
      cell.innerHTML=sweets[board[i]];
      const y=Math.floor(i/SIZE),x=i%SIZE;
      cell.setAttribute('aria-label','第'+(y+1)+'行第'+(x+1)+'列，'+treats[board[i]][0]);
      if(previous&&previous[i]<y){
        const delta=previous[i]-y;
        actions.push(bounce(cell.firstElementChild,[
          {transform:'translateY('+delta*105+'%)',opacity:previous[i]<0?0:1},
          {transform:'translateY(6%) scale(1.04,.9)',opacity:1,offset:.7},
          {transform:'translateY(-6%)',offset:.88},{transform:'none'}
        ],195-delta*21));
      }
    });
    return actions;
  }
  function reset(){
    round++;left=moves;score=0;locked=false;record=best;
    grid.inert=false;end.hidden=true;
    box.querySelectorAll('.sg-bonus').forEach(el=>el.remove());
    clearHints();board=Array.from({length:SIZE*SIZE},randomKind);
    if(largest(board).length<3)board[1]=board[2]=board[0];
    draw();scoreEl.textContent=score;leftEl.textContent=left;note.textContent=message;
  }
  function focus(id){
    cells[focused].tabIndex=-1;focused=id;cells[id].tabIndex=0;
    cells[id].focus({preventScroll:true});
  }
  function showHint(){
    if(locked||!left)return;
    clearHints();const ids=largest(board);
    ids.forEach(i=>cells[i].classList.add('sg-match'));
    note.textContent='试试这组 '+ids.length+' 颗糖，能得 '+points(ids.length)+' 分。';
    focus(ids[0]);api.sound('tap');
  }
  const points=n=>n*10+5*(n-2)*(n-1);
  async function pop(id){
    if(locked||!left)return;
    const turn=round, ids=group(board,id);
    clearHints();focus(id);
    if(ids.length<2){
      api.sound('tap');note.textContent='这颗糖落单啦，找找上下左右同色的糖。';
      bounce(cells[id].firstElementChild,[{transform:'rotate(0)'},{transform:'rotate(12deg)'},{transform:'rotate(-12deg)'},{transform:'rotate(0)'}],185);
      return;
    }
    locked=true;
    const gain=points(ids.length);
    left--;score+=gain;best=Math.max(best,score);api.score(score);
    scoreEl.textContent=score;leftEl.textContent=left;
    note.textContent='消除 '+ids.length+' 颗糖果，获得 '+gain+' 分！';
    api.sound(ids.length>4?'win':'good');
    if(!reduce){
      const label=document.createElement('span');
      label.className='sg-bonus';label.textContent='+'+gain;
      const tx=Math.min(.82,Math.max(.18,(id%SIZE+.5)/SIZE));
      label.style.left=(tx*100)+'%';label.style.top=Math.max(19,(Math.floor(id/SIZE)+.5)*100/SIZE)+'%';
      shell.appendChild(label);
      finished([bounce(label,[{opacity:1,transform:'translate(-50%,-20%) scale(.7)'},{opacity:1,offset:.68},{opacity:0,transform:'translate(-50%,-112%) scale(1.06)'}],540)]).then(()=>label.remove());
    }
    await finished(ids.map(i=>bounce(cells[i].firstElementChild,[
      {transform:'scale(1)'},{transform:'scale(1.18)',offset:.32},{transform:'scale(0) rotate(30deg)'}
    ],137)));
    if(turn!==round)return;
    const {next,previous}=settle(board,ids);board=next;
    await finished(draw(previous));
    if(turn!==round)return;
    locked=false;
    if(!left){
      end.hidden=false;grid.inert=true;
      end.querySelector('strong').textContent=score>record?'新纪录！':'收集完成！';
      end.querySelector('span').textContent='本局 '+score+' 分 · 最佳 '+best+' 分';
      note.textContent='18 步挑战完成';api.sound('win');again.focus({preventScroll:true});
    }
  }
  for(let i=0;i<SIZE*SIZE;i++){
    const cell=document.createElement('button');
    cell.type='button';cell.tabIndex=i===0?0:-1;
    on(cell,'click',()=>pop(i));grid.appendChild(cell);cells.push(cell);
  }
  on(grid,'keydown',e=>{
    const i=cells.indexOf(e.target);if(i<0)return;
    const dest={ArrowLeft:i%SIZE?i-1:i,ArrowRight:i%SIZE<SIZE-1?i+1:i,
      ArrowUp:i>=SIZE?i-SIZE:i,ArrowDown:i<SIZE*(SIZE-1)?i+SIZE:i}[e.key];
    if(dest!==undefined){e.preventDefault();focus(dest)}
  });
  on(hint,'click',showHint);
  for(const btn of [again,redo])on(btn,'click',()=>{reset();focus(0);api.sound('tap')});
  reset();
  return ()=>{round++;controller.abort();box.remove()};
}
