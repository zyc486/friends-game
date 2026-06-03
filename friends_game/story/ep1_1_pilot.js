// ==============================================================
//  ep1_1_pilot.js — 第1-1集：落跑新娘与现实世界
//  增强版：好感度门控 · 花费选项 · {name} 占位符
// ==============================================================

window.STORY_DATA = window.STORY_DATA || {};

window.STORY_DATA["ch1_pilot"] = {

    "start": {
        "text": "Central Perk 咖啡馆里弥漫着温暖的香气。你、莫妮卡、乔伊、钱德勒和菲比围坐在巨大的橙色沙发上。窗外暴雨如注。\n钱德勒正在手舞足蹈地描述他的噩梦：'……然后我低头一看，发现我两腿之间，有一部电话！我该怎么办？接还是不接？'\n所有人都在翻白眼。只有罗斯盯着咖啡杯碎碎念：'我不想单身……我只想再次结婚。'",
        "speaker": "环境叙述",
        "background": "assets/bg_central.svg",
        "avatar": "assets/player.png",
        "choices": [
            {
                "text": "对钱德勒吐槽：'如果这时候电话响了，你是接还是不接？'",
                "next_node": "ch1_pilot.chandler_joke"
            },
            {
                "text": "对罗斯开玩笑：'罗斯，别随便许愿，万一上帝这时候给你掉下一个新娘呢？'",
                "next_node": "ch1_pilot.prophecy"
            }
        ]
    },

    "chandler_joke": {
        "text": "钱德勒指着你，对乔伊大喊：'看！这才是我需要的灵魂伴侣！接还是不接？这真是个好问题！'\n乔伊认真思考了一下：'我觉得……先看看来电显示。'\n就在这时，罗斯又叹了口气：'我只想再次结婚……'\n突然——咖啡馆的大门被砰地撞开了！",
        "speaker": "钱德勒",
        "avatar": "assets/chandler.svg",
        "emotion": "happy",
        "effects": { "relationships": { "chandler": 12, "joey": 3 } },
        "choices": [
            { "text": "猛地回头看向大门口", "next_node": "ch1_pilot.rachel_appears" }
        ]
    },

    "prophecy": {
        "text": "菲比认真地拍了拍你：'哦，宇宙会听到他的祈祷的。也许是一只穿着人类衣服的母恐龙？'\n莫妮卡翻白眼：'菲比，求你了。'\n罗斯无奈地看着你们：'谢谢你们的祝福，各位。'\n话音刚落——咖啡馆的大门被砰地一声推开了！",
        "speaker": "菲比",
        "avatar": "assets/phoebe.svg",
        "effects": { "relationships": { "phoebe": 8, "ross": 3 }, "drama": 15 },
        "choices": [
            { "text": "猛地回头看向大门口", "next_node": "ch1_pilot.rachel_appears" }
        ]
    },

    "rachel_appears": {
        "text": "一个浑身湿透、穿着华丽白色婚纱的漂亮女孩冲了进来。她惊慌失措地四处张望，手里还提着贴满蕾丝的裙摆，雨水顺着发梢滴落。\n咖啡馆里瞬间安静了。\n莫妮卡震惊地从沙发上站了起来：'……瑞秋？！'\n\n全剧最经典的序幕在这一刻正式拉开，而你——{name}——正是坐在沙发中央的那个'第七人'。",
        "speaker": "环境叙述",
        "background": "assets/bg_central.svg",
        "avatar": "assets/rachel.svg",
        "emotion": "shocked",
        "effects": { "drama": 30 },
        "choices": [
            { "text": "递上纸巾：'嘿，需要一杯热咖啡吗，落跑新娘？'", "next_node": "ch1_pilot.rachel_explain" },
            { "text": "震惊地看向莫妮卡：'你认识她？这到底是怎么回事？'", "next_node": "ch1_pilot.rachel_explain" }
        ]
    },

    "rachel_explain": {
        "text": "瑞秋颤抖着接过纸巾，努力平复呼吸：'我……我刚从婚礼上逃出来了。我意识到我不爱巴里……我只爱那些礼物。'\n她的眼泪和雨水混在一起：'我爸爸说如果我不嫁给巴里，他就切断我所有的信用卡。'\n莫妮卡心疼地抱住她。钱德勒小声嘀咕：'这理由倒是挺充分的。' 乔伊则在旁边感动得快要哭了：'好浪漫……'",
        "speaker": "瑞秋",
        "avatar": "assets/rachel.svg",
        "emotion": "sad",
        "background": "assets/bg_central.svg",
        "effects": { "drama": 15, "relationships": { "rachel": 8 } },
        "choices": [
            { "text": "鼓励她：'你做了正确的选择。独立比嫁入豪门重要多了。'", "next_node": "ch1_pilot.rachel_encourage" },
            { "text": "务实地说：'那现在怎么办？你有地方住吗？有工作吗？'", "next_node": "ch1_pilot.rachel_practical" },
            { "text": "开玩笑缓解气氛：'所以你现在是一个穿着婚纱的无家可归者？'", "next_node": "ch1_pilot.rachel_joke" },
            {
                "text": "给瑞秋买一杯热巧克力暖身（$4）",
                "next_node": "ch1_pilot.rachel_cocoa",
                "condition": { "cash_min": 4 }
            }
        ]
    },

    "rachel_cocoa": {
        "text": "你悄悄起身，对古恩瑟使了个眼色。一分钟后，一杯冒着热气的巧克力放在了瑞秋面前。\n瑞秋愣住了，看着杯子上的拉花，眼眶又红了：'你……你为什么要对我这么好？我们才刚认识。'\n你耸耸肩：'你穿着婚纱在雨里跑了那么远，至少值得一杯热巧克力。'\n瑞秋破涕为笑，这是她今天第一次笑。莫妮卡在旁边感动地捂住了嘴。罗斯看着你的眼神里多了一丝敬佩。",
        "speaker": "瑞秋",
        "avatar": "assets/rachel.svg",
        "emotion": "love",
        "effects": { "cash": -4, "relationships": { "rachel": 18, "monica": 8, "ross": 5 } },
        "choices": [
            { "text": "回到沙发上，继续听瑞秋的故事", "next_node": "ch1_pilot.rachel_stay" }
        ]
    },

    "rachel_encourage": {
        "text": "瑞秋抬起头，泪眼婆娑地看着你：'真的吗？你不觉得我很蠢？我本来可以过上衣食无忧的生活……'\n莫妮卡搂紧她：'你一点都不蠢。你只是终于开始为自己活了。'\n罗斯在一旁小声说：'瑞秋，你很勇敢。' 他的眼神里有什么东西重新亮了起来。\n钱德勒举手：'我有一个问题——你现在身上有钱吗？因为这杯咖啡的账单我们还在纠结谁来付。'",
        "speaker": "环境叙述",
        "avatar": "assets/rachel.svg",
        "effects": { "relationships": { "rachel": 10, "monica": 5, "ross": 3 } },
        "choices": [
            { "text": "对瑞秋说：'你可以先住在莫妮卡那里，我们慢慢帮你找办法。'", "next_node": "ch1_pilot.rachel_stay" }
        ]
    },

    "rachel_practical": {
        "text": "瑞秋愣了一下，然后开始发抖：'我……我没有地方住。我所有的信用卡都被我爸冻结了。我甚至不知道怎么洗衣服。'\n莫妮卡叹了口气：'你可以先住我那里。但是瑞秋，你得学会独立了。'\n乔伊热心地补充：'我可以教你用洗衣机！第一步，把衣服放进去。第二步……呃，我通常就做到这一步。'\n菲比认真地说：'我有一个空房间，但是里面住着一个我想象出来的老太太，所以不太方便。'",
        "speaker": "环境叙述",
        "avatar": "assets/rachel.svg",
        "effects": { "relationships": { "rachel": 5, "monica": 8, "joey": 5 }, "drama": 5 },
        "choices": [
            { "text": "安慰瑞秋：'别担心，我们会帮你的。'", "next_node": "ch1_pilot.rachel_stay" }
        ]
    },

    "rachel_joke": {
        "text": "瑞秋先是一愣，然后忍不住破涕为笑：'你这个人……怎么能在这种时候开玩笑！'\n钱德勒兴奋地和你击掌：'看！又一个能接梗的人！这下我们有三个人了！'\n莫妮卡无奈地摇头：'你们两个，人家刚从婚礼上逃出来，能不能严肃一点？'\n瑞秋擦了擦眼泪，看着你笑了：'谢谢你，{name}。我已经很久没有笑过了。'",
        "speaker": "环境叙述",
        "avatar": "assets/rachel.svg",
        "emotion": "happy",
        "effects": { "relationships": { "rachel": 12, "chandler": 8 }, "drama": 8 },
        "choices": [
            { "text": "继续安慰：'笑完了吧？现在说正事，你有什么打算？'", "next_node": "ch1_pilot.rachel_stay" }
        ]
    },

    "rachel_stay": {
        "text": "当晚，瑞秋暂时住在了莫妮卡家。\n她穿着莫妮卡的旧睡衣，整个人缩在沙发角落里，像一只淋湿的小猫。莫妮卡给她端了一碗热汤，罗斯在旁边欲言又止。\n你环顾四周——钱德勒在翻杂志，乔伊在偷吃莫妮卡的曲奇，菲比在角落里弹吉他哼歌。这间小小的公寓里挤满了人，却有一种奇异的温暖。\n钱德勒小声对你说：'恭喜你，你赶上了一场好戏。这只是第一集。'\n\n而故事，才刚刚开始。",
        "speaker": "环境叙述",
        "avatar": "assets/player.png",
        "background": "assets/bg_monica_room.svg",
        "effects": { "relationships": { "rachel": 8, "monica": 5 } },
        "choices": [
            { "text": "当晚——留下来陪瑞秋聊聊", "next_node": "ch1_pilot.rachel_talk" },
            { "text": "识趣地告辞：'我先回去了，你们好好休息。'", "next_node": "ch1_pilot.goodnight" }
        ]
    },

    "rachel_talk": {
        "text": "其他人都走了之后，瑞秋突然开口：'嘿……{name}，你也是今天刚搬来的？'\n你点点头。她苦笑着：'那你和我一样，都是这个街区的新人。'\n沉默了一会儿，她突然说：'你知道我为什么逃婚吗？不是因为巴里不好。是因为我在圣坛上突然意识到，我从来没有为自己做过任何一个决定。'\n她看着你，眼神里有一种从未见过的坚定：'我不想再过那种生活了。哪怕从零开始，至少那是我自己的选择。'",
        "speaker": "瑞秋",
        "avatar": "assets/rachel.svg",
        "emotion": "love",
        "background": "assets/bg_monica_room.svg",
        "effects": { "relationships": { "rachel": 15 } },
        "choices": [
            { "text": "认真地看着她：'瑞秋，你会没事的。你比你想象的要坚强得多。'", "next_node": "ch1_pilot.goodnight" },
            {
                "text": "（好感度≥30 才能选择）'如果你需要一个可以随时倾诉的人，我就在对门。'",
                "next_node": "ch1_pilot.rachel_deep",
                "condition": { "relationship_min": 30, "character": "rachel" }
            }
        ]
    },

    "rachel_deep": {
        "text": "瑞秋看着你，眼里闪着泪光：'你知道吗，{name}？我逃婚的时候以为我会孤独地死在纽约的某个角落。但我遇到了莫妮卡，遇到了这群奇怪的人……还有你。'\n她轻轻握住你的手：'谢谢你。你让我觉得，也许这个世界没有那么可怕。'\n窗外，纽约的灯火映在她的眼睛里，像星星一样闪烁。\n\n这是一个特别的夜晚。你感觉到了一种只属于你们两人之间的默契。",
        "speaker": "瑞秋",
        "avatar": "assets/rachel.svg",
        "emotion": "love",
        "effects": { "relationships": { "rachel": 20 } },
        "choices": [
            { "text": "微笑着道晚安：'明天见，瑞秋。'", "next_node": "ch1_pilot.goodnight" }
        ]
    },

    "goodnight": {
        "text": "深夜，你回到自己的公寓。透过薄薄的墙壁，隐约能听到隔壁莫妮卡家传来的低语声和偶尔的笑声。\n你躺在床上，回想着这一天发生的事——一个穿着婚纱冲进咖啡馆的女孩，一群性格迥异的朋友，和一个关于独立与勇气的故事。\n明天会怎样？你不知道。但你知道，你已经不是一个人了。\n\n窗外，纽约的灯火依然璀璨。某个地方，有人正在开始新的生活。",
        "speaker": "环境叙述",
        "avatar": "assets/player.png",
        "choices": [
            { "text": "第二天——前往莫妮卡公寓看看瑞秋的情况", "next_node": "ch1_pilot.rachel_phone_call" }
        ]
    },

    "rachel_phone_call": {
        "text": "第二天，莫妮卡的公寓里。\n瑞秋正瘫在沙发上，一边哭一边对着电话那头的豪门老爸咆哮：'不，爸爸！我不是要嫁给你的账单！我只是不想嫁给巴瑞！'\n挂掉电话后，瑞秋看着钱包里那一排闪闪发光的副卡，陷入了深深的纠结。莫妮卡深吸一口气，从厨房拿出一把巨大的剪刀：'瑞秋，是时候了。如果你想独立，就得切断这些依赖。'\n空气瞬间安静了，大家都看着瑞秋，而瑞秋正无助地望向你……",
        "speaker": "环境叙述",
        "background": "assets/bg_monica_room.svg",
        "avatar": "assets/rachel.svg",
        "emotion": "sad",
        "choices": [
            { "text": "带头抢过剪刀塞给瑞秋，拍手鼓励：'剪！剪！剪！'", "next_node": "ch1_pilot.cut_cheer" },
            { "text": "给钱德勒使个眼色，两人一起敲桌子大喊：'Cut! Cut! Cut!'", "next_node": "ch1_pilot.cut_beatbox" },
            {
                "text": "（与瑞秋好感度≥25 才能选择）温柔地握住瑞秋的手：'我陪你一起剪。'",
                "next_node": "ch1_pilot.cut_together",
                "condition": { "relationship_min": 25, "character": "rachel" }
            }
        ]
    },

    "cut_together": {
        "text": "你走到瑞秋身边，轻轻握住她颤抖的手，然后从莫妮卡手里接过剪刀。\n'我陪你。'你轻声说。\n瑞秋深吸一口气，看着你点了点头。你把着她的手，一起'咔嚓'一声剪断了第一张信用卡。\n所有人都安静了一秒，然后爆发出雷鸣般的掌声！\n瑞秋紧紧抱住你：'谢谢你，{name}。如果没有你，我可能永远都做不到。'\n莫妮卡在旁边擦眼泪：'这……这是我见过最浪漫的剪卡仪式。'",
        "speaker": "瑞秋",
        "avatar": "assets/rachel.svg",
        "emotion": "love",
        "background": "assets/bg_monica_room.svg",
        "effects": { "drama": 15, "relationships": { "rachel": 25, "monica": 12 } },
        "choices": [
            { "text": "迎向最终的'欢迎来到现实世界'仪式", "next_node": "ch1_pilot.welcome_to_real_world" }
        ]
    },

    "cut_cheer": {
        "text": "你啪的一声把剪刀拍在瑞秋手里：'来吧，落跑新娘，这是你的独立宣言！'\n看到你带头，乔伊兴奋地跳起来高呼：'没错！剪掉它们！' 罗斯虽然有点心疼，但也在旁边小声附和。\n咔嚓！第一张运通黑卡断成两截！瑞秋长舒了一口气，两眼放光。莫妮卡激动地拍着你的肩膀：'干得漂亮，{name}！'",
        "speaker": "环境叙述",
        "avatar": "assets/monica.svg",
        "emotion": "happy",
        "background": "assets/bg_monica_room.svg",
        "effects": { "drama": 15, "relationships": { "rachel": 10, "monica": 10, "joey": 8 } },
        "choices": [
            { "text": "迎向最终的'欢迎来到现实世界'仪式", "next_node": "ch1_pilot.welcome_to_real_world" }
        ]
    },

    "cut_beatbox": {
        "text": "你开始用嘴给全场打节奏，钱德勒立刻心领神会，疯狂敲击咖啡桌：'Could these cards BE any more useless? 剪！剪！剪！'\n菲比甚至拿出了吉他开始即兴弹奏'资本主义吸血卡之歌'。在这种群魔乱舞的氛围下，瑞秋大笑着闭上眼，'咔嚓咔嚓'一通狂剪！\n漫天的塑料碎片像雪花一样飞散，气氛嗨到了顶点！",
        "speaker": "环境叙述",
        "avatar": "assets/chandler.svg",
        "background": "assets/bg_monica_room.svg",
        "effects": { "drama": 25, "relationships": { "chandler": 15, "rachel": 12, "phoebe": 10 } },
        "choices": [
            { "text": "迎向最终的'欢迎来到现实世界'仪式", "next_node": "ch1_pilot.welcome_to_real_world" }
        ]
    },

    "welcome_to_real_world": {
        "text": "看着满桌子的信用卡碎片，瑞秋瘫坐在沙发上，既轻松又迷茫：'好吧，我猜我现在成了一个没有收入、寄宿在朋友家的无业游民了。'\n莫妮卡走过去，温柔地搂住瑞秋的肩膀，然后转头看着你和大家，说出了那句经典的台词：\n\n'欢迎来到现实世界！它糟糕得要命……但你会爱上它的。'\n\n你环顾这间温暖的公寓——莫妮卡在笑，钱德勒在翻白眼，乔伊在偷吃曲奇，菲比在弹吉他，罗斯偷偷看着瑞秋。\n而你，{name}，一个今天刚搬来的陌生人，已经成为了这个故事的一部分。\n\n【第1-1集 · 落跑新娘与第七人 · 全剧终】",
        "speaker": "莫妮卡",
        "avatar": "assets/monica.svg",
        "emotion": "happy",
        "background": "assets/bg_monica_room.svg",
        "effects": { "drama": 30, "relationships": { "rachel": 5, "monica": 5 } },
        "choices": [
            { "text": "几天后——推开莫妮卡的门，闻到一股肉酱香气……", "next_node": "ep1_2_sonogram.start" }
        ]
    }
};
