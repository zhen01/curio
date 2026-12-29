const library = [
  {
    "key": "coffee",
    "name": "Coffee",
    "title": "The World Atlas of Coffee",
    "author": "James Hoffmann · 2014",
    "url": "https://openlibrary.org/works/OL17072046W/The_World_Atlas_of_Coffee",
    "reference": "https://www.intracen.org/sites/default/files/uploadedFiles/intracenorg/Content/Publications/ITC_Coffee_4th_Report_20210930_web_pages.pdf#page=119",
    "chapters": [
      {
        "id": "coffee-1",
        "name": "从树到生豆",
        "question": "同一颗果实，先去皮还是先晒干，会改变什么？",
        "topics": "树种与品种 · 采收 · 处理法 · 生豆交易"
      },
      {
        "id": "coffee-2",
        "name": "从烘焙到杯子",
        "question": "同一袋豆，为什么换个研磨刻度就变苦了？",
        "topics": "烘焙与储存 · 感官训练 · 水与研磨 · 浓缩咖啡"
      },
      {
        "id": "coffee-3",
        "name": "产地旅行",
        "question": "两袋都写着 Ethiopia，风味为什么可能差得很远？",
        "topics": "非洲 · 亚洲 · 美洲"
      }
    ]
  },
  {
    "key": "rum",
    "name": "Rum",
    "title": "Rum Curious",
    "author": "Fred Minnick · 2017",
    "url": "https://www.gotrum.com/editorials/rum-in-the-news/june-2017-rum-in-the-news/",
    "reference": "https://www.wirspa.com/rum-making/creating-true-rum/",
    "chapters": [
      {
        "id": "rum-1",
        "name": "甘蔗与历史",
        "question": "为什么加勒比海的糖厂附近会出现酒厂？",
        "topics": "糖业 · 殖民贸易 · 奴隶劳动与种植园"
      },
      {
        "id": "rum-2",
        "name": "制作与规则",
        "question": "同样从甘蔗出发，在哪一步分了岔？",
        "topics": "原料 · 发酵与蒸馏 · 各地法规"
      },
      {
        "id": "rum-3",
        "name": "风格与调酒",
        "question": "看颜色就能猜出一瓶朗姆的年龄吗？",
        "topics": "未陈年与陈年 · 加味酒 · 其他蔗糖烈酒 · 鸡尾酒"
      }
    ]
  },
  {
    "key": "whisky",
    "name": "Whiskey",
    "title": "The World Atlas of Whisky",
    "author": "Dave Broom · 第三版",
    "url": "https://www.betterworldbooks.com/product/detail/the-world-atlas-of-whisky-3rd-edition-more-than-500-distilleries-profiled-and-480-expressions-tasted-9781784726737/new",
    "reference": "https://www.scotch-whisky.org.uk/discover-scotch/enjoying-scotch/scotch-whisky-categories/",
    "chapters": [
      {
        "id": "whisky-1",
        "name": "谷物与蒸馏器",
        "question": "苏格兰单一麦芽对谷物有什么要求？",
        "topics": "麦芽 · 波本与黑麦 · 爱尔兰壶式蒸馏 · 谷物威士忌"
      },
      {
        "id": "whisky-2",
        "name": "风味坐标",
        "question": "两杯都有烟熏味，为什么一杯像篝火，另一杯像药箱？",
        "topics": "产地 · 品鉴 · 风味分组"
      },
      {
        "id": "whisky-3",
        "name": "苏格兰酒厂",
        "question": "十二只桶能做出一瓶 Single Malt 吗？",
        "topics": "酒厂与调和 · 斯佩塞 · 高地 · 艾雷岛"
      },
      {
        "id": "whisky-4",
        "name": "跨海之旅",
        "question": "如果按原料给酒分类，地图上的邻居会变吗？",
        "topics": "爱尔兰 · 欧洲大陆 · 日本 · 北美"
      }
    ]
  },
  {
    "key": "wine",
    "name": "Wine",
    "title": "Wine Folly: Magnum Edition",
    "author": "Madeline Puckette & Justin Hammack · 2018",
    "url": "https://library.tcdc.or.th/record/view/b00046568",
    "reference": "https://www.chablis-wines.com/discover/a-unique-territory-and-terroir/four-appellations-and-one-varietal/four-appellations-and-one-varietal%2C1807%2C7644.html",
    "chapters": [
      {
        "id": "wine-1",
        "name": "入门与品鉴",
        "question": "干红的「干」和喝完嘴里发涩，是同一回事吗？",
        "topics": "酸度 · 单宁 · 甜度 · 酒体 · 餐桌搭配"
      },
      {
        "id": "wine-2",
        "name": "葡萄与酒款",
        "question": "为什么同样是霞多丽，有的像青苹果，有的像黄油？",
        "topics": "白葡萄 · 红葡萄 · 混酿与风格"
      },
      {
        "id": "wine-3",
        "name": "产区地图",
        "question": "找霞多丽，店员为什么递来一瓶 Chablis？",
        "topics": "法国 · 意大利 · 西班牙 · 新世界产区"
      }
    ]
  }
];
const lessons = [
  {
    "id": "wine-dry",
    "chapter": "wine-1",
    "type": "choice",
    "title": "干红的「干」，是嘴里的涩吗？",
    "prompt": "朋友喝了一口干红，皱了皱眉。你换了另一款干红，他笑了：“这杯顺口多了！” 两杯都几乎尝不到甜味，为什么只有第一杯像泡久的红茶？",
    "choices": [
      "第一杯的糖一定更少",
      "第一杯的单宁带来的涩感可能更强",
      "第二杯顺口，肯定是甜酒"
    ],
    "answer": 1,
    "hints": [
      "两杯都很少有甜味。试着把舌头尝到的味道和牙龈感到的摩擦分开。",
      "",
      "顺滑说的是触感。想想不加糖的清茶，顺口也未必甜。"
    ],
    "explanation": "酒标上的 dry 说的是残糖很少。嘴里发涩说的是触感，单宁会让舌头和牙龈有收紧、粗糙的感觉。这两件事可以分开变。下次用同一种红茶泡两杯，一杯浸一分钟，一杯五分钟，都不加糖。先判断甜不甜，再用舌头轻扫牙龈，哪杯摩擦感更明显？",
    "source": "https://www.wsetglobal.com/news-insights/insight-opinion/how-to-find-a-wine-youll-like/"
  },
  {
    "id": "coffee-seed",
    "chapter": "coffee-1",
    "type": "choice",
    "title": "咖啡豆藏在哪儿？",
    "prompt": "摘下一颗红透的咖啡果，咬开果皮和果肉。我们早上磨碎的，到底是哪一层？",
    "choices": [
      "晒干的果皮",
      "里面的种子",
      "凝固的果汁"
    ],
    "answer": 1,
    "explanation": "一颗咖啡果里通常有两粒种子，平面相对，像两个人背靠背。我们叫它「豆」，其实它在果子里的角色更像苹果籽。烘焙之前，还要先把种子和包在外面的东西分开。"
  },
  {
    "id": "coffee-natural",
    "chapter": "coffee-1",
    "type": "order",
    "title": "给收成排个顺序",
    "prompt": "你接手了一小批咖啡果，决定做传统日晒 Natural。按先后点选三个动作。",
    "choices": [
      "去掉干果皮和果肉",
      "采下成熟果实",
      "整果摊开干燥"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "explanation": "想象把葡萄晒成葡萄干，再把籽取出来。日晒的关键是果肉陪着种子一起干燥。水洗 Washed 则通常先去果皮果肉，再去除黏滑的果胶层，之后才干燥。两种都可能用太阳晒。"
  },
  {
    "id": "coffee-bag",
    "chapter": "coffee-1",
    "type": "choice",
    "title": "豆袋上的隐藏线索",
    "prompt": "两袋豆来自同一座庄园。你想试试果肉陪着种子一起干燥的那袋，应该选哪个词？",
    "choices": [
      "Washed",
      "Natural",
      "Light Roast"
    ],
    "answer": 1,
    "explanation": "Natural 讲的是处理法，Light Roast 说的是烘焙程度。下次看豆袋，试着把产地、处理法和烘焙度分开读。想比较处理法，可以找同庄园、同品种、相似烘焙度的两袋豆，先闻再尝。"
  },
  {
    "id": "rum-molasses",
    "chapter": "rum-1",
    "type": "choice",
    "title": "糖厂里剩下了什么？",
    "prompt": "把甘蔗汁熬浓，让糖结晶，再把糖晶分离。剩下那锅深褐色、黏得像墨水的东西，叫什么？",
    "choices": [
      "Molasses 糖蜜",
      "Malt 麦芽",
      "Caramel 焦糖"
    ],
    "answer": 0,
    "explanation": "糖蜜是制糖后留下的浓稠糖浆，里面还有酵母能利用的糖。对糖厂来说，这是副产品。走到隔壁的朗姆酒厂，它就成了原料。"
  },
  {
    "id": "rum-distillation",
    "chapter": "rum-2",
    "type": "order",
    "title": "是谁造出了酒精？",
    "prompt": "把糖蜜变成朗姆酒，按发生顺序点选。",
    "choices": [
      "蒸馏，浓缩酒精",
      "糖蜜加水稀释",
      "酵母发酵"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "explanation": "酵母吃掉一部分糖，产生酒精和二氧化碳。蒸馏利用挥发性的差异，把已有的酒精和部分香气物质集中起来。原料很甜，不能据此判断成品有多甜。"
  },
  {
    "id": "rum-agricole",
    "chapter": "rum-2",
    "type": "choice",
    "title": "绕过糖厂的另一条路",
    "prompt": "在马提尼克岛，你看到酒标上写着 Rhum agricole。沿着原料往回找，你更可能先遇到什么？",
    "choices": [
      "糖蜜储罐",
      "鲜榨甘蔗汁",
      "发芽的大麦"
    ],
    "answer": 1,
    "explanation": "这条路线直接从新鲜甘蔗汁出发。把它和糖蜜朗姆并排看，两者都有甘蔗这个祖先，分岔点在于制糖这一步。下次看酒标，留意 jus de canne（甘蔗汁）。"
  },
  {
    "id": "whisky-malt",
    "chapter": "whisky-1",
    "type": "choice",
    "title": "Malt 又管什么？",
    "prompt": "把 Single Malt Scotch 拆成两半。前半说酒厂，后半对谷物有什么要求？",
    "choices": [
      "玉米占一半",
      "任意发芽的谷物",
      "谷物只用发芽大麦"
    ],
    "answer": 2,
    "explanation": "Malt 是麦芽。在单一麦芽苏格兰威士忌里，谷物只用发芽大麦，还要用铜制壶式蒸馏器分批蒸馏。这节课的规则限于 Scotch，别把它直接套到所有国家。"
  },
  {
    "id": "whisky-single",
    "chapter": "whisky-3",
    "type": "choice",
    "title": "Single 究竟在数什么？",
    "prompt": "一位调酒师把同一家苏格兰酒厂的 12 桶麦芽威士忌混在一起。假设其他条件都合规，它还能叫 Single Malt Scotch 吗？",
    "choices": [
      "不能，只能用一桶",
      "能，来自同一家酒厂",
      "要看是否同一年"
    ],
    "answer": 1,
    "explanation": "Single 在数酒厂。想象一家面包店每天烤很多炉，把几炉面包放进同一个篮子，它们依然出自一家店。Single Cask 才是在强调单桶。"
  },
  {
    "id": "whisky-blend",
    "chapter": "whisky-3",
    "type": "choice",
    "title": "你来给新酒贴标签",
    "prompt": "现在把 A、B 两家酒厂各自的 Single Malt Scotch 混在一起，没有加入谷物威士忌。哪张标签能用？",
    "choices": [
      "Blended Malt Scotch",
      "Single Malt Scotch",
      "Blended Scotch"
    ],
    "answer": 0,
    "explanation": "酒厂从一家变成两家，Single 就得让位给 Blended。因为全是麦芽威士忌，Malt 还在。若再加入单一谷物苏格兰威士忌，才进入 Blended Scotch 这个类别。"
  },
  {
    "id": "wine-chablis",
    "chapter": "wine-3",
    "type": "choice",
    "title": "地名还是葡萄？",
    "prompt": "你问店员有没有霞多丽。她递给你这瓶。整张正标都找不到 Chardonnay。你猜 Chablis 写的是什么？",
    "choices": [
      "酒庄的名字",
      "葡萄的老家，也就是产区",
      "霞多丽的法语名字"
    ],
    "answer": 1,
    "explanation": "Chablis（夏布利）是法国勃艮第北部的产区名。当地以这个法定产区名出售的白葡萄酒，用的都是 Chardonnay（霞多丽）。",
    "label": "Chablis",
    "hints": [
      "Maison Curio 才是示例中的酒商品牌。",
      "",
      "Chardonnay 本身就是法语名称。"
    ]
  },
  {
    "id": "wine-label",
    "chapter": "wine-3",
    "type": "inspect",
    "title": "拆开一张酒标",
    "prompt": "同一个地方，怎么多了两个词？点开酒标上的三个词，看看每一行到底在承诺什么。",
    "choices": [
      "Chablis",
      "Premier Cru",
      "2022"
    ],
    "answer": [
      "夏布利 · 从大到小，法国 → 勃艮第 → 夏布利。把它想成一段地址。",
      "一级园 · 这里有四种常见标示，从 Petit Chablis、Chablis 到 Chablis Premier Cru、Chablis Grand Cru。它们区分产地范围与要求，无法保证你最喜欢哪一种。",
      "2022 · 葡萄在这一年采收。装瓶、上市和你买到它，都可能发生在更晚的时候。"
    ],
    "explanation": "酒标上最醒目的字可能是地方。Premier Cru 表示一级园，指向符合规定的葡萄园地块。年份说的是葡萄的采收年。"
  },
  {
    "id": "wine-shop",
    "chapter": "wine-3",
    "type": "choice",
    "title": "去酒铺找一瓶酒",
    "prompt": "朋友点名要夏布利，又补了一句「反正霞多丽都一样吧？」这三瓶都用霞多丽酿造，哪瓶符合要求？",
    "choices": [
      "Sonoma Coast · Chardonnay",
      "Mâcon-Villages",
      "Chablis Premier Cru"
    ],
    "answer": 2,
    "explanation": "看到 Chablis 就能推断出 Chardonnay。反过来却不行，霞多丽也可以生长在加州、澳大利亚等许多地方。",
    "hints": [
      "Sonoma Coast 在美国加州。",
      "马孔在勃艮第更南边。",
      ""
    ]
  }
];
