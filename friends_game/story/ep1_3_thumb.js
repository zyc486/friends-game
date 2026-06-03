// ==============================================================
//  ep1_3_thumb.js — 第1-3集：大拇指与完美男友
//  菲比的苏打水大拇指 → 钱德勒戒烟 → 罗斯的童年爱犬 → 阿兰分手
// ==============================================================

window.STORY_DATA = window.STORY_DATA || {};

window.STORY_DATA["ep1_3_thumb"] = {

    "start": {
        "text": "几天后的中央公园咖啡馆。你正端着一杯拿铁，菲比突然蹦蹦跳跳地走进来，手里挥舞着一张支票。\n'你们绝对不敢相信！我之前从银行莫名其妙多得了一笔钱，我去投诉，结果他们为了封口，又给了我更多赔偿！我把钱送给了一个流浪汉，他回赠了我一罐苏打水，结果……'\n菲比神秘地压低声音：'我打开一喝，里面居然有一根漂浮的大拇指！'",
        "speaker": "环境叙述",
        "background": "assets/bg_central.svg",
        "avatar": "assets/phoebe.svg",
        "choices": [
            {
                "text": "一阵反胃：'呕……菲比，快告诉我你没有把那罐水喝完！'",
                "next_node": "ep1_3_thumb.thumb_gross"
            },
            {
                "text": "两眼放光：'等等，食品安全事故？这简直是摇钱树！饮料公司怎么说？'",
                "next_node": "ep1_3_thumb.thumb_money"
            },
            {
                "text": "关心那个流浪汉：'等等，你把钱给了流浪汉？菲比，你真的太善良了。'",
                "next_node": "ep1_3_thumb.thumb_kind"
            }
        ]
    },

    "thumb_gross": {
        "text": "菲比耸耸肩：'当然没有，但我确实尝了一口，有点像……陈年海带的味道。不过好消息是，饮料公司为了不让我起诉，直接赔偿了我7000美金！'\n全场倒吸一口凉气。乔伊瞪大了眼睛：'7000美金？！我能去哪里买到这种加了料的苏打水？'",
        "speaker": "环境叙述",
        "avatar": "assets/joey.svg",
        "effects": { "relationships": { "phoebe": 10, "joey": 5 } },
        "choices": [
            {
                "text": "感叹菲比的锦鲤体质，随后大家转移阵地回公寓",
                "next_node": "ep1_3_thumb.chandler_smoking"
            }
        ]
    },

    "thumb_money": {
        "text": "菲比骄傲地扬起下巴：'他们直接赔了我7000美金！'\n钱德勒在一旁吐了个烟圈：'所以现在的市场行情是，一根大拇指值7000刀？那如果我在汉堡里吃出一整只脚，我是不是就能在曼哈顿买一套顶层公寓了？'\n莫妮卡皱眉：'钱德勒，你能不能不要在咖啡馆里抽烟？'\n钱德勒无辜地摊手：'这是我的第二人格在抽，我本人是反对的。'",
        "speaker": "环境叙述",
        "avatar": "assets/chandler.svg",
        "effects": { "relationships": { "chandler": 10 }, "drama": 5 },
        "choices": [
            {
                "text": "在大家的笑声中，一起转移阵地回莫妮卡公寓",
                "next_node": "ep1_3_thumb.chandler_smoking"
            }
        ]
    },

    "thumb_kind": {
        "text": "菲比感动地看着你：'哦，你是第一个关心那个流浪汉的人！他叫罗伯特，是一个很善良的人。他给了我那罐苏打水作为感谢，结果我喝出了大拇指。'\n她想了想：'所以从某种角度来说，我用一百块换来了7000块，而罗伯特用一罐有大拇指的苏打水换来了我的祝福。这是一个完美的循环！'\n钱德勒在旁边嘀咕：'我怎么觉得这个循环哪里不对……'",
        "speaker": "菲比",
        "avatar": "assets/phoebe.svg",
        "effects": { "relationships": { "phoebe": 15 } },
        "choices": [
            {
                "text": "和大家一起回莫妮卡公寓",
                "next_node": "ep1_3_thumb.chandler_smoking"
            }
        ]
    },

    "chandler_smoking": {
        "text": "晚上，莫妮卡的公寓里烟雾缭绕。钱德勒戒烟彻底失败了，正堂而皇之地在客厅里吞云吐雾。众人皆不满，纷纷指责他。\n'嘿，别用那种眼神看我！'钱德勒急了，开始将矛头指向各人的缺点借此转移注意力：'乔伊你吃东西吧唧嘴！莫妮卡你笑的时候像头驴！罗斯你把每个词的音节都咬得死死的！{name}你——呃，你太完美了，我找不到缺点！'",
        "speaker": "环境叙述",
        "background": "assets/bg_monica_room.svg",
        "avatar": "assets/chandler.svg",
        "emotion": "angry",
        "choices": [
            {
                "text": "加入战场，煽风点火：'没错！而且罗斯头发上的发胶多得能防弹！'",
                "next_node": "ep1_3_thumb.join_flaws"
            },
            {
                "text": "试图理智劝架：'好了钱德勒，别转移话题，肺癌可比吧唧嘴致命多了。'",
                "next_node": "ep1_3_thumb.stop_flaws"
            },
            {
                "text": "用幽默化解：'好了好了，我们每个人都有缺点。比如我，我的缺点就是太完美了。'",
                "next_node": "ep1_3_thumb.peace_maker"
            }
        ]
    },

    "join_flaws": {
        "text": "钱德勒兴奋地和你击了个掌：'看到没！群众的眼睛是雪亮的！'\n罗斯摸了摸自己坚硬的头发，气得满脸通红；莫妮卡则发出了标志性的'驴叫笑声'以示抗议。公寓里的抓马指数瞬间爆表！\n乔伊在一旁委屈地停止了咀嚼：'我吧唧嘴是因为我吃得太投入了……'",
        "speaker": "环境叙述",
        "effects": { "drama": 20, "relationships": { "chandler": 15, "ross": -10, "monica": -5 } },
        "choices": [
            {
                "text": "就在大家吵得不可开交时，罗斯突然崩溃了",
                "next_node": "ep1_3_thumb.ross_dog"
            }
        ]
    },

    "stop_flaws": {
        "text": "莫妮卡感激地看了你一眼：'听到了吗钱德勒？连新邻居都看不下去了。'\n钱德勒深吸了一口烟，幽怨地看着你：'叛徒。我本来以为你是和我一头的。' 但众人的注意力总算从互相攻击中收了回来。\n乔伊松了口气：'太好了，现在没人注意我吧唧嘴了。' 所有人立刻转头瞪着他。乔伊：'……'",
        "speaker": "环境叙述",
        "effects": { "relationships": { "monica": 15, "chandler": -5 } },
        "choices": [
            {
                "text": "就在气氛稍微缓和时，罗斯突然崩溃了",
                "next_node": "ep1_3_thumb.ross_dog"
            }
        ]
    },

    "peace_maker": {
        "text": "全场愣了一秒，然后钱德勒第一个笑了出来：'好吧，我承认，你的缺点确实很严重。'\n莫妮卡也笑了：'至少你的自信心很充足。'\n紧张的气氛瞬间消散。罗斯甚至露出了今天第一个笑容。乔伊则认真地说：'其实我觉得吧唧嘴是一种艺术……'\n所有人：'闭嘴乔伊。'",
        "speaker": "环境叙述",
        "effects": { "relationships": { "chandler": 5, "monica": 5, "joey": 3 }, "drama": -5 },
        "choices": [
            {
                "text": "在难得的和谐氛围中，罗斯突然崩溃了",
                "next_node": "ep1_3_thumb.ross_dog"
            }
        ]
    },

    "ross_dog": {
        "text": "罗斯红着眼眶，声音发抖：'我刚和我妈通了电话……我终于发现了真相！我童年时的爱犬奇奇根本没有被送往什么风景优美的农场养老！它死了！当年我被父母善意的谎言欺骗了！'\n大家面面相觑，都不知道该怎么安慰一个刚刚得知童年宠物死讯的成年男子。",
        "speaker": "环境叙述",
        "avatar": "assets/ross.svg",
        "emotion": "sad",
        "choices": [
            {
                "text": "同情地拍拍他：'罗斯，父母总是想保护我们。至少在你的记忆里，奇奇一直在大草原上奔跑。'",
                "next_node": "ep1_3_thumb.comfort_ross"
            },
            {
                "text": "地狱笑话出击：'往好处想，也许奇奇在那个农场里学会了开拖拉机，然后死于一场惨烈的交通事故呢？'",
                "next_node": "ep1_3_thumb.joke_ross"
            },
            {
                "text": "分享自己的故事：'我理解你的感受。我小时候也有一只宠物……'",
                "next_node": "ep1_3_thumb.share_ross"
            }
        ]
    },

    "comfort_ross": {
        "text": "罗斯吸了吸鼻子：'谢谢你，{name}。你说的对，它只是去了另一个没有骨头烦恼的地方。' 你的安慰像一股暖流，成功抚平了罗斯内心的童年创伤。\n莫妮卡走过来抱住哥哥：'奇奇现在一定在一个更好的地方，追着永远不会跑掉的球。'\n罗斯勉强笑了笑：'希望如此。'",
        "speaker": "罗斯",
        "emotion": "love",
        "effects": { "relationships": { "ross": 20, "monica": 5 } },
        "choices": [
            {
                "text": "几天后，莫妮卡的感情生活迎来了大转折",
                "next_node": "ep1_3_thumb.alan_breakup"
            }
        ]
    },

    "joke_ross": {
        "text": "钱德勒把刚吸进去的烟全咳了出来，笑得直不起腰。罗斯极度幽怨地瞪了你一眼：'我真不敢相信你竟然拿一只有哮喘的狗开玩笑，{name}！'\n虽然罗斯受伤了，但你成功在钱德勒心里确立了'地狱笑话大师'的地位。\n菲比认真地说：'我觉得奇奇现在一定在一个没有拖拉机的地方，很安全。'\n罗斯：'……谢谢你，菲比。这确实比那个拖拉机笑话好听多了。'",
        "speaker": "环境叙述",
        "emotion": "angry",
        "effects": { "drama": 15, "relationships": { "chandler": 15, "ross": -15, "phoebe": 3 } },
        "choices": [
            {
                "text": "几天后，莫妮卡的感情生活迎来了大转折",
                "next_node": "ep1_3_thumb.alan_breakup"
            }
        ]
    },

    "share_ross": {
        "text": "你深吸一口气：'我小时候也有一只小狗，叫豆豆。它陪了我八年，最后老死了。我哭了整整一个星期，我妈骗我说它去了一个有吃不完的骨头的地方。'\n罗斯看着你，眼里有一种共鸣：'……你理解。'\n你点点头：'我理解。父母的谎言不是欺骗，是保护。他们只是不想让我们太早面对失去。'\n罗斯沉默了很久，然后轻声说：'谢谢你。我感觉好了一点。'\n乔伊在旁边抹眼泪：'呜呜，这个故事好感人……'",
        "speaker": "环境叙述",
        "effects": { "relationships": { "ross": 25, "joey": 5 } },
        "choices": [
            {
                "text": "几天后，莫妮卡的感情生活迎来了大转折",
                "next_node": "ep1_3_thumb.alan_breakup"
            }
        ]
    },

    "alan_breakup": {
        "text": "几天后的中央公园。莫妮卡宣布她最终还是和新男友阿兰分手了。\n令人意外的是，其余五个人竟然爆发出巨大的哀嚎，比莫妮卡本人还要难过！因为阿兰大受其余五人爱戴，他们甚至一起去看了垒球比赛。\n乔伊几乎要哭了：'不！阿兰！他答应教我怎么系领带的！'\n钱德勒瘫在沙发上：'我的人生从此失去了意义。阿兰是唯一一个能理解我的笑话的人。'\n莫妮卡无奈地说：'但我必须分手。不过你们猜怎么着？阿兰其实如释重负，因为他觉得我的五个朋友太缠人啦！'",
        "speaker": "环境叙述",
        "background": "assets/bg_central.svg",
        "avatar": "assets/monica.svg",
        "choices": [
            {
                "text": "恍然大悟：'老天，阿兰说得对，你们六个简直就像连体婴儿！这种高密度的友谊确实挺吓人的。'",
                "next_node": "ep1_3_thumb.epilogue"
            },
            {
                "text": "安慰莫妮卡：'别难过，阿兰不是你的真命天子。你会找到更好的。'",
                "next_node": "ep1_3_thumb.comfort_monica"
            }
        ]
    },

    "comfort_monica": {
        "text": "莫妮卡苦笑着：'你知道最讽刺的是什么吗？我分手的原因不是因为阿兰不好，而是因为……我每次和他约会，都在想我的朋友们在做什么。'\n她看着你们所有人：'我是不是有问题？我居然更在意和你们在一起的时间，而不是和男朋友的时间。'\n菲比认真地说：'这不是问题，这是天赋。你有爱很多人的能力。'\n钱德勒补充：'是的，这种能力叫做'无法独处'。'\n莫妮卡笑着扔了一个靠枕过去。",
        "speaker": "莫妮卡",
        "avatar": "assets/monica.svg",
        "background": "assets/bg_central.svg",
        "effects": { "relationships": { "monica": 15, "phoebe": 5, "chandler": 3 } },
        "choices": [
            {
                "text": "在温暖的氛围中，看着这群人",
                "next_node": "ep1_3_thumb.epilogue"
            }
        ]
    },

    "epilogue": {
        "text": "听到你的吐槽，大家互相看了看彼此。\n罗斯手里拿着咖啡杯，乔伊正偷吃钱德勒的松饼，菲比在摆弄她的吉他，而瑞秋正靠在莫妮卡的肩膀上。\n'也许我们是有点太缠人了。'莫妮卡笑着耸了耸肩，'但谁在乎呢？这就是我们的生活。'\n钱德勒看着你：'嘿，{name}——不，现在应该叫你第七人了。你搬来这里多久了？'\n你算了算：'大概两个星期。'\n钱德勒点点头：'两个星期。而你已经经历了瑞秋逃婚、罗斯离婚、菲比的大拇指、莫妮卡的修罗场晚宴、还有阿兰的分手。'\n乔伊补充：'还有我的桌上足球胜利。'\n钱德勒无视他：'欢迎来到我们的生活。它混乱、疯狂、有时候让人窒息——'\n莫妮卡接话：'但你会爱上它的。'\n你坐在他们中间，喝了一口咖啡，深刻地意识到：你已经不再是一个旁观者了。你是这个故事的一部分。\n\n【第1-3集 · 大拇指与完美男友 · 完】",
        "speaker": "环境叙述",
        "background": "assets/bg_central.svg",
        "avatar": "assets/player.png",
        "emotion": "happy",
        "effects": { "relationships": { "monica": 5, "rachel": 5, "joey": 5, "phoebe": 5, "chandler": 5, "ross": 5 } },
        "choices": [
            {
                "text": "几天后——瑞秋兴奋地挥舞着一个信封冲进咖啡馆：'我的第一张工资支票！'",
                "next_node": "ep1_4_stephanopoulos.start"
            }
        ]
    }
};
