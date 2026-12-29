const catalog = [
  ['hongwu','洪武','动作','10 分钟','从濠州起兵，统率四将，平定江南。','从布衣到帝王 朱元璋 元末 明朝 称帝 打怪 升级 策略 志怪 RPG'],
  ['bloom','花园小径','益智','3 分钟','旋转石板，接通水路，让小花盛开。','拼图 水管 旋转 鲜花'],
  ['hop','月兔蹦蹦跳','动作','1 分钟','踩着云朵，陪小兔跳进月光里。','跳跃 兔子 月亮'],
  ['reef','深海翻翻乐','益智','2 分钟','翻开卡片，帮海底的小伙伴找到彼此。','记忆 翻牌 海龟 配对'],
  ['stack','云朵叠叠高','休闲','1 分钟','看准时机放下小屋，把彩色小镇叠上云端。','高楼 叠楼 房子 建造'],
  ['candy','星糖消消乐','休闲','2 分钟','点一点相连的同色软糖，消出高分。','消除 糖果'],
  ['stars','星图一笔画','益智','3 分钟','用一条不重复的线点亮整片星空。','连线 星座 解谜'],
  ['glow','萤火森林','休闲','25 秒','趁萤火虫发光时，轻点收集。','萤火虫 反应 夜晚'],
  ['flight','星际喵航员','动作','2 分钟','驾驶喵喵号，躲开陨石，收集沿途的星星！','太空猫 飞行 飞船 躲避']
].map(([id,name,category,time,desc,keywords])=>({id,name,category,time,desc,keywords}))
const byId = new Map(catalog.map(game=>[game.id,game]))
const picks = ['flight','bloom','stack'].map(id=>byId.get(id))
const views = {home:'全部游戏',favorites:'我的收藏',recent:'最近玩过'}
const categories = {全部:'',休闲:'#ffbe88',益智:'#71e0ce',动作:'#ba9eff'}
const $ = s=>document.querySelector(s)
const all = s=>[...document.querySelectorAll(s)]
const icon = id=>`<svg aria-hidden="true" class="icon"><use href="#${id}"/></svg>`
const query = $('#query'), modal = $('#gameplay'), arena = $('#arena')
const mobile = $('.mobile-search')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const storeKey = 'shuyanverse:v1'
let stored = {}
try { stored=JSON.parse(localStorage.getItem(storeKey))||{} } catch {}
const readList = data=>Array.isArray(data)?[...new Set(data)].filter(id=>byId.has(id)):[]
const favorites = new Set(readList(stored.favorites))
let recent = readList(stored.recent), audioOn=stored.sound!==false
const scores = Object.fromEntries(catalog.map(({id})=>[id,Number.isSafeInteger(stored.scores?.[id])?stored.scores[id]:0]))
let temporary=false, timer
function save(){
  try{localStorage.setItem(storeKey,JSON.stringify({favorites:[...favorites],recent,scores,sound:audioOn}))}
  catch{temporary=true}
}
function notify(text){
  const el=$('.toast')
  el.textContent=text+(temporary?'（仅本次有效）':'')
  el.classList.add('show')
  clearTimeout(timer)
  timer=setTimeout(()=>el.classList.remove('show'),1600)
}

// Short synthesized interface and scoring sounds. Audio never starts before a gesture.
let context
function sound(kind='tap'){
  if(!audioOn)return
  try{
    context ||= new (window.AudioContext||window.webkitAudioContext)()
    if(context.state==='suspended')context.resume().catch(()=>{})
    const osc=context.createOscillator(),amp=context.createGain(), t=context.currentTime
    const [a,b,len]=({tap:[470,610,.065],good:[670,950,.11],win:[540,1200,.21],fail:[235,90,.17]})[kind]||[480,720,.08]
    osc.frequency.setValueAtTime(a,t)
    osc.frequency.exponentialRampToValueAtTime(b,t+len)
    amp.gain.setValueAtTime(.001,t)
    amp.gain.exponentialRampToValueAtTime(.055,t+.009)
    amp.gain.exponentialRampToValueAtTime(.0001,t+len)
    osc.connect(amp).connect(context.destination)
    osc.start(t);osc.stop(t+len)
  }catch{}
}
function volume(){
  for(const el of all('.audio')){
    el.innerHTML=icon(audioOn?'sound':'mute')
    el.title=audioOn?'关闭音效':'打开音效'
    el.setAttribute('aria-label',el.title)
  }
}
all('.audio').forEach(el=>el.onclick=()=>{
  audioOn=!audioOn;volume();save();sound('good')
})
volume()

let view='home', category='全部', index=0
function mark(el,id){
  const on=favorites.has(id)
  el.dataset.fav=id
  el.title=(on?'取消收藏':'收藏')+'《'+byId.get(id).name+'》'
  el.setAttribute('aria-label',el.title)
  el.setAttribute('aria-pressed',String(on))
}
function like(id){
  const removing=favorites.has(id)
  if(removing)favorites.delete(id)
  else favorites.add(id)
  save();sound(removing?'tap':'good')
  notify(removing?'已取消收藏':'已加入我的收藏')
  all('[data-fav="'+id+'"]').forEach(el=>mark(el,id))
  if(view==='favorites'){
    const current=all('.card>.fav').findIndex(el=>el.dataset.fav===id)
    list()
    const buttons=all('.card>.fav')
    ;(buttons[Math.min(current,buttons.length-1)]||$('#reset')).focus({preventScroll:true})
  }
}

$('.dots').innerHTML=picks.map((g,i)=>`<button aria-label="切换到${g.name}" data-slide="${i}"></button>`).join('')
function slide(i){
  index=(i+picks.length)%picks.length
  const game=picks[index]
  $('#hero-name').textContent=game.name
  $('#hero-copy').textContent=game.desc
  $('#hero-image').src='assets/'+(index===0?'hero':game.id)+'.webp'
  $('.hero').classList.toggle('variant',index!==0)
  all('[data-slide]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===index)))
  mark($('#like'),game.id)
}
$('.prev').onclick=()=>slide(index-1)
$('.next').onclick=()=>slide(index+1)
all('[data-slide]').forEach((b,i)=>b.onclick=()=>slide(i))
$('#like').onclick=()=>like(picks[index].id)
$('#start').onclick=()=>launch(picks[index].id)
let pointer
$('.hero').addEventListener('touchstart',e=>pointer=e.touches[0],{passive:true})
$('.hero').addEventListener('touchend',e=>{
  if(!pointer)return
  const dx=e.changedTouches[0].clientX-pointer.clientX,dy=e.changedTouches[0].clientY-pointer.clientY
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)slide(index+(dx<0?1:-1))
  pointer=null
},{passive:true})
slide(0)
$('.filters').innerHTML=Object.keys(categories).map(k=>`<button data-category="${k}">${k}</button>`).join('')
all('[data-category]').forEach(el=>el.onclick=()=>{category=el.dataset.category;list()})

function card(g){
  const el=document.createElement('article')
  el.className='card'
  el.innerHTML=`<button class="card-open" data-open="${g.id}" aria-label="玩${g.name}，${g.category}，约${g.time}">
    <span class="cover"><img src="assets/${g.id}.webp" width="785" height="488" alt=""></span>
    <span class="card-info"><span class="caption"><strong class="card-name">${g.name}</strong>
      <span class="meta"><span class="tag" style="--color:${categories[g.category]}">${g.category}</span><i></i>${icon('time')}${g.time}</span>
    </span><span class="circle mini-play">${icon('play')}</span></span>
    </button><button class="circle fav">${icon('heart')}</button>`
  mark(el.querySelector('.fav'),g.id)
  return el
}
$('.cards').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.fav)like(b.dataset.fav)
  else if(b.dataset.open)launch(b.dataset.open)
}
function list(){
  const search=query.value.trim().toLowerCase()
  const pool=view==='favorites'?[...favorites].reverse().map(id=>byId.get(id)):view==='recent'?recent.map(id=>byId.get(id)):catalog
  const games=pool.filter(g=>(category==='全部'||category===g.category)&&[g.id,g.category,g.keywords,g.name,g.desc].join(' ').toLowerCase().includes(search))
  $('.hero').hidden=view!=='home'||!!search
  $('#shelf-title span').textContent=search?'搜索结果':views[view]
  $('#shelf-title use').setAttribute('href','#'+(search?'search':view==='home'?'grid':view==='favorites'?'heart':'history'))
  all('[data-category]').forEach(el=>el.setAttribute('aria-pressed',String(category===el.dataset.category)))
  $('.cards').replaceChildren(...games.map(card))
  $('.blank').hidden=games.length>0
  if(!games.length){
    const [title,hint]=pool.length?['没有找到相关游戏','换个关键词，或者试试其他分类。']:
      view==='favorites'?['还没有收藏游戏','点击封面上的爱心，把喜欢的游戏放在这里。']:['还没有游玩记录','打开一款游戏后，就能在这里再次找到它。']
    $('.blank h3').textContent=title
    $('.blank p').textContent=hint
  }
  $('#count').textContent=`找到 ${games.length} 款游戏`
}
function searchMode(open){
  mobile.setAttribute('aria-expanded',String(open))
  mobile.setAttribute('aria-label',open?'关闭搜索':'打开搜索')
  mobile.innerHTML=icon(open?'x':'search')
  if(open)query.focus()
  else {query.value='';list()}
}
mobile.onclick=()=>searchMode(mobile.getAttribute('aria-expanded')!=='true')
query.oninput=list
query.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();searchMode(false);if(mobile.offsetWidth)mobile.focus();else query.blur()}
  if(e.key==='Enter')$('.card-open')?.focus()
}
function navigate(v){
  view=Object.hasOwn(views,v)?v:'home'
  for(const el of all('[data-page]')){
    if(el.dataset.page===view)el.setAttribute('aria-current','page')
    else el.removeAttribute('aria-current')
  }
  category='全部';searchMode(false);window.scrollTo(0,0)
}
all('.views a,.brand').forEach(el=>el.onclick=()=>{if(location.hash===el.hash)navigate(el.hash.slice(1))})
$('#reset').onclick=()=>{if(view==='home')navigate('home');else location.hash='home'}
$('#to-top').onclick=()=>window.scrollTo({top:0,behavior:motion.matches?'auto':'smooth'})
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!modal.open&&document.activeElement!==query){
    e.preventDefault()
    if(mobile.offsetWidth)searchMode(true)
    else query.focus()
  }
})

// Only import the selected game. A generation token rejects late network responses after closing.
let active='',cleanup,opener,serial=0
function closeGame(){
  serial++
  if(cleanup)cleanup()
  cleanup=null
  active=''
  arena.replaceChildren()
  modal.close()
  if(view==='recent')list()
  if(opener?.isConnected)opener.focus({preventScroll:true})
  else if(opener?.dataset.open)$('[data-open="'+opener.dataset.open+'"]')?.focus({preventScroll:true})
  opener=null
}
async function openGame(id){
  const n=++serial
  active=id;opener=document.activeElement
  $('#game-title').textContent=byId.get(id).name
  const best=()=>{$('#best span').textContent=scores[id];$('#best').setAttribute('aria-label','本机最高分 '+scores[id])}
  best()
  arena.innerHTML='<div class="retry" role="status">正在载入游戏…</div>'
  modal.showModal();modal.scrollTop=0
  try{
    const mod=await import('./games/'+id+'.js')
    if(n!==serial)return
    cleanup=mod.mount(arena,{best:scores[id],sound,audioOn,leave,score(value){
      if(n===serial&&Number.isSafeInteger(value)&&value>scores[id]){scores[id]=value;best();save()}
    }})
    recent=[id,...recent.filter(i=>i!==id)]
    save()
  }catch(err){
    if(n!==serial)return
    console.error(err)
    arena.innerHTML='<div class="retry">游戏加载失败，请检查网络后重试。<br><button class="plain">重新加载</button></div>'
    $('.retry button').onclick=()=>location.reload()
  }
}
function launch(id){
  if(!byId.has(id)||modal.open)return
  sound()
  history.pushState({fromLobby:true},'','#play/'+id)
  openGame(id)
}
function leave(){
  if(history.state?.fromLobby)history.back()
  else {history.replaceState(null,'','#home');closeGame()}
}
$('#close').onclick=leave
modal.oncancel=e=>{e.preventDefault();leave()}
function route(){
  const v=location.hash.slice(1)
  if(v.startsWith('play/')&&byId.has(v.slice(5))){
    if(active===v.slice(5))return
    if(modal.open)closeGame()
    openGame(v.slice(5))
    return
  }
  const next=Object.hasOwn(views,v)?v:'home'
  if(modal.open){closeGame();if(view===next)return}
  navigate(next)
}
window.addEventListener('hashchange',route)
navigate('home')
route()
