const tracks=[
['Coffee','咖啡','咖啡果 → 处理法 → 读豆袋','https://www.intracen.org/sites/default/files/uploadedFiles/intracenorg/Content/Publications/ITC_Coffee_4th_Report_20210930_web_pages.pdf#page=119','ITC · The Coffee Guide',[
['咖啡豆藏在哪儿？','摘下一颗红透的咖啡果，咬开果皮和果肉。我们早上磨碎的，到底是哪一层？',['晒干的果皮','里面的种子','凝固的果汁'],1,'一颗咖啡果里通常有两粒种子，平面相对，像两个人背靠背。我们叫它「豆」，其实它在果子里的角色更像苹果籽。烘焙之前，还要先把种子和包在外面的东西分开。'],
['给收成排个顺序','你接手了一小批咖啡果，决定做传统日晒 Natural。按先后点选三个动作。',['去掉干果皮和果肉','采下成熟果实','整果摊开干燥'],[1,2,0],'想象把葡萄晒成葡萄干，再把籽取出来。日晒的关键是果肉陪着种子一起干燥。水洗 Washed 则通常先去果皮果肉，再去除黏滑的果胶层，之后才干燥。两种都可能用太阳晒。'],
['豆袋上的隐藏线索','两袋豆来自同一座庄园。你想试试果肉陪着种子一起干燥的那袋，应该选哪个词？',['Washed','Natural','Light Roast'],1,'Natural 讲的是处理法，Light Roast 说的是烘焙程度。下次看豆袋，试着把产地、处理法和烘焙度分开读。想比较处理法，可以找同庄园、同品种、相似烘焙度的两袋豆，先闻再尝。']]],
['Rum','朗姆酒','甘蔗 → 发酵与蒸馏 → 加勒比海','https://www.wirspa.com/rum-making/creating-true-rum/','WIRSPA · Creating True Rum',[
['糖厂里剩下了什么？','把甘蔗汁熬浓，让糖结晶，再把糖晶分离。剩下那锅深褐色、黏得像墨水的东西，叫什么？',['Molasses 糖蜜','Malt 麦芽','Caramel 焦糖'],0,'糖蜜是制糖后留下的浓稠糖浆，里面还有酵母能利用的糖。对糖厂来说，这是副产品。走到隔壁的朗姆酒厂，它就成了原料。'],
['是谁造出了酒精？','把糖蜜变成朗姆酒，按发生顺序点选。',['蒸馏，浓缩酒精','糖蜜加水稀释','酵母发酵'],[1,2,0],'酵母吃掉一部分糖，产生酒精和二氧化碳。蒸馏利用挥发性的差异，把已有的酒精和部分香气物质集中起来。原料很甜，不能据此判断成品有多甜。'],
['绕过糖厂的另一条路','在马提尼克岛，你看到酒标上写着 Rhum agricole。沿着原料往回找，你更可能先遇到什么？',['糖蜜储罐','鲜榨甘蔗汁','发芽的大麦'],1,'这条路线直接从新鲜甘蔗汁出发。把它和糖蜜朗姆并排看，两者都有甘蔗这个祖先，分岔点在于制糖这一步。下次看酒标，留意 jus de canne（甘蔗汁）。']]],
['Whiskey','威士忌','苏格兰篇 · 麦芽 → 酒厂 → 调和','https://www.scotch-whisky.org.uk/discover-scotch/enjoying-scotch/scotch-whisky-categories/','Scotch Whisky Association',[
['Single 究竟在数什么？','一位调酒师把同一家苏格兰酒厂的 12 桶麦芽威士忌混在一起。假设其他条件都合规，它还能叫 Single Malt Scotch 吗？',['不能，只能用一桶','能，来自同一家酒厂','要看是否同一年'],1,'Single 在数酒厂。想象一家面包店每天烤很多炉，把几炉面包放进同一个篮子，它们依然出自一家店。Single Cask 才是在强调单桶。'],
['Malt 又管什么？','把 Single Malt Scotch 拆成两半。前半说酒厂，后半对谷物有什么要求？',['玉米占一半','任意发芽的谷物','谷物只用发芽大麦'],2,'Malt 是麦芽。在单一麦芽苏格兰威士忌里，谷物只用发芽大麦，还要用铜制壶式蒸馏器分批蒸馏。这节课的规则限于 Scotch，别把它直接套到所有国家。'],
['你来给新酒贴标签','现在把 A、B 两家酒厂各自的 Single Malt Scotch 混在一起，没有加入谷物威士忌。哪张标签能用？',['Blended Malt Scotch','Single Malt Scotch','Blended Scotch'],0,'酒厂从一家变成两家，Single 就得让位给 Blended。因为全是麦芽威士忌，Malt 还在。若再加入单一谷物苏格兰威士忌，才进入 Blended Scotch 这个类别。']]]
]
let saved=JSON.parse(localStorage.curioExtra||'[]'),seq=[]
const total=()=>saved.length+done.length
const palette=['#eac994','#a7c4a3','#ecac73']
function poster(i){return '<svg viewBox="0 0 320 160" style="display:block;width:100%;max-height:195px"><circle cx="160" cy="80" r="72" fill="#fff0c5"/>'+[
'<path d="M211 70Q276 55 239 97L209 108" fill="none" stroke="#773727" stroke-width="12"/><path fill="#bd432a" d="M96 58H224Q225 135 160 135T96 58"/><ellipse cx="160" cy="58" rx="64" ry="21" fill="#fff9df"/><ellipse cx="160" cy="60" rx="54" ry="16" fill="#502823"/><path d="M133 58q15 26 45 0q-4-10-20-1q-13-10-25 1" fill="#f4d190"/>',
'<path d="M134 146Q145 28 258 21Q166 58 134 146M134 146Q127 28 59 12Q144 23 134 146M130 125Q76 56 39 88Q78 41 130 125" fill="#235842"/><path d="M168 32h25v36q24 13 24 36v37h-73v-37q0-23 24-36" fill="#954124"/><path d="M150 93h61v37h-61z" fill="#efb93b"/><circle cx="181" cy="111" r="13" fill="#a63826"/>',
'<path fill="#913920" d="M97 63h126l-9 74H106z"/><path fill="#f09a23" d="M101 63h118l-5 41H106z"/><path fill="#fffbe0" opacity=".7" d="M115 55l39-12 12 39-39 12zM177 54l31 13-13 31-31-13z"/><path fill="none" stroke="#49272b" stroke-width="5" d="M93 31h134l-12 107H105z"/>'][i]+'</svg>'}
function card(i){let t=tracks[i];return '<button class="tile" style="background:'+palette[i]+'" onclick="track('+i+')">'+poster(i)+'<h3>'+t[0]+'</h3><small>'+t[1]+' · '+saved.filter(k=>k.startsWith(i+'-')).length+'/3 →</small></button>'}
function home(){oldHome();let h=app.querySelector('.hero');h.outerHTML='<h2>Drinks · 饮品地图</h2><div class="grid" style="grid-template-columns:repeat(2,1fr)">'+card(0)+'<button class="tile" style="background:#592139;color:#fff3d5" onclick="bar()">'+art(0).replace('<svg','<svg style="display:block;height:clamp(85px,21vw,195px)"')+'<h3>Alcohol</h3><small>酒类 · 3 条路线 →</small></button></div><button class="line" onclick="shelf()">Reading room · 四本书的学习地图 ↗</button><h2>Quick start</h2><button class="line" onclick="route(0)">01　Wine <b>看懂一张法国酒标</b>→</button>'+tracks.map((t,i)=>'<button class="line" onclick="track('+i+')">0'+(i+2)+'　'+t[0]+' <b>'+t[5][0][0]+'</b>→</button>').join('')}
function bar(){view(back+'<h2>Alcohol · 酒类</h2><p>葡萄汁发酵可以成为葡萄酒。换成甘蔗或谷物，再多走一步蒸馏，就进入了另一个世界。</p><button class="hero" onclick="route(0)"><div class="copy"><small>发酵酒 · '+done.length+'/3</small><h1>Wine</h1>从夏布利读懂酒标 →</div>'+art(0)+'</button><h2>Spirits · 蒸馏酒</h2><div class="grid" style="grid-template-columns:1fr 1fr">'+card(1)+card(2)+'</div><h2>下一批地图 · 预览</h2>发酵酒　Beer · Sake · Cider<br>蒸馏酒　Gin · Brandy · Tequila')}
function track(i){syllabus(i)}
function play(i,j){seq=[];let t=tracks[i],q=t[5][j];view('<div class="play"><nav><button onclick="track('+i+')">← '+t[0]+'</button>0'+(j+1)+' / 03</nav><progress value="'+(j+1)+'" max=3></progress><h2>'+q[0]+'</h2><p>'+q[1]+'</p><div id="opts">'+q[2].map((v,k)=>'<button class="choice" onclick="pick('+[i,j,k]+',this)">'+v+'</button>').join('')+'</div><div id="result"></div></div>')}
function pick(i,j,k,b){let q=tracks[i][5][j],order=Array.isArray(q[3]),id=i+'-'+j
if(k!==(order?q[3][seq.length]:q[3])){result.innerHTML='<aside>'+ (order?'这一步还早，试试另一个动作。':'再想一下，线索藏在题干里。')+'</aside>';return}
seq.push(k);b.disabled=true;b.className='choice active';b.innerText=seq.length+' · '+b.innerText;result.innerHTML=''
if(order&&seq.length<3)return
let fresh=!saved.includes(id);if(fresh){saved.push(id);localStorage.curioExtra=JSON.stringify(saved)}
score.innerText='✧ '+total()*10+' XP　收藏册 ↗';opts.innerHTML='<b>✓ '+seq.map(n=>q[2][n]).join(' → ')+'</b>';result.innerHTML='<aside>'+(fresh?'+10 XP · 已收藏':'已复习')+'<p>'+q[4]+'</p></aside><button class="pill dark" onclick="'+(j<2&&i!==2?'play('+i+','+(j+1)+')':'track('+i+')')+'">'+(j<2&&i!==2?'下一关':'返回路线')+' →</button>'}
function collection(){wineCards();app.querySelector('h2').innerText='我的收藏 · '+total()+'/12';if(saved.length&&!done.length)app.querySelector('p').remove();app.querySelector('h2').insertAdjacentHTML('afterend',saved.map(id=>{let [i,j]=id.split('-'),t=tracks[i],q=t[5][j];return '<button class="choice" onclick="play('+id.replace('-',',')+')"><small>'+t[0]+'</small><br><b>'+q[0]+' ↗</b><p>'+q[4]+'</p></button>'}).join(''))}
const books=[
['Coffee','The World Atlas of Coffee','James Hoffmann · 2014','https://openlibrary.org/works/OL17072046W/The_World_Atlas_of_Coffee',[
['从树到生豆','同一颗果实，先去皮还是先晒干，会改变什么？','树种与品种 · 采收 · 处理法 · 生豆交易',[0,1,2]],
['从烘焙到杯子','同一袋豆，为什么换个研磨刻度就变苦了？','烘焙与储存 · 感官训练 · 水与研磨 · 浓缩咖啡'],
['产地旅行','两袋都写着 Ethiopia，风味为什么可能差得很远？','非洲 · 亚洲 · 美洲']]],
['Rum','Rum Curious','Fred Minnick · 2017','https://www.gotrum.com/editorials/rum-in-the-news/june-2017-rum-in-the-news/',[
['甘蔗与历史','为什么加勒比海的糖厂附近会出现酒厂？','糖业 · 殖民贸易 · 奴隶劳动与种植园',[0]],
['制作与规则','同样从甘蔗出发，在哪一步分了岔？','原料 · 发酵与蒸馏 · 各地法规',[1,2]],
['风格与调酒','看颜色就能猜出一瓶朗姆的年龄吗？','未陈年与陈年 · 加味酒 · 其他蔗糖烈酒 · 鸡尾酒']]],
['Whiskey','The World Atlas of Whisky','Dave Broom · 第三版','https://www.betterworldbooks.com/product/detail/the-world-atlas-of-whisky-3rd-edition-more-than-500-distilleries-profiled-and-480-expressions-tasted-9781784726737/new',[
['谷物与蒸馏器','苏格兰单一麦芽对谷物有什么要求？','麦芽 · 波本与黑麦 · 爱尔兰壶式蒸馏 · 谷物威士忌',[1]],
['风味坐标','两杯都有烟熏味，为什么一杯像篝火，另一杯像药箱？','产地 · 品鉴 · 风味分组'],
['苏格兰酒厂','十二只桶能做出一瓶 Single Malt 吗？','酒厂与调和 · 斯佩塞 · 高地 · 艾雷岛',[0,2]],
['跨海之旅','如果按原料给酒分类，地图上的邻居会变吗？','爱尔兰 · 欧洲大陆 · 日本 · 北美']]],
['Wine','Wine Folly: Magnum Edition','Madeline Puckette & Justin Hammack · 2018','https://library.tcdc.or.th/record/view/b00046568',[
['入门与品鉴','干红的「干」和喝完嘴里发涩，是同一回事吗？','酸度 · 单宁 · 甜度 · 酒体 · 餐桌搭配'],
['葡萄与酒款','为什么同样是霞多丽，有的像青苹果，有的像黄油？','白葡萄 · 红葡萄 · 混酿与风格'],
['产区地图','找霞多丽，店员为什么递来一瓶 Chablis？','法国 · 意大利 · 西班牙 · 新世界产区',[0,1,2]]]]
]
function shelf(){view(back+'<h2>Reading room</h2>从一本书出发，挑一个问题。'+books.map(([n,t,a],i)=>'<button class="line" onclick="syllabus('+i+')"><b><small>'+n+'</small><h3>'+t+'</h3>'+a+'</b>↗</button>').join(''))}
function syllabus(i){
const [n,t,a,url,parts]=books[i],wine=i===3
const completed=j=>wine?done.includes(j):saved.includes(i+'-'+j)
view('<nav><button onclick="home()">← 兴趣地图</button><button onclick="shelf()">四本书 ↗</button></nav><h2>'+n+' · 学习地图</h2><aside><small>READING GUIDE　/　'+(i===1?'章节摘要':'目录导读')+'</small><h3>'+t+'</h3>'+a+'　<a target="_blank" rel="noopener" href="'+url+'">查阅来源 ↗</a><br>按章节主题重组，问题与小课为原创。</aside><p>已玩 '+[0,1,2].filter(completed).length+' / 3 关 · 点章节展开</p>'+parts.map(([name,q,scope,ids],k)=>'<details '+(ids?'open':'')+'><summary style="cursor:pointer;padding:15px 0;border-top:1px solid #cec5b5"><b>0'+(k+1)+'　'+name+'</b>　<small>'+(ids?ids.length+' 关开放':'待补课')+'</small></summary>'+q+'<p style="color:#746657">'+scope+'</p>'+(ids||[]).map(j=>'<button class="choice" onclick="'+(wine?'lesson('+j+')':'play('+i+','+j+')')+'">'+(completed(j)?'✓ ':'○ ')+(wine?names[j]:tracks[i][5][j][0])+' →</button>').join('')+'</details>').join('')+'<button class="line" onclick="bar()">酒类总地图 →</button>')}
home()
