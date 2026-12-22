const $ = selector => document.querySelector(selector)
const page = $('#page')
const nav = $('#nav')
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>'
const art = s => s.art == null ? '' : `<div class="art a${s.art}"></div>`
const date = s => (s.id==='my-son'||s.id==='hoi-an'?'c. ':'')+s.year+(s.year<1000?' CE':'')
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
const key = 'vietchronicle:saved'
let saved = new Set()
try {saved = new Set(JSON.parse(localStorage.getItem(key)))} catch {}
function saveButton(s,card=false){
 const active=saved.has(s.id)
 return `<button class="${card?'pin':''}" data-id="${s.id}" aria-label="Save ${s.title}" aria-pressed="${active}"><svg><use href="#save"/></svg>${card?'':active?'Saved':'Save'}</button>`
}
let offset=0
function feature(){
 const items=stories.filter(s=>s.art!=null)
 $('#cards').innerHTML=[0,1,2].map(i=>{
  const s=items[(offset+i)%items.length]
  return `<div class="card"><a href="#${s.id}">${art(s)}<small>${s.group} · ${date(s)}</small><h3>${s.title}</h3></a>${saveButton(s,true)}</div>`
 }).join('')
}
function menu(open){
 nav.classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button')
 menu(button===$('#menu')&&!nav.classList.contains('open'))
 if(!button)return
 if(button.dataset.step){
  offset=(offset+Number(button.dataset.step)+stories.filter(s=>s.art!=null).length)%stories.filter(s=>s.art!=null).length
  feature()
 }
 const id=button.dataset.id
 if(!id)return
 saved.has(id)?saved.delete(id):saved.add(id)
 try {localStorage.setItem(key,JSON.stringify([...saved]))} catch {}
 button.outerHTML=saveButton(stories.find(s=>s.id===id),button.classList.contains('pin'))
 $(`[data-id="${id}"]:not(.pin)`)?.focus()
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const names={timeline:'Timeline',people:'People',places:'Places',culture:'Culture',saved:'Saved stories',find:'Search the archive'}
const chronological=stories.slice().sort((a,b)=>a.year-b.year)
let query='',era='0',previous='home'
function list(route){
 const items=chronological.filter(s=>{
  if(route==='saved')return saved.has(s.id)
  if(route==='find')return fold([s.title,s.intro,s.year,s.group,s.body].join(' ')).includes(fold(query.trim()))
  if(route==='timeline')return !Number(era)||s.year>=Number(era)&&s.year<({1:1000,1000:1800,1800:1945,1945:Infinity})[era]
  return s.group===names[route]
 })
 $('#results').innerHTML=items.map(s=>`<a class="entry" href="#${s.id}"><b>${date(s)}</b><div><h3>${s.title}</h3><span>${s.intro}</span></div>${arrow}</a>`).join('')||
 (route==='saved'?'Use the bookmark button on a story to save it in this browser.':'No stories found. Try another name or year.')
}
function render(){
 const route=location.hash.slice(1)||'home'
 const story=stories.find(s=>s.id===route)
 const section=Object.hasOwn(names,route)?route:'home'
 const home=!story&&section==='home'
 menu(false)
 $('#landing').hidden=!home
 page.hidden=home
 page.innerHTML=''
 document.title=(story?.title||names[section]||'Vietnam Through Time')+' | VietChronicle'
 document.querySelectorAll('header a').forEach(a=>{
  if(a.hash==='#'+(story?story.group.toLowerCase():section))a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 })
 if(home)feature()
 else if(story){
  const s=story
  const back=previous==='home'?'home':previous
  page.innerHTML=`<article><a class="back" href="#${back}">← ${names[back]||'Home'}</a>
   <div class="row"><small>${s.group} · ${date(s)}</small>${saveButton(s)}</div>
   <h1>${s.title}</h1>${art(s)}<p><b>${s.intro}</b></p>
   ${s.body.split('\n').map(p=>'<p>'+p+'</p>').join('')}
   <a href="${s.url}" target="_blank" rel="noopener">Further reading · ${new URL(s.url).hostname} ↗</a></article>`
 }else{
  page.innerHTML=`<div class="label">VietChronicle</div><h1>${names[section]}</h1>
   ${section==='find'?'<input type="search" aria-label="Search stories" placeholder="Search a name, place, or year…">':''}
   ${section==='timeline'?'<select aria-label="Period"><option value="0">All periods</option><option value="1">Before 1000</option><option value="1000">1000–1799</option><option value="1800">1800–1944</option><option value="1945">Since 1945</option></select>':''}
   <div id="results" aria-live="polite"></div>`
  if($('input')){
   $('input').value=query
   $('input').oninput=e=>{query=e.target.value;list(section)}
  }
  if($('select')){
   $('select').value=era
   $('select').onchange=e=>{era=e.target.value;list(section)}
  }
  list(section)
 }
 if(!story)previous=section
 if(section==='find')$('input').focus()
 else $('main').focus({preventScroll:true})
 scrollTo(0,0)
}
window.addEventListener('hashchange',render)
render()
