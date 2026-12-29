const maps = [["Wine","葡萄酒","看懂酒标","葡萄品种","风土与种植","酿造工艺","世界产区","餐酒搭配"],["Ocean","海洋","风如何造浪","海底地形","读懂浪况","冲浪文化"],["Design","设计","材料与触感","家具史","工业设计","经典器物"],["Food","饮食","味觉","发酵","奶酪家族","地方菜系"],["Music","音乐","节奏与律动","乐器音色","流派谱系","听懂混音"]]
function view(s){app.innerHTML=s;score.innerText='✧ '+total()*10+' XP　收藏册 ↗';scrollTo(0,0);app.getAnimations().forEach(a=>a.cancel());app.animate([{opacity:.4},{opacity:1}],250)}
function art(i){let c=['#f4bc82','#96c7cf','#e1a182','#edcd79','#b7b0cd'][i];return '<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="300" fill="'+c+'"/>'+[
'<circle cx="335" cy="85" r="56" fill="#ffe8a2"/><path fill="#c76a4d" d="M0 120Q80 60 230 137T480 91V300H0"/><path fill="#954238" d="M0 177Q260 102 480 152V300H0"/><path fill="#e2ac52" d="M0 116Q230 162 480 276V300H0"/><path d="M181 150v-39h83v48M215 151V92h29v65" fill="#ffdeb0"/><path d="M168 113l18-17h73l17 17M209 93l20-18 21 18M221 151v-17q8-14 16 0v20" fill="#622338"/>'+[142,160,287,303,410].map((x,j)=>'<ellipse cx="'+x+'" cy="121" rx="8" ry="'+(32+j*3)+'" fill="#263e36"/>').join('')+'<path fill="#46604a" d="M0 268Q200 162 480 139V300H0"/>'+Array.from({length:17},(_,k)=>'<path fill="#a7a354" d="M'+(k*44-150)+' 310L'+(264+k*14)+' '+(180-k*2)+'l-4 2L'+(k*44-177)+' 310"/>').join('')+'<path fill="#223d37" d="M0 193Q180 213 298 300H0"/>',
'<circle cx="330" cy="90" r="53" fill="#fff2c8"/>'+['#3888a2','#135569','#123b52'].map((x,j)=>'<path fill="'+x+'" transform="translate(0 '+j*48+')" d="M0 150Q70 235 198 130T390 118Q260 100 310 163T500 130V300H0"/>').join(''),
'<path fill="#873e30" d="M92 300V150a110 110 0 0 1 220 0v150"/><path fill="#f3c288" d="M160 300V156a76 76 0 0 1 152 0v144"/><path fill="#513338" d="M213 300v-42h42v-42h42v-42h42v-42h42v-42h42v210"/>',
'<circle cx="220" cy="150" r="136" fill="#fff0cd"/><circle cx="220" cy="150" r="111" fill="#df793f"/>'+[0,60,120,180,240,300].map(a=>'<path transform="rotate('+a+' 220 150)" d="M220 150V39" stroke="#ffeaba" stroke-width="8"/>').join('')+'<path fill="#455d39" d="M220 150Q263 21 400 67Q345 171 220 150"/>',
'<circle cx="240" cy="167" r="151" fill="#272033"/>'+[90,101,112,123,134].map(r=>'<circle cx="240" cy="167" r="'+r+'" fill="none" stroke="#665974"/>').join('')+'<circle cx="240" cy="167" r="61" fill="#ee805a"/><circle cx="240" cy="167" r="9" fill="#272033"/>'
][i]+'</svg>'}
function worlds(){return '<div class="row"><h2>More worlds</h2><small>地图预览 · 04</small></div><div class="grid">'+maps.slice(1).map(([n,t],j)=>'<button class="tile" style="background:'+['#dce9e8','#f5ded0','#f7eac7','#e6e1ef'][j]+'" onclick="route('+(j+1)+')">'+art(j+1)+'<h3>'+n+'</h3><small>'+t+' ↗</small></button>').join('')+'</div>'}
const palette=['#eac994','#a7c4a3','#ecac73']
function poster(i){return '<svg viewBox="0 0 320 160" style="display:block;width:100%;max-height:195px"><circle cx="160" cy="80" r="72" fill="#fff0c5"/>'+[
'<path d="M211 70Q276 55 239 97L209 108" fill="none" stroke="#773727" stroke-width="12"/><path fill="#bd432a" d="M96 58H224Q225 135 160 135T96 58"/><ellipse cx="160" cy="58" rx="64" ry="21" fill="#fff9df"/><ellipse cx="160" cy="60" rx="54" ry="16" fill="#502823"/><path d="M133 58q15 26 45 0q-4-10-20-1q-13-10-25 1" fill="#f4d190"/>',
'<path d="M134 146Q145 28 258 21Q166 58 134 146M134 146Q127 28 59 12Q144 23 134 146M130 125Q76 56 39 88Q78 41 130 125" fill="#235842"/><path d="M168 32h25v36q24 13 24 36v37h-73v-37q0-23 24-36" fill="#954124"/><path d="M150 93h61v37h-61z" fill="#efb93b"/><circle cx="181" cy="111" r="13" fill="#a63826"/>',
'<path fill="#913920" d="M97 63h126l-9 74H106z"/><path fill="#f09a23" d="M101 63h118l-5 41H106z"/><path fill="#fffbe0" opacity=".7" d="M115 55l39-12 12 39-39 12zM177 54l31 13-13 31-31-13z"/><path fill="none" stroke="#49272b" stroke-width="5" d="M93 31h134l-12 107H105z"/>'][i]+'</svg>'}
function home(){view('<small>THE CURIOSITY ATLAS　 /　兴趣地图</small>'+'<h2>Drinks · 饮品地图</h2><div class="grid" style="grid-template-columns:repeat(2,1fr)">'+card(0)+'<button class="tile" style="background:#592139;color:#fff3d5" onclick="bar()">'+art(0).replace('<svg','<svg style="display:block;height:clamp(85px,21vw,195px)"')+'<h3>Alcohol</h3><small>酒类 · 3 条路线 →</small></button></div><button class="line" onclick="shelf()">Reading room · 四本书的学习地图 ↗</button><h2>Quick start</h2><button class="line" onclick="route(0)">01　Wine <b>看懂一张法国酒标</b>→</button>'+library.slice(0,3).map((t,i)=>'<button class="line" onclick="track('+i+')">0'+(i+2)+'　'+t.name+' <b>'+course(i)[0].title+'</b>→</button>') .join('')+worlds())}
function bar(){view(back+'<h2>Alcohol · 酒类</h2><p>葡萄汁发酵可以成为葡萄酒。换成甘蔗或谷物，再多走一步蒸馏，就进入了另一个世界。</p><button class="hero" onclick="route(0)"><div class="copy"><small>发酵酒 · '+stats(3)+'</small><h1>Wine</h1>探索葡萄酒 →</div>'+art(0)+'</button><h2>Spirits · 蒸馏酒</h2><div class="grid" style="grid-template-columns:1fr 1fr">'+card(1)+card(2)+'</div><h2>下一批地图 · 预览</h2>发酵酒　Beer · Sake · Cider<br>蒸馏酒　Gin · Brandy · Tequila')}
const back='<nav><button onclick="home()">← 全部地图</button>CURIO　/　ATLAS</nav>'
function route(i) {
  if(!i)return track(3)
  const [name,title,...topics]=maps[i]
  view(back+'<h2>'+name+' · '+title+'</h2>地图预览 · 课程筹备中'+topics.map(v=>'<div class="line">'+v+'</div>').join(''))
}
function card(i) {
  return '<button class="tile" style="background:'+palette[i]+'" onclick="track('+i+')">'+poster(i)+'<h3>'+library[i].name+'</h3><small>'+['咖啡','朗姆酒','威士忌'][i]+' · '+stats(i)+' →</small></button>'
}
function shelf(){
  view(back+'<h2>Reading room</h2>从一本书出发，挑一个问题。'+library.map((b,i)=>
    '<button class="line" onclick="track('+i+')"><b><small>'+b.name+'</small><h3>'+b.title+'</h3>'+b.author+'</b>↗</button>').join(''))
}
function linkLesson(q,detail=false) {
  return '<button class="choice" onclick="play(\''+q.id+'\')">'+(completed.has(q.id)?'✓ ':'○ ')+escapeText(q.title)+
    (detail?'<p>'+escapeText(q.explanation)+'</p>':'')+' →</button>'
}
function track(i) {
  const b=library[i]
  view('<nav><button onclick="home()">← 兴趣地图</button><button onclick="shelf()">四本书 ↗</button></nav><h2>'+b.name+
    ' · 学习地图</h2><aside><small>READING GUIDE　/　'+(b.key==='rum'?'章节摘要':'目录导读')+'</small><h3>'+b.title+'</h3>'+b.author+
    '　<a target="_blank" rel="noopener" href="'+b.url+'">查阅来源 ↗</a><br>按章节主题重组，问题与小课为原创。</aside><p>已玩 '+stats(i)+' 关 · 点章节展开</p>'+
    b.chapters.map((c,j)=>{
      const qs=lessons.filter(l=>l.chapter===c.id)
      return '<details '+(qs.length?'open':'')+'><summary style="cursor:pointer;padding:15px 0;border-top:1px solid #cec5b5"><b>0'+(j+1)+'　'+c.name+
        '</b>　<small>'+(qs.length?qs.length+' 关开放':'待补课')+'</small></summary>'+c.question+'<p style="color:#746657">'+c.topics+'</p>'+
        qs.map(q=>linkLesson(q)).join('')+'</details>'
    }).join('')+'<button class="line" onclick="bar()">酒类总地图 →</button>')
}
function collection(){
  view(back+'<h2>我的收藏 · '+total()+'/'+lessons.length+'</h2>'+(total()?library.map((b,i)=>{
    const items=course(i).filter(l=>completed.has(l.id))
    return items.length?'<h3>'+b.name+'</h3>'+items.map(q=>linkLesson(q,true)).join(''):''
  }).join(''):'<p>闯过一关，就能收下一张知识卡。</p>')+
    (originalIDs[3].every(id=>completed.has(id))?'<aside>下一站 · 现实中的酒铺<br>找两张写着 Chablis 的酒标。遮住价格，你能从哪几个词判断它们的区别？</aside>':'')+
    '<button class="pill dark" onclick="shelf()">Reading room →</button>')
}
home()
