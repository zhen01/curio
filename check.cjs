const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const code=['content','progress','engine','more'].map(f=>fs.readFileSync('dist/'+f+'.js','utf8')).join('\n')
function run(data){
 const el={getAnimations:()=>[],animate(){}}
 const ctx=vm.createContext({localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},app:el,score:{},scrollTo(){},opts:{},result:{},tip:{},window:{addEventListener(){}}})
 vm.runInContext(code,ctx)
 return s=>vm.runInContext(s,ctx)
}
const db={curio1:'[0,1,2]',curioExtra:JSON.stringify([0,1,2].flatMap(i=>[0,1,2].map(j=>i+'-'+j)))}
let read=run(db)
assert.equal(read('total()'),12)
assert.equal(read('originalIDs.flat().every(id=>completed.has(id)&&lessons.some(q=>q.id===id))'),true)
assert.equal(read('completed.has("wine-dry")'),false)
const empty={}
read=run(empty)
assert.equal(read('total()'),0)
const qs=read('lessons')
assert.equal(new Set(qs.map(q=>q.id)).size,qs.length)
assert.equal(read('library.flatMap((_,i)=>course(i)).length'),qs.length)
read('bar(); shelf(); route(1); library.forEach((_,i)=>track(i))')
for(const q of qs){
 assert.match(q.id,/^[a-z0-9-]+$/)
 assert.ok(q.title&&q.prompt&&q.explanation&&q.choices.length>1)
 assert.match(read('current=lessons.find(q=>q.id==="'+q.id+'"); current.source||library.find(b=>b.chapters.some(c=>c.id===current.chapter)).reference'),/^https:\/\//)
 const keys=q.choices.map((_,i)=>i)
 const sequence=q.type==='order'?q.answer:q.type==='choice'?[q.answer]:keys
 if(q.type==='order')assert.deepEqual([...sequence].sort(),[...keys].sort())
 if(q.type==='inspect')assert.equal(q.answer.length,keys.length)
 for(let repeat=0;repeat<2;repeat++){
  read('result.innerHTML="";play("'+q.id+'")')
  if(q.type!=='inspect'){
   const prev=read('total()')
   read('pick('+keys.find(k=>k!==sequence[0])+',{})')
   assert.equal(read('total()'),prev)
  }
  for(const k of sequence){assert.ok(keys.includes(k));read('pick('+k+',{})')}
  assert.ok(read('result.innerHTML.includes("延伸阅读")'))
 }
}
read=run(empty)
assert.equal(read('total()'),qs.length)
read('collection()')
assert.equal(read('score.innerText'), '✧ '+qs.length*10+' XP　收藏册 ↗')
console.log('Passed',qs.length,'lessons, replays, legacy migration and reload')
