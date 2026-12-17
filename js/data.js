/* Site content. Every visible string has an English and a Chinese version. */
window.SITE = {
  name: "Dingyi Li",
  email: "ldyxy20000389@gmail.com",
  links: {
    itch: "https://ldy20020389.itch.io/ember-protocol",
    github: "https://github.com/ldy200239"
  },
  intro: {
    en: "Game designer working on levels, systems and interactive media.",
    zh: "游戏设计师，做关卡、系统和互动影像。"
  },
  about: {
    en: "I design levels and systems, and I care about what they make players feel. My work moves between game engines, real-time film and interface design.",
    zh: "我做关卡和系统，也在意它们让玩家感受到什么。我的作品横跨游戏引擎、实时影像和界面设计。"
  },
  tools: ["Godot", "Unity / C#", "Unreal Engine 5", "Cinema 4D", "TouchDesigner", "Figma", "ProtoPie"],

  projects: [
    {
      id: "ember-protocol",
      title: "Ember Protocol",
      native: "余烬协议",
      accent: "#f2a33a",
      kind: { en: "Pixel action roguelite", zh: "像素动作 Roguelite" },
      line: {
        en: "Fight down through the city, bring parts home, and rebuild the shelter.",
        zh: "一层层往下打，带回零件，把避难所一点点修回来。"
      },
      meta: [
        { k: { en: "Role", zh: "职责" }, v: { en: "Game design & development", zh: "游戏设计与开发" } },
        { k: { en: "Team", zh: "团队" }, v: { en: "Lee & Henry", zh: "Lee 与 Henry" } },
        { k: { en: "Engine", zh: "引擎" }, v: { en: "Godot 4", zh: "Godot 4" } },
        { k: { en: "Status", zh: "状态" }, v: { en: "Free demo on itch.io", zh: "itch.io 免费试玩" } }
      ],
      cover: "assets/ember/shots/02_title_full_save.webp",
      pixel: "assets/ember/shots/02_title_full_save.webp",
      peek: ["assets/ember/shots/10_title_sluice_glory.webp", "assets/ember/skills/mooncut_3_iai_moon.webp", "assets/ember/shots/03_hearth_floor.webp"]
    },
    {
      id: "gemini-afterlife",
      title: "Gemini AfterLife",
      native: null,
      accent: "#5aa8ff",
      kind: { en: "3D puzzle-combat game", zh: "3D 解谜战斗游戏" },
      line: {
        en: "One player, two brothers. Anchor Adam, then launch his ghost brother Steve.",
        zh: "一个玩家，两兄弟：先锚定亚当，再把幽灵弟弟史蒂夫发射出去。"
      },
      meta: [
        { k: { en: "Role", zh: "职责" }, v: { en: "Project manager, game design lead", zh: "项目经理、游戏设计主导" } },
        { k: { en: "Team", zh: "团队" }, v: { en: "Kosima Productions", zh: "Kosima Productions" } },
        { k: { en: "Engine", zh: "引擎" }, v: { en: "Unity, C#", zh: "Unity、C#" } },
        { k: { en: "Course", zh: "课程" }, v: { en: "SFU IAT 410", zh: "SFU IAT 410" } }
      ],
      cover: "assets/gemini/card.webp",
      pixel: "assets/gemini/card.webp",
      peek: ["assets/gemini/cover.webp", "assets/gemini/launch.webp", "assets/gemini/boss.webp"]
    },
    {
      id: "can-world",
      title: "Can World",
      native: null,
      accent: "#ff7a59",
      kind: { en: "Speculative animated film", zh: "思辨动画影像" },
      line: {
        en: "A film about how canned, fast entertainment reshapes children's attention.",
        zh: "关于“罐头式”快节奏娱乐如何重塑孩子注意力的影像。"
      },
      meta: [
        { k: { en: "Role", zh: "职责" }, v: { en: "Solo: direction, 3D, VFX, edit", zh: "独立完成：导演、3D、特效、剪辑" } },
        { k: { en: "Tools", zh: "工具" }, v: { en: "UE5, Cinema 4D, TouchDesigner, DaVinci", zh: "UE5、Cinema 4D、TouchDesigner、DaVinci" } }
      ],
      cover: "assets/canworld/card.webp",
      pixel: "assets/canworld/card.webp",
      peek: ["assets/canworld/ending.webp", "assets/canworld/scene2.webp", "assets/canworld/scene1.webp"]
    },
    {
      id: "blind-loop",
      title: "Blind Loop",
      native: null,
      accent: "#ff3355",
      kind: { en: "Experimental film", zh: "实验短片" },
      line: {
        en: "Anticipation, thrill, emptiness, and back again: the loop of reward-driven media.",
        zh: "期待、刺激、空虚，然后重来：奖励机制制造的情绪循环。"
      },
      meta: [
        { k: { en: "Role", zh: "职责" }, v: { en: "Solo: concept, 3D, point clouds, edit", zh: "独立完成：概念、3D、点云、剪辑" } },
        { k: { en: "Tools", zh: "工具" }, v: { en: "TouchDesigner, UE5, Cinema 4D, MeshLab", zh: "TouchDesigner、UE5、Cinema 4D、MeshLab" } }
      ],
      cover: "assets/blindloop/scene_full.webp",
      pixel: "assets/blindloop/scene_full.webp",
      peek: ["assets/blindloop/hero.webp", "assets/blindloop/td.webp", "assets/blindloop/c4d.webp"]
    },
    {
      id: "aero-guide",
      title: "Aero Guide",
      native: null,
      accent: "#f5c84b",
      kind: { en: "Voice interface design", zh: "语音交互设计" },
      line: {
        en: "A voice-first airport assistant for travelers whose hands are full.",
        zh: "为双手被行李占满的旅客设计的语音优先机场助手。"
      },
      meta: [
        { k: { en: "Role", zh: "职责" }, v: { en: "Solo: research, UX, UI, prototype", zh: "独立完成：研究、交互、界面、原型" } },
        { k: { en: "Tools", zh: "工具" }, v: { en: "Figma, Framer, ProtoPie", zh: "Figma、Framer、ProtoPie" } }
      ],
      cover: "assets/aero/card.webp",
      pixel: "assets/aero/cover.webp",
      peek: ["assets/aero/hifi.webp", "assets/aero/lofi.webp", "assets/aero/paper.webp"]
    },
    {
      id: "stills-to-cinema",
      title: "Stills to Cinema",
      native: "图生视频推广 TVC",
      accent: "#e0b062",
      kind: { en: "AI ad film & poster", zh: "AI 广告片与海报" },
      line: {
        en: "A 30-second spot for an image-to-video tool: a perfume ad first, then the two stills it came from.",
        zh: "一支 30 秒的图生视频功能推广片：先看一支香水广告，再揭晓它只需要两张静图。"
      },
      meta: [
        { k: { en: "Role", zh: "职责" }, v: { en: "Solo: concept, script, AI generation, edit, poster", zh: "独立完成：创意、脚本、AI 生成、剪辑、海报" } },
        { k: { en: "Tools", zh: "工具" }, v: { en: "Dreamina (Seedance 1.5 Pro), PopReels, DaVinci Resolve", zh: "Dreamina（Seedance 1.5 Pro）、PopReels、DaVinci Resolve" } },
        { k: { en: "Format", zh: "规格" }, v: { en: "30s 16:9 film + 9:16 poster", zh: "30 秒 16:9 成片 + 9:16 海报" } },
        { k: { en: "Tools", zh: "工具" }, v: { en: "Blender (Cycles), HTML motion graphics, FFmpeg", zh: "Blender（Cycles）、HTML 动效、FFmpeg" } },
        { k: { en: "Context", zh: "背景" }, v: { en: "Take-home test, Dec 2026", zh: "笔试作品，2026 年 12 月" } }
      ],
      cover: "assets/tvc/card.webp",
      pixel: "assets/tvc/card.webp",
      peek: ["assets/tvc/k2b.webp", "assets/tvc/k4.webp", "assets/tvc/poster.webp"]
    },
    {
      id: "plan-to-room",
      title: "Plan to Room",
      native: "AI 空间设计宣传片",
      accent: "#86d0b8",
      kind: { en: "Promo film, three cuts", zh: "宣传片，三个版本" },
      line: {
        en: "A promo for an AI interior design tool, cut three ways: a reading corner, one home for three lives, and the full feature tour.",
        zh: "为一款 AI 室内设计工具做的宣传片，剪了三个版本：一个阅读角、同一套房的三种生活、完整的功能全览。"
      },
      meta: [
        { k: { en: "Role", zh: "职责" }, v: { en: "Solo: concept, script, edit", zh: "独立完成：创意、脚本、剪辑" } },
        { k: { en: "Format", zh: "规格" }, v: { en: "Three 16:9 cuts, 27 to 47 seconds", zh: "三个 16:9 版本，27 到 47 秒" } },
        { k: { en: "Tools", zh: "工具" }, v: { en: "Blender (Cycles), HTML motion graphics, FFmpeg", zh: "Blender（Cycles）、HTML 动效、FFmpeg" } },
        { k: { en: "Context", zh: "背景" }, v: { en: "Take-home test, Dec 2026", zh: "笔试作品，2026 年 12 月" } }
      ],
      cover: "assets/rooms/card_a.webp",
      pixel: "assets/rooms/card_a.webp",
      peek: ["assets/rooms/plans.webp", "assets/rooms/peek1.webp", "assets/rooms/peek3.webp"]
    },
    {
      id: "the-messenger",
      title: "The Messenger",
      native: "信使",
      accent: "#d2353c",
      kind: { en: "Key art for a micro-drama", zh: "微短剧海报设计" },
      line: {
        en: "Four posters for a Long March micro-drama: the same red title, told four ways.",
        zh: "为一部长征题材微短剧做的四张海报：同一个红色片名，四种讲法。"
      },
      meta: [
        { k: { en: "Role", zh: "职责" }, v: { en: "Poster design", zh: "海报设计" } },
        { k: { en: "Project", zh: "项目" }, v: { en: "NRTA \u201cLong March: Our Story\u201d micro-drama", zh: "国家广电总局“长征：我们的故事”主题微短剧" } },
        { k: { en: "Deliverables", zh: "交付" }, v: { en: "4 final posters", zh: "4 张定稿海报" } },
        { k: { en: "Year", zh: "时间" }, v: { en: "2026", zh: "2026 年" } }
      ],
      cover: "assets/messenger/card.webp",
      pixel: "assets/messenger/card.webp",
      peek: ["assets/messenger/cast.webp", "assets/messenger/legacy.webp", "assets/messenger/dark.webp"]
    }
  ],

  /* ---------- Stills to Cinema (TVC + poster) ---------- */
  tvc: {
    film: "assets/tvc/film.mp4",
    filmPoster: "assets/tvc/film_poster.webp",
    loop: "assets/tvc/hook_loop.mp4",
    loopPoster: "assets/tvc/hook_poster.webp",
    feature: "assets/tvc/feature.mp4",
    poster: "assets/tvc/poster.webp",
    character: "assets/tvc/character.webp",
    beats: [
      { n: "0–20s", t: { en: "Hook: a perfume ad, six shots, no product pitch yet", zh: "Hook：一支香水广告，六个镜头，先不讲功能" } },
      { n: "20–27s", t: { en: "Demo: upload two frames, pick the model, generate", zh: "功能演示：上传首尾帧，选模型，生成" } },
      { n: "27–30s", t: { en: "Payoff: still vs. video, side by side, then the CTA", zh: "收尾：静图与视频左右对照，再落版" } }
    ],
    keys: [
      { img: "assets/tvc/k0.webp", t: { en: "Dark open", zh: "暗场" }, d: { en: "K1 pulled down to black, so the light can rise.", zh: "把 K1 压暗得到，让光从黑里亮起来。" } },
      { img: "assets/tvc/k1.webp", t: { en: "Reveal", zh: "亮起" }, d: { en: "Warm backlight, velvet, the bottle and her profile.", zh: "暖色逆光、丝绒、瓶子和她的侧脸。" } },
      { img: "assets/tvc/k2a.webp", t: { en: "Macro in", zh: "推近" }, d: { en: "Light slides across the glass.", zh: "光在玻璃瓶身上流动。" } },
      { img: "assets/tvc/k2b.webp", t: { en: "Macro out", zh: "拉出" }, d: { en: "Same lens, later in the move.", zh: "同一个镜头的后半段。" } },
      { img: "assets/tvc/k3.webp", t: { en: "She looks down", zh: "低头" }, d: { en: "Back to the wide frame, eyes on the bottle.", zh: "回到全景，视线落在瓶子上。" } },
      { img: "assets/tvc/k4.webp", t: { en: "Cap off", zh: "提盖" }, d: { en: "Right hand only, in every shot.", zh: "全片只用右手。" } },
      { img: "assets/tvc/k5.webp", t: { en: "Lift", zh: "拿起" }, d: { en: "This frame is also the first frame of the Dreamina demo.", zh: "这一帧也是后面 Dreamina 演示的首帧。" } },
      { img: "assets/tvc/k6.webp", t: { en: "Spray", zh: "喷香" }, d: { en: "And this is its last frame.", zh: "这一帧就是演示的尾帧。" } },
      { img: "assets/tvc/k7.webp", t: { en: "Set down", zh: "放下" }, d: { en: "The bottle goes back, the light falls.", zh: "瓶子放回原处，画面暗下来。" } }
    ],
    rules: [
      { t: { en: "Chained keyframes", zh: "关键帧串联" }, d: { en: "Each shot's last frame is the next shot's first frame.", zh: "每个镜头的尾帧就是下一个镜头的首帧。" } },
      { t: { en: "One light", zh: "同一个光源" }, d: { en: "Warm backlight from the upper left in every frame.", zh: "每一帧都是左后上方的暖色逆光。" } },
      { t: { en: "Locked props", zh: "道具状态对齐" }, d: { en: "Same look, right hand only, cap position tracked frame to frame.", zh: "同一套造型，只用右手，瓶盖位置逐帧对齐。" } },
      { t: { en: "Cut on the beat", zh: "卡在鼓点上" }, d: { en: "120 BPM: the first hit lands on the 18s hard cut, the bar on the 20s switch.", zh: "120 BPM：第一个鼓点落在 18 秒硬切，小节第一拍落在 20 秒切换。" } }
    ],
    made: [
      { k: { en: "Hook, 0–20s", zh: "Hook，0–20 秒" }, v: { en: "Keyframes and shots generated in PopReels, first-and-last-frame mode", zh: "关键帧和镜头由 PopReels 生成，首尾帧模式" } },
      { k: { en: "Demo, 20–27s", zh: "演示，20–27 秒" }, v: { en: "Real screen recording of Dreamina, sped up", zh: "Dreamina 真实操作录屏，加速处理" } },
      { k: { en: "Result, 23–30s", zh: "结果，23–30 秒" }, v: { en: "Real Dreamina output from two frames, no prompt", zh: "Dreamina 真实生成，只用两帧，没有提示词" } },
      { k: { en: "Edit & sound", zh: "剪辑与声音" }, v: { en: "DaVinci Resolve; licensed stock music; AI voice-over", zh: "DaVinci Resolve；可商用配乐；AI 配音" } }
    ]
  },

  /* ---------- Plan to Room (three cuts of one promo) ---------- */
  rooms: {
    hero: "assets/rooms/hero.mp4",
    heroPoster: "assets/rooms/hero_poster.webp",
    make: [
      {
        t: { en: "White model first", zh: "先做白模" },
        p: { en: "The whole apartment was built in Blender from a reference floor plan and kept as a white model until the rooms, sizes and sightlines worked. Cut A puts this step on screen: a blue scan line turns the white model into finished materials.", zh: "整套房子在 Blender 里按参考户型搭建，先保持白模，直到房间、尺寸和视线都对了再上材质。A 版直接把这一步放进了片子：一道蓝色扫描线扫过，白模变成成品材质。" },
        imgs: [
          ["assets/rooms/make/w1.webp", { en: "Walls", zh: "墙体" }],
          ["assets/rooms/make/w2.webp", { en: "Furniture as blocks", zh: "家具白模" }],
          ["assets/rooms/make/w3.webp", { en: "Scan line adds materials", zh: "扫描线上材质" }],
          ["assets/rooms/make/w4.webp", { en: "Finished", zh: "成品" }]
        ]
      },
      {
        t: { en: "Same camera, before and after", zh: "同一机位，前后对照" },
        p: { en: "For the reading corner, the chaise folds away and a chair, shelf and floor lamp move in. Each state is rendered from the same camera, and so are day and night, so the edit can dissolve straight between them.", zh: "阅读角这一段：沙发贵妃位收起，扶手椅、书架和落地灯搬进来。每个状态都从同一机位渲染，白天和夜晚也是，剪辑时可以直接叠化。" },
        imgs: [
          ["assets/rooms/make/before.webp", { en: "Before", zh: "改造前" }],
          ["assets/rooms/make/after.webp", { en: "Reading corner", zh: "阅读角" }],
          ["assets/rooms/make/night.webp", { en: "Night", zh: "入夜" }]
        ]
      },
      {
        t: { en: "One floor plan, three ways to live", zh: "一套户型，三种住法" },
        p: { en: "For cuts B and C the same apartment was furnished three times. Nobody appears on screen, so only big pieces change: the small room goes from gym to shared study to nursery, and the living room clears for a play mat.", zh: "B 和 C 把同一套房布置了三遍。画面里不出现人，所以只换大件：小房间从健身房变成双人书房，再变成婴儿房；客厅也腾出地面铺上爬行垫。" },
        square: true,
        imgs: [
          ["assets/rooms/make/lay1.webp", { en: "Living alone", zh: "一个人住" }],
          ["assets/rooms/make/lay2.webp", { en: "Two of us", zh: "两个人住" }],
          ["assets/rooms/make/lay3.webp", { en: "Family of three", zh: "一家三口" }]
        ]
      },
      {
        t: { en: "Grey previs, then the real render", zh: "先灰模预演，再正式渲染" },
        p: { en: "Camera moves were blocked out in a fast grey previs first. A room was only rendered for real once its move worked.", zh: "运镜先用灰模快速预演，走位定下来之后才正式渲染。" },
        pairs: [
          ["assets/rooms/make/pv_gym.webp", "assets/rooms/make/rn_gym.webp", { en: "Gym", zh: "健身房" }],
          ["assets/rooms/make/pv_desk.webp", "assets/rooms/make/rn_desk.webp", { en: "Shared study", zh: "双人书房" }],
          ["assets/rooms/make/pv_crib.webp", "assets/rooms/make/rn_crib.webp", { en: "Nursery", zh: "婴儿房" }],
          ["assets/rooms/make/pv_slide.webp", "assets/rooms/make/rn_slide.webp", { en: "Play room", zh: "游戏房" }]
        ]
      }
    ],
    credits: [
      ["Jimmy sectional sofa", "BertO"], ["Poliform_Bed", "Alexis Ramos"], ["Single wooden bed", "franckross"],
      ["IKEA Flexa Single Bed", "alpaca."], ["Bedside Andrea", "Digital_MHC"], ["Table Lamp", "gorzi"],
      ["PBR Floor Lamp (Free Download)", "Justin.Foley"], ["Pendente Mantra 30500", "Homak"], ["Flat Screen Television", "HippoStance"],
      ["Toilet Suite Kohler Reach 5233A-0", "Mark Stead"], ["Refrigerator - Grey Polished Metal", "Glowbox 3D"], ["Kitchen Sink", "HippoStance"],
      ["Washing Machine (new)", "nikita.bulgakov"], ["Rattan Bar Stool", "MozzarellaARC"], ["Designer Pouf Ottoman 01", "Raphael Escamilla"],
      ["Pouffe Table Stool 3D Scan", "grafi"]
    ],
    kinds: {
      card: { en: "Title card", zh: "文字卡" },
      plan: { en: "Floor plan", zh: "户型图" },
      model: { en: "3D model", zh: "3D 模型" },
      room: { en: "Room", zh: "房间" },
      light: { en: "Render and light", zh: "渲染与光影" }
    },
    cuts: [
      {
        key: "A", src: "assets/rooms/a.mp4", still: "assets/rooms/card_a.webp", len: "0:27",
        dur: 26.9,
        seg: [[0, "room"], [5, "card"], [7, "plan"], [8.5, "model"], [14, "room"], [22, "light"]],
        notes: [
          { en: "A book on a table and one question: where do you want to read this?", zh: "桌上一本书，一句提问：这本书，想在哪儿读？" },
          { en: "Give one wish, then build the room around it: plan, model, a reading corner, then night.", zh: "先给一个愿望，再围绕它把房间做出来：户型、模型、阅读角，最后入夜。" },
          { en: "Short subtitles and one blue title card.", zh: "简短字幕，加一张蓝字标题卡。" }
        ],
        t: { en: "By the Window", zh: "窗边" },
        look: { en: "Bright", zh: "明亮" },
        d: { en: "It starts from one wish, to read by the window, and builds the room around it: floor plan, 3D model, a sofa moved aside, then a lamp at night.", zh: "从一个愿望开始：想在窗边看书。然后围绕它把房间做出来：户型图、3D 模型、挪开的沙发，最后是夜里亮起的一盏灯。" },
        ch: [
          { s: 0, img: "assets/rooms/ch/a0.webp", t: { en: "A question", zh: "一个问题" } },
          { s: 5, img: "assets/rooms/ch/a1.webp", t: { en: "By the window", zh: "在窗边" } },
          { s: 7, img: "assets/rooms/ch/a2.webp", t: { en: "Plan to model", zh: "户型到模型" } },
          { s: 14, img: "assets/rooms/ch/a3.webp", t: { en: "Make room to read", zh: "腾个阅读角" } },
          { s: 22, img: "assets/rooms/ch/a4.webp", t: { en: "Lamp on", zh: "开盏灯" } }
        ]
      },
      {
        key: "B", src: "assets/rooms/b.mp4", still: "assets/rooms/card_b.webp", len: "0:30",
        dur: 30,
        seg: [[0, "plan"], [2, "card"], [4, "model"], [6, "room"], [10, "card"], [12, "model"], [14, "room"], [18, "card"], [20, "model"], [22, "room"], [26, "model"], [28.5, "plan"]],
        notes: [
          { en: "The bare outline of one floor plan.", zh: "一套户型的线稿。" },
          { en: "The same eight seconds three times, for one, two and three people: number card, plan, rooms. Then all three side by side.", zh: "同样的 8 秒重复三次，分别给一个人、两个人、一家三口：数字卡、户型、房间。最后三套并排。" },
          { en: "Large numerals as chapter cards, thin gold lines and room labels.", zh: "大号数字做章节卡，配细金线和房间标注。" }
        ],
        t: { en: "One Home, Three Lives", zh: "同一套户型，三种生活" },
        look: { en: "Dark and gold", zh: "黑金" },
        d: { en: "The same floor plan, laid out for one person, for a couple and for a family of three, then all three side by side.", zh: "同一套户型，分别布置给一个人、两个人和一家三口，最后三种布局并排放在一起。" },
        ch: [
          { s: 0, img: "assets/rooms/ch/b0.webp", t: { en: "One floor plan", zh: "同一套户型" } },
          { s: 2, img: "assets/rooms/ch/b1.webp", t: { en: "Living alone", zh: "一个人住" } },
          { s: 10, img: "assets/rooms/ch/b2.webp", t: { en: "Two of us", zh: "两个人住" } },
          { s: 18, img: "assets/rooms/ch/b3.webp", t: { en: "Family of three", zh: "一家三口" } },
          { s: 26, img: "assets/rooms/ch/b4.webp", t: { en: "Side by side", zh: "三种并排" } }
        ]
      },
      {
        key: "C", src: "assets/rooms/c.mp4", still: "assets/rooms/card_c.webp", len: "0:47",
        dur: 46.9,
        seg: [[0, "plan"], [1, "model"], [4, "room"], [29.5, "model"], [32, "light"], [42, "model"]],
        notes: [
          { en: "A floor plan drawn line by line.", zh: "户型图一笔一笔画出来。" },
          { en: "One feature per part, in working order: plan, bare shell, swaps, each room, render, light. It ends on the whole home from above.", zh: "一段讲一个功能，按操作顺序排：户型、毛坯、局部替换、逐个房间、出图、光影，最后俯拍整套房子收尾。" },
          { en: "Gold 3D titles that name each feature.", zh: "金色立体字标出每个功能。" }
        ],
        t: { en: "Feature Tour", zh: "功能全览" },
        look: { en: "Dark and gold", zh: "黑金" },
        d: { en: "Every step in one take: draw the plan, start from a bare shell, swap single pieces, fit out each room, render, then fix the light.", zh: "一条片子走完全部步骤：画户型、从毛坯开始、局部替换、逐个房间布置、出效果图，最后调光影。" },
        ch: [
          { s: 0, img: "assets/rooms/ch/c0.webp", t: { en: "Floor plan", zh: "户型设计" } },
          { s: 4, img: "assets/rooms/ch/c1.webp", t: { en: "Bare shell", zh: "毛坯房" } },
          { s: 8, img: "assets/rooms/ch/c2.webp", t: { en: "Swap one thing", zh: "局部替换" } },
          { s: 18, img: "assets/rooms/ch/c3.webp", t: { en: "Room by room", zh: "逐个房间" } },
          { s: 32, img: "assets/rooms/ch/c4.webp", t: { en: "Render", zh: "生成效果图" } },
          { s: 37, img: "assets/rooms/ch/c5.webp", t: { en: "Light", zh: "光影优化" } },
          { s: 42, img: "assets/rooms/ch/c6.webp", t: { en: "Whole home", zh: "整套户型" } }
        ]
      }
    ]
  },

  /* ---------- The Messenger (posters) ---------- */
  messenger: {
    hero: "assets/messenger/hero.webp",
    slogan: { en: "While the letter lives, so does the mission. Pass on the letter, pass on the flame.", zh: "信在　使命在，信传　薪火传" },
    posters: [
      { img: "assets/messenger/cast.webp", t: { en: "Ensemble", zh: "群像版" },
        d: { en: "The four leads across the top, the title in red brush strokes, and below them a letter caught on barbed wire. The letter is the story.", zh: "四位主角排在上方，红色笔刷片名居中，下方是挂在铁丝网上的一封信。信就是整个故事。" } },
      { img: "assets/messenger/legacy.webp", t: { en: "Legacy", zh: "传承版" },
        d: { en: "Past above, present below: the girl smiles out of the smoke of battle, while two figures look across the river at a modern city.", zh: "上面是过去，下面是现在：女孩在战火硝烟里回头微笑，两个人在河边望向今天的城市。" } },
      { img: "assets/messenger/dark.webp", t: { en: "Monochrome", zh: "暗色版" },
        d: { en: "Everything drained to grey so that only the title stays red.", zh: "整张画面压成灰色，只留片名一抹红。" } },
      { img: "assets/messenger/river.webp", t: { en: "Riverbank", zh: "河边版" },
        d: { en: "No faces at all. One messenger walks toward the water; the column has already crossed. This one adds the English title.", zh: "没有人脸。一个信使走向河边，队伍已经过了河。这一张加了英文片名。" } }
    ],
    notes: [
      { t: { en: "One title, four moods", zh: "一个片名，四种情绪" }, d: { en: "The red brush title is the anchor that keeps all four in one family.", zh: "红色笔刷片名是锚点，让四张海报看起来是一家人。" } },
      { t: { en: "The letter", zh: "那封信" }, d: { en: "The prop the drama is named for appears as the one bright object in the ensemble poster.", zh: "片名所指的那封信，是群像版里唯一的亮色物件。" } },
      { t: { en: "Then and now", zh: "过去与现在" }, d: { en: "Two of the four split the frame in time, matching the slogan about carrying the flame.", zh: "其中两张在时间上切开画面，呼应“信传 薪火传”的标语。" } },
      { t: { en: "Many versions", zh: "反复打磨" }, d: { en: "The ensemble poster alone went through more than thirty versions of background, costume and layout.", zh: "光是群像版，背景、服装和版式就改了三十多版。" } }
    ]
  },

  /* ---------- Ember Protocol ---------- */
  ember: {
    teaser: "assets/ember/teaser.mp4",
    teaserPoster: "assets/ember/teaser_poster.webp",
    trailer: "assets/ember/trailer.mp4",
    trailerPoster: "assets/ember/trailer_poster.webp",
    loop: [
      { clip: "assets/ember/clips/twin_boss", t: { en: "Go down", zh: "下去" }, d: { en: "Fight room by room to the boss gate.", zh: "一个房间一个房间地打到守卫门前。" } },
      { clip: "assets/ember/clips/home_garden", t: { en: "Come home", zh: "回家" }, d: { en: "Spend the parts you carried back.", zh: "把带回来的零件花在家园上。" } }
    ],
    schools: [
      { id: "neon", en: "Neon", zh: "霓虹流", color: "#ff4fd8",
        skills: [["neon_1_afterimages", "Afterimages"], ["neon_2_crash_code", "Crash Code"], ["neon_3_overclock", "Overclock"], ["neon_4_afterimage_blast", "Afterimage Blast"], ["neon_5_disconnect", "Disconnect"]] },
      { id: "mooncut", en: "Mooncut", zh: "斩月流", color: "#ff6b5b",
        skills: [["mooncut_1_floating_blades", "Floating Blades"], ["mooncut_2_moon_scar", "Moon Scar"], ["mooncut_3_iai_moon", "Iai Moon"], ["mooncut_4_ring_dance", "Ring Dance"], ["mooncut_5_hundred_demons", "Hundred Demons"]] },
      { id: "starlight", en: "Starlight", zh: "星辉流", color: "#a9dcff",
        skills: [["starlight_1_twin_lances", "Twin Lances"], ["starlight_2_sanctuary", "Sanctuary"], ["starlight_3_meteor", "Meteor"], ["starlight_4_star_storm", "Star Storm"], ["starlight_5_ten_thousand_lances", "Ten Thousand Lances"]] },
      { id: "steam", en: "Steam", zh: "蒸汽流", color: "#e0914a",
        skills: [["steam_1_steam_hammer", "Steam Hammer"], ["steam_2_steam_curtain", "Steam Curtain"], ["steam_3_gear_storm", "Gear Storm"], ["steam_4_chain_blast", "Chain Blast"], ["steam_5_furnace_overload", "Furnace Overload"]] },
      { id: "legion", en: "Legion", zh: "千机流", color: "#7ee8ff",
        skills: [["legion_1_turret_beams", "Turret Beams"], ["legion_2_shield_array", "Shield Array"], ["legion_3_micro_missiles", "Micro Missiles"], ["legion_4_wide_beam", "Wide Beam"], ["legion_5_full_barrage", "Full Barrage"]] },
      { id: "bombard", en: "Bombard", zh: "镇岳流", color: "#ff8a3d",
        skills: [["bombard_1_twin_cannons", "Twin Cannons"], ["bombard_2_radar", "Radar"], ["bombard_3_emplacement", "Emplacement"], ["bombard_4_incendiary", "Incendiary"], ["bombard_5_avalanche_salvo", "Avalanche Salvo"]] }
    ],
    wonders: [
      { id: "forge", en: "Ember Forge", zh: "余烬熔炉", floor: { en: "Hearth Court", zh: "炉心庭院" } },
      { id: "sluice", en: "Sky Canal Falls Gate", zh: "天渠瀑闸", floor: { en: "Steam Canal Works", zh: "蒸汽渠厂" } },
      { id: "tree", en: "Cloudtop Ancient Tree", zh: "云顶古树", floor: { en: "Cloud Terrace Garden", zh: "云台花园" } }
    ],
    stages: [
      { en: "Ruins", zh: "残骸" }, { en: "Under repair", zh: "修复中" }, { en: "Running", zh: "运转" }, { en: "Glorious", zh: "辉煌" }
    ],
    gallery: [
      ["02_title_full_save", { en: "Title screen of a finished save: the shelter you built is the backdrop", zh: "通关存档的标题画面：背景就是你修好的避难所" }],
      ["03_hearth_floor", { en: "Hearth Court, the first floor of the shelter", zh: "炉心庭院，避难所第一层" }],
      ["14_resident_talk", { en: "Residents remember your last run", zh: "居民会提起你上一次远征" }],
      ["11_facility_reactor", { en: "Facility upgrades", zh: "设施升级" }],
      ["20_tree_assault", { en: "Skill book: one star map per core", zh: "技能书：每个核心一张星图" }],
      ["18_house_hearth", { en: "Your own house, furnished as you progress", zh: "自己的小屋，随进度添置家具" }],
      ["10_title_sluice_glory", { en: "The title camera tours your shelter", zh: "标题镜头在三层之间巡游" }],
      ["15_ledger_quests", { en: "Shelter ledger: quests", zh: "家园手册：委托" }],
      ["22_tree_katana", { en: "Skill book: Odachi core", zh: "技能书：大太刀核心" }],
      ["19_house_garden", { en: "House style: Cloud Garden", zh: "装修风格：云台花园" }],
      ["13_lift", { en: "The lift between floors", zh: "中枢升降梯" }],
      ["12_facility_workshop", { en: "Workshop research", zh: "工坊永久研究" }]
    ]
  },

  /* ---------- Gemini AfterLife ---------- */
  gemini: {
    play: "https://play.unity.com/en/games/6a60a124-a081-439f-a37d-63fce1b940a0/gemini",
    trailer: "ISqhPPd83J4",
    walkthrough: "ai4ttvYUrEw",
    controls: [
      { keys: ["W", "A", "S", "D"], t: { en: "Move Adam", zh: "移动亚当" } },
      { keys: ["Shift"], t: { en: "Anchor Adam in place", zh: "把亚当锚定在原地" } },
      { keys: ["Hold", "Release"], t: { en: "Pull back, then launch Steve", zh: "按住拉弓，松开发射史蒂夫" } }
    ],
    floors: [
      { tag: "1F", shot: "assets/gemini/floor1.webp", map: "assets/gemini/overview1.webp",
        t: { en: "Hub and tutorial", zh: "大厅与教学层" }, d: { en: "The basement door is visible from here, and stays locked.", zh: "从这里就能看见地下室的门，但它一直锁着。" } },
      { tag: "2F", shot: "assets/gemini/floor2.webp", map: "assets/gemini/overview2.webp",
        t: { en: "Wider loops", zh: "更大的回环" }, d: { en: "The basement key is up here, so the player walks back down through known space.", zh: "地下室钥匙在二楼，玩家要带着新目的走回熟悉的空间。" } },
      { tag: "B1", shot: "assets/gemini/basement.webp", map: "assets/gemini/overview3.webp",
        t: { en: "Puzzles only", zh: "纯解谜" }, d: { en: "No enemies. A quiet floor that tests the launch with precision.", zh: "没有敌人，一层安静的楼，专门考验发射的精准度。" } },
      { tag: "Boss", shot: "assets/gemini/boss.webp", map: null,
        t: { en: "The escape", zh: "逃脱" }, d: { en: "No keys, no doors. Only movement and launches under pressure.", zh: "没有钥匙，没有门，只剩移动和压力下的发射。" } }
    ],
    team: [["Dingyi Li", { en: "Project manager, game design lead", zh: "项目经理、游戏设计主导" }], ["Dennis Deng", { en: "Developer", zh: "开发" }], ["Hengyi Li", { en: "Developer", zh: "开发" }]]
  },

  /* ---------- Can World ---------- */
  canworld: {
    film: "0oiU6QK-H5w",
    scenes: [
      { img: "assets/canworld/beginning.webp", t: { en: "Entry", zh: "入口" }, d: { en: "A wireframe corridor resets the viewer.", zh: "线框走廊把观者“重置”。" } },
      { img: "assets/canworld/scene1.webp", t: { en: "Behavioral factory", zh: "行为工厂" }, d: { en: "Figures repeat what the machines teach them.", zh: "人形重复着机器教给它们的动作。" } },
      { img: "assets/canworld/scene2.webp", t: { en: "Canned city", zh: "罐头城市" }, d: { en: "A city stacked out of cans and modules.", zh: "由罐头和模块堆成的城市。" } },
      { img: "assets/canworld/scene3.webp", t: { en: "Fallen", zh: "崩塌" }, d: { en: "Too much input, and shapes dissolve into noise.", zh: "输入过载，形体溶解成噪点。" } },
      { img: "assets/canworld/ending.webp", t: { en: "Logging out", zh: "登出" }, d: { en: "An exit that may not be an exit.", zh: "一个也许并不是出口的出口。" } }
    ],
    process: ["assets/canworld/storyboard.webp", "assets/canworld/workflow.webp"]
  },

  /* ---------- Blind Loop ---------- */
  blindloop: {
    film: "RCb_F64vDoE",
    ring: [
      { img: "assets/blindloop/story3.webp", t: { en: "Anticipation", zh: "期待" } },
      { img: "assets/blindloop/hero.webp", t: { en: "Entering the system", zh: "进入系统" } },
      { img: "assets/blindloop/story2.webp", t: { en: "Reward maze", zh: "奖励迷宫" } },
      { img: "assets/blindloop/story1.webp", t: { en: "Stimulation peak", zh: "刺激巅峰" } },
      { img: "assets/blindloop/scene_full.webp", t: { en: "Collapse into emptiness", zh: "坠入空虚" } },
      { img: "assets/blindloop/td.webp", t: { en: "Self-confrontation", zh: "直面自己" } },
      { img: "assets/blindloop/c4d.webp", t: { en: "One more box", zh: "再开一个" } },
      { img: "assets/blindloop/story4.webp", t: { en: "Restart", zh: "重来" } }
    ],
    process: ["assets/blindloop/ue5.webp", "assets/blindloop/outcome.webp"]
  },

  /* ---------- Aero Guide ---------- */
  aero: {
    film: "BC0syVhA4AY",
    queries: [
      { en: "Where is gate C32?", zh: "C32 登机口在哪？" },
      { en: "How long until boarding?", zh: "还有多久开始登机？" },
      { en: "Find a restroom near me.", zh: "附近有洗手间吗？" },
      { en: "Remind me in five minutes.", zh: "五分钟后提醒我。" }
    ],
    stats: [
      { n: "82%", t: { en: "use airport apps while rushing", zh: "在赶时间时使用机场应用" } },
      { n: "76%", t: { en: "use them while carrying luggage", zh: "在提着行李时使用" } },
      { n: "63%", t: { en: "say voice access would ease anxiety", zh: "认为语音能缓解焦虑" } }
    ]
  }
};
