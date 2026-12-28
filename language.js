(()=>{
 const root=document.documentElement,btn=document.getElementById('lang')
 function read(){
  return new URLSearchParams(location.search).get('lang')==='zh'?'zh-CN':'en'
 }
 function set(code){
  const zh=code==='zh-CN'
  root.lang=zh?'zh-CN':'en'
  document.querySelectorAll('a[href]').forEach(a=>{
   const url=new URL(a.href,location.href)
   if(url.origin!==location.origin||a.hasAttribute('download')||a.getAttribute('href').startsWith('#'))return
   if(zh)url.searchParams.set('lang','zh')
   else url.searchParams.delete('lang')
   a.href=url.href
  })
  btn.textContent=zh?'EN':'中文'
  btn.lang=zh?'en':'zh-CN'
  btn.setAttribute('aria-label',zh?'Switch to English':'切换至中文')
  document.querySelectorAll('[data-zh]').forEach(el=>{
   if(!el.dataset.en)el.dataset.en=el.innerHTML
   if(zh)el.textContent=el.dataset.zh
   else el.innerHTML=el.dataset.en
  })
  if(document.getElementById('spread')){
   en=!zh
   show(0)
  }
 }
 btn.onclick=()=>{
  const code=root.lang==='en'?'zh-CN':'en'
  const url=new URL(location.href)
  if(code==='zh-CN')url.searchParams.set('lang','zh')
  else url.searchParams.delete('lang')
  history.replaceState(null,'',url)
  set(code)
 }
 set(read())
 window.addEventListener('pageshow',()=>set(read()))
 const panels=document.querySelectorAll('.stack section')
 function expand(section,open){
  section.querySelector('button').setAttribute('aria-expanded',String(open))
  section.querySelector('.pane').hidden=!open
 }
 panels.forEach(section=>{
  const control=section.querySelector('button')
  control.onclick=()=>expand(section,control.getAttribute('aria-expanded')!=='true')
  document.querySelector('nav a[href="#'+section.id+'"]').onclick=()=>{
   expand(section,true)
   section.querySelector('.pane').scrollTop=0
  }
 })
 window.addEventListener('hashchange',()=>panels.forEach(s=>{if('#'+s.id===location.hash)expand(s,true)}))
})()
