const course = i => library[i].chapters.flatMap(c => lessons.filter(l=>l.chapter===c.id))
const stats = i => course(i).filter(l=>completed.has(l.id)).length+'/'+course(i).length
const escapeText = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let current, sequence, activeBook
function play(id) {
  current = lessons.find(l=>l.id===id)
  activeBook = library.findIndex(b=>b.chapters.some(c=>c.id===current.chapter))
  sequence=[]
  const q=current, items=course(activeBook)
  const inspect=q.type==='inspect'
  const buttons = q.choices.map((v,k)=>'<button class="'+(inspect?'':'choice')+'" onclick="pick('+k+',this)">'+escapeText(v)+'</button>').join('')
  view('<div class="play"><nav><button onclick="track('+activeBook+')">← '+library[activeBook].name+' 地图</button>'+
    (items.indexOf(q)+1)+' / '+items.length+'</nav><progress value="'+(items.indexOf(q)+1)+'" max="'+items.length+'"></progress><h2>'+
    escapeText(q.title)+'</h2><p>'+escapeText(q.prompt)+'</p>'+
    (q.label?'<div class="label">MAISON CURIO<strong>'+escapeText(q.label)+'</strong>2023 · France</div>':'')+
    '<div id="opts">'+(inspect?'<div class="label">MAISON CURIO'+buttons+'</div>':buttons)+'</div><div id="tip" aria-live="polite"></div><div id="result" aria-live="polite"></div></div>')
}
function pick(k,button) {
  const q=current, inspect=q.type==='inspect', order=q.type==='order'
  if(inspect) {
    button.className='active'
    if(!sequence.includes(k))sequence.push(k)
    tip.innerText=q.answer[k]+' · '+sequence.length+'/'+q.choices.length
    if(sequence.length!==q.choices.length || result.innerHTML)return
  } else {
    if(k!==(order?q.answer[sequence.length]:q.answer)) {
      tip.innerText=q.hints?.[k] || (order?'这一步还早，试试另一个动作。':'再看一眼题目里的线索，换个答案试试。')
      return
    }
    tip.innerText=''
    sequence.push(k)
    button.disabled=true
    button.className='choice active'
    if(order)button.innerText=sequence.length+' · '+q.choices[k]
    if(order && sequence.length<q.choices.length)return
    opts.innerText='✓ '+sequence.map(n=>q.choices[n]).join(' → ')
  }
  const fresh=!completed.has(q.id)
  completed.add(q.id)
  const saved=saveProgress()
  score.innerText='✧ '+total()*10+' XP　收藏册 ↗'
  const i=activeBook, book=library[i], items=course(i)
  const next=items.slice(items.indexOf(q)+1).concat(items).find(l=>!completed.has(l.id))
  const action=next?'play(\''+next.id+'\')':'collection()'
  result.innerHTML='<aside>'+(fresh?'+10 XP · 已收藏':'✓ 已复习')+(!saved?' · 浏览器未保存进度':'')+
    '<p>'+escapeText(q.explanation)+'</p></aside><button class="pill dark" onclick="'+action+'">'+(next?'下一关':'查看收藏')+
    ' →</button><p><a target="_blank" rel="noopener" href="'+escapeText(q.source||book.reference)+'">延伸阅读 ↗</a></p>'
}
