(() => {
  "use strict";
  const LEGACY_BANK = [
    [
      0,
      "考前一天发现还有三章没复习，你会？",
      "通宵硬背",
      "摆烂睡觉",
      "先去求个好运",
      "挑重点突击",
    ],
    [
      0,
      "考场上有一道大题完全不会，你会？",
      "硬着头皮写思路",
      "先空着",
      "再读三遍题干",
      "先做下一题",
    ],
    [
      0,
      "室友说“复习完了”，可你知道他刚开始，你会？",
      "直接揭穿",
      "配合演一下",
      "笑笑不说话",
      "拉他一起学",
    ],
    [
      0,
      "成绩出来，发现自己刚好压线及格，你会？",
      "长舒一口气",
      "截图发群",
      "默默关掉页面",
      "发誓下次努力",
    ],
    [
      1,
      "食堂排队时，前面有人插队，你会？",
      "直接提醒",
      "默默忍了",
      "和朋友吐槽",
      "找阿姨协调",
    ],
    [
      1,
      "快递到了，但很晚了不想去取，你会？",
      "马上去拿",
      "拖到明天",
      "叫跑腿",
      "问室友能否顺路",
    ],
    [
      1,
      "明天早八，今晚朋友喊你开一局，你会？",
      "直接拒绝",
      "就打一局",
      "先设三个闹钟",
      "看是谁喊的",
    ],
    [
      1,
      "临时通知明天的课取消了，你会？",
      "补个长觉",
      "约朋友出门",
      "把作业写完",
      "先开心发群",
    ],
    [
      2,
      "朋友临时放你鸽子，你会？",
      "直接说不开心",
      "记在心里",
      "笑笑说没事",
      "自己照常去玩",
    ],
    [
      2,
      "群里有人发了个冷场的梗，你会？",
      "发个表情救场",
      "装没看见",
      "私聊问他咋了",
      "接着发更冷的梗",
    ],
    [
      2,
      "和不太熟的人一起坐电梯，只剩两个人，你会？",
      "主动搭话",
      "低头看手机",
      "礼貌微笑",
      "盯着楼层数字",
    ],
    [
      2,
      "有人当面夸你，你会？",
      "大方接受",
      "连忙否认",
      "反夸回去",
      "一时不知道说啥",
    ],
    [
      3,
      "期末周，喜欢的游戏更新了大版本，你会？",
      "先玩再说",
      "忍住不玩",
      "学一会玩一会",
      "考完再玩",
    ],
    [
      3,
      "和朋友吃饭结账，你通常会？",
      "主动请客",
      "提议 AA",
      "看关系和金额",
      "这次我请下次你请",
    ],
    [
      3,
      "截止时间前一小时，文档还差一半，你会？",
      "拼命赶完",
      "问能否延期",
      "先做最重要的",
      "交现有版本再解释",
    ],
    [
      3,
      "发现朋友悄悄努力，成绩超过了你，你会？",
      "真心祝福",
      "有点酸但祝贺",
      "拉他带自己学",
      "假装没注意",
    ],
    [
      0,
      "复习搭子突然说自己不考这门了，你会？",
      "继续按计划学",
      "立刻找新搭子",
      "问清楚再决定",
      "先震惊十分钟",
    ],
    [
      1,
      "外卖送错了你没吃过的菜，你会？",
      "联系商家处理",
      "先尝尝再说",
      "换回自己点的",
      "看差价再决定",
    ],
    [
      2,
      "朋友突然发来一句“在吗”，你会？",
      "马上回在",
      "先问什么事",
      "忙完再回",
      "发个表情试探",
    ],
    [
      3,
      "周末只有半天空闲，你更想？",
      "窝着补觉",
      "和朋友吃饭",
      "出门随便逛逛",
      "把惦记的事做完",
    ],
    [
      0,
      "复习到一半，发现大家用的资料版本不同，你会？",
      "先核对考试范围",
      "全部都看",
      "跟着大多数人",
      "坚持手头这一版",
    ],
    [
      1,
      "下雨了，伞只够遮一个半人，你会？",
      "让朋友多遮点",
      "一起挤着走",
      "找地方等雨停",
      "叫车回去",
    ],
    [
      2,
      "朋友拍了张你很搞笑的照片，想发群里，你会？",
      "发吧开心就好",
      "先让自己看看",
      "坚决拦住",
      "先给他也拍一张",
    ],
    [
      3,
      "喜欢的东西打折，但这个月预算快没了，你会？",
      "先买再说",
      "忍住等下次",
      "算算还能省多少",
      "问朋友值不值得",
    ],
  ];
  const BANK = [
    [
      0,
      "期末天降一项福利，你点哪项？",
      "这门直接给60分",
      "考前多放三天假",
      "带一页小抄进场",
      "总评额外加10分",
    ],
    [
      0,
      "复习耳机有四个频道，你停在哪个？",
      "彻底安静",
      "下雨白噪音",
      "没有歌词的纯音乐",
      "熟到会跟唱的歌",
    ],
    [
      0,
      "考试突然改形式，你投哪一票？",
      "开卷笔试",
      "十分钟口试",
      "交一篇小论文",
      "录一段讲解视频",
    ],
    [
      0,
      "复习小组分工，你认领哪个岗位？",
      "带大家讲例题",
      "整理速记小卡",
      "安排进度和休息",
      "出模拟题考大家",
    ],
    [
      0,
      "最后一门考完，庆祝的钱先花给谁？",
      "烤肉店老板",
      "电影院售票员",
      "新书的作者",
      "游戏里的纸片人",
    ],
    [
      0,
      "给期末周的自己发工牌，你选哪个头衔？",
      "低空飞行员",
      "凌晨守塔人",
      "考点收藏家",
      "临场魔术师",
    ],
    [
      0,
      "自习室剩下这四张桌子，你坐哪张？",
      "靠窗的单人桌",
      "墙角的安静小桌",
      "门边方便溜的桌",
      "热闹的中间长桌",
    ],
    [
      0,
      "期末周能留一个读档点，你存在哪一刻？",
      "开始复习之前",
      "刚背完书的晚上",
      "走进考场之前",
      "准备交卷的那秒",
    ],
    [
      1,
      "免费早餐券今天到期，你拿它换哪份？",
      "豆浆和烧麦",
      "手抓饼加鸡排",
      "热汤粉加卤蛋",
      "咖啡和可颂",
    ],
    [
      1,
      "宿舍门口装一个神奇按钮，你希望它干嘛？",
      "一键洗完所有衣服",
      "外卖直接传到桌上",
      "自动驱走整屋蚊子",
      "关门就隔绝噪音",
    ],
    [
      1,
      "周末校车开往四个终点，你上哪辆？",
      "看日落的海边",
      "有猫的旧书店",
      "热闹的美食夜市",
      "能逛一天的漫展",
    ],
    [
      1,
      "奶茶店请你命名新品，你会印哪个名字？",
      "今天也没早八",
      "芋事不决",
      "吨吨吨研究所",
      "别管我几分糖",
    ],
    [
      1,
      "宿舍电影夜轮到你点片，你按哪个封面？",
      "爆笑到捶床的喜剧",
      "互相抓袖子的恐怖片",
      "看完缓很久的文艺片",
      "一起猜凶手的悬疑片",
    ],
    [
      1,
      "手机壳背面要贴一张贴纸，你挑哪张？",
      "表情很欠的猫",
      "糊糊的海边照片",
      "极简的一颗星",
      "理直气壮的暴富咒",
    ],
    [
      1,
      "班级合照给你留四个位置，你往哪站？",
      "正中间扛横幅",
      "最边上比个耶",
      "后排露半个脑袋",
      "镜头后面当摄影师",
    ],
    [
      1,
      "校园多开一家24小时店，你最想要哪家？",
      "热汤面馆",
      "有躺椅的书店",
      "能唱歌的练习室",
      "随时开局的游戏屋",
    ],
    [
      2,
      "朋友发来“我有个大胆的想法”，你先回？",
      "说，带我一个",
      "先说违不违法",
      "预算多少？",
      "我有种不祥的预感",
    ],
    [
      2,
      "朋友突然夸你“今天怎么这么好看”，你回？",
      "终于发现了？",
      "你是不是有事求我",
      "嘿嘿，谢谢你",
      "好看也不给你偷走",
    ],
    [
      2,
      "朋友说“准备了个惊喜给你”，你最像哪句？",
      "是什么？快剧透！",
      "别说，我要自己拆",
      "别花太多钱啊",
      "该不会是补作业吧",
    ],
    [
      2,
      "朋友迟到20分钟，刚发“马上到”，你回？",
      "我先点吃的了",
      "给个准确到达时间",
      "罚你请我喝一杯",
      "行，我再逛一圈",
    ],
    [
      2,
      "群里约饭，大家第八次说“随便”，你发？",
      "那就火锅，六点见",
      "投票吧，列三家",
      "我不吃香菜，别的行",
      "你们定好再叫我",
    ],
    [
      2,
      "朋友发你一张丑照，说“想设成头像”，你回？",
      "大胆用，我很有梗",
      "用可以，别带我名字",
      "先让我挑一张别的",
      "不行，这张我真介意",
    ],
    [
      2,
      "和朋友闹别扭后，收到一张猫图，你会回？",
      "猫留下，人继续哄",
      "这是打算和好了？",
      "先把刚才的事说清",
      "再发两张就原谅你",
    ],
    [
      2,
      "朋友找你吐槽，你想先收到哪句提示？",
      "只想吐槽，陪我骂",
      "帮我想个解决办法",
      "看看是不是我想多了",
      "给我讲点别的转移下",
    ],
    [
      3,
      "神秘快递送来一张能力券，你拆哪封？",
      "瞬移十次",
      "暂停时间半小时",
      "和动物聊天一天",
      "今晚的梦由你导演",
    ],
    [
      3,
      "租房预算相同，你愿意签哪间？",
      "大房间，但通勤一小时",
      "小房间，下楼就到学校",
      "独居老房，没电梯",
      "新房有电梯，要合租",
    ],
    [
      3,
      "系统准你永久删除一种麻烦，你删哪项？",
      "起床后的困劲",
      "总来咬你的蚊子",
      "所有排队等待",
      "东西突然找不到",
    ],
    [
      3,
      "免费旅行名额落到你头上，你接受哪组条件？",
      "海岛七天，全程没网",
      "城市三天，每天暴走",
      "雪山五天，早上五点起",
      "古镇两天，要独自出发",
    ],
    [
      3,
      "朋友开店请你当一天老板，你接哪家？",
      "凌晨开门的面包店",
      "随时会被猫踩的花店",
      "客人都来聊天的酒馆",
      "没人说话的旧书店",
    ],
    [
      3,
      "生活能多一个设定，你愿意接受哪个？",
      "永不迟到，但每天早醒",
      "吃不胖，但尝不出甜味",
      "永远走运，但只限小事",
      "存款翻倍，但一年不网购",
    ],
    [
      3,
      "未来的你寄来一件礼物，你打开哪个盒子？",
      "十年后的某天录像",
      "现在最需要的一条建议",
      "未来会喜欢的一首歌",
      "一张没有日期的车票",
    ],
    [
      3,
      "月亮便利店要打烊了，你拿哪件结账？",
      "一罐今晚就生效的好梦",
      "一份持续一天的勇气",
      "一小时恰到好处的幸运",
      "一张能用一次的传送票",
    ],
  ];
  // Version 3 shared links use this immutable historical bank. Never reorder or edit it.
  const SHARE_BANK_V3 = [
    [
      0,
      "期末天降一项福利，你点哪项？",
      "这门直接给60分",
      "考前多放三天假",
      "带一页小抄进场",
      "总评额外加10分",
    ],
    [
      0,
      "复习耳机有四个频道，你停在哪个？",
      "彻底安静",
      "下雨白噪音",
      "没有歌词的纯音乐",
      "熟到会跟唱的歌",
    ],
    [
      0,
      "考试突然改形式，你投哪一票？",
      "开卷笔试",
      "十分钟口试",
      "交一篇小论文",
      "录一段讲解视频",
    ],
    [
      0,
      "复习小组分工，你认领哪个岗位？",
      "带大家讲例题",
      "整理速记小卡",
      "安排进度和休息",
      "出模拟题考大家",
    ],
    [
      0,
      "最后一门考完，庆祝的钱先花给谁？",
      "烤肉店老板",
      "电影院售票员",
      "新书的作者",
      "游戏里的纸片人",
    ],
    [
      0,
      "给期末周的自己发工牌，你选哪个头衔？",
      "低空飞行员",
      "凌晨守塔人",
      "考点收藏家",
      "临场魔术师",
    ],
    [
      0,
      "自习室剩下这四张桌子，你坐哪张？",
      "靠窗的单人桌",
      "墙角的安静小桌",
      "门边方便溜的桌",
      "热闹的中间长桌",
    ],
    [
      0,
      "期末周能留一个读档点，你存在哪一刻？",
      "开始复习之前",
      "刚背完书的晚上",
      "走进考场之前",
      "准备交卷的那秒",
    ],
    [
      1,
      "免费早餐券今天到期，你拿它换哪份？",
      "豆浆和烧麦",
      "手抓饼加鸡排",
      "热汤粉加卤蛋",
      "咖啡和可颂",
    ],
    [
      1,
      "宿舍门口装一个神奇按钮，你希望它干嘛？",
      "一键洗完所有衣服",
      "外卖直接传到桌上",
      "自动驱走整屋蚊子",
      "关门就隔绝噪音",
    ],
    [
      1,
      "周末校车开往四个终点，你上哪辆？",
      "看日落的海边",
      "有猫的旧书店",
      "热闹的美食夜市",
      "能逛一天的漫展",
    ],
    [
      1,
      "奶茶店请你命名新品，你会印哪个名字？",
      "今天也没早八",
      "芋事不决",
      "吨吨吨研究所",
      "别管我几分糖",
    ],
    [
      1,
      "宿舍电影夜轮到你点片，你按哪个封面？",
      "爆笑到捶床的喜剧",
      "互相抓袖子的恐怖片",
      "看完缓很久的文艺片",
      "一起猜凶手的悬疑片",
    ],
    [
      1,
      "手机壳背面要贴一张贴纸，你挑哪张？",
      "表情很欠的猫",
      "糊糊的海边照片",
      "极简的一颗星",
      "理直气壮的暴富咒",
    ],
    [
      1,
      "班级合照给你留四个位置，你往哪站？",
      "正中间扛横幅",
      "最边上比个耶",
      "后排露半个脑袋",
      "镜头后面当摄影师",
    ],
    [
      1,
      "校园多开一家24小时店，你最想要哪家？",
      "热汤面馆",
      "有躺椅的书店",
      "能唱歌的练习室",
      "随时开局的游戏屋",
    ],
    [
      2,
      "朋友发来“我有个大胆的想法”，你先回？",
      "说，带我一个",
      "先说违不违法",
      "预算多少？",
      "我有种不祥的预感",
    ],
    [
      2,
      "朋友突然夸你“今天怎么这么好看”，你回？",
      "终于发现了？",
      "你是不是有事求我",
      "嘿嘿，谢谢你",
      "好看也不给你偷走",
    ],
    [
      2,
      "朋友说“准备了个惊喜给你”，你最像哪句？",
      "是什么？快剧透！",
      "别说，我要自己拆",
      "别花太多钱啊",
      "该不会是补作业吧",
    ],
    [
      2,
      "朋友迟到20分钟，刚发“马上到”，你回？",
      "我先点吃的了",
      "给个准确到达时间",
      "罚你请我喝一杯",
      "行，我再逛一圈",
    ],
    [
      2,
      "群里约饭，大家第八次说“随便”，你发？",
      "那就火锅，六点见",
      "投票吧，列三家",
      "我不吃香菜，别的行",
      "你们定好再叫我",
    ],
    [
      2,
      "朋友发你一张丑照，说“想设成头像”，你回？",
      "大胆用，我很有梗",
      "用可以，别带我名字",
      "先让我挑一张别的",
      "不行，这张我真介意",
    ],
    [
      2,
      "和朋友闹别扭后，收到一张猫图，你会回？",
      "猫留下，人继续哄",
      "这是打算和好了？",
      "先把刚才的事说清",
      "再发两张就原谅你",
    ],
    [
      2,
      "朋友找你吐槽，你想先收到哪句提示？",
      "只想吐槽，陪我骂",
      "帮我想个解决办法",
      "看看是不是我想多了",
      "给我讲点别的转移下",
    ],
    [
      3,
      "神秘快递送来一张能力券，你拆哪封？",
      "瞬移十次",
      "暂停时间半小时",
      "和动物聊天一天",
      "今晚的梦由你导演",
    ],
    [
      3,
      "租房预算相同，你愿意签哪间？",
      "大房间，但通勤一小时",
      "小房间，下楼就到学校",
      "独居老房，没电梯",
      "新房有电梯，要合租",
    ],
    [
      3,
      "系统准你永久删除一种麻烦，你删哪项？",
      "起床后的困劲",
      "总来咬你的蚊子",
      "所有排队等待",
      "东西突然找不到",
    ],
    [
      3,
      "免费旅行名额落到你头上，你接受哪组条件？",
      "海岛七天，全程没网",
      "城市三天，每天暴走",
      "雪山五天，早上五点起",
      "古镇两天，要独自出发",
    ],
    [
      3,
      "朋友开店请你当一天老板，你接哪家？",
      "凌晨开门的面包店",
      "随时会被猫踩的花店",
      "客人都来聊天的酒馆",
      "没人说话的旧书店",
    ],
    [
      3,
      "生活能多一个设定，你愿意接受哪个？",
      "永不迟到，但每天早醒",
      "吃不胖，但尝不出甜味",
      "永远走运，但只限小事",
      "存款翻倍，但一年不网购",
    ],
    [
      3,
      "未来的你寄来一件礼物，你打开哪个盒子？",
      "十年后的某天录像",
      "现在最需要的一条建议",
      "未来会喜欢的一首歌",
      "一张没有日期的车票",
    ],
    [
      3,
      "月亮便利店要打烊了，你拿哪件结账？",
      "一罐今晚就生效的好梦",
      "一份持续一天的勇气",
      "一小时恰到好处的幸运",
      "一张能用一次的传送票",
    ],
  ];
  const CATS = [
      "期末状态",
      "校园日常",
      "社交反应",
      "两难选择",
      "判断题",
      "生活情景",
      "听歌偏好",
    ],
    L = ["A", "B", "C", "D"],
    KEY = "donggechuizi.static.v2";
  // Version 4 compact links depend on this frozen bank. Add future banks under a new version.
  const SHARE_BANK_V4 = Object.freeze(
    [
      ["boolean", 4, "我不会翘课。", ["是", "否"]],
      ["boolean", 4, "我从不在课堂上双眼同时wink😉。", ["是", "否"]],
      ["boolean", 4, "我校园跑会认真跑完。", ["是", "否"]],
      ["boolean", 4, "我玩游戏从来不压力队友。", ["是", "否"]],
      ["boolean", 4, "我非常有自知之明。", ["是", "否"]],
      [
        "choice",
        5,
        "你的前女友或前男友，突然找你履行分手前的约定，你会怎么做？",
        [
          "直接答应，把约定完成。",
          "明确拒绝，约定就此作废。",
          "暂不答应或拒绝，先问为什么突然提起。",
          "不回复这条邀约。",
        ],
      ],
      [
        "choice",
        5,
        "你已经洗完澡准备睡觉了，但是朋友突然喊你出去吃宵夜，你会怎么做？",
        [
          "肯定去，哪个朋友喊都行。",
          "看是什么朋友，再决定去不去。",
          "马上睡了，谁喊都不去了。",
        ],
      ],
      [
        "choice",
        5,
        "路上碰到一个很久没联系的老同学，对方还没看见你，你会先怎么做？",
        [
          "主动过去打个招呼。",
          "照原路走，不主动打招呼。",
          "换条路走，避免碰上。",
        ],
      ],
      [
        "choice",
        5,
        "室友让你帮忙拿外卖，你通常按哪种原则回应？",
        [
          "不顺路也愿意专门去拿",
          "只有自己顺路时才答应",
          "即使顺路，也让TA自己拿",
        ],
      ],
      [
        "choice",
        6,
        "我最喜欢听谁的歌？",
        ["周杰伦", "林俊杰", "陈奕迅", "孙燕姿"],
      ],
    ].map((row) =>
      Object.freeze([row[0], row[1], row[2], Object.freeze(row[3])]),
    ),
  );
  const BONUS_PROMPT = "用4个字描述我";
  const BONUS_PRESETS = Object.freeze([
    "古灵精怪",
    "温柔可爱",
    "聪明伶俐",
    "自由自在",
    "人间清醒",
    "乐天知命",
    "嘴硬心软",
    "平平无奇",
  ]);
  const OPTION_PRESETS = Object.freeze(
    [
      [],
      [],
      [],
      [],
      [],
      [
        "直接答应，把约定完成。",
        "明确拒绝，约定就此作废。",
        "暂不答应或拒绝，先问为什么突然提起。",
        "不回复这条邀约。",
      ],
      [
        "肯定去，哪个朋友喊都行。",
        "看是什么朋友，再决定去不去。",
        "马上睡了，谁喊都不去了。",
      ],
      [
        "主动过去打个招呼。",
        "照原路走，不主动打招呼。",
        "换条路走，避免碰上。",
      ],
      [
        "不顺路也愿意专门去拿",
        "只有自己顺路时才答应",
        "即使顺路，也让TA自己拿",
      ],
      [
        "周杰伦",
        "林俊杰",
        "陈奕迅",
        "孙燕姿",
        "王菲",
        "张杰",
        "许嵩",
        "毛不易",
        "薛之谦",
        "邓紫棋",
        "陶喆",
        "五月天",
        "汪苏泷",
        "蔡依林",
        "张惠妹",
        "伍佰",
      ],
    ].map((items) => Object.freeze(items)),
  );
  const normalizeText = (value) =>
    String(value ?? "")
      .trim()
      .normalize("NFC");
  const validBonusAnswer = (value) =>
    typeof value === "string" && Array.from(normalizeText(value)).length === 4;
  const newQuestion = (index) => {
    const row = SHARE_BANK_V4[index];
    return {
      type: row[0],
      category: CATS[row[1]],
      prompt: row[2],
      options: [...row[3]],
      answer: -1,
    };
  };
  const newDraft = () => ({
    schemaVersion: 4,
    ownerName: "",
    ownerAvatar: "",
    signature: "",
    questions: SHARE_BANK_V4.map((_, index) => newQuestion(index)),
    bonus: { prompt: BONUS_PROMPT, answer: "" },
    step: 0,
    sealedId: "",
  });
  const ICONS = {
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    left: '<path d="m14 6-6 6 6 6"/>',
    right: '<path d="m10 6 6 6-6 6"/>',
    upRight: '<path d="M7 17 17 7M7 7h10v10"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    refresh:
      '<path d="M20 10a8 8 0 0 0-14-4L3 9m0-6v6h6M4 14a8 8 0 0 0 14 4l3-3m0 6v-6h-6"/>',
    edit: '<path d="m16 3 5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14l-1 7 7-2"/>',
    photo:
      '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    share:
      '<path d="M12 16V3m-5 5 5-5 5 5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    document:
      '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6m-6 4h6m-6 4h3"/>',
  };
  const icon = (name, extra = "") =>
    `<svg class="ui-icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.arrow}</svg>`;
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const id = () =>
    crypto.randomUUID?.() ||
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  const cat =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><rect width="100" height="100" rx="30" fill="#f0eadd"/><path d="M25 44V24l18 11h14l18-11v20c6 5 9 11 9 18 0 16-15 24-34 24S16 78 16 62c0-7 3-13 9-18Z" fill="#fffdf6" stroke="#343833" stroke-width="3.5" stroke-linejoin="round"/><path d="M36 55v5m28-5v5" stroke="#343833" stroke-width="4" stroke-linecap="round"/><path d="m46 66 4 3 4-3m-4 3v5" stroke="#343833" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 62h9m44 0h9M20 70h8m44 0h8" stroke="#343833" stroke-width="2" stroke-linecap="round"/></svg>';
  const animalNames = [
    "奶油猫",
    "草莓兔",
    "薄荷蛙",
    "蓝鲸鱼",
    "蜜糖熊",
    "紫薯猫",
  ];
  const animalColors = [
    ["#fff1d1", "#f8ce7d"],
    ["#ffe1e8", "#fffaf7"],
    ["#dff0d3", "#b4d58b"],
    ["#ddedff", "#97c8f1"],
    ["#f4e4d9", "#cda789"],
    ["#eee4fb", "#d2b4eb"],
  ];
  function animalSvg(index) {
    const [bg, fill] = animalColors[index] || animalColors[0];
    const eyes =
      '<path d="M38 53v3m24-3v3" stroke="#51483f" stroke-width="4" stroke-linecap="round"/><ellipse cx="30" cy="61" rx="5" ry="3" fill="#ec9e9c" opacity=".7"/><ellipse cx="70" cy="61" rx="5" ry="3" fill="#ec9e9c" opacity=".7"/>';
    let shape = "";
    if (index === 1)
      shape =
        '<ellipse cx="36" cy="28" rx="9" ry="19" fill="' +
        fill +
        '"/><ellipse cx="64" cy="28" rx="9" ry="19" fill="' +
        fill +
        '"/><ellipse cx="36" cy="28" rx="3" ry="12" fill="#f4bdcb"/><ellipse cx="64" cy="28" rx="3" ry="12" fill="#f4bdcb"/><ellipse cx="50" cy="59" rx="32" ry="27" fill="' +
        fill +
        '"/>';
    else if (index === 2)
      shape =
        '<circle cx="32" cy="36" r="14" fill="' +
        fill +
        '"/><circle cx="68" cy="36" r="14" fill="' +
        fill +
        '"/><ellipse cx="50" cy="58" rx="36" ry="28" fill="' +
        fill +
        '"/><path d="M38 65q12 10 24 0" stroke="#688a47" stroke-width="3" stroke-linecap="round" fill="none"/>';
    else if (index === 3)
      shape =
        '<path d="M17 60c-1-22 18-32 37-26 17 5 17 20 21 22l14-12c6 17-2 25-15 27-8 18-52 21-57-11Z" fill="' +
        fill +
        '"/><path d="M33 76q18 9 31-1" stroke="#fffaf4" stroke-width="7" stroke-linecap="round"/><path d="M46 28v-9m-7 4 7-4 7 4" stroke="#75b8e7" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="52" r="3" fill="#51483f"/><path d="M48 63q5 5 10 0" stroke="#51483f" stroke-width="2.5" stroke-linecap="round" fill="none"/>';
    else if (index === 4)
      shape =
        '<circle cx="26" cy="34" r="13" fill="' +
        fill +
        '"/><circle cx="74" cy="34" r="13" fill="' +
        fill +
        '"/><ellipse cx="50" cy="57" rx="34" ry="29" fill="' +
        fill +
        '"/><ellipse cx="50" cy="66" rx="13" ry="10" fill="#f6e6ce"/>';
    else
      shape =
        '<path d="M20 48 22 21 42 34h16l20-13 2 27c6 7 7 20 0 28-10 15-50 15-60 0-7-8-6-21 0-28Z" fill="' +
        fill +
        '"/><path d="m27 31 9 7-9 5m46-12-9 7 9 5" fill="#edae9f"/>';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="32" fill="${bg}"/>${shape}${index === 3 ? "" : eyes}${[0, 1, 4, 5].includes(index) ? '<path d="m46 64 4 3 4-3m-4 3v5" stroke="#51483f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' : ""}</svg>`;
  }
  const defaultAvatar = `data:image/svg+xml,${encodeURIComponent(animalSvg(0))}`;
  const validAvatar = (p) =>
    validPhoto(p) || (typeof p === "string" && /^animal:[0-5]$/.test(p));
  const avatarSource = (p) =>
    typeof p === "string" && /^animal:[0-5]$/.test(p)
      ? `data:image/svg+xml,${encodeURIComponent(animalSvg(Number(p.slice(-1))))}`
      : validPhoto(p)
        ? p
        : defaultAvatar;
  const validPhoto = (p) =>
    typeof p === "string" &&
    p.length <= 60000 &&
    /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p);
  const avatar = (p, cls = "avatar") =>
    `<img class="${cls}" src="${esc(avatarSource(p))}" alt="头像" width="44" height="44">`;
  const bankQ = (i) => ({
    category: CATS[BANK[i][0]],
    prompt: BANK[i][1],
    options: BANK[i].slice(2),
    answer: -1,
  });
  const legacyQ = (i) => ({
    category: CATS[LEGACY_BANK[i][0]],
    prompt: LEGACY_BANK[i][1],
    options: LEGACY_BANK[i].slice(2),
    answer: -1,
  });
  const validLegacyQ = (q, answered = true) =>
    q &&
    CATS.slice(0, 4).includes(q.category) &&
    typeof q.prompt === "string" &&
    q.prompt.length <= 120 &&
    (!answered || q.prompt.trim()) &&
    Array.isArray(q.options) &&
    q.options.length === 4 &&
    q.options.every(
      (o) => typeof o === "string" && o.length <= 50 && (!answered || o.trim()),
    ) &&
    Number.isInteger(q.answer) &&
    q.answer >= (answered ? 0 : -1) &&
    q.answer < 4;
  const validQ = (q, answered = true) =>
    q &&
    CATS.includes(q.category) &&
    ["boolean", "choice"].includes(q.type) &&
    typeof q.prompt === "string" &&
    q.prompt.length <= 120 &&
    (!answered || q.prompt.trim()) &&
    Array.isArray(q.options) &&
    q.options.length >= 2 &&
    q.options.length <= 4 &&
    q.options.every(
      (o) =>
        typeof o === "string" &&
        o.length <= 50 &&
        (!answered || normalizeText(o)),
    ) &&
    (!answered ||
      new Set(q.options.map(normalizeText)).size === q.options.length) &&
    Number.isInteger(q.answer) &&
    q.answer >= (answered ? 0 : -1) &&
    q.answer < q.options.length &&
    (q.type !== "boolean" ||
      (q.options.length === 2 &&
        q.options[0] === "是" &&
        q.options[1] === "否"));
  const fixedQuestion = (question, index) =>
    question?.type === "boolean" &&
    question.category === CATS[4] &&
    question.prompt === SHARE_BANK_V4[index][2] &&
    question.options?.length === 2 &&
    question.options[0] === "是" &&
    question.options[1] === "否";
  const validQuiz = (q) =>
    q &&
    typeof q.id === "string" &&
    /^[\w-]{5,80}$/.test(q.id) &&
    typeof q.ownerName === "string" &&
    q.ownerName.trim() &&
    q.ownerName.length <= 24 &&
    typeof q.signature === "string" &&
    q.signature.length <= 64 &&
    Array.isArray(q.questions) &&
    q.questions.length === 10 &&
    (q.schemaVersion === 4
      ? q.questions.every((x) => validQ(x)) &&
        q.questions.slice(0, 5).every((x) => x.type === "boolean") &&
        q.questions.slice(5).every((x) => x.type === "choice") &&
        q.bonus?.prompt === BONUS_PROMPT &&
        validBonusAnswer(q.bonus.answer)
      : q.questions.every((x) => validLegacyQ(x)));
  let store = {};
  try {
    store = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (!store || typeof store !== "object" || Array.isArray(store)) store = {};
  } catch {}
  for (const k of ["quizzes", "attempts", "answerDrafts"])
    if (!store[k] || typeof store[k] !== "object" || Array.isArray(store[k]))
      store[k] = {};
  let state = { page: "home" },
    q = null,
    attempt = null,
    answerDraft = null,
    toastTimer,
    focusBefore,
    libTab = "mine",
    libPage = 0,
    photoTarget = "creator",
    activeShareLink = "";
  let draft = newDraft();
  if (store.draft && typeof store.draft === "object") {
    const saved = store.draft;
    draft.ownerName = String(saved.ownerName || "").slice(0, 24);
    draft.ownerAvatar = validAvatar(saved.ownerAvatar) ? saved.ownerAvatar : "";
    draft.signature = String(saved.signature || "").slice(0, 64);
    if (
      saved.schemaVersion === 4 &&
      Array.isArray(saved.questions) &&
      saved.questions.length === 10 &&
      saved.questions.every((x) => validQ(x, false)) &&
      saved.questions.slice(0, 5).every((x) => x.type === "boolean") &&
      saved.questions.slice(5).every((x) => x.type === "choice")
    ) {
      draft.questions = structuredClone(saved.questions);
      draft.bonus.answer =
        typeof saved.bonus?.answer === "string"
          ? Array.from(saved.bonus.answer).slice(0, 80).join("")
          : "";
      draft.sealedId =
        typeof saved.sealedId === "string" &&
        store.quizzes[saved.sealedId]?.mine === true
          ? saved.sealedId
          : "";
      draft.step = Number.isInteger(saved.step)
        ? Math.max(0, Math.min(10, saved.step))
        : 0;
    }
    draft.freshOpen = saved.freshOpen === true && !draft.sealedId;
    // Only the unpublished draft migrates. Archived quizzes and attempts remain untouched.
    store.draft = structuredClone(draft);
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
    } catch {}
  }
  const screen = $("#screen"),
    overlay = $("#overlay");
  function toast(t) {
    clearTimeout(toastTimer);
    $("#toast").textContent = t;
    $("#toast").hidden = false;
    toastTimer = setTimeout(() => ($("#toast").hidden = true), 3300);
  }
  let storageWarning = false;
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
      storageWarning = false;
      return true;
    } catch {
      if (!storageWarning) {
        toast("存储不可用，关闭前记得复制卷子链接");
        storageWarning = true;
      }
      return false;
    }
  }
  function saveDraft() {
    store.draft = structuredClone(draft);
    save();
  }
  function go(page, extra = {}) {
    closeSheet();
    document.activeElement?.blur?.();
    const old = state;
    state = { page, ...extra };
    render();
    screen.dataset.direction =
      typeof extra.index === "number" && extra.index < (old.index || 0)
        ? "back"
        : "forward";
    screen.scrollTop = 0;
    screen.focus({ preventScroll: true });
    if (
      page === "result" &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      confetti();
    updateViewport();
  }
  function header(context, back, counter = "") {
    return `<div class="step-head"><button class="back-btn" data-action="${back}" aria-label="返回">${icon("left")}</button><span class="context">${esc(context)}</span>${counter ? `<span class="counter">${counter}</span>` : ""}</div>`;
  }
  function primary(text, action, disabled = false) {
    return `<button class="primary" data-action="${action}" ${disabled ? "disabled" : ""}><span>${text}</span>${icon(action === "share" ? "share" : action === "copy" ? "copy" : "arrow", "action-icon")}</button>`;
  }
  function questionState(mode) {
    const creating = mode === "create",
      preview = mode === "preview",
      review = mode === "review";
    const answers = creating
      ? draft.questions.map((item) => item.answer)
      : preview
        ? Array(10).fill(-1)
        : review
          ? attempt.answers
          : answerDraft.answers;
    const bonus = creating
      ? draft.bonus.answer
      : preview
        ? ""
        : review
          ? attempt.bonusAnswer
          : answerDraft.bonusAnswer;
    const done = answers.map((a) => a >= 0);
    if (creating || q?.bonus) done.push(validBonusAnswer(bonus));
    return { done, count: done.slice(0, 10).filter(Boolean).length };
  }
  function questionHead(mode) {
    const i = state.index,
      labels = {
        create: "我的选择",
        answer: "猜 TA 的选择",
        preview: "朋友视角",
        review: "红笔批改",
      };
    const backs = {
      create: "identity",
      answer: "ladder",
      preview: "ready",
      review: "result",
    };
    const title =
      i === 10 ? "附加题" : `${String(i + 1).padStart(2, "0")} / 10`;
    return `<div class="step-head"><button class="back-btn" data-action="${backs[mode]}" aria-label="返回">${icon("left")}</button>
     <span class="context">${labels[mode]}</span><button class="counter" data-action="jump-sheet" aria-haspopup="dialog" aria-label="${title}，打开答题卡">${title}${icon("document")}</button></div>
     <div class="progress" aria-hidden="true">${questionState(mode)
       .done.map(
         (done, j) =>
           `<span class="${done ? "done" : ""} ${i === j ? "current" : ""}"></span>`,
       )
       .join("")}</div>`;
  }
  function jumpSheet() {
    const mode = state.page,
      { done, count } = questionState(mode),
      preview = mode === "preview",
      review = mode === "review";
    sheet(
      "答题卡",
      `<p class="sheet-note">${preview ? "选择题号预览，不显示答案。" : review ? "选择题号查看批改。" : `正题已选 ${count} / 10，点击题号跳转。`}</p>
     <nav class="jump-grid" aria-label="跳到指定题目">${done
       .map((filled, i) => {
         const label = i === 10 ? "附加题" : `第 ${i + 1} 题`,
           mark = preview
             ? ""
             : review
               ? i === 10
                 ? attempt.bonusCorrect
                   ? "答对"
                   : normalizeText(attempt.bonusAnswer)
                     ? "未猜中"
                     : "已跳过"
                 : attempt.answers[i] === q.questions[i].answer
                   ? "猜中"
                   : "未猜中"
               : filled
                 ? "已选"
                 : "未完成";
         return `<button data-jump="${i}" data-mode="${mode}" ${state.index === i ? 'aria-current="step"' : ""} aria-label="${label} ${mark}" class="${filled ? "done" : ""}">${i === 10 ? label : i + 1}${mark ? `<small>${mark}</small>` : ""}</button>`;
       })
       .join("")}</nav>`,
    );
  }
  function refreshProgress() {
    const { done, count } = questionState(state.page);
    $$(".progress span").forEach((part, i) =>
      part.classList.toggle("done", done[i]),
    );
    const status = $("#answer-status");
    if (status) status.textContent = `已选 ${count} / 10 题`;
  }
  function currentQuiz() {
    return {
      schemaVersion: 4,
      id: id(),
      ownerName: draft.ownerName.trim(),
      ownerAvatar: draft.ownerAvatar,
      signature: draft.signature.trim(),
      questions: structuredClone(draft.questions),
      bonus: {
        prompt: BONUS_PROMPT,
        answer: normalizeText(draft.bonus.answer),
      },
    };
  }
  function quizTuple(item) {
    if (item.schemaVersion === 4)
      return [
        4,
        item.id,
        item.ownerName,
        item.ownerAvatar,
        item.signature,
        item.questions.map((question) => [
          CATS.indexOf(question.category),
          question.prompt,
          [...question.options],
          question.answer,
          question.type,
        ]),
        item.bonus.answer,
      ];
    const qs = item.questions.map((question) => [
      CATS.indexOf(question.category),
      question.prompt,
      ...question.options,
      question.answer,
    ]);
    return [2, item.id, item.ownerName, item.ownerAvatar, item.signature, qs];
  }
  const bytesToBase64Url = (bytes) => {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  };
  const base64UrlToBytes = (value) => {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/"),
      padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
    return Uint8Array.from(atob(padded), (character) =>
      character.charCodeAt(0),
    );
  };
  function pack(item) {
    return bytesToBase64Url(
      new TextEncoder().encode(JSON.stringify(quizTuple(item))),
    );
  }
  function decodeQuizData(d) {
    if (
      !Array.isArray(d) ||
      d.length !== 6 ||
      d[0] !== 2 ||
      !Array.isArray(d[5])
    )
      throw Error();
    const questions = d[5].map((row) => {
      if (!Array.isArray(row)) throw Error();
      if (row.length === 2 && Number.isInteger(row[0]) && LEGACY_BANK[row[0]])
        return { ...legacyQ(row[0]), answer: row[1] };
      if (row.length === 7 && CATS[row[0]])
        return {
          category: CATS[row[0]],
          prompt: row[1],
          options: row.slice(2, 6),
          answer: row[6],
        };
      throw Error();
    });
    const item = {
      id: d[1],
      ownerName: d[2],
      ownerAvatar: validAvatar(d[3]) ? d[3] : "",
      signature: d[4],
      questions,
    };
    if (!validQuiz(item)) throw Error();
    return item;
  }
  function decodeV4Data(data) {
    if (
      !Array.isArray(data) ||
      data.length !== 7 ||
      data[0] !== 4 ||
      !Array.isArray(data[5]) ||
      data[5].length !== 10
    )
      throw Error();
    const questions = data[5].map((row) => {
      if (!Array.isArray(row)) throw Error();
      if (row.length === 2 && Number.isInteger(row[0]) && SHARE_BANK_V4[row[0]])
        return { ...newQuestion(row[0]), answer: row[1] };
      if (row.length === 5 && CATS[row[0]] && Array.isArray(row[2]))
        return {
          category: CATS[row[0]],
          prompt: row[1],
          options: row[2],
          answer: row[3],
          type: row[4],
        };
      throw Error();
    });
    const item = {
      schemaVersion: 4,
      id: data[1],
      ownerName: data[2],
      ownerAvatar: validAvatar(data[3]) ? data[3] : "",
      signature: data[4],
      questions,
      bonus: { prompt: BONUS_PROMPT, answer: data[6] },
    };
    if (!validQuiz(item)) throw Error();
    return item;
  }
  function unpack(value) {
    if (value.length > 96000 || !/^[-\w]+$/.test(value)) throw Error();
    const data = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(base64UrlToBytes(value)),
    );
    return data?.[0] === 4 ? decodeV4Data(data) : decodeQuizData(data);
  }
  async function tinyPhoto(photo) {
    try {
      const image = new Image();
      image.src = photo;
      await image.decode();
      let best = "";
      for (const px of [24, 20, 16]) {
        const canvas = document.createElement("canvas");
        canvas.width = px;
        canvas.height = px;
        const context = canvas.getContext("2d");
        context.fillStyle = "#fffaf7";
        context.fillRect(0, 0, px, px);
        context.drawImage(image, 0, 0, px, px);
        for (const quality of [0.5, 0.3]) {
          const value = canvas.toDataURL("image/webp", quality);
          if (!value.startsWith("data:image/webp")) continue;
          if (!best || value.length < best.length) best = value;
        }
        if (best && best.length <= 260) break;
      }
      return validPhoto(best) ? best : "";
    } catch {
      return "";
    }
  }
  function stripWebpMeta(photo) {
    try {
      if (typeof photo !== "string" || !photo.startsWith("data:image/webp;base64,")) return photo;
      const bin = atob(photo.slice(23));
      const b = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
      if (b.length < 20 || String.fromCharCode(b[0], b[1], b[2], b[3]) !== "RIFF" || String.fromCharCode(b[8], b[9], b[10], b[11]) !== "WEBP") return photo;
      const keep = [];
      let i = 12,
        changed = false,
        image = null;
      while (i + 8 <= b.length) {
        const tag = String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]);
        const size = b[i + 4] | (b[i + 5] << 8) | (b[i + 6] << 16) | (b[i + 7] << 24);
        const end = i + 8 + size + (size & 1);
        if (end > b.length + 1) return photo;
        if (tag === "ICCP" || tag === "EXIF" || tag === "XMP ") changed = true;
        else {
          keep.push(b.slice(i, Math.min(end, b.length)));
          if (tag === "VP8 " || tag === "VP8L") image = tag;
        }
        i = end;
      }
      if (!changed || !image || keep.some((c) => String.fromCharCode(c[0], c[1], c[2], c[3]) === "ANIM")) return photo;
      // Drop the VP8X header too when the image is a plain still frame.
      const parts = keep.filter((c) => String.fromCharCode(c[0], c[1], c[2], c[3]) !== "VP8X");
      if (parts.length !== 1) return photo;
      const body = parts[0];
      const out = new Uint8Array(12 + body.length);
      out.set([82, 73, 70, 70], 0);
      const riff = out.length - 8;
      out[4] = riff & 255;
      out[5] = (riff >> 8) & 255;
      out[6] = (riff >> 16) & 255;
      out[7] = (riff >> 24) & 255;
      out.set([87, 69, 66, 80], 8);
      out.set(body, 12);
      let str = "";
      for (let k = 0; k < out.length; k += 8192) str += String.fromCharCode(...out.subarray(k, k + 8192));
      const value = "data:image/webp;base64," + btoa(str);
      return validPhoto(value) && value.length < photo.length ? value : photo;
    } catch {
      return photo;
    }
  }
  async function compactQuizTuple(item, includePhoto = true) {
    const questions =
      item.schemaVersion === 4
        ? item.questions.map((question) => {
            const index = SHARE_BANK_V4.findIndex(
              (row) =>
                row[0] === question.type &&
                CATS[row[1]] === question.category &&
                row[2] === question.prompt &&
                row[3].length === question.options.length &&
                row[3].every((option, i) => option === question.options[i]),
            );
            return index >= 0
              ? [index, question.answer]
              : [
                  CATS.indexOf(question.category),
                  question.prompt,
                  [...question.options],
                  question.answer,
                  question.type,
                ];
          })
        : item.questions.map((question) => {
            const index = SHARE_BANK_V3.findIndex(
              (row) =>
                CATS[row[0]] === question.category &&
                row[1] === question.prompt &&
                row
                  .slice(2)
                  .every((option, i) => option === question.options[i]),
            );
            return index >= 0
              ? [index, question.answer]
              : [
                  CATS.indexOf(question.category),
                  question.prompt,
                  ...question.options,
                  question.answer,
                ];
          });
    let photo =
      includePhoto === "tiny"
        ? validPhoto(item.ownerAvatar)
          ? await tinyPhoto(item.ownerAvatar)
          : item.ownerAvatar
        : includePhoto
          ? item.ownerAvatar
          : validPhoto(item.ownerAvatar)
            ? ""
            : item.ownerAvatar;
    if (includePhoto === true) photo = stripWebpMeta(photo);
    return item.schemaVersion === 4
      ? [
          4,
          item.id,
          item.ownerName,
          photo,
          item.signature,
          questions,
          item.bonus.answer,
        ]
      : [3, item.id, item.ownerName, photo, item.signature, questions];
  }
  function decodeCompactData(data) {
    if (
      !Array.isArray(data) ||
      data.length !== 6 ||
      data[0] !== 3 ||
      !Array.isArray(data[5])
    )
      throw Error();
    return decodeQuizData([
      2,
      data[1],
      data[2],
      data[3],
      data[4],
      data[5].map((row) => {
        if (!Array.isArray(row)) throw Error();
        if (
          row.length === 2 &&
          Number.isInteger(row[0]) &&
          SHARE_BANK_V3[row[0]]
        )
          return [...SHARE_BANK_V3[row[0]], row[1]];
        return row;
      }),
    ]);
  }
  async function packCompact(item, includePhoto = true) {
    if (typeof CompressionStream !== "function")
      throw Error("浏览器暂不支持压缩链接");
    const stream = new Blob([
      JSON.stringify(await compactQuizTuple(item, includePhoto)),
    ])
      .stream()
      .pipeThrough(new CompressionStream("deflate"));
    return bytesToBase64Url(
      new Uint8Array(await new Response(stream).arrayBuffer()),
    );
  }
  async function unpackCompact(value) {
    if (
      value.length > 96000 ||
      !/^[-\w]+$/.test(value) ||
      typeof DecompressionStream !== "function"
    )
      throw Error();
    const reader = new Blob([base64UrlToBytes(value)])
      .stream()
      .pipeThrough(new DecompressionStream("deflate"))
      .getReader();
    const chunks = [];
    let length = 0;
    try {
      while (true) {
        const { done, value: chunk } = await reader.read();
        if (done) break;
        length += chunk.length;
        if (length > 72000) {
          await reader.cancel();
          throw Error();
        }
        chunks.push(chunk);
      }
    } finally {
      reader.releaseLock();
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    const data = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    );
    return data?.[0] === 4 ? decodeV4Data(data) : decodeCompactData(data);
  }
  function localPreviewHost(host) {
    return (
      host === "localhost" ||
      host === "::1" ||
      host === "[::1]" ||
      host === "0.0.0.0" ||
      host.endsWith(".local") ||
      /^127\.|^10\.|^169\.254\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\./.test(
        host,
      )
    );
  }
  function linkFor(hash) {
    if (!/^https?:$/.test(location.protocol)) return hash;
    const url = new URL(location.href);
    url.search = "";
    url.hash = hash;
    return url.href;
  }
  function shareUrl(item = q) {
    return linkFor(`#quiz=${pack(item)}`);
  }
  async function compactShareUrl(item = q, includePhoto = true) {
    return linkFor(`#qz=${await packCompact(item, includePhoto)}`);
  }

  // ---- Dense binary links for poster QR codes (#qy.) and result links (#yr.) ----
  const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  function base32Encode(bytes) {
    let bits = 0,
      value = 0,
      out = "";
    for (const b of bytes) {
      value = (value << 8) | b;
      bits += 8;
      while (bits >= 5) {
        out += B32[(value >>> (bits - 5)) & 31];
        bits -= 5;
      }
    }
    if (bits > 0) out += B32[(value << (5 - bits)) & 31];
    return out;
  }
  function base32Decode(text) {
    const clean = String(text)
      .toUpperCase()
      .replace(/[^A-Z2-7]/g, "");
    let bits = 0,
      value = 0;
    const out = [];
    for (const ch of clean) {
      value = (value << 5) | B32.indexOf(ch);
      bits += 5;
      if (bits >= 8) {
        out.push((value >>> (bits - 8)) & 255);
        bits -= 8;
      }
    }
    return new Uint8Array(out);
  }
  async function deflateBytes(bytes) {
    if (typeof CompressionStream !== "function") return null;
    const stream = new Blob([bytes])
      .stream()
      .pipeThrough(new CompressionStream("deflate"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  async function inflateBytes(bytes) {
    if (typeof DecompressionStream !== "function") throw Error();
    const stream = new Blob([bytes])
      .stream()
      .pipeThrough(new DecompressionStream("deflate"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  class ByteWriter {
    constructor() {
      this.out = [];
    }
    byte(v) {
      this.out.push(v & 255);
    }
    bytes(arr) {
      for (const b of arr) this.out.push(b);
    }
    str(text) {
      const b = new TextEncoder().encode(String(text ?? ""));
      if (b.length > 255) throw Error();
      this.byte(b.length);
      this.bytes(b);
    }
    done() {
      return new Uint8Array(this.out);
    }
  }
  class ByteReader {
    constructor(bytes) {
      this.b = bytes;
      this.i = 0;
    }
    byte() {
      if (this.i >= this.b.length) throw Error();
      return this.b[this.i++];
    }
    take(n) {
      if (this.i + n > this.b.length) throw Error();
      const v = this.b.slice(this.i, this.i + n);
      this.i += n;
      return v;
    }
    str() {
      return new TextDecoder("utf-8", { fatal: true }).decode(
        this.take(this.byte()),
      );
    }
  }
  const uuidRe =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
  function writeId(w, value) {
    if (uuidRe.test(value)) {
      w.byte(0);
      const hex = value.replace(/-/g, "");
      for (let i = 0; i < 32; i += 2) w.byte(parseInt(hex.slice(i, i + 2), 16));
    } else {
      w.byte(1);
      w.str(value);
    }
  }
  function readId(r) {
    const kind = r.byte();
    if (kind === 0) {
      const h = Array.from(r.take(16), (b) =>
        b.toString(16).padStart(2, "0"),
      ).join("");
      return (
        h.slice(0, 8) +
        "-" +
        h.slice(8, 12) +
        "-" +
        h.slice(12, 16) +
        "-" +
        h.slice(16, 20) +
        "-" +
        h.slice(20)
      );
    }
    if (kind === 1) return r.str();
    throw Error();
  }
  // 16x16 thumbnail, 8-colour palette, 3 bits per pixel = 120 bytes.
  // Newer poster links use a 24x24 thumbnail (avatar kind 3); kind 2 stays 16x16 for old links.
  const BIG_PX = 24,
    BIG_COLORS = 8,
    BIG_BYTES = BIG_COLORS * 3 + Math.ceil((BIG_PX * BIG_PX * 3) / 8);
  const THUMB_PX = 16,
    THUMB_COLORS = 8,
    THUMB_BYTES = THUMB_COLORS * 3 + Math.ceil((THUMB_PX * THUMB_PX * 3) / 8);
  async function thumbEncode(photo) {
    return paletteEncode(photo, THUMB_PX, THUMB_COLORS);
  }
  async function paletteEncode(photo, THUMB_PX, THUMB_COLORS) {
    const bits = Math.log2(THUMB_COLORS);
    try {
      const image = new Image();
      image.src = photo;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = THUMB_PX;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.fillStyle = "#fffaf7";
      ctx.fillRect(0, 0, THUMB_PX, THUMB_PX);
      const size = Math.min(image.naturalWidth, image.naturalHeight) || 1;
      ctx.drawImage(
        image,
        (image.naturalWidth - size) / 2,
        (image.naturalHeight - size) / 2,
        size,
        size,
        0,
        0,
        THUMB_PX,
        THUMB_PX,
      );
      const data = ctx.getImageData(0, 0, THUMB_PX, THUMB_PX).data;
      const pixels = [];
      for (let i = 0; i < data.length; i += 4)
        pixels.push([data[i], data[i + 1], data[i + 2]]);
      let boxes = [pixels];
      while (boxes.length < THUMB_COLORS) {
        let best = -1,
          bestRange = -1,
          bestAxis = 0;
        boxes.forEach((box, bi) => {
          if (box.length < 2) return;
          for (let axis = 0; axis < 3; axis++) {
            let lo = 255,
              hi = 0;
            for (const p of box) {
              lo = Math.min(lo, p[axis]);
              hi = Math.max(hi, p[axis]);
            }
            const range = (hi - lo) * Math.log2(box.length + 1);
            if (range > bestRange) {
              bestRange = range;
              best = bi;
              bestAxis = axis;
            }
          }
        });
        if (best < 0 || bestRange <= 0) break;
        const box = boxes[best]
          .slice()
          .sort((a, b) => a[bestAxis] - b[bestAxis]);
        const mid = box.length >> 1;
        boxes.splice(best, 1, box.slice(0, mid), box.slice(mid));
      }
      const palette = boxes.map((box) => {
        const sum = [0, 0, 0];
        for (const p of box) for (let a = 0; a < 3; a++) sum[a] += p[a];
        return sum.map((v) => Math.round(v / Math.max(1, box.length)));
      });
      while (palette.length < THUMB_COLORS)
        palette.push(palette[0] || [255, 255, 255]);
      const index = pixels.map((p) => {
        let bi = 0,
          bd = Infinity;
        palette.forEach((c, ci) => {
          const d =
            (c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 + (c[2] - p[2]) ** 2;
          if (d < bd) {
            bd = d;
            bi = ci;
          }
        });
        return bi;
      });
      const out = [];
      for (const c of palette) out.push(c[0], c[1], c[2]);
      let acc = 0,
        nb = 0;
      for (const v of index) {
        acc = (acc << bits) | v;
        nb += bits;
        while (nb >= 8) {
          out.push((acc >>> (nb - 8)) & 255);
          nb -= 8;
        }
      }
      if (nb) out.push((acc << (8 - nb)) & 255);
      return new Uint8Array(out);
    } catch {
      return null;
    }
  }
  function thumbDecode(bytes) {
    return paletteDecode(bytes, THUMB_PX, THUMB_COLORS, THUMB_BYTES);
  }
  function paletteDecode(bytes, THUMB_PX, THUMB_COLORS, THUMB_BYTES) {
    const bits = Math.log2(THUMB_COLORS);
    const palBytes = THUMB_COLORS * 3;
    if (bytes.length < THUMB_BYTES) throw Error();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = THUMB_PX;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(THUMB_PX, THUMB_PX);
    const total = THUMB_PX * THUMB_PX;
    for (let i = 0; i < total; i++) {
      const bit = i * 3,
        at = palBytes + (bit >> 3),
        shift = bit & 7;
      const v = ((bytes[at] ?? 0) << 8) | (bytes[at + 1] ?? 0);
      const idx = (v >>> (16 - shift - bits)) & ((1 << bits) - 1);
      img.data[i * 4] = bytes[idx * 3];
      img.data[i * 4 + 1] = bytes[idx * 3 + 1];
      img.data[i * 4 + 2] = bytes[idx * 3 + 2];
      img.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const value = canvas.toDataURL("image/png");
    return validPhoto(value) ? value : "";
  }
  function bankMatchV4(question) {
    return SHARE_BANK_V4.findIndex(
      (row) =>
        row[0] === question.type &&
        CATS[row[1]] === question.category &&
        row[2] === question.prompt &&
        row[3].length === question.options.length &&
        row[3].every((option, i) => option === question.options[i]),
    );
  }
  function legacyMatch(question) {
    return LEGACY_BANK.findIndex(
      (row) =>
        CATS[row[0]] === question.category &&
        row[1] === question.prompt &&
        row.slice(2).every((o, j) => o === question.options[j]),
    );
  }
  // Poster links with an uploaded photo: newer links leave the avatar out of the
  // quiz body (avatar kind 0, flag bit 6 set) and append a small WebP at the end.
  const POSTER_PHOTO_FLAG = 0x40;
  async function encodeBinaryQuiz(item, photoMode, posterPhoto = null) {
    const w = new ByteWriter();
    const v4 = item.schemaVersion === 4;
    let avatarKind = 0,
      animal = 0,
      thumb = null;
    const av = item.ownerAvatar;
    const usePosterPhoto =
      posterPhoto &&
      photoMode === "thumb" &&
      validPhoto(av) &&
      posterPhoto.length > 0 &&
      posterPhoto.length <= 65535;
    if (typeof av === "string" && /^animal:[0-5]$/.test(av)) {
      avatarKind = 1;
      animal = Number(av.slice(-1));
    } else if (photoMode === "thumb" && validPhoto(av)) {
      thumb = await paletteEncode(av, BIG_PX, BIG_COLORS);
      if (thumb && thumb.length === BIG_BYTES) avatarKind = 3;
      else {
        thumb = await thumbEncode(av);
        if (thumb && thumb.length === THUMB_BYTES) avatarKind = 2;
      }
    }
    if (usePosterPhoto) {
      avatarKind = 0;
      thumb = null;
    }
    w.byte(1);
    w.byte(
      (v4 ? 1 : 0) |
        (avatarKind << 1) |
        (animal << 3) |
        (usePosterPhoto ? POSTER_PHOTO_FLAG : 0),
    );
    writeId(w, item.id);
    w.str(item.ownerName);
    w.str(item.signature || "");
    if (avatarKind === 2 || avatarKind === 3) w.bytes(thumb);
    for (const question of item.questions) {
      const answer = question.answer & 7;
      if (v4) {
        const idx = bankMatchV4(question);
        if (idx >= 0) {
          w.byte(answer);
          continue;
        }
        w.byte(0x80 | answer | (question.type === "boolean" ? 0x40 : 0));
        w.byte(Math.max(0, CATS.indexOf(question.category)));
        w.str(question.prompt);
        if (question.type !== "boolean") {
          w.byte(question.options.length);
          for (const o of question.options) w.str(o);
        }
      } else {
        const idx = legacyMatch(question);
        if (idx >= 0) {
          w.byte(idx);
          w.byte(answer);
          continue;
        }
        w.byte(0x80);
        w.byte(Math.max(0, CATS.indexOf(question.category)));
        w.str(question.prompt);
        for (const o of question.options) w.str(o);
        w.byte(answer);
      }
    }
    if (v4) w.str(item.bonus?.answer || "");
    if (usePosterPhoto) {
      w.byte(posterPhoto.length & 255);
      w.byte((posterPhoto.length >> 8) & 255);
      w.bytes(posterPhoto);
    }
    return w.done();
  }
  function readPosterPhoto(r) {
    const len = r.byte() | (r.byte() << 8);
    const bytes = r.take(len);
    let str = "";
    for (let k = 0; k < bytes.length; k += 8192)
      str += String.fromCharCode(...bytes.subarray(k, k + 8192));
    const value = "data:image/webp;base64," + btoa(str);
    return validPhoto(value) ? value : "";
  }
  function bytesToDataUrl(bytes, mime) {
    let str = "";
    for (let k = 0; k < bytes.length; k += 8192)
      str += String.fromCharCode(...bytes.subarray(k, k + 8192));
    return "data:" + mime + ";base64," + btoa(str);
  }
  function stripWebpBytes(b) {
    try {
      if (
        b.length < 20 ||
        String.fromCharCode(b[0], b[1], b[2], b[3]) !== "RIFF" ||
        String.fromCharCode(b[8], b[9], b[10], b[11]) !== "WEBP"
      )
        return b;
      const tag0 = String.fromCharCode(b[12], b[13], b[14], b[15]);
      if (tag0 !== "VP8X") return b;
      let i = 12;
      const keep = [];
      while (i + 8 <= b.length) {
        const tag = String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]);
        const size = b[i + 4] | (b[i + 5] << 8) | (b[i + 6] << 16) | (b[i + 7] << 24);
        const end = i + 8 + size + (size & 1);
        if (tag === "VP8 " || tag === "VP8L") keep.push(b.slice(i, Math.min(end, b.length)));
        i = end;
      }
      if (keep.length !== 1) return b;
      const out = new Uint8Array(12 + keep[0].length);
      out.set([82, 73, 70, 70], 0);
      const riff = out.length - 8;
      out[4] = riff & 255;
      out[5] = (riff >> 8) & 255;
      out[6] = (riff >> 16) & 255;
      out[7] = (riff >> 24) & 255;
      out.set([87, 69, 66, 80], 8);
      out.set(keep[0], 12);
      return out;
    } catch {
      return b;
    }
  }
  async function posterPhotoCandidates(photo) {
    // Small WebP versions of the uploaded photo, with the browser's colour
    // profile chunk removed. Ordered from sharper to smaller.
    const out = [];
    try {
      const image = new Image();
      image.src = photo;
      await image.decode();
      const size = Math.min(image.naturalWidth, image.naturalHeight) || 1;
      const options = [];
      for (const px of [96, 88, 80, 72, 64, 60, 56, 52, 48, 44, 40, 36, 32])
        for (const quality of [0.6, 0.5, 0.4, 0.3, 0.25, 0.2, 0.15, 0.1, 0.07, 0.05, 0.03, 0.01])
          options.push([px, quality]);
      for (const [px, quality] of options) {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = px;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fffaf7";
        ctx.fillRect(0, 0, px, px);
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(
          image,
          (image.naturalWidth - size) / 2,
          (image.naturalHeight - size) / 2,
          size,
          size,
          0,
          0,
          px,
          px,
        );
        const blob = await new Promise((resolve) =>
          canvas.toBlob(resolve, "image/webp", quality),
        );
        if (!blob || blob.type !== "image/webp") continue;
        const bytes = stripWebpBytes(new Uint8Array(await blob.arrayBuffer()));
        if (!validPhoto(bytesToDataUrl(bytes, "image/webp"))) continue;
        out.push({ px, quality, bytes });
      }
    } catch {}
    return out;
  }
  function readBinaryQuiz(r) {
    if (r.byte() !== 1) throw Error();
    const flags = r.byte(),
      v4 = Boolean(flags & 1),
      avatarKind = (flags >> 1) & 3,
      animal = (flags >> 3) & 7,
      posterPhoto = Boolean(flags & POSTER_PHOTO_FLAG);
    const id = readId(r),
      ownerName = r.str(),
      signature = r.str();
    let ownerAvatar = "";
    if (avatarKind === 1) ownerAvatar = "animal:" + Math.min(5, animal);
    else if (avatarKind === 2) ownerAvatar = thumbDecode(r.take(THUMB_BYTES));
    else if (avatarKind === 3)
      ownerAvatar = paletteDecode(r.take(BIG_BYTES), BIG_PX, BIG_COLORS, BIG_BYTES);
    const questions = [];
    for (let i = 0; i < 10; i++) {
      const head = r.byte();
      if (v4) {
        if (!(head & 0x80)) {
          questions.push({ ...newQuestion(i), answer: head & 7 });
          continue;
        }
        const type = head & 0x40 ? "boolean" : "choice",
          category = CATS[r.byte()],
          prompt = r.str();
        let options;
        if (type === "boolean") options = ["是", "否"];
        else {
          const n = r.byte();
          if (n < 2 || n > 4) throw Error();
          options = [];
          for (let j = 0; j < n; j++) options.push(r.str());
        }
        questions.push({ type, category, prompt, options, answer: head & 7 });
      } else if (!(head & 0x80)) {
        if (!LEGACY_BANK[head]) throw Error();
        questions.push({ ...legacyQ(head), answer: r.byte() & 7 });
      } else {
        const category = CATS[r.byte()],
          prompt = r.str(),
          options = [r.str(), r.str(), r.str(), r.str()],
          answer = r.byte() & 7;
        questions.push({ category, prompt, options, answer });
      }
    }
    const item = v4
      ? {
          schemaVersion: 4,
          id,
          ownerName,
          ownerAvatar,
          signature,
          questions,
          bonus: { prompt: BONUS_PROMPT, answer: r.str() },
        }
      : { id, ownerName, ownerAvatar, signature, questions };
    if (posterPhoto && avatarKind === 0) {
      const photo = readPosterPhoto(r);
      if (photo) item.ownerAvatar = photo;
    }
    if (!validQuiz(item)) throw Error();
    return item;
  }
  async function binaryLinkPayload(bytes) {
    let z = null;
    try {
      z = await deflateBytes(bytes);
    } catch {}
    if (z && z.length + 1 < bytes.length) {
      const out = new Uint8Array(z.length + 1);
      out[0] = 1;
      out.set(z, 1);
      return out;
    }
    const out = new Uint8Array(bytes.length + 1);
    out[0] = 0;
    out.set(bytes, 1);
    return out;
  }
  async function unbinaryLinkPayload(bytes) {
    if (!bytes.length) throw Error();
    return bytes[0] === 1 ? inflateBytes(bytes.slice(1)) : bytes.slice(1);
  }
  const SCORE_PX = 96;
  async function avatarPixels(src, px) {
    const image = new Image();
    image.src = src;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = px;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.fillStyle = "#fffaf7";
    ctx.fillRect(0, 0, px, px);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const W = image.naturalWidth || image.width,
      H = image.naturalHeight || image.height;
    const size = Math.min(W, H) || 1;
    ctx.drawImage(image, (W - size) / 2, (H - size) / 2, size, size, 0, 0, px, px);
    return ctx.getImageData(0, 0, px, px).data;
  }
  function pixelPsnr(a, b) {
    let err = 0;
    for (let i = 0; i < a.length; i += 4)
      for (let k = 0; k < 3; k++) err += (a[i + k] - b[i + k]) ** 2;
    return err ? -10 * Math.log10(err / ((a.length / 4) * 3)) : 0;
  }
  function posterModules(url) {
    try {
      return posterCode(url).getModuleCount();
    } catch {
      return Infinity;
    }
  }
  async function posterShareUrl(item) {
    const mode = validPhoto(item.ownerAvatar) ? "thumb" : "plain";
    const payload = await binaryLinkPayload(await encodeBinaryQuiz(item, mode));
    const baseUrl = linkFor("#qy." + base32Encode(payload));
    if (mode !== "thumb") return baseUrl;
    // Use the sharpest small WebP that does not make the poster QR denser
    // than the previous 24x24 thumbnail encoding.
    const baseModules = posterModules(baseUrl);
    let best = null;
    const reference = await avatarPixels(item.ownerAvatar, SCORE_PX).catch(
      () => null,
    );
    for (const cand of await posterPhotoCandidates(item.ownerAvatar)) {
      try {
        const bytes = await encodeBinaryQuiz(item, mode, cand.bytes);
        const url = linkFor(
          "#qy." + base32Encode(await binaryLinkPayload(bytes)),
        );
        const modules = posterModules(url);
        if (modules > baseModules) continue;
        const score = reference
          ? pixelPsnr(reference, await avatarPixels(bytesToDataUrl(cand.bytes, "image/webp"), SCORE_PX))
          : cand.px * 1000 + cand.quality;
        if (!best || score > best.score) best = { url, score, bytes: cand.bytes };
      } catch {}
    }
    return best ? best.url : baseUrl;
  }
  async function unpackBinaryQuiz(value) {
    const bytes = await unbinaryLinkPayload(base32Decode(value));
    return readBinaryQuiz(new ByteReader(bytes));
  }
  async function packResult(item, att) {
    const w = new ByteWriter();
    w.bytes(
      await encodeBinaryQuiz(
        item,
        validPhoto(item.ownerAvatar) ? "thumb" : "plain",
      ),
    );
    writeId(w, att.id);
    w.str(att.nickname);
    let kind = 0,
      animal = 0;
    if (typeof att.avatar === "string" && /^animal:[0-5]$/.test(att.avatar)) {
      kind = 1;
      animal = Number(att.avatar.slice(-1));
    }
    w.byte(kind | (animal << 1));
    let bits = 0;
    for (let i = 9; i >= 0; i--) bits = bits * 4 + (att.answers[i] & 3);
    w.byte(Math.floor(bits / 65536) & 255);
    w.byte(Math.floor(bits / 256) & 255);
    w.byte(bits & 255);
    w.str(normalizeText(att.bonusAnswer || "").slice(0, 80));
    return linkFor("#yr=" + base32Encode(await binaryLinkPayload(w.done())));
  }
  async function unpackResult(value) {
    const bytes = await unbinaryLinkPayload(base32Decode(value));
    const r = new ByteReader(bytes);
    const quiz = readBinaryQuiz(r);
    const id = readId(r),
      nickname = r.str(),
      flags = r.byte(),
      a0 = r.byte(),
      a1 = r.byte(),
      a2 = r.byte(),
      bonusAnswer = r.str();
    let bits = a0 * 65536 + a1 * 256 + a2;
    const answers = [];
    for (let i = 0; i < 10; i++) {
      answers.push(bits & 3);
      bits = Math.floor(bits / 4);
    }
    if (
      !/^[\w-]{5,80}$/.test(id) ||
      !nickname.trim() ||
      nickname.length > 24 ||
      answers.some((a, i) => a >= quiz.questions[i].options.length)
    )
      throw Error();
    const baseScore = quiz.questions.reduce(
        (sum, question, i) => sum + Number(question.answer === answers[i]),
        0,
      ),
      bonus = normalizeText(bonusAnswer),
      bonusCorrect = Boolean(
        quiz.bonus && bonus && bonus === normalizeText(quiz.bonus.answer),
      );
    return {
      quiz,
      attempt: {
        id,
        nickname: nickname.trim(),
        avatar: flags & 1 ? "animal:" + Math.min(5, (flags >> 1) & 7) : "",
        answers,
        baseScore,
        bonusAnswer: bonus,
        bonusCorrect,
        score: bonusCorrect ? 10 : baseScore,
        createdAt: Date.now(),
        fromLink: true,
      },
    };
  }
  function preferStoredQuiz(item) {
    const old = store.quizzes[item.id]?.quiz;
    return old && validQuiz(old) ? old : item;
  }
  function mergeResult(att) {
    const list = Array.isArray(store.attempts[q.id])
      ? store.attempts[q.id]
      : [];
    let at = list.findIndex((a) => a.id === att.id);
    if (at < 0)
      at = list.findIndex(
        (a) => normalizeText(a.nickname) === normalizeText(att.nickname),
      );
    if (at >= 0) {
      const next = list.slice();
      att.id = next[at].id;
      att.createdAt = next[at].createdAt;
      if (!att.avatar && next[at].avatar) att.avatar = next[at].avatar;
      next[at] = att;
      store.attempts[q.id] = next;
    } else store.attempts[q.id] = [...list, att];
    save();
  }
  async function unpackHash(hash) {
    if (hash.startsWith("#quiz=")) return unpack(hash.slice(6));
    if (hash.startsWith("#qz=")) return unpackCompact(hash.slice(4));
    if (/^#qy\./i.test(hash)) return unpackBinaryQuiz(hash.slice(4));
    throw Error();
  }
  function routeQuiz(item) {
    history.replaceState(null, "", location.pathname + "#quiz=" + pack(item));
  }
  function clearRoute() {
    history.replaceState(null, "", location.pathname);
  }
  function remember(item, mine = false) {
    const old = store.quizzes[item.id];
    if (
      old?.quiz &&
      validPhoto(old.quiz.ownerAvatar) &&
      (!validPhoto(item.ownerAvatar) ||
        old.quiz.ownerAvatar.length > item.ownerAvatar.length)
    ) {
      item = { ...item, ownerAvatar: old.quiz.ownerAvatar };
    }
    store.quizzes[item.id] = {
      quiz: item,
      mine: mine || old?.mine === true,
      createdAt: old?.createdAt || Date.now(),
    };
    const keys = Object.keys(store.quizzes).sort(
      (a, b) => store.quizzes[b].createdAt - store.quizzes[a].createdAt,
    );
    for (const key of keys.slice(100)) {
      delete store.quizzes[key];
      delete store.attempts[key];
      delete store.answerDrafts[key];
    }
    save();
  }
  function attempts() {
    return (Array.isArray(store.attempts[q?.id]) ? store.attempts[q.id] : [])
      .filter(
        (a) =>
          a &&
          typeof a.id === "string" &&
          typeof a.nickname === "string" &&
          Number.isInteger(a.score) &&
          a.score >= 0 &&
          a.score <= 10 &&
          Array.isArray(a.answers) &&
          a.answers.length === 10 &&
          a.answers.every(
            (x, i) =>
              Number.isInteger(x) &&
              x >= 0 &&
              x < q.questions[i].options.length,
          ),
      )
      .slice()
      .sort((a, b) => b.score - a.score || a.createdAt - b.createdAt);
  }
  const baseScoreFor = (item) =>
    q.questions.reduce(
      (sum, question, index) =>
        sum + Number(question.answer === item.answers[index]),
      0,
    );
  const scoreSummary = (item) =>
    q.bonus
      ? `正题猜中 ${baseScoreFor(item)} / 10 · 附加题${item.bonusCorrect ? "答对" : normalizeText(item.bonusAnswer) ? "未猜中" : "跳过"} · ${item.score * 10} 分`
      : `猜中 ${item.score} 题`;
  const latest = () => attempts().sort((a, b) => b.createdAt - a.createdAt)[0];
  // The attempt made by the person currently using this browser for this quiz.
  const hereMap = new Map();
  function hereId() {
    const saved = store.here && q?.id ? store.here[q.id] : "";
    return (typeof saved === "string" && saved) || hereMap.get(q?.id) || "";
  }
  function setHere(value) {
    if (!store.here || typeof store.here !== "object") store.here = {};
    if (value) {
      hereMap.set(q?.id, value);
      if (q?.id) store.here[q.id] = value;
    } else {
      hereMap.delete(q?.id);
      if (q?.id) delete store.here[q.id];
    }
    save();
  }
  function answerInProgress() {
    const d = q?.id ? store.answerDrafts[q.id] : null;
    if (!d || typeof d !== "object") return false;
    return (
      (Array.isArray(d.answers) && d.answers.some((a) => Number.isInteger(a) && a >= 0)) ||
      Boolean(normalizeText(d.bonusAnswer || "")) ||
      (Number.isInteger(d.step) && d.step > 0)
    );
  }
  async function resumeAnswer() {
    prepareAnswer();
    if (
      answerDraft.nickname.trim() &&
      (await claimIfCreatorAccount(q, {
        nickname: answerDraft.nickname,
        avatar: answerDraft.avatar,
      }))
    ) {
      go("ladder");
      return;
    }
    go(answerDraft.nickname.trim() ? "answer" : "answer-identity", {
      index: answerDraft.step || 0,
    });
  }
  function whoRetries() {
    const list = attempts();
    sheet(
      "这次是谁来猜？",
      `<p class="sheet-note">选一下这次答题的人，成绩会记在这个人名下。第一次来的朋友请选“我是新来的”。</p><div class="option-preset-list">${list
        .map(
          (a) =>
            `<button class="bank-item" data-retry-as="${esc(a.id)}">${avatar(a.avatar)}<span>${esc(a.nickname)}</span>${icon("right")}</button>`,
        )
        .join("")}<button class="bank-item" data-retry-as="new"><span>我是新来的</span>${icon("right")}</button></div>`,
    );
  }
  async function startRetry(id) {
    const prev = attempts().find((a) => a.id === id);
    delete store.answerDrafts[q.id];
    prepareAnswer();
    if (prev) {
      answerDraft.retryOf = prev.id;
      answerDraft.nickname = prev.nickname;
      answerDraft.avatar = validAvatar(prev.avatar) ? prev.avatar : "";
      setHere(prev.id);
    } else {
      answerDraft.nickname = "";
      answerDraft.avatar = "";
      answerDraft.freshPerson = true;
      setHere("");
    }
    saveAnswer();
    if (
      prev &&
      (await claimIfCreatorAccount(q, {
        nickname: answerDraft.nickname,
        avatar: answerDraft.avatar,
      }))
    ) {
      go("ladder");
      return;
    }
    go(prev ? "answer" : "answer-identity", { index: 0 });
  }
  function attemptHere() {
    const h = hereId();
    return Boolean(h && attempts().some((a) => a.id === h));
  }
  const tier = (s) => (s >= 9 ? 0 : s >= 7 ? 1 : s >= 5 ? 2 : s >= 3 ? 3 : 4),
    tiers = ["保送区", "稳过区", "擦线区", "补考区", "重修区"];
  function identity(answering = false) {
    const data = answering ? answerDraft : draft;
    return `${header(answering ? "接过试卷" : "准备出题", answering ? "ladder" : "home")}
     <h1 class="big-heading">${answering ? "这次，你来猜。" : "先签个名。"}</h1>
     <p class="intro">${answering ? `猜猜 ${esc(q.ownerName)} 会怎么选。` : "让朋友一眼认出你的卷子。"}</p>${answering && q?.signature ? `<p class="friend-note"><b>给朋友的留言</b>${esc(q.signature)}</p>` : ""}
     <form class="identity-card" id="identity-form">
       <label class="input-wrap"><span class="field-label">${answering ? "答题昵称" : "你的昵称"}</span><input class="input" id="person-name" maxlength="24" autocomplete="nickname" placeholder="朋友怎么叫你？" value="${esc(answering ? data.nickname : data.ownerName)}" required></label>
       <button class="avatar-picker" type="button" data-action="photo" aria-label="更换头像">${avatar(data.avatar || data.ownerAvatar)}<span>更换头像</span>${icon("right")}</button>
       ${answering ? "" : `<label class="input-wrap"><span class="field-label">给朋友留句话 <span class="optional">选填</span></span><input class="input" id="person-signature" maxlength="64" placeholder="猜不中，请我喝奶茶。" value="${esc(draft.signature)}"></label>`}
     </form><div class="action-bar">${primary(answering ? "开始猜题" : "去出题", "identity-next")}</div>`;
  }
  function questionActions(label, action, disabled = false) {
    return `<div class="action-bar">${state.index > 0 ? `<button class="secondary" data-action="previous" aria-label="上一题">${icon("left")}</button>` : ""}${primary(label, action, disabled)}</div>`;
  }
  // ---- Account = the name and avatar a person filled in ----
  // Someone whose filled name and avatar are the creator's name and avatar is
  // treated as the creator of that quiz, on any browser or device.
  const ACCOUNT_KEY = "donggechuizi.accounts";
  function normAccountName(name) {
    return String(name || "").trim().replace(/\s+/g, " ");
  }
  function normAccountAvatar(av) {
    if (typeof av === "string" && /^animal:[0-5]$/.test(av)) return av;
    if (validPhoto(av)) return av;
    return "animal:0";
  }
  function readAccounts() {
    try {
      const list = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }
  function rememberAccount(name, av) {
    const nickname = normAccountName(name);
    if (!nickname) return;
    const avatar = normAccountAvatar(av);
    const list = readAccounts().filter(
      (a) => !(a && normAccountName(a.nickname) === nickname && a.avatar === avatar),
    );
    list.unshift({ nickname, avatar });
    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(list.slice(0, 12)));
    } catch {}
  }
  function localAccounts() {
    const out = [];
    const add = (name, av) => {
      const nickname = normAccountName(name);
      if (nickname) out.push({ nickname, avatar: normAccountAvatar(av) });
    };
    if (store.profile) add(store.profile.nickname, store.profile.avatar);
    if (store.draft && typeof store.draft === "object")
      add(store.draft.ownerName, store.draft.ownerAvatar);
    if (draft) add(draft.ownerName, draft.ownerAvatar);
    for (const a of readAccounts()) if (a) add(a.nickname, a.avatar);
    for (const x of Object.values(store.quizzes || {}))
      if (x?.mine === true && x.quiz) add(x.quiz.ownerName, x.quiz.ownerAvatar);
    return out;
  }
  const photoFeatCache = new Map();
  async function photoFeat(src) {
    if (photoFeatCache.has(src)) return photoFeatCache.get(src);
    const N = 16;
    const image = new Image();
    image.src = src;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = N;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.fillStyle = "#fffaf7";
    ctx.fillRect(0, 0, N, N);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const W = image.naturalWidth || image.width,
      H = image.naturalHeight || image.height;
    const size = Math.min(W, H) || 1;
    ctx.drawImage(image, (W - size) / 2, (H - size) / 2, size, size, 0, 0, N, N);
    const d = ctx.getImageData(0, 0, N, N).data;
    const L = [],
      C = [];
    for (let i = 0; i < d.length; i += 4) {
      L.push(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
      C.push(d[i], d[i + 1], d[i + 2]);
    }
    const mean = L.reduce((a, b) => a + b, 0) / L.length;
    const sd = Math.sqrt(L.reduce((a, b) => a + (b - mean) ** 2, 0) / L.length);
    const feat = { L, C, Ln: L.map((v) => (v - mean) / (sd || 1)), sd };
    if (photoFeatCache.size > 60) photoFeatCache.clear();
    photoFeatCache.set(src, feat);
    return feat;
  }
  async function samePhoto(a, b) {
    if (a === b) return true;
    try {
      const fa = await photoFeat(a),
        fb = await photoFeat(b);
      let sum = 0,
        col = 0;
      for (let i = 0; i < fa.Ln.length; i++) sum += (fa.Ln[i] - fb.Ln[i]) ** 2;
      for (let i = 0; i < fa.C.length; i++) col += Math.abs(fa.C[i] - fb.C[i]);
      const lum = Math.sqrt(sum / fa.Ln.length);
      col /= fa.C.length;
      // Flat images have no structure to normalize; compare raw brightness.
      if (fa.sd < 4 || fb.sd < 4) {
        let raw = 0;
        for (let i = 0; i < fa.L.length; i++) raw += Math.abs(fa.L[i] - fb.L[i]);
        raw /= fa.L.length;
        return raw <= 14 && col <= 20;
      }
      return lum <= 0.45 && col <= 20;
    } catch {
      return false;
    }
  }
  async function sameAccount(person, item) {
    if (!person || !item) return false;
    const a = normAccountName(person.nickname),
      b = normAccountName(item.ownerName);
    if (!a || a !== b) return false;
    const pa = normAccountAvatar(person.avatar),
      pb = normAccountAvatar(item.ownerAvatar);
    const aPhoto = validPhoto(pa),
      bPhoto = validPhoto(pb);
    if (!aPhoto && !bPhoto) return pa === pb;
    if (aPhoto !== bPhoto) return false;
    return samePhoto(pa, pb);
  }
  async function claimIfCreatorAccount(item, person = null) {
    if (!item || store.quizzes[item.id]?.mine === true) return false;
    const people = person ? [person] : localAccounts();
    for (const p of people) {
      if (await sameAccount(p, item)) {
        remember(item, true);
        return true;
      }
    }
    return false;
  }

  function quizIsMine() {
    return Boolean(q && store.quizzes[q.id]?.mine === true);
  }
  function ownerVoice(text, mode) {
    const name = String(q?.ownerName || "").trim();
    if (!name || (mode !== "answer" && mode !== "review") || quizIsMine())
      return text;
    const src = String(text),
      open = { "“": "”", "「": "」", "『": "』", '"': '"', "'": "'" },
      stack = [];
    let out = "";
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (stack.length && ch === stack[stack.length - 1]) {
        stack.pop();
        out += ch;
        continue;
      }
      if (open[ch] && !(ch === "'" && /[A-Za-z0-9]/.test(src[i - 1] || ""))) {
        stack.push(open[ch]);
        out += ch;
        continue;
      }
      if (
        ch === "我" &&
        !stack.length &&
        src[i + 1] !== "们" &&
        !"自我忘唯敌".includes(src[i - 1] || "\u0000")
      ) {
        out += name;
        continue;
      }
      out += ch;
    }
    return out;
  }

  function friendFacing(mode) {
    return (
      (mode === "answer" || mode === "review") &&
      !quizIsMine() &&
      Boolean(String(q?.ownerName || "").trim())
    );
  }
  // Friend-facing stems: the creator's name appears only at the start; later
  // 你 / 我 that point to the creator become TA, quoted speech is untouched.
  function creatorTA(text) {
    const src = String(text),
      open = { "“": "”", "「": "」", "『": "』", '"': '"', "'": "'" },
      stack = [];
    let out = "";
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (stack.length && ch === stack[stack.length - 1]) {
        stack.pop();
        out += ch;
        continue;
      }
      if (open[ch] && !(ch === "'" && /[A-Za-z0-9]/.test(src[i - 1] || ""))) {
        stack.push(open[ch]);
        out += ch;
        continue;
      }
      if (!stack.length && ch === "你" && src[i + 1] !== "们") {
        out += "TA";
        continue;
      }
      if (
        !stack.length &&
        ch === "我" &&
        src[i + 1] !== "们" &&
        !"自我忘唯敌".includes(src[i - 1] || "\u0000")
      ) {
        out += "TA";
        continue;
      }
      out += ch;
    }
    return out;
  }
  function spaceTA(text) {
    return String(text)
      .replace(
        /([\u3400-\u9fff\uff0c\u3002\uff1f\uff01\u3001\uff1b\uff1a“”「」])TA/g,
        "$1 TA",
      )
      .replace(/TA([\u3400-\u9fff“「])/g, "TA $1")
      .replace(/ {2,}/g, " ")
      .replace(/([，。？！、；：”」]) (?=TA)/g, "$1");
  }
  function friendRest(text) {
    let rest = String(text).trim();
    if (rest === BONUS_PROMPT) return "用 4 个字来描述 TA";
    if (/^我们/.test(rest)) return creatorTA(rest);
    if (/^我/.test(rest)) rest = rest.slice(1);
    else if (/^你们/.test(rest)) return creatorTA(rest);
    else if (/^你的/.test(rest)) rest = rest.slice(1);
    else if (/^你/.test(rest)) rest = rest.slice(1);
    return spaceTA(creatorTA(rest)).trim();
  }
  function friendStem(text, mode) {
    if (!friendFacing(mode)) return esc(text);
    const name = String(q.ownerName).trim();
    const rest = friendRest(text);
    const gap = rest && !/^[的地得，。？！、；：,.?!]/.test(rest) ? " " : "";
    const body = esc(rest).replace(/描述/g, '<span class="nowrap">描述</span>');
    return `<span class="owner-name">${esc(name)}</span>${rest ? gap + body : ""}`;
  }
  function choices(item, selected, mode) {
    const binary = item.type === "boolean",
      review = mode === "review";
    return `<div class="choices ${binary ? "boolean-choices" : ""}">${item.options
      .map((option, j) => {
        const mark = `<span class="choice-letter" ${binary ? 'aria-hidden="true"' : ""}>${binary ? (j === 0 ? "✓" : "✕") : L[j]}</span><span class="choice-label">${esc(option)}</span>`;
        if (!review)
          return `<button class="choice ${selected === j ? "selected" : ""}" data-choice="${j}" aria-pressed="${selected === j}" ${mode === "preview" ? "disabled" : ""}>${mark}<span class="check" aria-hidden="true">${icon("check")}</span></button>`;
        const right = j === item.answer,
          mine = j === selected;
        return `<div class="choice ${right ? "review-right" : mine ? "review-wrong" : ""}">${mark}${right || mine ? `<span class="choice-tag">${right && mine ? "你和 TA 都选" : right ? "TA 会选" : "你猜的"}</span>` : ""}</div>`;
      })
      .join("")}</div>`;
  }
  function questionView(mode) {
    const i = state.index,
      creating = mode === "create",
      preview = mode === "preview";
    if (i === 10) return bonusView(mode);
    const item = creating ? draft.questions[i] : q.questions[i],
      selected = creating ? item.answer : preview ? -1 : answerDraft.answers[i];
    const last = i === 9 && !creating && !q.bonus;
    return `${questionHead(mode)}<section class="question-paper" aria-labelledby="question-title">${(mode === "answer" || mode === "review" || mode === "preview") && q?.signature ? `<p class="friend-note"><b>给朋友的留言</b>${esc(q.signature)}</p>` : ""}
     <div class="question-top"><span class="category">${(() => {
       const t = item.type === "boolean" ? "判断题" : "选择题";
       return item.category && item.category !== t
         ? t + " · " + esc(item.category)
         : t;
     })()}</span>
       ${preview ? "<span>仅预览</span>" : `<span id="answer-status" role="status">已选 ${questionState(mode).count} / 10 题</span>`}</div>
     <h1 class="question-prompt" id="question-title">${friendStem(item.prompt, mode)}</h1>${choices(item, selected, mode)}
     ${creating ? `<div class="question-tools">${item.type === "boolean" ? "" : `<button class="tool-btn" data-action="options">${icon("plus")}备选</button>`}<button class="tool-btn" data-action="edit">${icon("edit")}编辑</button></div>` : ""}</section>
     ${questionActions(last ? (preview ? "结束预览" : "交卷") : i === 9 ? "去附加题" : "下一题", preview && last ? "ready" : "next", !preview && selected < 0)}`;
  }
  function bonusView(mode) {
    const creating = mode === "create",
      preview = mode === "preview",
      value = creating
        ? draft.bonus.answer
        : preview
          ? ""
          : answerDraft.bonusAnswer;
    return `${questionHead(mode)}<section class="question-paper bonus-paper" aria-labelledby="question-title">${(mode === "answer" || mode === "review" || mode === "preview") && q?.signature ? `<p class="friend-note"><b>给朋友的留言</b>${esc(q.signature)}</p>` : ""}
     <div class="question-top"><span class="category">附加题 · ${creating ? "必填" : preview ? "仅预览" : "选填"}</span><span id="bonus-status" aria-live="polite">${Array.from(normalizeText(value)).length} / 4 字</span></div>
     <h1 class="question-prompt" id="question-title">${friendStem(BONUS_PROMPT, mode)}</h1>
     <label class="bonus-field"><span class="field-label">${creating ? "选一个，或自己写四个字" : "选一个，或写下四字答案"}</span><input class="input bonus-input" id="bonus-answer" value="${esc(value)}" maxlength="80" autocomplete="off" placeholder="刚好四个字" aria-label="${creating ? "我的四字描述" : "附加题答案"}" aria-describedby="bonus-status" ${preview ? "disabled" : ""}></label>
     <div class="preset-chips" aria-label="四字描述备选">${BONUS_PRESETS.map((preset, index) => `<button class="preset-chip ${normalizeText(value) === preset ? "selected" : ""}" data-bonus-preset="${index}" aria-pressed="${normalizeText(value) === preset}" ${preview ? "disabled" : ""}>${preset}</button>`).join("")}</div>
     ${!creating && !preview ? '<button class="tool-btn" data-action="skip-bonus">跳过附加题，直接交卷</button>' : ""}</section>
     ${questionActions(creating ? "封好卷子" : preview ? "结束预览" : "交卷看批改", preview ? "ready" : "next", creating ? !validBonusAnswer(value) : !preview && Boolean(normalizeText(value)) && !validBonusAnswer(value))}`;
  }
  function readyView() {
    return `<div class="ready-view"><div class="ready-envelope" aria-hidden="true"><span class="envelope-back"></span><span class="envelope-paper">${avatar(q.ownerAvatar)}<b class="envelope-name${Array.from(q.ownerName).length > 16 ? " xlong" : Array.from(q.ownerName).length > 8 ? " long" : ""}">${esc(q.ownerName)} 的卷子</b><small>${q.bonus ? "十 道 正 题 ＋ 附 加 题" : "共 十 道 题"}</small></span><span class="envelope-front"></span><span class="seal">${icon("check")}</span></div><h1>卷子封好，等人来猜。</h1><p class="owner-note">${esc(q.signature || "祝你期末不挂科，也祝你猜得懂我。")}</p>${primary("邀请朋友来猜", "share")}<button class="mini-link" data-action="ladder">查看天梯${icon("upRight")}</button></div>`;
  }
  function ladderView() {
    const rows = attempts(),
      last = latest(),
      hasBonus = Boolean(q.bonus);
    return `${header("默契天梯", "home")}<div class="ticket-head">${avatar(q.ownerAvatar)}<span><strong>${esc(q.ownerName)} 的卷子</strong>${q.signature ? "" : "<small>猜猜 TA 在想什么</small>"}</span><span class="badge">${hasBonus ? "10 题＋附加题" : "10 题"}</span></div>${q.signature ? `<p class="friend-note"><b>给朋友的留言</b>${esc(q.signature)}</p>` : ""}<h1 class="ladder-title">不挂科天梯${icon("upRight")}</h1>${last ? `<p class="ladder-sub">${esc(scoreSummary(last))} · ${tiers[tier(last.score)]}</p>` : ""}<div class="ladder">${tiers
      .map((name, i) => {
        const members = rows.filter((x) => tier(x.score) === i),
          member = members.find((x) => x.id === last?.id) || members[0];
        return `<div class="tier ${member && member.id === last?.id ? "my-tier" : ""}"><span class="tier-label">${name}<small>${["90—100", "70—80", "50—60", "30—40", "0—20"][i]} 分</small></span>${member ? `<span class="tier-place">${avatar(member.avatar)}<strong>${esc(member.nickname)}</strong><small>${member.score * 10}分</small>${member.id === last?.id && attemptHere() ? '<b class="me-mark">你</b>' : ""}</span>${members.length > 1 ? `<button class="tool-btn" data-tier="${i}" aria-label="查看${name}全部记录">+${members.length - 1}</button>` : ""}` : '<span class="tier-empty">待入座</span>'}</div>`;
      })
      .join(
        "",
      )}</div><div class="post-actions">${quizIsMine() ? `${primary("邀请朋友来猜", "share")}<button class="mini-link" data-action="ready">返回我的卷子</button>` : last ? `${primary("我也要出题", "new-quiz")}<div class="two-buttons"><button class="secondary" data-action="result">${attemptHere() ? "我的答卷" : "最近答卷"}</button><button class="secondary" data-action="share">${icon("share")}分享卷子</button></div><button class="tool-btn" data-action="retry">${answerInProgress() ? "继续答题" : "再猜一次"}</button><button class="secondary" data-action="other-person">换个人答题</button>` : primary("去答题", "start-answer")}</div>`;
  }
  function resultView() {
    const score = attempt.score,
      base = baseScoreFor(attempt),
      rank = attempts().findIndex((a) => a.id === attempt.id) + 1;
    const line =
      score === 10
        ? "这脑回路，怕不是连了同一个 Wi-Fi。"
        : score >= 8
          ? "有些话没说，你也猜得到。"
          : score >= 6
            ? "懂一点，还可以再多懂一点。"
            : score >= 4
              ? "再聊五块钱的？"
              : "下次见面，多聊几句吧。";
    return `${header("试卷已批改", "ladder")}<section class="result-ticket">
     <h1 class="result-name">${esc(q.ownerName)} 的默契成绩单</h1><div class="score-number">${score * 10}<small>分</small></div>
     <p class="result-quote">${line}</p>${q?.signature ? `<p class="friend-note"><b>给朋友的留言</b>${esc(q.signature)}</p>` : ""}<div class="result-bottom"><strong>正题猜中 ${base} / 10</strong><span>点题号看批改</span></div>
     <nav class="result-dots" aria-label="逐题查看批改">${attempt.answers
       .map((a, i) => {
         const right = a === q.questions[i].answer;
         return `<button class="${right ? "correct" : ""}" data-review="${i}" aria-label="查看第 ${i + 1} 题，${right ? "猜中" : "未猜中"}">${i + 1}${icon(right ? "check" : "close")}</button>`;
       })
       .join("")}</nav>
     ${q.bonus ? `<button class="bonus-result" data-review="10">附加题<strong>${attempt.bonusCorrect ? "答对 · 最终满分" : normalizeText(attempt.bonusAnswer) ? "未猜中" : "已跳过"}</strong>${icon("right")}</button>` : ""}
     </section><div class="post-actions">${primary("回天梯看位置", "ladder")}${quizIsMine() ? "" : `<button class="secondary" data-action="send-result">${icon("share")}把成绩发给出题人</button>`}<p class="status-line">${tiers[tier(score)]} · 第 ${rank} 名</p></div>`;
  }
  function reviewView() {
    const i = state.index,
      bonus = i === 10,
      item = bonus ? q.bonus : q.questions[i],
      chosen = bonus ? normalizeText(attempt.bonusAnswer) : attempt.answers[i],
      correct = bonus ? attempt.bonusCorrect : chosen === item.answer;
    return `${questionHead("review")}<section class="question-paper">${q?.signature ? `<p class="friend-note"><b>给朋友的留言</b>${esc(q.signature)}</p>` : ""}<div class="question-top"><span class="category">${
      bonus
        ? "附加题"
        : (() => {
            const t = item.type === "boolean" ? "判断题" : "选择题";
            return item.category && item.category !== t
              ? t + " · " + esc(item.category)
              : t;
          })()
    }</span><span class="review-correct ${correct ? "" : "miss"}">${icon(correct ? "check" : "close")}${correct ? "猜中了" : bonus && !chosen ? "已跳过" : "没猜中"}</span></div>
     <h1 class="question-prompt">${friendStem(item.prompt, "review")}</h1>
     ${bonus ? `<p class="bonus-review-answer">你猜的 <strong>${esc(chosen || "已跳过")}</strong></p><p class="bonus-review-answer">TA 会选 <strong>${esc(item.answer)}</strong></p>` : choices(item, chosen, "review")}</section>
     ${bonus ? `<p class="review-caption">正题猜中 ${baseScoreFor(attempt)} / 10，${correct ? "附加题答对，最终 100 分。" : "保留正题分数。"}</p>` : ""}
     ${questionActions(bonus || (i === 9 && !q.bonus) ? "回到成绩单" : i === 9 ? "查看附加题" : "下一题", bonus || (i === 9 && !q.bonus) ? "result" : "next")}`;
  }
  function libTime(value) {
    const d = new Date(Number(value) || 0);
    if (!Number(value) || Number.isNaN(d.getTime())) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getMonth() + 1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  function libSummary(quiz) {
    const first = quiz.questions?.[0]?.prompt || "";
    const chars = Array.from(first);
    return "第 1 题：" + chars.slice(0, 16).join("") + (chars.length > 16 ? "…" : "");
  }
  function libraryView() {
    const mine = libTab === "mine",
      all = Object.values(store.quizzes)
        .filter((x) => validQuiz(x?.quiz))
        .sort((a, b) => b.createdAt - a.createdAt),
      list = all.filter((x) =>
        mine
          ? x.mine
          : Array.isArray(store.attempts[x.quiz.id]) &&
            store.attempts[x.quiz.id].length,
      ),
      pages = Math.max(1, Math.ceil(list.length / 4));
    libPage = Math.min(libPage, pages - 1);
    return `${header("", "home")}<h1 class="big-heading">我的卷子</h1>
     <nav class="tabs"><button data-tab="mine" aria-pressed="${mine}">我出的</button><button data-tab="played" aria-pressed="${!mine}">我答过的</button></nav>
     <div class="library-list">${
       list.length
         ? list
             .slice(libPage * 4, libPage * 4 + 4)
             .map(
               (x) =>
                 `<button class="library-item" data-open="${esc(x.quiz.id)}">${avatar(x.quiz.ownerAvatar)}<span class="library-copy"><strong>${esc(x.quiz.ownerName)} 的卷子</strong><small>${mine ? (x.quiz.bonus ? "已封卷 · 10 题＋附加题" : "已封卷 · 10 题") : "查看答题记录"} · ${esc(libTime(x.createdAt))}</small><small class="library-summary">${esc(libSummary(x.quiz))}</small></span>${icon("right")}</button>`,
             )
             .join("")
         : `<p class="empty">${icon("document")}${mine ? "还没出过卷子，来试试吧。" : "还没答过卷子，接一份来猜吧。"}</p>`
     }</div>
     ${pages > 1 ? `<div class="pager"><button aria-label="上一页" data-lib-page="${libPage - 1}" ${libPage === 0 ? "disabled" : ""}>${icon("left")}</button>${libPage + 1} / ${pages}<button aria-label="下一页" data-lib-page="${libPage + 1}" ${libPage === pages - 1 ? "disabled" : ""}>${icon("right")}</button></div>` : ""}
     <div class="action-bar">${mine ? primary("出一份新卷子", "fresh") : primary("接朋友的卷子", "import")}</div>`;
  }
  function homeView() {
    const started =
      draft.ownerName && draft.questions.some((x) => x.answer >= 0);
    return `<div class="home-intro"><p class="eyebrow">期末限定 · 朋友默契测试</p>
     <div class="title-row"><h1 class="home-title">懂我？<br>来<em>交卷。</em></h1><div class="home-mascots" aria-hidden="true">${avatar("animal:0")}${avatar("animal:1")}</div></div></div>
     <section class="demo-paper"><div class="demo-top"><span>示例卷 · 选择题</span><span>01 / 10</span></div>
       <h2>月亮今晚开便利店，<br>你想买什么？</h2>
       <div class="demo-options">${["一罐好梦", "一份勇气", "一小时幸运", "一张传送票"].map((text, i) => `<span class="demo-option ${i === 3 ? "selected" : ""}"><b>${L[i]}</b>${text}</span>`).join("")}</div>
       <div class="demo-caption">我选好了。<strong>换你来猜 ${icon("check")}</strong></div></section>
     <p class="tiny-flow">你出题 ${icon("right")} 朋友猜 ${icon("right")} 看默契</p>
     <div class="home-actions">${unfinishedDraft() ? primary("继续出题", "begin") : draftIsSealed() || homeShowsSealed() ? primary("查看我的卷子", "begin") : primary(started ? "继续出题" : "出一份卷子", "begin")}<button class="secondary" data-action="import">接朋友的卷子${icon("upRight")}</button></div>`;
  }
  function render() {
    const page = state.page;
    let html = "";
    if (page === "home") html = homeView();
    else if (page === "identity") html = identity();
    else if (page === "answer-identity") html = identity(true);
    else if (["create", "answer"].includes(page)) html = questionView(page);
    else if (page === "ready") html = readyView();
    else if (page === "ladder") html = ladderView();
    else if (page === "result") html = resultView();
    else if (page === "review") html = reviewView();
    else if (page === "library") html = libraryView();
    const previous = focusBefore?.dataset.action,
      active = document.activeElement?.dataset.action;
    screen.innerHTML = `<div class="view" data-page="${page}">${html}</div>`;
    const title =
      $("h1", screen)?.textContent ||
      $(".context", screen)?.textContent ||
      "默契测试";
    screen.setAttribute("aria-label", title);
    if (!overlay.hidden && previous)
      focusBefore = $(`[data-action="${previous}"]`, screen);
    if (overlay.hidden && active)
      $(`[data-action="${active}"]`, screen)?.focus({ preventScroll: true });
  }
  function sheet(title, body, actions = "") {
    if (overlay.hidden) focusBefore = document.activeElement;
    overlay.innerHTML = `<section class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" tabindex="-1"><header class="sheet-head"><h2 id="sheet-title">${esc(title)}</h2><button class="icon-btn" data-action="close-sheet" aria-label="关闭">${icon("close")}</button></header><div class="sheet-body">${body}</div>${actions}</section>`;
    overlay.hidden = false;
    $("#app").inert = true;
    $(".sheet", overlay).focus();
  }
  function closeSheet() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    overlay.innerHTML = "";
    $("#app").inert = false;
    if (focusBefore?.isConnected) focusBefore.focus({ preventScroll: true });
  }
  let bankFilter = -1,
    bankPage = 0;
  function openBank() {
    const matching = BANK.map((row, index) => ({ row, index })).filter(
        (x) => bankFilter === -1 || x.row[0] === bankFilter,
      ),
      pages = Math.ceil(matching.length / 3);
    bankPage = Math.max(0, Math.min(bankPage, pages - 1));
    sheet(
      "换个情景，还是猜你",
      `<nav class="sheet-tabs">${["全部", ...CATS].map((c, i) => `<button data-filter="${i - 1}" class="${bankFilter === i - 1 ? "active" : ""}">${c}</button>`).join("")}</nav>${matching
        .slice(bankPage * 3, bankPage * 3 + 3)
        .map(({ row, index }) => {
          const used = draft.questions.some(
            (x, i) => i !== state.index && x.prompt === row[1],
          );
          return `<button class="bank-item" data-bank="${index}" ${used ? "disabled" : ""}><span>${esc(row[1])}</span>${icon(used ? "check" : "plus")}</button>`;
        })
        .join(
          "",
        )}<div class="pager"><button data-bank-page="${bankPage - 1}" ${bankPage === 0 ? "disabled" : ""}>${icon("left")}</button>${bankPage + 1} / ${pages}<button data-bank-page="${bankPage + 1}" ${bankPage === pages - 1 ? "disabled" : ""}>${icon("right")}</button></div>`,
    );
  }
  function edit() {
    const item = draft.questions[state.index];
    if (item.type === "boolean") {
      sheet(
        "编辑这道题",
        `<form class="editor" id="edit-form"><label class="input-wrap">题干<textarea class="input" id="edit-prompt" maxlength="120" required>${esc(item.prompt)}</textarea></label><div class="edit-options" id="edit-options" aria-label="正确答案"><span class="field-label">正确答案</span><div class="choices boolean-choices">${item.options.map((o, j) => `<label class="choice ${item.answer === j ? "selected" : ""}"><input type="radio" name="edit-answer" value="${j}" ${item.answer === j ? "checked" : ""} hidden><span class="choice-letter" aria-hidden="true">${j === 0 ? "✓" : "✕"}</span><span class="choice-label">${esc(o)}</span></label>`).join("")}</div></div><button class="primary" type="submit">保存这道题${icon("check")}</button></form>`,
      );
      return;
    }
    sheet(
      "编辑这道题",
      `<form class="editor" id="edit-form"><label class="input-wrap">题干<textarea class="input" id="edit-prompt" maxlength="120" required>${esc(item.prompt)}</textarea></label><div class="edit-options" id="edit-options" aria-label="题目选项">${item.options.map((o, i) => editOptionField(o, i)).join("")}</div><button class="tool-btn add-option-button" type="button" data-action="add-option" ${item.options.length >= 4 ? "disabled" : ""}>${icon("plus")}添加选项</button><button class="primary" type="submit">保存这道题${icon("check")}</button></form>`,
    );
  }
  function editOptionField(value, index, canRemove = true) {
    return `<label class="editor-row"><b>${L[index]}</b><input class="input" name="option${index}" value="${esc(value)}" maxlength="50" required aria-label="选项 ${L[index]}">${canRemove ? `<button class="remove-option" type="button" data-remove-option="${index}" aria-label="删除选项 ${L[index]}">${icon("close")}</button>` : ""}</label>`;
  }
  const EXTRA_OPTION_PRESETS = [
    [], [], [], [], [],
    ["先答应，但要重新约时间。", "装作没看到这条消息。", "答应，但要对方先解释清楚。"],
    ["看心情，心情好就去。", "先问清楚去哪里再决定。", "让朋友来找我。"],
    ["假装看手机，等对方先开口。", "远远地挥挥手就走开。", "停下来等对方过来。"],
    ["看东西重不重要再决定。", "答应，但要对方请我喝奶茶。", "直接说今天没空。"],
    [], [], [], [], [],
  ];
  function optionChoices(index) {
    const base = OPTION_PRESETS[index] || [];
    const extra = EXTRA_OPTION_PRESETS[index] || [];
    const seen = new Set();
    return [...base, ...extra].filter((v) => {
      const k = normalizeText(v);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }
  function openOptions() {
    const index = state.index,
      selected = draft.questions[index].options,
      presets = optionChoices(index);
    sheet(
      "点选备选，加入选项",
      `<p class="sheet-note">现在有 ${selected.length} 个选项：${esc(selected.join("、"))}。点下面的备选可以加进来，最多 4 个。想删掉或改写选项，用下面的“编辑题干或选项”。</p>${presets.length ? `<div class="option-preset-list">${presets.map((value, presetIndex) => { const has = selected.some((item) => normalizeText(item) === normalizeText(value)); return `<button class="bank-item option-preset ${has ? "selected" : ""}" data-option-preset="${presetIndex}" aria-pressed="${has}" ${has || selected.length >= 4 ? "disabled" : ""}><span>${esc(value)}${has ? "（已在选项里）" : ""}</span>${icon(has ? "check" : "plus")}</button>`; }).join("")}</div>` : '<p class="sheet-note">这一题暂时没有预设备选。</p>'}<div class="sheet-footer-actions"><button class="secondary" data-action="edit">${icon("edit")}编辑题干或选项</button><button class="primary" data-action="close-sheet">完成</button></div>`,
    );
  }
  function avatarSheet() {
    photoTarget = state.page === "answer-identity" ? "answer" : "creator";
    const current =
      photoTarget === "answer" ? answerDraft.avatar : draft.ownerAvatar;
    sheet(
      "今天是哪只小可爱？",
      `<div class="avatar-grid">${animalNames.map((name, i) => `<button class="avatar-option ${current === `animal:${i}` || (!current && i === 0) ? "selected" : ""}" data-animal="${i}" aria-label="选择${name}">${avatar(`animal:${i}`)}<span>${name}</span></button>`).join("")}</div><button class="avatar-upload-button" type="button" data-action="upload-photo">${icon("photo")}用自己的照片<span>可选</span></button><p class="upload-hint">如果浏览器不能选择照片，六只小动物都能直接用。</p>`,
    );
  }
  function chooseAvatar(value) {
    if (photoTarget === "answer") {
      answerDraft.avatar = value;
      saveAnswer();
    } else {
      draft.ownerAvatar = value;
      saveDraft();
    }
    closeSheet();
    render();
    $(".avatar-picker")?.classList.add("avatar-changed");
    toast("换好啦");
  }
  function posterCode(value) {
    if (typeof qrcode !== "function")
      throw Error("二维码组件没有载入，请重新打开网页");
    if (new TextEncoder().encode(value).length > 2300)
      throw Error("这份卷子内容较长，超过海报二维码容量。完整链接仍可复制。");
    const code = qrcode(0, "L");
    const dense = /^(.*#)(qy\.[A-Z2-7]+)$/.exec(value);
    if (dense) {
      code.addData(dense[1], "Byte");
      code.addData(
        dense[2].toUpperCase().replace("qy.", "QY."),
        "Alphanumeric",
      );
    } else code.addData(value);
    try {
      code.make();
    } catch {
      throw Error("这份卷子超过二维码容量，请复制完整链接。");
    }
    return code;
  }
  async function loadPosterImage(source) {
    const image = new Image();
    image.src = source;
    await image.decode();
    return image;
  }
  async function buildInvitePoster(item, url) {
    const code = posterCode(url);
    await document.fonts.ready;
    const canvas = document.createElement("canvas");
    canvas.width = 2160;
    canvas.height = 3840;
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    const template = await loadPosterImage("./assets/invite-template.webp");
    ctx.drawImage(template, 0, 0, 1080, 1920);
    const text = (value, x, y, size = 18, weight = 400, color = "#1d3047") => {
      ctx.font = `${weight} ${size}px "Quiz Sans SC", sans-serif`;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
    };
    const fit = (value, maxWidth, size, weight = 400) => {
      ctx.font = `${weight} ${size}px "Quiz Sans SC", sans-serif`;
      let chars = Array.from(String(value));
      if (ctx.measureText(chars.join("")).width <= maxWidth)
        return chars.join("");
      while (
        chars.length &&
        ctx.measureText(chars.join("") + "…").width > maxWidth
      )
        chars.pop();
      return chars.join("") + "…";
    };
    // Match the original HTML's rotated exam without changing the poster layout.
    ctx.save();
    ctx.translate(74 + 609 / 2, 527.296875 + 760 / 2);
    ctx.rotate((-1.5 * Math.PI) / 180);
    ctx.translate(-609 / 2, -760 / 2);
    const portrait = await loadPosterImage(avatarSource(item.ownerAvatar));
    ctx.save();
    ctx.beginPath();
    ctx.arc(89, 151, 38, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(portrait, 51, 113, 76, 76);
    ctx.restore();
    text("出题人", 131, 158, 16);
    text(fit(item.ownerName, 222, 24, 700), 182, 162, 24, 700);
    text(fit("答题人　朋友的你", 145, 16, 500), 435, 158, 16, 500);
    text("签名", 57, 229, 14, 700, "#596662");
    text(
      fit(item.signature || "猜我会选什么，顺便祝你不挂科。", 452, 14, 400),
      99,
      229,
      14,
      400,
      "#596662",
    );
    ctx.restore();
    // Fill the template frame's inner square. No quiet-zone padding and no extra white border.
    const x = 784,
      y = 1638,
      side = 226,
      cells = code.getModuleCount(),
      quiet = 2,
      total = cells + quiet * 2,
      cellSize = Math.max(1, Math.floor((side * 2) / total)),
      qrSize = total * cellSize,
      qr = document.createElement("canvas");
    qr.width = qr.height = qrSize;
    const qc = qr.getContext("2d");
    qc.fillStyle = "#ffffff";
    qc.fillRect(0, 0, qrSize, qrSize);
    qc.fillStyle = "#1d3047";
    for (let row = 0; row < cells; row++)
      for (let col = 0; col < cells; col++)
        if (code.isDark(row, col))
          qc.fillRect(
            (col + quiet) * cellSize,
            (row + quiet) * cellSize,
            cellSize,
            cellSize,
          );
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, side, side);
    ctx.drawImage(qr, x, y, side, side);
    ctx.restore();
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/png"),
    );
    if (!blob) throw Error("浏览器无法导出海报图片，请复制链接");
    return { blob, modules: cells };
  }
  function shareAddressNote() {
    if (!/^https?:$/.test(location.protocol))
      return "当前是单文件打开。二维码只含卷子编码，可复制到同版网页的“接过朋友的卷子”中打开。要让朋友扫码直达，请先将网页发布到公网，再重新生成海报。";
    if (localPreviewHost(location.hostname))
      return "当前是本机或局域网地址。朋友的设备可能无法访问此地址。发布到公网后，请重新生成海报。";
    return "";
  }
  async function copyText(value) {
    try {
      if (!navigator.clipboard?.writeText) throw Error();
      await navigator.clipboard.writeText(value);
      return true;
    } catch {}
    try {
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.cssText =
        "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;";
      document.body.append(area);
      area.focus();
      area.select();
      area.setSelectionRange(0, value.length);
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
  async function shareSheet() {
    const item = structuredClone(q),
      fullUrl = shareUrl(item);
    activeShareLink = "";
    sheet(
      "邀请朋友",
      '<p class="poster-subtitle">NAME 的专属答题邀请</p><p class="poster-address" id="poster-address" role="note">ADDR</p><p class="poster-error" id="poster-error" role="status">正在生成海报…</p><img class="invite-poster" id="invite-poster" hidden alt="NAME 的专属答题邀请海报">'
        .replace(/NAME/g, esc(item.ownerName))
        .replace("ADDR", esc(shareAddressNote())),
      '<div class="poster-actions three-actions"><button class="secondary" id="poster-system-share" type="button" disabled>分享海报</button><button class="primary" id="poster-save" type="button" disabled>保存海报</button><button class="secondary" id="share-link-btn" type="button" disabled>分享链接</button></div>',
    );
    const modal = $(".sheet", overlay);
    modal.classList.add("poster-sheet");
    $(".sheet-body", modal).tabIndex = 0;
    const image = $("#invite-poster", modal),
      error = $("#poster-error", modal),
      saveButton = $("#poster-save", modal),
      shareButton = $("#poster-system-share", modal),
      linkButton = $("#share-link-btn", modal);
    let objectUrl = "";
    const live = () =>
      modal.isConnected && !overlay.hidden && $(".sheet", overlay) === modal;
    const observer = new MutationObserver(() => {
      if (!live()) {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        observer.disconnect();
      }
    });
    observer.observe(overlay, { childList: true, attributes: true });
    const inWeChat = /MicroMessenger/i.test(navigator.userAgent || "");
    let url = fullUrl,
      posterUrl = fullUrl,
      posterAvatarNote = "",
      posterBlob = null;
    const filename =
      item.ownerName.replace(/[\\/:*?"<>|]/g, "_") + "-懂个锤子邀请海报.png";
    try {
      url = await compactShareUrl(item);
    } catch {}
    try {
      posterUrl = await posterShareUrl(item);
    } catch {
      posterUrl = url;
    }
    if (!live()) return;
    // The shared link is the short poster-QR link (same avatar as the poster).
    activeShareLink = posterUrl;
    const canShareFiles = (file) => {
      try {
        return Boolean(
          file && navigator.share && navigator.canShare?.({ files: [file] }),
        );
      } catch {
        return false;
      }
    };
    const download = () => {
      if (!objectUrl) return;
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = filename;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
    };
    const longPressHint = () => {
      if (!live()) return;
      error.textContent = "请长按上方海报，保存或发送给朋友。";
      image.scrollIntoView?.({ block: "nearest" });
    };
    shareButton.addEventListener("click", async () => {
      if (!posterBlob) return;
      const file =
        typeof File === "function"
          ? new File([posterBlob], filename, { type: "image/png" })
          : null;
      if (!inWeChat && canShareFiles(file)) {
        try {
          await navigator.share({
            files: [file],
            title: item.ownerName + " 的默契测试",
          });
          return;
        } catch (issue) {
          if (issue?.name === "AbortError") return;
        }
      }
      longPressHint();
    });
    saveButton.addEventListener("click", () => {
      if (!objectUrl) return;
      if (inWeChat) {
        longPressHint();
        return;
      }
      download();
      if (live()) error.textContent = "已发起下载，也可以长按海报保存。";
    });
    linkButton.addEventListener("click", async () => {
      const link = activeShareLink || posterUrl;
      let canShareUrl = false;
      try {
        canShareUrl = Boolean(
          navigator.share &&
            (!navigator.canShare || navigator.canShare({ url: link })),
        );
      } catch {}
      if (canShareUrl && !inWeChat) {
        try {
          await navigator.share({
            title: item.ownerName + " 的专属答题邀请",
            url: link,
          });
          return;
        } catch (issue) {
          if (issue?.name === "AbortError") return;
        }
      }
      const ok = await copyText(link);
      if (!live()) return;
      if (ok) toast("卷子链接已复制");
      else window.prompt("长按复制下面的链接", link);
    });
    try {
      const poster = await buildInvitePoster(item, posterUrl);
      if (!live()) return;
      posterBlob = poster.blob;
      objectUrl = URL.createObjectURL(poster.blob);
      image.src = objectUrl;
      await image.decode();
      if (!live()) return;
      image.hidden = false;
      error.textContent = posterAvatarNote;
      saveButton.disabled = false;
      shareButton.disabled = false;
      linkButton.disabled = false;
    } catch (issue) {
      if (live()) {
        error.textContent =
          (issue.message || "海报生成失败") + " 仍可点“分享链接”发送卷子。";
        saveButton.textContent = "海报暂时无法生成";
        image.hidden = true;
        linkButton.disabled = false;
      }
    }
  }
  function prepareAnswer() {
    const old = store.answerDrafts[q.id];
    answerDraft = {
      nickname:
        typeof old?.nickname === "string"
          ? old.nickname.slice(0, 24)
          : String(store.profile?.nickname || "").slice(0, 24),
      avatar: validAvatar(old?.avatar)
        ? old.avatar
        : validAvatar(store.profile?.avatar)
          ? store.profile.avatar
          : "",
      answers:
        Array.isArray(old?.answers) && old.answers.length === 10
          ? old.answers.map((a, i) =>
              Number.isInteger(a) && a >= 0 && a < q.questions[i].options.length
                ? a
                : -1,
            )
          : Array(10).fill(-1),
      bonusAnswer:
        typeof old?.bonusAnswer === "string"
          ? old.bonusAnswer.slice(0, 80)
          : "",
      step: Number.isInteger(old?.step)
        ? Math.max(0, Math.min(q.bonus ? 10 : 9, old.step))
        : 0,
    };
  }
  function saveAnswer() {
    store.answerDrafts[q.id] = structuredClone(answerDraft);
    save();
  }
  function finishQuiz() {
    const missing = draft.questions.findIndex((x) => !validQ(x));
    if (missing >= 0) {
      toast(`第 ${missing + 1} 题还没选好`);
      go("create", { index: missing });
      return;
    }
    if (!validBonusAnswer(draft.bonus.answer)) {
      toast("四字描述要刚好四个字");
      go("create", { index: 10 });
      return;
    }
    if (draftIsSealed()) {
      openSealedDraft();
      return;
    }
    q = currentQuiz();
    attempt = null;
    remember(q, true);
    rememberAccount(q.ownerName, q.ownerAvatar);
    draft.sealedId = q.id;
    draft.freshOpen = false;
    store.lastSealedId = q.id;
    saveDraft();
    routeQuiz(q);
    go("ready");
  }
  function draftIsSealed() {
    return Boolean(
      draft.sealedId && store.quizzes[draft.sealedId]?.mine === true,
    );
  }
  function openSealedDraft() {
    q = store.quizzes[draft.sealedId].quiz;
    attempt = latest();
    routeQuiz(q);
    go("ready");
  }
  function sealedAnchorId() {
    if (draft.sealedId && store.quizzes[draft.sealedId]?.mine === true)
      return draft.sealedId;
    if (
      typeof store.lastSealedId === "string" &&
      store.quizzes[store.lastSealedId]?.mine === true
    )
      return store.lastSealedId;
    const mine = Object.values(store.quizzes)
      .filter((x) => x?.mine === true && validQuiz(x.quiz))
      .sort((a, b) => b.createdAt - a.createdAt)[0];
    return mine ? mine.quiz.id : "";
  }
  function draftInProgress() {
    return (
      draft.questions.some((x) => x.answer >= 0) ||
      (draft.step || 0) > 0 ||
      Boolean(normalizeText(draft.bonus.answer)) ||
      (draft.freshOpen === true && !draft.sealedId)
    );
  }
  function unfinishedDraft() {
    return !draftIsSealed() && draftInProgress();
  }
  function resumeDraft() {
    const stepped =
      draft.questions.some((x) => x.answer >= 0) ||
      (draft.step || 0) > 0 ||
      Boolean(normalizeText(draft.bonus.answer));
    if (stepped && String(draft.ownerName || "").trim())
      go("create", { index: Math.max(0, Math.min(10, draft.step || 0)) });
    else go("identity");
  }
  function homeShowsSealed() {
    return Boolean(sealedAnchorId()) && !draftInProgress();
  }
  function openSealedAnchor() {
    const anchor = sealedAnchorId();
    if (!anchor) return false;
    q = store.quizzes[anchor].quiz;
    attempt = latest();
    routeQuiz(q);
    go("ready");
    return true;
  }
  function startFreshDraft() {
    if (unfinishedDraft()) return;
    const anchor = sealedAnchorId();
    const source = anchor ? store.quizzes[anchor].quiz : null;
    const name = source ? source.ownerName : draft.ownerName,
      av = source ? source.ownerAvatar : draft.ownerAvatar,
      sig = source ? source.signature : draft.signature;
    if (anchor) store.lastSealedId = anchor;
    draft = newDraft();
    draft.ownerName = name || "";
    draft.ownerAvatar = validAvatar(av) ? av : "";
    draft.signature = String(sig || "").slice(0, 64);
    draft.freshOpen = true;
    saveDraft();
  }
  function finishAnswer() {
    const missing = answerDraft.answers.findIndex((a) => a < 0);
    if (missing >= 0) {
      toast("这题还没选");
      go("answer", { index: missing });
      return;
    }
    const baseScore = q.questions.reduce(
        (sum, item, i) => sum + Number(item.answer === answerDraft.answers[i]),
        0,
      ),
      bonusAnswer = normalizeText(answerDraft.bonusAnswer),
      bonusCorrect = Boolean(
        q.bonus && bonusAnswer && bonusAnswer === normalizeText(q.bonus.answer),
      ),
      score = bonusCorrect ? 10 : baseScore;
    attempt = {
      id: id(),
      nickname: answerDraft.nickname.trim(),
      avatar: answerDraft.avatar,
      answers: [...answerDraft.answers],
      baseScore,
      bonusAnswer,
      bonusCorrect,
      score,
      createdAt: Date.now(),
    };
    const previous = attempts();
    const retryOf = answerDraft.retryOf;
    const replaceIndex =
      typeof retryOf === "string" && retryOf
        ? previous.findIndex((a) => a.id === retryOf)
        : -1;
    if (replaceIndex >= 0) {
      attempt.id = previous[replaceIndex].id;
      attempt.createdAt = previous[replaceIndex].createdAt;
      const next = previous.slice();
      next[replaceIndex] = attempt;
      store.attempts[q.id] = next
        .sort((a, b) => a.createdAt - b.createdAt)
        .slice(-200);
    } else {
      store.attempts[q.id] = [...previous, attempt]
        .sort((a, b) => a.createdAt - b.createdAt)
        .slice(-200);
    }
    store.profile = { nickname: attempt.nickname, avatar: attempt.avatar };
    setHere(attempt.id);
    delete store.answerDrafts[q.id];
    remember(q);
    go("result");
  }
  async function upload(file) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast("这个文件不是支持的图片，请选 JPG、PNG 或 WebP 图片");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast("图片超过 5 MB，请选一张 5 MB 以内的图片");
      return;
    }
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 192;
      const ctx = canvas.getContext("2d"),
        size = Math.min(image.naturalWidth, image.naturalHeight);
      if (!size) throw Error();
      ctx.fillStyle = "#fffefa";
      ctx.fillRect(0, 0, 192, 192);
      ctx.drawImage(
        image,
        (image.naturalWidth - size) / 2,
        (image.naturalHeight - size) / 2,
        size,
        size,
        0,
        0,
        192,
        192,
      );
      let value = canvas.toDataURL("image/webp", 0.86);
      if (!value.startsWith("data:image/webp"))
        value = canvas.toDataURL("image/jpeg", 0.86);
      if (!validPhoto(value)) throw Error();
      chooseAvatar(value);
    } catch {
      toast("这张图没读出来，换一张吧");
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  async function action(name) {
    switch (name) {
      case "home":
        clearRoute();
        go("home");
        break;
      case "begin":
        if (draftIsSealed()) {
          openSealedDraft();
          break;
        }
        if (unfinishedDraft()) {
          resumeDraft();
          break;
        }
        if (homeShowsSealed() && openSealedAnchor()) break;
        go("identity");
        break;
      case "fresh":
        startFreshDraft();
        go("identity");
        break;
      case "identity":
        go("identity");
        break;
      case "new-quiz": {
        clearRoute();
        if (unfinishedDraft()) {
          resumeDraft();
          break;
        }
        {
          const anchor = sealedAnchorId();
          if (anchor) store.lastSealedId = anchor;
        }
        draft = newDraft();
        const nick = String(
          store.profile?.nickname ||
            attempt?.nickname ||
            answerDraft?.nickname ||
            "",
        )
          .trim()
          .slice(0, 24);
        const av = validAvatar(store.profile?.avatar)
          ? store.profile.avatar
          : validAvatar(attempt?.avatar)
            ? attempt.avatar
            : validAvatar(answerDraft?.avatar)
              ? answerDraft.avatar
              : "";
        if (nick) {
          draft.ownerName = nick;
          draft.ownerAvatar = av;
          draft.freshOpen = true;
          draft.step = 0;
          saveDraft();
          go("create", { index: 0 });
        } else {
          saveDraft();
          go("identity");
        }
        break;
      }
      case "identity-next": {
        const answering = state.page === "answer-identity",
          value = $("#person-name").value.trim();
        if (!value) {
          $("#person-name").focus();
          toast("签个名再开始");
          return;
        }
        if (!answering && draftIsSealed()) {
          openSealedDraft();
          return;
        }
        if (answering) {
          answerDraft.nickname = value;
          saveAnswer();
          rememberAccount(value, answerDraft.avatar);
          if (
            q &&
            (await claimIfCreatorAccount(q, {
              nickname: value,
              avatar: answerDraft.avatar,
            }))
          ) {
            attempt = latest();
            go("ladder");
            return;
          }
          go("answer", { index: answerDraft.step });
        } else {
          draft.ownerName = value;
          saveDraft();
          rememberAccount(value, draft.ownerAvatar);
          go("create", { index: Math.max(0, Math.min(10, draft.step || 0)) });
        }
        break;
      }
      case "photo":
        avatarSheet();
        break;
      case "upload-photo":
        $("#photo-input").click();
        break;
      case "next": {
        const mode = state.page,
          i = state.index || 0;
        if (
          mode === "answer" &&
          i === 10 &&
          normalizeText(answerDraft.bonusAnswer) &&
          !validBonusAnswer(answerDraft.bonusAnswer)
        ) {
          toast("四字描述要刚好四个字");
          return;
        }
        if (mode === "create") {
          if (i < 10 && draft.questions[i].answer < 0) return;
          if (i === 10) {
            finishQuiz();
            return;
          }
          draft.step = i + 1;
          saveDraft();
          go(mode, { index: i + 1 });
        } else if (mode === "answer") {
          if (i < 10 && answerDraft.answers[i] < 0) return;
          if (i === 10 || (i === 9 && !q.bonus)) {
            finishAnswer();
            return;
          }
          answerDraft.step = i + 1;
          saveAnswer();
          go(mode, { index: i + 1 });
        } else go(mode, { index: Math.min(10, i + 1) });
        break;
      }
      case "jump-sheet":
        jumpSheet();
        break;
      case "previous": {
        const index = Math.max(0, state.index - 1);
        if (state.page === "create") {
          draft.step = index;
          saveDraft();
        }
        if (state.page === "answer") {
          answerDraft.step = index;
          saveAnswer();
        }
        go(state.page, { index });
        break;
      }
      case "bank":
        break;
      case "options":
        openOptions();
        break;
      case "edit":
        edit();
        break;
      case "add-option": {
        const rows = $$(".editor-row", $(".sheet-body"));
        if (rows.length >= 4) return;
        $("#edit-options").insertAdjacentHTML(
          "beforeend",
          editOptionField("", rows.length),
        );
        $$("#edit-options input").at(-1)?.focus();
        const add = $("[data-action=add-option]");
        if (rows.length + 1 >= 4) add.disabled = true;
        break;
      }
      case "skip-bonus":
        answerDraft.bonusAnswer = "";
        saveAnswer();
        finishAnswer();
        break;
      case "share":
        await shareSheet();
        break;
      case "ready":
        go("ready");
        break;
      case "ladder":
        go("ladder");
        break;
      case "start-answer":
        if (q) await claimIfCreatorAccount(q);
        if (quizIsMine()) {
          go("ready");
          break;
        }
        prepareAnswer();
        if (
          answerDraft.nickname.trim() &&
          (await claimIfCreatorAccount(q, {
            nickname: answerDraft.nickname,
            avatar: answerDraft.avatar,
          }))
        ) {
          go("ladder");
          break;
        }
        go(answerDraft.nickname.trim() ? "answer" : "answer-identity", {
          index: answerDraft.step || 0,
        });
        break;
      case "answer-identity":
        go("answer-identity");
        break;
      case "result":
        attempt = attempt || latest();
        go("result");
        break;
      case "other-person": {
        if (quizIsMine()) {
          go("ready");
          break;
        }
        delete store.answerDrafts[q.id];
        setHere("");
        save();
        prepareAnswer();
        answerDraft.nickname = "";
        answerDraft.avatar = "";
        answerDraft.answers = Array(10).fill(-1);
        answerDraft.bonusAnswer = "";
        answerDraft.step = 0;
        delete answerDraft.retryOf;
        answerDraft.freshPerson = true;
        saveAnswer();
        go("answer-identity", { index: 0 });
        break;
      }
      case "send-result": {
        const att = attempt || latest();
        if (!att) break;
        try {
          const url = await packResult(q, att);
          try {
            await navigator.clipboard.writeText(url);
            toast("成绩链接已复制，发给对方就能放上天梯");
          } catch {
            sheet(
              "把成绩发给出题人",
              `<textarea class="link-field" id="result-link" readonly aria-label="成绩链接">${esc(url)}</textarea><p class="sheet-note">长按上面的链接复制，发给对方。</p>`,
            );
          }
        } catch {
          toast("成绩链接生成失败");
        }
        break;
      }
      case "retry": {
        if (quizIsMine()) {
          go("ready");
          break;
        }
        if (answerInProgress()) {
          resumeAnswer();
          break;
        }
        {
          const hid = hereId();
          const known = hid && attempts().some((a) => a.id === hid);
          if (known) {
            startRetry(hid);
            break;
          }
          if (attempts().length) {
            whoRetries();
            break;
          }
        }
        const keepNick = String(
          answerDraft?.nickname ||
            attempt?.nickname ||
            store.profile?.nickname ||
            "",
        )
          .trim()
          .slice(0, 24);
        const keepAv = validAvatar(answerDraft?.avatar)
          ? answerDraft.avatar
          : validAvatar(attempt?.avatar)
            ? attempt.avatar
            : validAvatar(store.profile?.avatar)
              ? store.profile.avatar
              : "";
        const retryOf = attempt?.id || latest()?.id || "";
        delete store.answerDrafts[q.id];
        prepareAnswer();
        if (retryOf) answerDraft.retryOf = retryOf;
        if (keepNick) {
          answerDraft.nickname = keepNick;
          answerDraft.avatar = keepAv;
          saveAnswer();
        }
        go(answerDraft.nickname.trim() ? "answer" : "answer-identity", {
          index: 0,
        });
        break;
      }
      case "library":
        libPage = 0;
        if (startLibrarySync()) break;
        go("library");
        break;
      case "import":
        sheet(
          "接过朋友的卷子",
          `<form id="import-form"><textarea class="link-field" id="friend-url" placeholder="把朋友的链接粘到这里" aria-label="朋友的卷子链接"></textarea><div style="margin-top:15px"><button class="primary" type="submit">打开卷子</button></div></form>`,
        );
        break;
      case "info":
        sheet(
          "榜单说明",
          `<div class="privacy-grid"><div class="privacy-tile"><b>免登录</b>无需账号<br>没有外部追踪脚本</div><div class="privacy-tile"><b>朋友间玩</b>链接包含答案数据<br>请勿填写敏感信息</div><div class="privacy-tile"><b>只送祝福</b>分数只代表猜中几题<br>不预测考试成绩</div></div><p class="sheet-note">不挂科天梯按分数分区：保送区 90—100 分，稳过区 70—80 分，擦线区 50—60 分，补考区 30—40 分，重修区 0—20 分。正题每猜中一题得 10 分，附加题猜中直接 100 分。同一人再猜一次只更新原来的位置。天梯记录的是在当前浏览器里答过这份卷子的成绩；朋友在别的浏览器答完后，点成绩单上的「把成绩发给出题人」，把成绩链接发出去，出题人打开就能把这份成绩放上天梯。每份天梯各自记录，没有统一的全网榜单。</p>`,
        );
        break;
      case "close-sheet":
        closeSheet();
        break;
    }
  }
  document.addEventListener("click", async (event) => {
    const target = event.target.closest("button");
    if (!target || target.disabled) return;
    if (target.dataset.action) {
      action(target.dataset.action);
      return;
    }
    if (target.hasAttribute("data-animal")) {
      chooseAvatar(`animal:${Number(target.dataset.animal)}`);
      return;
    }
    if (target.hasAttribute("data-choice")) {
      const i = state.index || 0,
        value = Number(target.dataset.choice);
      if (state.page === "create") {
        draft.questions[i].answer = value;
        saveDraft();
      } else if (state.page === "answer") {
        answerDraft.answers[i] = value;
        saveAnswer();
      }
      $$("[data-choice]").forEach((button) => {
        const selected = Number(button.dataset.choice) === value;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
      const next = $("[data-action=next]");
      if (next) next.disabled = false;
      refreshProgress();
      return;
    }
    if (target.hasAttribute("data-bonus-preset")) {
      const preset = BONUS_PRESETS[Number(target.dataset.bonusPreset)];
      if (!preset) return;
      if (state.page === "create") {
        draft.bonus.answer = preset;
        saveDraft();
      } else if (state.page === "answer") {
        answerDraft.bonusAnswer = preset;
        saveAnswer();
      } else return;
      const input = $("#bonus-answer");
      if (input) input.value = preset;
      $$("[data-bonus-preset]").forEach((button) => {
        const selected =
          Number(button.dataset.bonusPreset) ===
          Number(target.dataset.bonusPreset);
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
      const next = $("[data-action=next]");
      if (next) next.disabled = false;
      const status = $("#bonus-status");
      if (status) status.textContent = "4 / 4 字";
      refreshProgress();
      return;
    }
    if (target.hasAttribute("data-retry-as")) {
      const id = target.dataset.retryAs;
      closeSheet();
      if (quizIsMine()) return;
      startRetry(id === "new" ? "" : id);
      return;
    }
    if (target.hasAttribute("data-option-preset")) {
      const value =
          optionChoices(state.index)[Number(target.dataset.optionPreset)],
        item = draft.questions[state.index];
      if (
        item.options.some(
          (option) => normalizeText(option) === normalizeText(value),
        )
      ) {
        toast("这个备选已经在选项里了");
        return;
      } else if (item.options.length < 4) item.options.push(value);
      else {
        toast("最多 4 个选项");
        return;
      }
      item.answer = -1;
      saveDraft();
      const top = $(".sheet-body").scrollTop;
      render();
      openOptions();
      $(".sheet-body").scrollTop = top;
      const updated = $(
        `[data-option-preset="${target.dataset.optionPreset}"]`,
      );
      if (!updated.disabled) updated.focus({ preventScroll: true });
      return;
    }
    if (target.hasAttribute("data-remove-option")) {
      const rows = $$(".editor-row", $("#edit-options"));
      if (rows.length <= 2) return;
      target.closest(".editor-row").remove();
      $$(".editor-row", $("#edit-options")).forEach((row, index) => {
        row.querySelector("b").textContent = L[index];
        const input = row.querySelector("input");
        input.name = `option${index}`;
        input.setAttribute("aria-label", `选项 ${L[index]}`);
        const remove = row.querySelector("[data-remove-option]");
        if (remove) {
          remove.dataset.removeOption = String(index);
          remove.setAttribute("aria-label", `删除选项 ${L[index]}`);
        }
      });
      $("[data-action=add-option]").disabled = false;
      return;
    }
    if (target.hasAttribute("data-jump")) {
      const index = Number(target.dataset.jump);
      if (index === 10 && target.dataset.mode !== "create" && !q.bonus) return;
      if (target.dataset.mode === "create") {
        draft.step = index;
        saveDraft();
      }
      if (target.dataset.mode === "answer") {
        answerDraft.step = index;
        saveAnswer();
      }
      go(target.dataset.mode, { index });
      return;
    }
    if (target.hasAttribute("data-bank")) {
      draft.questions[state.index] = bankQ(Number(target.dataset.bank));
      saveDraft();
      closeSheet();
      render();
      return;
    }
    if (target.hasAttribute("data-filter")) {
      bankFilter = Number(target.dataset.filter);
      bankPage = 0;
      openBank();
      return;
    }
    if (target.hasAttribute("data-bank-page")) {
      bankPage = Number(target.dataset.bankPage);
      openBank();
      return;
    }
    if (target.hasAttribute("data-review")) {
      go("review", { index: Number(target.dataset.review) });
      return;
    }
    if (target.hasAttribute("data-tab")) {
      libTab = target.dataset.tab;
      libPage = 0;
      render();
      $(`[data-tab="${libTab}"]`).focus();
      return;
    }
    if (target.hasAttribute("data-lib-page")) {
      libPage = Number(target.dataset.libPage);
      render();
      $(".library-item")?.focus();
      return;
    }
    if (target.hasAttribute("data-open")) {
      const item = store.quizzes[target.dataset.open];
      q = item.quiz;
      if (!item.mine) await claimIfCreatorAccount(q);
      attempt = latest();
      routeQuiz(q);
      go(store.quizzes[q.id]?.mine && !attempt ? "ready" : "ladder");
      return;
    }
    if (target.hasAttribute("data-tier")) {
      const list = attempts().filter(
        (a) => tier(a.score) === Number(target.dataset.tier),
      );
      sheet(
        tiers[Number(target.dataset.tier)],
        list
          .map(
            (a) =>
              `<div class="library-item">${avatar(a.avatar)}<span class="library-copy"><strong>${esc(a.nickname)}</strong><small>${esc(scoreSummary(a))}</small></span></div>`,
          )
          .join(""),
      );
    }
  });
  document.addEventListener("input", (event) => {
    if (event.target.id === "person-name") {
      if (state.page === "answer-identity") {
        answerDraft.nickname = event.target.value;
        saveAnswer();
      } else {
        draft.ownerName = event.target.value;
        saveDraft();
      }
    }
    if (event.target.id === "person-signature") {
      draft.signature = event.target.value;
      saveDraft();
    }
    if (event.target.id === "bonus-answer") {
      const value = event.target.value;
      if (state.page === "create") {
        draft.bonus.answer = value;
        saveDraft();
      } else if (state.page === "answer") {
        answerDraft.bonusAnswer = value;
        saveAnswer();
      }
      refreshProgress();
      const status = $("#bonus-status");
      if (status)
        status.textContent = `${Array.from(normalizeText(value)).length} / 4 字`;
      const next = $("[data-action=next]");
      if (next)
        next.disabled =
          state.page === "create"
            ? !validBonusAnswer(value)
            : Boolean(normalizeText(value) && !validBonusAnswer(value));
      $$("[data-bonus-preset]").forEach((button) => {
        const selected =
          BONUS_PRESETS[Number(button.dataset.bonusPreset)] ===
          normalizeText(value);
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    }
  });
  document.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (event.target.id === "identity-form") {
      action("identity-next");
      return;
    }
    if (event.target.id === "edit-form") {
      const prompt = $("#edit-prompt").value.trim(),
        editingBoolean = draft.questions[state.index].type === "boolean",
        options = editingBoolean
          ? ["是", "否"]
          : $$("#edit-options input").map((input) =>
              normalizeText(input.value),
            );
      if (
        !prompt ||
        options.length < 2 ||
        options.length > 4 ||
        options.some((o) => !o)
      ) {
        toast("题干和 2–4 个选项都写上");
        return;
      }
      if (new Set(options).size !== options.length) {
        toast("选项不能重复");
        return;
      }
      const picked = editingBoolean
        ? $("#edit-options input[name=edit-answer]:checked")
        : null;
      draft.questions[state.index] = {
        ...draft.questions[state.index],
        prompt,
        options,
        answer: editingBoolean
          ? picked
            ? Number(picked.value)
            : draft.questions[state.index].answer
          : -1,
      };
      saveDraft();
      closeSheet();
      render();
      return;
    }
    if (event.target.id === "import-form") {
      try {
        const value = $("#friend-url").value.trim(),
          hash = value.startsWith("#") ? value : new URL(value).hash;
        if (/^#yr=/i.test(hash)) {
          const result = await unpackResult(hash.slice(4));
          q = preferStoredQuiz(result.quiz);
          remember(q);
          mergeResult(result.attempt);
          attempt = latest();
          closeSheet();
          history.replaceState(null, "", location.pathname + hash);
          go("ladder");
          toast("已收到一份朋友的成绩，放进天梯了");
          return;
        }
        q = await unpackHash(hash);
        remember(q);
        history.replaceState(null, "", location.pathname + hash);
        if (await ownerCheckRedirect(q, hash)) return;
        await claimIfCreatorAccount(q);
        attempt = latest();
        go("ladder");
      } catch {
        toast("没找到卷子，检查链接是否完整");
      }
    }
  });
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeSheet();
  });
  document.addEventListener("keydown", (event) => {
    if (overlay.hidden) return;
    if (event.key === "Escape") {
      closeSheet();
      return;
    }
    if (event.key === "Tab") {
      const items = $$(
          'button:not(:disabled),input,textarea,select,[tabindex="0"]',
          overlay,
        ).filter((x) => x.getClientRects().length),
        first = items[0],
        last = items.at(-1);
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          !items.includes(document.activeElement))
      ) {
        event.preventDefault();
        last?.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          !items.includes(document.activeElement))
      ) {
        event.preventDefault();
        first?.focus();
      }
    }
  });
  const photoInput = document.createElement("input");
  photoInput.type = "file";
  photoInput.id = "photo-input";
  photoInput.accept = "image/png,image/jpeg,image/webp";
  document.body.append(photoInput);
  photoInput.addEventListener("change", (event) => {
    upload(event.target.files[0]);
    event.target.value = "";
  });
  photoInput.addEventListener("cancel", () =>
    toast("没选照片也没关系，小动物还在这里"),
  );
  function confetti() {
    const layer = document.createElement("div");
    layer.className = "confetti";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = Array.from(
      { length: 18 },
      (_, i) =>
        `<i style="--x:${i * 5.7}%;--r:${i % 2 ? 1 : -1};--delay:${(i % 5) * 0.06}s;--color:${["#efadbd", "#b3cfe9", "#f4d98d", "#c3d7a7"][i % 4]}"></i>`,
    ).join("");
    $("#app").append(layer);
    setTimeout(() => layer.remove(), 1600);
  }
  let viewportBaseline = Math.max(
    innerHeight,
    window.visualViewport?.height || 0,
  );
  let keyboardVisible = false;
  function updateViewport() {
    const vv = window.visualViewport,
      height = Math.round(vv?.height || innerHeight),
      editing = document.activeElement?.matches(
        "input:not([type=file]),textarea",
      );
    if (!keyboardVisible && !editing && Math.abs(height - innerHeight) < 80)
      viewportBaseline = Math.max(300, height, innerHeight);
    if (height < viewportBaseline - 120) keyboardVisible = true;
    else if (keyboardVisible && height >= viewportBaseline - 75)
      keyboardVisible = false;
    const offset = Math.max(0, Math.round(vv?.offsetTop || 0));
    document.documentElement.style.setProperty(
      "--viewport-height",
      `${height}px`,
    );
    document.documentElement.style.setProperty(
      "--viewport-offset-top",
      `${offset}px`,
    );
    document.documentElement.classList.toggle("keyboard-open", keyboardVisible);
    if (keyboardVisible)
      requestAnimationFrame(() =>
        document.activeElement?.scrollIntoView?.({
          block: "nearest",
          behavior: "auto",
        }),
      );
  }

  window.visualViewport?.addEventListener("resize", updateViewport);
  window.visualViewport?.addEventListener("scroll", updateViewport);
  window.addEventListener("resize", updateViewport);
  document.addEventListener("focusin", updateViewport);
  document.addEventListener("focusout", () =>
    requestAnimationFrame(updateViewport),
  );
  updateViewport();
  const SITE_ORIGINS = [
    "https://gg18228392653-sudo.github.io",
    "https://doubaowudi-bot.github.io",
  ];
  function siblingOrigin() {
    const i = SITE_ORIGINS.indexOf(location.origin);
    return i < 0 ? "" : SITE_ORIGINS[1 - i];
  }
  function sitePathOk(pathname) {
    return (
      pathname === "/donggechuizi/" ||
      pathname === "/donggechuizi" ||
      pathname === "/donggechuizi/index.html"
    );
  }
  // The ownership answer is only trusted when it echoes a nonce that this tab
  // created right before redirecting to the other site. A forged ?oc=1&own=1
  // has no matching nonce, so it is ignored.
  const OC_KEY = "donggechuizi.oc.nonce";
  function newOcNonce() {
    const bytes = crypto.getRandomValues(new Uint8Array(12));
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  function takeOcNonce() {
    let value = "";
    try {
      value = sessionStorage.getItem(OC_KEY) || "";
      sessionStorage.removeItem(OC_KEY);
    } catch {}
    return value;
  }
  // Ask the other site, in this same browser, whether this quiz was created there.
  async function ownerCheckRedirect(item, hash) {
    const sibling = siblingOrigin();
    if (!sibling || !sitePathOk(location.pathname)) return false;
    if (store.quizzes[item.id]?.mine === true) return false;
    const params = new URLSearchParams(location.search);
    if (params.get("oc") === "1") {
      const expected = takeOcNonce();
      const genuine = Boolean(expected) && params.get("n") === expected;
      if (genuine && params.get("own") === "1") remember(item, true);
      history.replaceState(null, "", location.pathname + hash);
      return false;
    }
    const back = location.origin + location.pathname;
    const nonce = newOcNonce();
    try {
      sessionStorage.setItem(OC_KEY, nonce);
    } catch {}
    location.replace(
      sibling +
        "/donggechuizi/?oc=check&id=" +
        encodeURIComponent(item.id) +
        "&n=" +
        nonce +
        "&back=" +
        encodeURIComponent(back) +
        hash,
    );
    return true;
  }
  // Share the creator's own quiz list between the two sites in the same browser.
  // The two sites cannot read each other's storage, but window.name survives a
  // navigation between them, so the library travels there.
  const LIB_PREFIX = "dgc-lib:";
  function exportMine() {
    return Object.values(store.quizzes)
      .filter((x) => x?.mine === true && validQuiz(x.quiz))
      .map((x) => ({
        quiz: x.quiz,
        createdAt: x.createdAt,
        attempts: Array.isArray(store.attempts[x.quiz.id])
          ? store.attempts[x.quiz.id]
          : [],
      }));
  }
  function importMine(list) {
    if (!Array.isArray(list)) return;
    for (const row of list) {
      if (!row || !validQuiz(row.quiz)) continue;
      const id = row.quiz.id;
      const old = store.quizzes[id];
      if (!old) {
        store.quizzes[id] = {
          quiz: row.quiz,
          mine: true,
          createdAt: Number(row.createdAt) || Date.now(),
        };
      } else {
        old.mine = true;
        if (
          validPhoto(row.quiz.ownerAvatar) &&
          (!validPhoto(old.quiz.ownerAvatar) ||
            row.quiz.ownerAvatar.length > old.quiz.ownerAvatar.length)
        )
          old.quiz = { ...old.quiz, ownerAvatar: row.quiz.ownerAvatar };
      }
      if (Array.isArray(row.attempts) && row.attempts.length) {
        const have = Array.isArray(store.attempts[id]) ? store.attempts[id] : [];
        const ids = new Set(have.map((a) => a?.id));
        store.attempts[id] = [
          ...have,
          ...row.attempts.filter((a) => a && typeof a.id === "string" && !ids.has(a.id)),
        ];
      }
    }
    save();
  }
  function readLibName() {
    try {
      const n = window.name || "";
      if (!n.startsWith(LIB_PREFIX)) return null;
      window.name = "";
      return JSON.parse(n.slice(LIB_PREFIX.length));
    } catch {
      return null;
    }
  }
  function startLibrarySync() {
    const sibling = siblingOrigin();
    if (!sibling || !sitePathOk(location.pathname)) return false;
    try {
      if (sessionStorage.getItem("dgc.libsync") === "1") return false;
      sessionStorage.setItem("dgc.libsync", "1");
    } catch {
      return false;
    }
    try {
      window.name =
        LIB_PREFIX +
        JSON.stringify({
          stage: "give",
          back: location.origin + location.pathname,
          data: exportMine(),
        });
    } catch {
      return false;
    }
    location.href = sibling + "/donggechuizi/?libsync=1";
    return true;
  }
  function handleLibrarySync() {
    const params = new URLSearchParams(location.search);
    if (params.get("libsync") !== "1") return false;
    const msg = readLibName();
    history.replaceState(null, "", location.pathname);
    if (!msg) return false;
    if (msg.stage === "give") {
      importMine(msg.data);
      let back = "";
      try {
        const u = new URL(msg.back);
        if (SITE_ORIGINS.includes(u.origin) && u.origin !== location.origin && sitePathOk(u.pathname))
          back = u.origin + u.pathname;
      } catch {}
      if (!back) return false;
      try {
        sessionStorage.setItem("dgc.libsync", "1");
        window.name =
          LIB_PREFIX + JSON.stringify({ stage: "take", data: exportMine() });
      } catch {}
      location.replace(back + "?libsync=1");
      return true;
    }
    if (msg.stage === "take") {
      importMine(msg.data);
      libPage = 0;
      go("library");
      return true;
    }
    return false;
  }
  async function answerOwnerCheck() {
    const params = new URLSearchParams(location.search);
    if (params.get("oc") !== "check") return false;
    const back = params.get("back") || "";
    let target = null;
    try {
      const u = new URL(back);
      if (
        SITE_ORIGINS.includes(u.origin) &&
        u.origin !== location.origin &&
        sitePathOk(u.pathname) &&
        !u.search &&
        !u.hash
      )
        target = u.origin + u.pathname;
    } catch {}
    if (!target) return false;
    const id = params.get("id") || "";
    let own = store.quizzes[id]?.mine === true;
    if (!own) {
      try {
        const item = await unpackHash(location.hash);
        own = store.quizzes[item.id]?.mine === true;
      } catch {}
    }
    const nonce = params.get("n") || "";
    location.replace(
      target +
        "?oc=1&own=" +
        (own ? "1" : "0") +
        (/^[0-9a-f]{24}$/.test(nonce) ? "&n=" + nonce : "") +
        location.hash,
    );
    return true;
  }
  let routeRevision = 0;
  function normalizedHash() {
    let hash = location.hash || "";
    if (/%[0-9a-f]{2}/i.test(hash)) {
      try {
        hash = decodeURIComponent(hash);
      } catch {}
    }
    return hash;
  }
  async function openRoute() {
    const revision = ++routeRevision,
      hash = normalizedHash();
    if (handleLibrarySync()) return;
    if (await answerOwnerCheck()) return;
    if (!hash || hash === "#") {
      go("home");
      return;
    }
    if (/^#yr=/i.test(hash)) {
      try {
        const result = await unpackResult(hash.slice(4));
        if (revision !== routeRevision) return;
        q = preferStoredQuiz(result.quiz);
        remember(q);
        mergeResult(result.attempt);
        attempt = latest();
        go("ladder");
        toast("已收到一份朋友的成绩，放进天梯了");
      } catch {
        if (revision !== routeRevision) return;
        go("home");
        toast("成绩链接不完整，请让朋友重新复制");
      }
      return;
    }
    let item = null;
    for (let tries = 0; tries < 3 && !item; tries++) {
      try {
        item = await unpackHash(hash);
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 250));
      }
      if (revision !== routeRevision) return;
    }
    if (!item) {
      // Keep the hash in the address so a reload can try again.
      go("home");
      toast("卷子链接不完整或浏览器不支持，请使用完整链接");
      return;
    }
    try {
      if (await ownerCheckRedirect(item, hash)) return;
      q = item;
      remember(q);
      await claimIfCreatorAccount(q);
      attempt = latest();
      go("ladder");
    } catch {
      if (revision !== routeRevision) return;
      go("home");
      toast("卷子链接不完整或浏览器不支持，请使用完整链接");
    }
  }
  window.addEventListener("hashchange", openRoute);
  openRoute();
})();
