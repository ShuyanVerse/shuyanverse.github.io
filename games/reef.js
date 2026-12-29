// Each animal is a little inline illustration, shared by the two cards.
const face = (x,y,d=12) => `<g fill="#183061">
  <circle cx="${x-d}" cy="${y}" r="3.4"/><circle cx="${x+d}" cy="${y}" r="3.4"/>
  <path d="M${x-4} ${y+4}q4 5 8 0" stroke="#183061" stroke-width="2.8" fill="none"/>
  <g fill="#ff8081"><ellipse cx="${x-d-4}" cy="${y+6}" rx="4" ry="2.4"/><ellipse cx="${x+d+4}" cy="${y+6}" rx="4" ry="2.4"/></g></g>`;

const animals = [
  ['水母', '#52219b', `<path stroke="#ffadfc" stroke-width="8" fill="none" d="M28 54c-12 13 7 15 0 23M44 50c-11 16 8 24-1 34M59 54c-12 15 10 19 2 29M74 54c-8 15 7 16 2 22"/>
    <path fill="#f17ece" d="M13 50a37 37 0 0 1 74 0c0 17-19 16-23 8-6 10-21 10-28 0-6 9-23 7-23-8"/>
    <path fill="#ffb7fc" d="M14 47a36 36 0 0 1 72 0q-18-4-36 0t-36 0"/>
    <path fill="none" stroke="#ffe6fc" stroke-width="6" d="M28 31q4-6 13-8"/>${face(50,41,15)}`],
  ['鲸鱼', '#18469d', `<path fill="#60c8ff" d="M14 52Q3 49 7 35q10 0 13 9q0-9 11-13q6 15-6 21c12 6 11-25 39-25 22 0 36 23 24 40-18 27-70 15-74-15"/>
    <path fill="#e3ffff" d="M24 69q17 4 41-4 12-3 24 0-15 26-56 11z"/>
    <path fill="#3988ea" d="M49 60q-11 3-7 14t17-10"/>
    <path fill="none" stroke="#80efff" stroke-width="5" d="M58 21q-3-11-12-10m19 9q2-9 10-7"/>${face(65,49)}`],
  ['海星', '#994223', `<path fill="#ffb833" d="M43 17Q50 0 57 17L66 35 86 38Q103 40 90 52L74 65 78 84Q80 98 65 89L50 79 33 89Q19 96 22 81L26 64 10 51Q-1 40 15 37L35 34Z"/>
    <path fill="#ffdd71" d="M43 15Q50 1 57 16L66 35 86 38Q97 40 91 45 45 36 21 60L10 51Q-1 40 15 37L35 34Z"/>
    <g fill="#ff832a"><circle cx="49" cy="28" r="4"/><circle cx="33" cy="71" r="3"/><circle cx="69" cy="74" r="3"/><circle cx="19" cy="45" r="3"/></g>${face(50,51)}`],
  ['螃蟹', '#8d2759', `<path fill="none" stroke="#ff8583" stroke-width="6" d="M15 48Q14 60 28 60M85 48Q86 60 72 60M29 66Q12 68 11 75M31 71Q19 75 19 82M71 66Q88 68 89 75M69 71Q81 75 81 82"/>
    <path fill="#ff6565" d="M20 50Q-4 45 10 18L18 33 25 23Q39 42 20 50M80 50Q104 45 90 18L82 33 75 23Q61 42 80 50"/>
    <rect fill="#ff796c" x="22" y="42" width="56" height="38" rx="19"/>
    <ellipse fill="#ffac86" cx="50" cy="70" rx="16" ry="8"/>
    <circle cx="37" cy="44" r="9" fill="white"/><circle cx="63" cy="44" r="9" fill="white"/>${face(50,45,13)}`],
  ['海龟', '#03645d', `<path fill="#53c78b" d="M46 39q-13-35-30-19-5 14 20 23M46 67q-18 31-28 16-4-10 14-18M61 37q19-26 26-11 0 9-18 17M57 70q9 27 25 16 8-10-15-20"/>
    <ellipse fill="#ffe297" cx="41" cy="52" rx="32" ry="26"/><ellipse fill="#38bd95" cx="41" cy="50" rx="30" ry="24"/>
    <path fill="none" stroke="#17786f" stroke-width="4" d="M26 48 34 36 49 38 54 53 44 64 29 61ZM26 48 13 44M34 36 32 28M29 61 23 68M44 64 46 72"/>
    <circle cx="73" cy="51" r="21" fill="#a3ef92"/>${face(73,50,10)}`],
  ['小丑鱼','#006588', `<path fill="#ff933f" d="M15 51Q0 26 17 34L31 42Q44 24 67 29 90 34 91 53 90 76 59 77 40 77 30 63L15 69Q0 75 15 51M42 33Q45 10 66 26L71 32"/>
    <path fill="#fff4d9" d="M33 40Q37 34 44 32 37 52 45 74L34 67Q27 55 33 40M60 29Q68 28 73 31 61 54 73 74L61 77Q48 55 60 29"/>
    <path fill="#f86a29" d="M53 54Q36 49 39 61 43 69 53 54"/>${face(74,50,10)}`]
];
const svg = body=>`<svg viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const shell = svg(`<g transform="translate(3 3)" fill="#74dfff" stroke="#cefbff" stroke-width="3"><path d="M38 79 12 48Q3 35 18 30 18 15 33 20 40 6 50 15 63 7 69 20 85 17 84 32 98 37 85 51L60 79Z"/><path d="M40 72 18 31M46 70 33 20M50 69 50 16M54 70 69 21M59 72 84 32M35 80Q50 66 65 80" fill="none"/><circle cx="50" cy="76" r="9" fill="#eefaff"/></g>`);
const styles = `
.sv-reef{color:#eeffff;background:radial-gradient(ellipse at 50% -20%,#34cfcb77,transparent 58%),linear-gradient(#10639b,#103261 85%,#0d2850);padding:14px clamp(10px,3vw,24px) 20px;position:relative;isolation:isolate;overflow:hidden;border-radius:18px;font-size:14px;text-align:center;line-height:1.5}
.sv-reef:before{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(109deg,transparent 0 8%,#c7ffff0a 9% 14%,transparent 15% 22%),radial-gradient(circle at 17% 65%,#cdfaff77 1px,transparent 2px) 0 0/69px 95px,radial-gradient(circle at 19% 36%,transparent 4px,#cdfaff33 5px,transparent 6px) 0 0/111px 123px}
.sv-reef .r-head{display:flex;align-items:center;justify-content:center;gap:clamp(10px,5vw,28px);font-weight:600;color:#dbfeff;font-variant-numeric:tabular-nums}
.sv-reef .r-head b{font-size:18px;color:white}
.sv-reef button{appearance:none;border:0;cursor:pointer;color:white;font:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.sv-reef button:focus-visible{outline:3px solid #ffda5a;outline-offset:2px}
.sv-reef .r-reset{font-size:14px;color:white;background:#0c376d73;border:1px solid #73eaff55;padding:7px 13px;border-radius:22px}
.sv-reef .r-board{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(6px,1.4vw,12px);margin:16px auto 0;width:min(100%,484px,max(310px,68svh))}
.sv-reef .r-card{position:relative;display:block;width:100%;padding:0;aspect-ratio:1/1.09;background:none;perspective:650px;border-radius:16%;min-width:0}
.sv-reef .r-card span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:16%;border:2px solid #8ceaff90;transition:transform .32s ease;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 0 2px 0 #c2feff38,0 4px 0 #0c285b99}
.sv-reef .r-cover{background:linear-gradient(140deg,#1ba9cd,#1960c5);transform:rotateY(0)}
.sv-reef .r-cover:before{position:absolute;content:"";inset:6%;border-radius:12%;border:1px dashed #b3fdff66}
.sv-reef .r-card svg{display:block;width:84%;max-height:95%;filter:drop-shadow(0 3px 3px #05285a44)}
.sv-reef .r-card .r-cover svg{width:56%}
.sv-reef .r-face{background:radial-gradient(circle at 48% 40%,#ffffff2e,transparent 75%),var(--water);transform:rotateY(-180deg)}
.sv-reef .open .r-face{transform:rotateY(0)}
.sv-reef .open .r-cover{transform:rotateY(180deg)}
.sv-reef .found{cursor:default}
.sv-reef .found .r-face{border-color:#8affd3;box-shadow:0 0 13px #11dcba48}
.sv-reef .found .r-face:after{position:absolute;content:"✓";display:grid;place-items:center;right:-2%;top:-2%;width:25%;aspect-ratio:1;border-radius:50%;font-size:clamp(11px,2vw,17px);background:#8affd3;color:#065451;font-weight:900}
.sv-reef .r-hint{margin:11px 0 0;font-size:14px;color:#e4ffff}
.sv-reef .r-result{margin:14px 0 0;color:#b8ffeb;font-size:17px;font-weight:bold}
@media(hover:hover){.sv-reef .r-card:not(.open):hover .r-cover,.sv-reef .r-reset:hover{filter:brightness(1.16)}}
@media(prefers-reduced-motion:reduce){.sv-reef .r-card span{transition:none}}
@media(max-width:380px){.sv-reef .r-head,.sv-reef .r-hint,.sv-reef .r-reset{font-size:13px}.sv-reef .r-head b{font-size:16px}.sv-reef .r-reset{padding-inline:10px}}
`;

function deal(){
  const deck=Array.from({length:animals.length*2},(_,i)=>i%animals.length);
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  return deck;
}

export function mount(root,api){
  root.innerHTML=`<section class="sv-reef" aria-label="深海翻翻乐"><style>${styles}</style>
    <div class="r-head"><span>配对 <b data-pairs>0</b> / 6</span><span>翻牌 <b data-turns>0</b> 轮</span><button class="r-reset">重新洗牌</button></div>
    <p class="r-hint" role="status"></p>
    <div class="r-board"></div></section>`;
  const $=sel=>root.querySelector(sel);
  const board=$('.r-board'),hint=$('.r-hint'),again=$('.r-reset');
  let turns,pairs,first,busy,timeout,deck;
  function reset(){
    clearTimeout(timeout);
    deck=deal();
    turns=pairs=0;
    first=null;
    busy=false;
    $('[data-pairs]').textContent=$('[data-turns]').textContent='0';
    again.textContent='重新洗牌';
    hint.className='r-hint';
    hint.textContent='翻开两张牌，找到 6 对海洋伙伴。轮数越少分越高！';
    board.innerHTML=deck.map((id,index)=>`<button class="r-card" data-index="${index}" aria-label="第 ${index+1} 张，未翻开">
      <span class="r-cover">${shell}</span>
      <span class="r-face" style="--water:${animals[id][1]}">${svg(animals[id][2])}</span></button>`).join('');
  }
  function select(event){
    const card=event.target.closest('.r-card');
    if(!card || busy || card.classList.contains('open'))return;
    const id=deck[card.dataset.index];
    card.classList.add('open');
    card.setAttribute('aria-label',animals[id][0]);
    if(!first){first=card;api.sound('tap');hint.textContent='找出另一只'+animals[id][0]+'。';return;}
    const prev=first;
    first=null;
    $('[data-turns]').textContent=++turns;
    if(deck[prev.dataset.index]===id){
      for(const c of [prev,card]){
        c.classList.add('found');
        c.setAttribute('aria-label',animals[id][0]+'，已配对');
        c.setAttribute('aria-disabled','true');
        c.tabIndex=-1;
      }
      $('[data-pairs]').textContent=++pairs;
      if(pairs===animals.length){
        const points=Math.round(6000/turns);
        hint.className='r-hint r-result';
        hint.textContent=`全部找齐！本局 ${points} 分`;
        again.textContent='再玩一局';
        api.score(points);
        api.sound('win');
        again.focus({preventScroll:true});
      }else{
        hint.textContent='配对成功！还剩 '+(animals.length-pairs)+' 对。';
        api.sound('good');
        if(event.detail===0)board.querySelector('.r-card:not(.open)')?.focus({preventScroll:true});
      }
    }else{
      busy=true;
      api.sound('fail');
      hint.textContent='记住它们的位置，再试一次！';
      timeout=setTimeout(()=>{
        for(const c of [prev,card]){
          c.classList.remove('open');
          c.setAttribute('aria-label',`第 ${Number(c.dataset.index)+1} 张，未翻开`);
        }
        busy=false;
      },840);
    }
  }
  board.onclick=select;
  again.onclick=()=>{api.sound('tap');reset()};
  reset();
  return ()=>{clearTimeout(timeout); board.onclick=again.onclick=null;root.replaceChildren()};
}
