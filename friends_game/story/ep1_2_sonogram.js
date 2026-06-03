// ==============================================================
//  ep1_2_sonogram.js — 第1-2集：千层面与B超风波
//  瑞秋丢戒指 → 罗斯宣布前妻怀孕 → 盖勒家晚宴修罗场
// ==============================================================

window.STORY_DATA = window.STORY_DATA || {};

window.STORY_DATA["ep1_2_sonogram"] = {

    "start": {
        "text": "几天后的一个下午，你推开莫妮卡公寓（4号门）的门，立刻闻到了一股浓郁的肉酱香气。但屋里的气氛却异常焦灼。\n瑞秋正跪在地上绝望地翻找着什么：'我的天哪，巴瑞会杀了我的！那是他奶奶的戒指！'\n莫妮卡则在一旁抓狂地对着一整盘刚出炉的千层面大喊：'你确定你把它掉进这里面了吗？！我父母马上就要来吃晚饭了！'",
        "speaker": "环境叙述",
        "background": "assets/bg_monica_room.svg",
        "avatar": "assets/player.png",
        "choices": [
            {
                "text": "化身名侦探：'别慌，千层面交给我，我用胃酸帮你们把戒指萃取出来。'",
                "next_node": "ep1_2_sonogram.eat_lasagna"
            },
            {
                "text": "理智分析：'瑞秋，你最后一次戴着它是在哪？是不是揉面团的时候？'",
                "next_node": "ep1_2_sonogram.find_ring"
            },
            {
                "text": "直接问：'为什么不直接告诉巴瑞，戒指找不到了？'",
                "next_node": "ep1_2_sonogram.tell_barry"
            }
        ]
    },

    "eat_lasagna": {
        "text": "乔伊不知从哪冒了出来，紧紧握住你的手：'兄弟，{name}，你简直是我的精神导师！加我一个，我们这就开吃！'\n莫妮卡用杀人的眼神瞪着你们俩：'不准碰我的千层面！如果我妈吃到一个带有你们DNA的戒指，她会嘲笑我到下个世纪的！'",
        "speaker": "环境叙述",
        "avatar": "assets/joey.svg",
        "emotion": "happy",
        "effects": { "relationships": { "joey": 15, "monica": -5 }, "drama": 10 },
        "choices": [
            {
                "text": "乖乖退后，和大家一起想别的办法",
                "next_node": "ep1_2_sonogram.ross_bomb"
            }
        ]
    },

    "find_ring": {
        "text": "瑞秋泪眼婆娑地看着你：'我不知道！我只记得我当时在想，如果把这枚价值连城的戒指卖了，我是不是就能在纽约交得起一年的房租了……然后它就不见了！'\n钱德勒靠在沙发上吐槽：'按照现在的通货膨胀率，你顶多能交半年的房租，外加一杯打折的热狗。'",
        "speaker": "环境叙述",
        "avatar": "assets/rachel.svg",
        "effects": { "relationships": { "rachel": 10, "chandler": 5 } },
        "choices": [
            {
                "text": "正准备继续翻找，门突然开了",
                "next_node": "ep1_2_sonogram.ross_bomb"
            }
        ]
    },

    "tell_barry": {
        "text": "瑞秋瞪大眼睛看着你：'告诉巴瑞？你知道巴瑞是什么人吗？他是个牙医！牙医对戒指的执念比对牙齿还深！如果他知道我把戒指弄丢了，他会用他的牙科钻头把我钻成蜂窝煤的！'\n莫妮卡补充：'而且那枚戒指是他奶奶传下来的，价值连城。瑞秋逃婚已经够让他丢脸了，再丢戒指……'\n钱德勒举起手：'我有一个解决方案——我们可以去蒂芙尼买一个一模一样的。哦等等，我们没钱。'",
        "speaker": "环境叙述",
        "avatar": "assets/rachel.svg",
        "effects": { "relationships": { "rachel": 5 }, "drama": 5 },
        "choices": [
            {
                "text": "继续翻找，这时门突然开了",
                "next_node": "ep1_2_sonogram.ross_bomb"
            }
        ]
    },

    "ross_bomb": {
        "text": "就在大家乱作一团时，罗斯像游魂一样飘了进来。他脸色苍白，仿佛刚看了一场外星人入侵的纪录片。\n'卡罗尔……怀孕了。'罗斯机械地吐出这几个字。\n全场瞬间死寂。瑞秋甚至停止了哭泣。这个重磅炸弹直接把千层面的危机给炸没了。",
        "speaker": "环境叙述",
        "avatar": "assets/ross.svg",
        "emotion": "shocked",
        "effects": { "drama": 20 },
        "choices": [
            {
                "text": "震惊追问：'怀孕？！等等，孩子是你的，还是她那个新女友苏珊的？'",
                "next_node": "ep1_2_sonogram.ross_panic_a"
            },
            {
                "text": "温柔安慰：'天哪，罗斯，深呼吸。这是个好消息，你要当爸爸了！'",
                "next_node": "ep1_2_sonogram.ross_panic_b"
            },
            {
                "text": "默默地递给他一杯水，什么都不说，只是坐在他旁边。",
                "next_node": "ep1_2_sonogram.ross_panic_c"
            }
        ]
    },

    "ross_panic_a": {
        "text": "罗斯极其幽怨地瞪了你一眼：'从生物学角度来说，显然是我的！但这不意味着我现在有心情庆祝！我要怎么面对一个一半像我、一半可能像苏珊的婴儿？！'\n钱德勒拍了拍手：'哇哦，科学界的一大奇迹。'\n罗斯深吸一口气：'最讽刺的是，卡罗尔和苏珊看起来比我还要兴奋。她们甚至已经开始讨论婴儿房要刷什么颜色了！'",
        "speaker": "罗斯",
        "avatar": "assets/ross.svg",
        "effects": { "relationships": { "ross": -5, "chandler": 10 } },
        "choices": [
            {
                "text": "听罗斯继续倒苦水，直到莫妮卡的父母敲门",
                "next_node": "ep1_2_sonogram.geller_parents"
            }
        ]
    },

    "ross_panic_b": {
        "text": "罗斯稍微平静了一点，痛苦地捂住脸：'我不知道，我本来计划的是在一个完美的婚姻里迎接孩子，而不是和我的前妻以及她的同性伴侣组成一个奇怪的三人委员会来讨论给孩子买什么牌子的纸尿裤！'\n莫妮卡心疼地看着哥哥：'罗斯，你会是一个好爸爸的。不管情况多复杂。'\n罗斯苦笑：'谢谢你，莫妮卡。谢谢你，{name}。但我现在只想找个地洞钻进去。'",
        "speaker": "罗斯",
        "avatar": "assets/ross.svg",
        "emotion": "sad",
        "effects": { "relationships": { "ross": 15, "monica": 5 } },
        "choices": [
            {
                "text": "陪他一起消化这个消息，直到莫妮卡的父母敲门",
                "next_node": "ep1_2_sonogram.geller_parents"
            }
        ]
    },

    "ross_panic_c": {
        "text": "罗斯接过水杯，手指微微发抖。沉默了很久，他才开口：'你知道最奇怪的是什么吗？当我听到这个消息的时候，我第一个反应不是愤怒，不是悲伤，而是……好奇。我想知道那个孩子会长什么样。'\n他抬头看着你，眼里有泪光：'我是不是很奇怪？我前妻背叛了我，而我在想我们的孩子会长什么样。'\n菲比突然从角落里冒出来：'不奇怪。这说明你是一个有爱的人。宇宙会奖励你的。'\n罗斯勉强笑了笑：'谢谢。我现在需要的不是宇宙的奖励，而是一杯烈酒。'",
        "speaker": "罗斯",
        "avatar": "assets/ross.svg",
        "effects": { "relationships": { "ross": 20, "phoebe": 5 } },
        "choices": [
            {
                "text": "陪他坐了一会儿，直到莫妮卡的父母敲门",
                "next_node": "ep1_2_sonogram.geller_parents"
            }
        ]
    },

    "geller_parents": {
        "text": "'咚咚咚！'敲门声响起。\n莫妮卡的父母，杰克和朱迪·盖勒走了进来。朱迪环顾四周，目光立刻锁定了莫妮卡：'哦，莫妮卡，你的头发……真是有个性。而且沙发上还有没洗的袜子。看来你不仅没有未婚夫，连个好一点的保洁也请不到。'\n莫妮卡尴尬得快要钻进地缝里了。作为好朋友的你，决定如何替她解围？",
        "speaker": "环境叙述",
        "background": "assets/bg_monica_room.svg",
        "choices": [
            {
                "text": "假装是超级大款：'事实上夫人，我是莫妮卡新聘请的私人管家，年薪十万美金。'",
                "next_node": "ep1_2_sonogram.defend_rich"
            },
            {
                "text": "转移火力：'盖勒太太，您听说了吗？罗斯要把一个孩子带进这个通胀严重的世界了！'",
                "next_node": "ep1_2_sonogram.defend_divert"
            },
            {
                "text": "直接替莫妮卡说话：'盖勒太太，莫妮卡是我见过最棒的厨师和最善良的人。您应该为她骄傲。'",
                "next_node": "ep1_2_sonogram.defend_direct"
            },
            {
                "text": "（与莫妮卡好感度≥20 才能选择）'盖勒太太，我是{name}，莫妮卡最好的朋友。她值得世界上最好的一切。'",
                "next_node": "ep1_2_sonogram.defend_bestie",
                "condition": { "relationship_min": 20, "character": "monica" }
            }
        ]
    },

    "defend_rich": {
        "text": "朱迪愣住了，上下打量着你。杰克则眼睛一亮：'十万美金？！现在的服务业这么赚钱吗？我有几只股票推荐给你！'\n莫妮卡在父母背后向你投来无比感激的目光。虽然你扯了一个弥天大谎，但成功让莫妮卡挺直了腰板！\n朱迪半信半疑地看了你一眼，但至少暂时停止了对莫妮卡的攻击。",
        "speaker": "环境叙述",
        "effects": { "drama": 25, "relationships": { "monica": 20 } },
        "choices": [
            {
                "text": "艰难地度过这场充满修罗场的晚宴",
                "next_node": "ep1_2_sonogram.dinner"
            }
        ]
    },

    "defend_divert": {
        "text": "'什么？！'朱迪和杰克同时惊呼，瞬间把所有的注意力都转移到了正在喝水的罗斯身上。罗斯一口水喷了出来，绝望地看着你。\n你成功用罗斯献祭，换取了莫妮卡的平安。莫妮卡虽然觉得抱歉，但嘴角还是忍不住上扬。\n朱迪冲到罗斯面前：'罗斯！你怎么能让这种事发生？！我和你爸爸是怎么教育你的？！'",
        "speaker": "环境叙述",
        "effects": { "drama": 30, "relationships": { "monica": 10, "ross": -10 } },
        "choices": [
            {
                "text": "在盖勒家的一片混乱中开始这顿晚宴",
                "next_node": "ep1_2_sonogram.dinner"
            }
        ]
    },

    "defend_direct": {
        "text": "朱迪惊讶地看着你，仿佛看到了什么稀有动物。杰克则若有所思地点点头。\n莫妮卡的眼眶微微泛红，她没想到你会这么直接地站出来为她说话。\n朱迪沉默了一会儿，然后轻声说：'……你说得对。莫妮卡确实很优秀。我只是……有时候担心她。'\n这是你第一次看到盖勒太太露出柔软的一面。莫妮卡悄悄对你竖起大拇指。",
        "speaker": "环境叙述",
        "emotion": "love",
        "effects": { "relationships": { "monica": 25 } },
        "choices": [
            {
                "text": "在难得的温馨氛围中开始晚宴",
                "next_node": "ep1_2_sonogram.dinner"
            }
        ]
    },

    "defend_bestie": {
        "text": "你站起身来，用最真诚的语气说：'盖勒太太，我是{name}，莫妮卡最好的朋友。您的女儿是我在纽约遇到的最温暖、最慷慨的人。她每天早上六点起床给朋友做早餐，她记得每个人的生日，她甚至会为了一只流浪猫哭一整晚。'\n朱迪愣住了，眼眶慢慢泛红。杰克轻轻拍了拍妻子的手。\n'我不知道您对莫妮卡有什么期望，'你继续说，'但在我眼里，她已经是最棒的了。'\n\n沉默。然后朱迪做了一件所有人都没想到的事——她哭了。\n'对不起，莫妮卡。'朱迪哽咽着说，'我只是……太担心你了。'\n莫妮卡冲过去抱住了妈妈，罗斯和杰克也加入了拥抱。整个客厅充满了眼泪和笑声。",
        "speaker": "环境叙述",
        "emotion": "love",
        "effects": { "relationships": { "monica": 35 }, "drama": -10 },
        "choices": [
            {
                "text": "在温馨的氛围中开始晚宴",
                "next_node": "ep1_2_sonogram.dinner"
            }
        ]
    },

    "dinner": {
        "text": "晚宴开始了。莫妮卡的千层面果然是人间美味——浓郁的芝士、软烂的肉酱、恰到好处的番茄。所有人都暂时忘记了刚才的混乱。\n罗斯鼓起勇气宣布了卡罗尔怀孕的消息。杰克和朱迪的反应……比想象中更复杂。\n'所以我要当祖母了？'朱迪的声音颤抖着，'我的儿子，和一个……和一个……'\n'女人。'罗斯替她说完。\n餐桌上陷入了漫长的沉默。",
        "speaker": "环境叙述",
        "background": "assets/bg_monica_room.svg",
        "avatar": "assets/ross.svg",
        "effects": { "drama": 15 },
        "choices": [
            {
                "text": "打破沉默：'盖勒太太，不管怎样，您要当祖母了。这难道不是一件值得高兴的事吗？'",
                "next_node": "ep1_2_sonogram.hospital"
            },
            {
                "text": "默默吃饭，假装什么都没听到",
                "next_node": "ep1_2_sonogram.hospital"
            }
        ]
    },

    "hospital": {
        "text": "几天后，罗斯从医院回来了。\n他手里拿着一盘录像带，脸上的表情复杂得像是刚看完一部悲剧喜剧。他把录像带塞进播放器，大家围聚在电视机前。\n屏幕上有一团模糊不清的黑白影像，像花生米一样在跳动。\n'看，那是它的心脏。'罗斯的声音变得无比轻柔，'它只有这么小，但心脏跳得那么快。'\n瑞秋在旁边小声说：'好可爱……' 莫妮卡已经哭了。钱德勒假装不在意地揉了揉眼睛。乔伊认真地问：'所以它现在能听到我们说话吗？'",
        "speaker": "环境叙述",
        "background": "assets/bg_central.svg",
        "avatar": "assets/ross.svg",
        "effects": { "relationships": { "ross": 10, "rachel": 5, "monica": 5 } },
        "choices": [
            {
                "text": "看着屏幕上那个小小的生命，感到一种奇异的感动",
                "next_node": "ep1_2_sonogram.epilogue"
            },
            {
                "text": "开玩笑：'罗斯，恭喜你。不过我有一个严肃的问题——你要给孩子讲恐龙的故事吗？'",
                "next_node": "ep1_2_sonogram.epilogue"
            }
        ]
    },

    "epilogue": {
        "text": "看着屏幕上那个小小的生命，所有人都安静了下来。\n瑞秋在千层面里找到了戒指并还给了巴瑞；莫妮卡熬过了父母的挑剔；而罗斯，正在学习接受一个他从未预料过的未来。\n菲比轻轻地说：'那个孩子很幸运。因为它有一群爱它的叔叔阿姨——还有一个奇怪的第七人。'\n她看了你一眼，你笑了笑。\n窗外，纽约的夜空依然灯火通明。某个地方，一个新的生命正在成长，而你，正在见证这一切。\n\n【第1-2集 · 千层面与B超风波 · 完】",
        "speaker": "环境叙述",
        "background": "assets/bg_central.svg",
        "avatar": "assets/ross.svg",
        "effects": { "relationships": { "ross": 5, "phoebe": 5 } },
        "choices": [
            {
                "text": "翻开下一页——咖啡馆里，菲比挥舞着一张支票走了进来……",
                "next_node": "ep1_3_thumb.start"
            }
        ]
    }
};
