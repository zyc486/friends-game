// ==============================================================
//  ep0_prelude.js — 第0集：你好，新邻居
//  增强版：好感度门控 · 花费选项 · {name} 占位符 · 长尾分支
// ==============================================================

window.STORY_DATA = window.STORY_DATA || {};

window.STORY_DATA["ch0_prelude"] = {

    "start": {
        "text": "纽约的秋雨劈头盖脸地下着。你——{name}——吃力地搬着最后一个沉重的大纸箱，终于爬上了格林威治村公寓的四楼。\n正当你准备掏钥匙时，过道里的杂物让你寸步难行。左边（4号门）飘来莫妮卡高亢的指挥声和吸尘器的轰鸣；右边（3号门）传来桌上足球的撞击声和乔伊的惨叫。\n就在这时，你手一滑，纸箱掉在地上，里面的零食和衣物散落一地……",
        "speaker": "环境叙述",
        "background": "assets/bg_hallway.svg",
        "avatar": "assets/player.png",
        "choices": [
            {
                "text": "毫无顾忌地大喊一声：'该死！谁来帮帮我！'",
                "next_node": "ch0_prelude.route_shout"
            },
            {
                "text": "叹口气，默默蹲下收拾，并顺手帮莫妮卡把门垫拍干净。",
                "next_node": "ch0_prelude.route_clean"
            },
            {
                "text": "敲响3号门，用'里面有免费披萨'的口号诱惑里面的人开门。",
                "next_node": "ch0_prelude.route_pizza"
            }
        ]
    },

    "route_shout": {
        "text": "'哦，太好了！我们的新邻居是个活体警报器！Could you BE any louder?'\n钱德勒拉开门，随后乔伊从他身后钻出来，盯着你掉在地上的零食：'Hey, how you doin'? 那是一包多力多滋吗？'",
        "speaker": "钱德勒",
        "avatar": "assets/chandler.svg",
        "effects": { "relationships": { "chandler": -2, "joey": 5 }, "drama": 5 },
        "choices": [
            {
                "text": "把多力多滋递给乔伊：'请你吃了，帮我把箱子抬进去！'",
                "next_node": "ch0_prelude.joey_helper"
            },
            {
                "text": "对钱德勒反讽：'总比住在里面当个冷笑话发射器强。'",
                "next_node": "ch0_prelude.chandler_respect"
            }
        ]
    },

    "route_clean": {
        "text": "'你……你刚刚是在帮我拍门垫吗？！天哪，你甚至注意到了边缘的折痕！你是上帝派来的天使吗？！快进来，我刚烤了手工曲奇！正好我哥也在，他需要人类的安慰。'",
        "speaker": "莫妮卡",
        "avatar": "assets/monica.svg",
        "emotion": "happy",
        "background": "assets/bg_hallway.svg",
        "effects": { "relationships": { "monica": 15 } },
        "choices": [
            {
                "text": "高高兴兴进屋：'太谢谢了，我正好饿了！'",
                "next_node": "ch0_prelude.meet_ross"
            }
        ]
    },

    "route_pizza": {
        "text": "'披萨？！在哪里？！' 当乔伊发现只有纸箱时满脸失望。钱德勒靠在门框上大笑：'经典的披萨诈骗案。恭喜你，乔伊，你连一滴番茄酱都没捞到。'",
        "speaker": "乔伊 & 钱德勒",
        "avatar": "assets/joey.svg",
        "background": "assets/bg_hallway.svg",
        "effects": { "relationships": { "joey": -2, "chandler": 5 } },
        "choices": [
            {
                "text": "掏出5美金：'抱歉啦，等我收拾好请你们吃真披萨。'",
                "next_node": "ch0_prelude.buy_pizza",
                "condition": { "cash_min": 5 }
            },
            {
                "text": "耸耸肩：'没有披萨，但我有一包多力多滋和一颗真诚的心。'",
                "next_node": "ch0_prelude.joey_helper"
            }
        ]
    },

    "joey_helper": {
        "text": "乔伊轻松帮你把箱子扛进屋。钱德勒耸耸肩：'看来一包薯片就能雇佣纽约最棒的失业演员。对了，莫妮卡说她哥哥今天离婚，等会我们要去咖啡馆陪他，你要一起吗？'",
        "speaker": "钱德勒",
        "avatar": "assets/chandler.svg",
        "effects": { "relationships": { "joey": 8, "chandler": 3 } },
        "choices": [
            {
                "text": "'当然，算我一个，我最擅长安慰失恋的人了。'",
                "next_node": "ch0_prelude.meet_ross"
            }
        ]
    },

    "chandler_respect": {
        "text": "钱德勒愣了一下，随即对乔伊笑：'看，新邻居接住了我的梗！我喜欢这家伙。' 乔伊一边帮你捡衣服一边嘀咕：'我还是更喜欢那包薯片。'\n钱德勒拍拍你肩膀：'说真的，莫妮卡的哥哥今天离婚了，等会我们要去咖啡馆陪他。一起来吧，{name}，我们需要更多能接梗的人。'",
        "speaker": "钱德勒",
        "avatar": "assets/chandler.svg",
        "effects": { "relationships": { "chandler": 10, "joey": 2 } },
        "choices": [
            {
                "text": "'没问题，走吧。'",
                "next_node": "ch0_prelude.meet_ross"
            }
        ]
    },

    "buy_pizza": {
        "text": "乔伊的眼睛瞬间又亮了：'一言为定！兄弟，你这个朋友我交定了！' 钱德勒也笑着拍你的肩膀：'对了，莫妮卡的哥哥今天离婚，等会我们要去咖啡馆。一起来吧，你请了披萨，我请你喝咖啡。'",
        "speaker": "乔伊",
        "avatar": "assets/joey.svg",
        "emotion": "happy",
        "effects": { "cash": -5, "relationships": { "joey": 12, "chandler": 5 } },
        "choices": [
            {
                "text": "'成交！带路吧。'",
                "next_node": "ch0_prelude.meet_ross"
            }
        ]
    },

    "meet_ross": {
        "text": "莫妮卡客厅的沙发上，一个男人正整个人陷在阴影里，散发着恐龙灭绝般的绝望。\n'嗨……我是罗斯。卡罗尔今天把属于她的家具都搬走了。她甚至拿走了一只袜子……剩下一只的。我为什么会落到这个地步？'\n他的声音平静得可怕，像一座随时会喷发的悲伤火山。",
        "speaker": "罗斯",
        "avatar": "assets/ross.svg",
        "emotion": "sad",
        "background": "assets/bg_hallway.svg",
        "choices": [
            {
                "text": "递过去一杯水：'旧的不去新的不来，你会遇到更好的。'",
                "next_node": "ch0_prelude.ross_comfort_a"
            },
            {
                "text": "开个玩笑：'至少她给你留了一只，你可以用它来套电视遥控器。'",
                "next_node": "ch0_prelude.ross_comfort_b"
            },
            {
                "text": "坐下来认真听：'罗斯，告诉我到底发生了什么？'",
                "next_node": "ch0_prelude.ross_comfort_c"
            },
            {
                "text": "请罗斯喝杯咖啡安慰他（$3）",
                "next_node": "ch0_prelude.ross_coffee",
                "condition": { "cash_min": 3 }
            }
        ]
    },

    "ross_coffee": {
        "text": "你从口袋里掏出几块钱，递给莫妮卡：'帮罗斯买杯最贵的咖啡。' 莫妮卡感动地看着你：'你真的很体贴，{name}。' 罗斯接过咖啡，双手捧着杯子，终于露出了一丝微弱的笑容：'谢谢你……这确实比我的恐龙笑话温暖多了。'",
        "speaker": "罗斯",
        "avatar": "assets/ross.svg",
        "emotion": "love",
        "effects": { "cash": -3, "relationships": { "ross": 20, "monica": 8 } },
        "choices": [
            { "text": "跟着大家前往中央公园咖啡馆", "next_node": "ch0_prelude.meet_phoebe" }
        ]
    },

    "ross_comfort_a": {
        "text": "罗斯叹了口气，接过水：'谢谢，你真是个好人。但我现在只觉得我身体里的一部分和那些家具一起被卡车拉走了。'\n莫妮卡拍拍你的肩：'走吧，我们去 Central Perk，这里太压抑了。'",
        "speaker": "罗斯",
        "avatar": "assets/ross.svg",
        "emotion": "sad",
        "effects": { "relationships": { "ross": 10, "monica": 3 } },
        "choices": [
            { "text": "跟着大家前往中央公园咖啡馆", "next_node": "ch0_prelude.meet_phoebe" }
        ]
    },

    "ross_comfort_b": {
        "text": "罗斯愣住了，旁边的钱德勒突然爆笑：'哈哈！新邻居加一分！罗斯，遥控器套子，这主意棒极了！'\n罗斯翻了个白眼，但嘴角抽动了一下：'……这确实比我的恐龙笑话好笑。'\n莫妮卡拍手：'行了，所有人，咖啡馆集合。'",
        "speaker": "环境叙述",
        "avatar": "assets/player.png",
        "effects": { "relationships": { "chandler": 10, "ross": 2 }, "drama": 8 },
        "choices": [
            { "text": "跟着大家前往中央公园咖啡馆", "next_node": "ch0_prelude.meet_phoebe" }
        ]
    },

    "ross_comfort_c": {
        "text": "罗斯意外地看了你一眼，然后整个人松了下来：'你知道吗，你是第一个真正愿意听我说话的人。卡罗尔说她爱上了别人……一个女人。我甚至不知道该怎么生气。'\n钱德勒在门口探头：'嘿，如果你需要一个拥抱，乔伊很擅长那个。' 乔伊认真地点头：'我的拥抱可是百老汇级别的。'",
        "speaker": "罗斯",
        "avatar": "assets/ross.svg",
        "emotion": "sad",
        "effects": { "relationships": { "ross": 15 }, "drama": 5 },
        "choices": [
            { "text": "拍拍罗斯的肩膀：'走吧，咖啡馆见。'", "next_node": "ch0_prelude.meet_phoebe" }
        ]
    },

    "meet_phoebe": {
        "text": "正当你准备跟着大家出门时，楼梯间传来一阵叮叮当当的声响。一个扎着松散发髻、戴着层层叠叠项链的女孩蹦蹦跳跳地上了楼。\n'嗨！我感觉到了一股新的能量场！你是新搬来的对不对？我是菲比！宇宙告诉我今天会遇到一个重要的人——我觉得就是你，{name}！'\n她不由分说地在你手腕上系了一根彩色丝带。",
        "speaker": "菲比",
        "avatar": "assets/phoebe.svg",
        "emotion": "happy",
        "background": "assets/bg_hallway.svg",
        "effects": { "relationships": { "phoebe": 12 } },
        "choices": [
            {
                "text": "感动地看着丝带：'谢谢你，菲比。这是我今天收到的最好的礼物。'",
                "next_node": "ch0_prelude.phoebe_touch"
            },
            {
                "text": "好奇地问：'你说银行莫名其妙给了你钱？这是什么操作？'",
                "next_node": "ch0_prelude.phoebe_story"
            },
            {
                "text": "配合她的频率：'其实我也感觉到了，今天确实是个特别的日子。'",
                "next_node": "ch0_prelude.phoebe_vibe"
            }
        ]
    },

    "phoebe_touch": {
        "text": "菲比的眼睛瞬间亮了起来：'哦天哪，你真的是那种能感受到能量的人！我决定了，你是我最喜欢的邻居！'\n莫妮卡从四号门探出头：'我听到了！有条理是一种美德好吗！'\n菲比对你眨眨眼：'走吧，我们去咖啡馆。那里的沙发有治愈功能。'",
        "speaker": "菲比",
        "avatar": "assets/phoebe.svg",
        "emotion": "happy",
        "effects": { "relationships": { "phoebe": 8 } },
        "choices": [
            { "text": "带着微笑，和菲比一起前往 Central Perk", "next_node": "ch0_prelude.central_perk_walk" }
        ]
    },

    "phoebe_story": {
        "text": "菲比神秘地压低声音：'是这样的，我在ATM机前面排队，前面那个人取完钱走了，我发现机器多吐了一百块。所以我去找银行投诉，结果他们为了不让我闹大，又给了我两百块封口费！'\n钱德勒在旁边翻白眼：'所以你用一百块换来了两百块？这银行的数学是跟乔伊学的吗？'\n乔伊抗议：'嘿！我的数学很好！七加七等于……十四！'",
        "speaker": "菲比",
        "avatar": "assets/phoebe.svg",
        "effects": { "relationships": { "phoebe": 5, "chandler": 3 }, "drama": 3 },
        "choices": [
            { "text": "笑着摇摇头，跟着这群人前往咖啡馆", "next_node": "ch0_prelude.central_perk_walk" }
        ]
    },

    "phoebe_vibe": {
        "text": "菲比兴奋地抓住你的手：'我就知道！你身上有一种很温暖的光环，像刚烤好的巧克力曲奇！'\n她突然闭上眼：'嗯……我感觉到了……你的生命线好长啊，你能活到一百岁！'\n罗斯幽幽地飘过来：'能活那么久又怎样呢……卡罗尔还是会离开你。'\n菲比拍了拍罗斯的头：'别这样，你身上也有好的能量。'",
        "speaker": "菲比",
        "avatar": "assets/phoebe.svg",
        "emotion": "happy",
        "effects": { "relationships": { "phoebe": 15, "ross": 2 } },
        "choices": [
            { "text": "和菲比一起把罗斯扶起来，前往咖啡馆", "next_node": "ch0_prelude.central_perk_walk" }
        ]
    },

    "central_perk_walk": {
        "text": "一行人走出公寓大门，秋雨不知什么时候已经停了，天空露出一抹温柔的晚霞。\n莫妮卡走在最前面，像一只尽职的母鸡带着一群小鸡。钱德勒和乔伊在后面争论刚才的桌上足球比赛。菲比蹦蹦跳跳地踩着水坑。罗斯走在最后面，但他的步伐似乎比刚才轻了一点。\n你深吸一口纽约秋天的空气，忽然意识到：也许搬家到这个街区，是你做过的最正确的决定。",
        "speaker": "环境叙述",
        "avatar": "assets/player.png",
        "effects": { "relationships": { "monica": 2, "joey": 2, "chandler": 2 } },
        "choices": [
            { "text": "走进那扇写着 'Central Perk' 的大门", "next_node": "ch0_prelude.first_coffee" }
        ]
    },

    "first_coffee": {
        "text": "Central Perk 咖啡馆里弥漫着烘焙咖啡豆的香气。那张标志性的巨大橙色沙发占据了最显眼的位置。\n古恩瑟——那个留着小胡子的咖啡师——抬头看了你一眼：'新面孔？今天喝点什么？'\n莫妮卡已经占了沙发最好的位置，钱德勒在抱怨座位太硬，乔伊在偷看旁边桌女生的松饼。\n罗斯坐下来，喃喃自语：'我不想单身……我只想再次结婚。'",
        "speaker": "环境叙述",
        "avatar": "assets/player.png",
        "background": "assets/bg_central.svg",
        "choices": [
            {
                "text": "请大家喝一轮咖啡（$8）",
                "next_node": "ch0_prelude.buy_round",
                "condition": { "cash_min": 8 }
            },
            {
                "text": "走到罗斯旁边坐下：'嘿，别这么说。你只是需要时间。'",
                "next_node": "ch0_prelude.comfort_ross_cafe"
            },
            {
                "text": "加入钱德勒和乔伊的争论：'我赌乔伊赢了。'",
                "next_node": "ch0_prelude.join_banter"
            }
        ]
    },

    "buy_round": {
        "text": "你掏出钱包对古恩瑟说：'给大家每人来一杯，我请。' 全场欢呼！\n乔伊激动地站起来：'这个人！这个！就是这个人！{name}，从今天起你就是我的终身好友！'\n钱德勒举起杯子：'敬我们的新邻居——一个比乔伊大方得多的人。'\n莫妮卡感动地看着你：'你知道吗，这是第一次有人主动请大家喝咖啡。你真的融入了这个圈子。'",
        "speaker": "环境叙述",
        "avatar": "assets/player.png",
        "emotion": "happy",
        "effects": { "cash": -8, "relationships": { "joey": 15, "chandler": 8, "monica": 10, "phoebe": 5, "ross": 3 } },
        "choices": [
            { "text": "在温暖的氛围中，第一天渐渐接近尾声", "next_node": "ch0_prelude.first_night" }
        ]
    },

    "order_coffee": {
        "text": "古恩瑟若有所思地看着你：'治愈灵魂的咖啡？那得是双份浓缩加一份勇气，再来点希望的奶泡。'\n菲比凑过来：'古恩瑟的咖啡真的有魔法，我上次喝完之后梦见自己变成了一只海豚在游泳池里唱歌。'\n莫妮卡在后面翻白眼：'那只是因为你喝了太多咖啡因。'",
        "speaker": "环境叙述",
        "avatar": "assets/player.png",
        "effects": { "relationships": { "phoebe": 3 } },
        "choices": [
            { "text": "端着咖啡回到沙发上，听钱德勒讲他的噩梦", "next_node": "ch0_prelude.first_night" }
        ]
    },

    "comfort_ross_cafe": {
        "text": "罗斯感激地看了你一眼：'你知道吗，卡罗尔和我从大学就开始交往了。九年。我以为我们会永远在一起。'\n他苦笑着：'最讽刺的是，我居然不能生气。因为卡罗尔看起来比和我在一起的任何时候都要快乐。'\n钱德勒从旁边插嘴：'你可以假装她不快乐？' 罗斯瞪了他一眼。",
        "speaker": "罗斯",
        "avatar": "assets/ross.svg",
        "emotion": "sad",
        "background": "assets/bg_central.svg",
        "effects": { "relationships": { "ross": 10 } },
        "choices": [
            { "text": "拍拍他的肩膀：'罗斯，你会没事的。你有这么多朋友陪着你。'", "next_node": "ch0_prelude.first_night" }
        ]
    },

    "join_banter": {
        "text": "乔伊立刻跳起来：'看！新邻居有眼光！我当然是赢家！'\n钱德勒假装受伤地捂住胸口：'你背叛了我，而我们才认识不到一个小时。这刷新了我被抛弃的最快纪录。'\n莫妮卡笑得前仰后合：'钱德勒，你被抛弃的速度确实挺快的。'\n钱德勒指着莫妮卡：'Could you BE any more hurtful?'\n整个咖啡馆都回荡着你们的笑声。",
        "speaker": "环境叙述",
        "avatar": "assets/player.png",
        "effects": { "relationships": { "joey": 8, "chandler": 5, "monica": 3 }, "drama": 5 },
        "choices": [
            { "text": "在笑声中，第一天渐渐接近尾声", "next_node": "ch0_prelude.first_night" }
        ]
    },

    "first_night": {
        "text": "深夜，你终于独自一人待在新公寓里。\n四周安静得可怕，只有暖气管道偶尔发出的咕噜声。你躺在空荡荡的床垫上，盯着天花板上那盏摇摇欲坠的吊灯。\n纸箱还没拆完，衣服堆在角落里，厨房里连个杯子都没有。但你的嘴角却不由自主地上扬。\n今天你认识了一群奇怪的人——一个强迫症厨师、一个冷笑话冠军、一个对食物毫无抵抗力的演员、一个相信宇宙能量的吉他手、一个刚离婚的古生物学家。\n隔壁隐约传来欢笑声。你微笑着闭上了眼。\n纽约，你好。我是{name}。\n\n【第0集：你好，新邻居 · 完】",
        "speaker": "环境叙述",
        "avatar": "assets/player.png",
        "effects": { "relationships": { "monica": 2, "chandler": 2, "joey": 2, "phoebe": 2, "ross": 2 } },
        "choices": [
            {
                "text": "第二天——推开 Central Perk 的门，发现所有人都已经在那张橙色沙发上了……",
                "next_node": "ch1_pilot.start"
            }
        ]
    }
};
