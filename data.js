// data.js — 剧本数据内嵌版 (自动生成)
// 当 fetch() 不可用时（file:// 协议），此文件作为回退数据源

const EMBEDDED_STORY_DATA = {
    "ep1_0_prelude": {
        "start": {
            "text": "欢迎来到纽约。你——{name}——正拖着最后一个大纸箱在格林威治村四楼的走廊苟延残喘。\n左边（4号门）传出莫妮卡尖锐的吼声和疯狂的吸尘器轰鸣；右边（3号门）是桌上足球的猛烈撞击声。\n就在你掏钥匙时，纸箱底座光荣罢工，你的零食、内裤和杂物瞬间铺满了一地……",
            "speaker": "环境叙述",
            "background": "assets/bg_hallway.svg",
            "avatar": "assets/player.png",
            "choices": [
                {
                    "text": "破罐子破摔地大吼：'该死！走廊里就没人能搭把手吗？！'",
                    "next_node": "ep1_0_prelude.route_shout"
                },
                {
                    "text": "叹口气蹲下收拾，顺手把4号门垫上的饼干渣按颜色分拣了一下。",
                    "next_node": "ep1_0_prelude.route_clean"
                },
                {
                    "text": "狂敲3号门：'外卖！你们的豪华双拼披萨到了！'",
                    "next_node": "ep1_0_prelude.route_pizza"
                }
            ]
        },
        "route_shout": {
            "text": "3号门开了。钱德勒靠在门框上：'哦，太好了，我还以为走廊里缺个活体警报器呢。Could you BE any louder?'\n乔伊从他腋下钻出脑袋，眼睛直勾勾盯着地上的垃圾：'Hey, how you doin'? 那个没拆封的多力多滋你还吃吗？'",
            "speaker": "钱德勒 & 乔伊",
            "avatar": "assets/chandler.svg",
            "effects": {
                "relationships": {
                    "chandler": -2,
                    "joey": 5
                },
                "drama": 5
            },
            "choices": [
                {
                    "text": "把薯片扔给乔伊：'归你了，代价是帮我把箱子弄进去。'",
                    "next_node": "ep1_0_prelude.joey_helper"
                },
                {
                    "text": "对钱德勒翻白眼：'总比住在里面当个没感情的冷笑话发射器强。'",
                    "next_node": "ep1_0_prelude.chandler_respect"
                }
            ]
        },
        "route_clean": {
            "text": "4号门猛地拉开。莫妮卡死死盯着你的手：'天哪……你不仅在收拾，你还顺着门垫的流苏理顺了它们？！快进来！我刚烤了曲奇！别管你的破箱子了，带上你那完美的强迫症灵魂给我进来！'",
            "speaker": "莫妮卡",
            "avatar": "assets/monica.svg",
            "emotion": "happy",
            "background": "assets/bg_hallway.svg",
            "effects": {
                "relationships": {
                    "monica": 15
                }
            },
            "choices": [
                {
                    "text": "被吓了一跳但为了曲奇：'呃……好吧，谢谢。'",
                    "next_node": "ep1_0_prelude.meet_ross"
                }
            ]
        },
        "route_pizza": {
            "text": "'披萨？！'乔伊满脸放光地冲出来，看到一地狼藉后瞬间垮起脸。钱德勒在后面大笑：'经典的披萨诈骗案。恭喜你乔伊，你连一滴番茄酱都没骗到。'",
            "speaker": "乔伊 & 钱德勒",
            "avatar": "assets/joey.svg",
            "background": "assets/bg_hallway.svg",
            "effects": {
                "relationships": {
                    "joey": -2,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "掏出5美金：'算我欠你们的，帮个忙，等下请你们吃真披萨。'",
                    "next_node": "ep1_0_prelude.buy_pizza",
                    "condition": {
                        "cash_min": 5
                    }
                },
                {
                    "text": "耸耸肩：'披萨没有，但一包多力多滋换个劳动力干不干？'",
                    "next_node": "ep1_0_prelude.joey_helper"
                }
            ]
        },
        "joey_helper": {
            "text": "乔伊单手拎起你的箱子。钱德勒耸耸肩：'看来一包碳水就能雇到纽约最棒的失业演员。对了，莫妮卡说她哥哥今天离婚，等会我们要去咖啡馆看他崩溃，你要来看热闹吗？'",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "effects": {
                "relationships": {
                    "joey": 8,
                    "chandler": 3
                }
            },
            "choices": [
                {
                    "text": "'免费的家庭抓马？算我一个。'",
                    "next_node": "ep1_0_prelude.meet_ross"
                }
            ]
        },
        "chandler_respect": {
            "text": "钱德勒愣了一下，拍了拍乔伊：'看，新邻居会说人话！我喜欢这家伙。'\n乔伊还在嚼薯片：'我更喜欢这包薯片。'\n钱德勒指了指对面：'说真的，莫妮卡那个倒霉哥哥今天刚离婚，我们要去咖啡馆嘲笑……不，安慰他。一起来吧。'",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "effects": {
                "relationships": {
                    "chandler": 10,
                    "joey": 2
                }
            },
            "choices": [
                {
                    "text": "'走吧，我正需要点乐子。'",
                    "next_node": "ep1_0_prelude.meet_ross"
                }
            ]
        },
        "buy_pizza": {
            "text": "乔伊以迅雷不及掩耳之势抽走美钞：'成交！兄弟，你的事就是我的事！'\n钱德勒无语地摇头：'为了庆祝你破财，等会儿跟我们去咖啡馆吧，莫妮卡的哥哥刚被老婆甩了，我们需要多一个人分担他的哀嚎。'",
            "speaker": "乔伊",
            "avatar": "assets/joey.svg",
            "emotion": "happy",
            "effects": {
                "cash": -5,
                "relationships": {
                    "joey": 12,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "'听起来很惨，带路吧。'",
                    "next_node": "ep1_0_prelude.meet_ross"
                }
            ]
        },
        "meet_ross": {
            "text": "莫妮卡客厅的沙发上瘫着一个满脸写着'我很惨'的男人。\n'Hi...' 罗斯发出一声极度拖沓、充满鼻音的叹息，'卡罗尔今天把她的东西都搬走了。她甚至拿走了一半的制冰格。谁会需要半个制冰格？！'",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "emotion": "sad",
            "background": "assets/bg_hallway.svg",
            "choices": [
                {
                    "text": "假装同情：'太惨了，你要是不嫌弃，我家有个旧冰格可以借你。'",
                    "next_node": "ep1_0_prelude.ross_comfort_a"
                },
                {
                    "text": "刻薄吐槽：'往好处想，现在制冰格的产权完全明晰了。'",
                    "next_node": "ep1_0_prelude.ross_comfort_b"
                },
                {
                    "text": "递给他一杯水，做一个安静的吃瓜群众。",
                    "next_node": "ep1_0_prelude.ross_comfort_c"
                }
            ]
        },
        "ross_comfort_a": {
            "text": "罗斯幽怨地看了你一眼：'谢谢你，新来的。但我心里的洞是制冰格填不满的。'\n莫妮卡把抹布一摔：'够了罗斯！你在这儿哀嚎已经弄脏了我的空气，我们去 Central Perk！'",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "emotion": "sad",
            "effects": {
                "relationships": {
                    "ross": 5,
                    "monica": 5
                }
            },
            "choices": [
                {
                    "text": "跟着这群疯子下楼",
                    "next_node": "ep1_0_prelude.meet_phoebe"
                }
            ]
        },
        "ross_comfort_b": {
            "text": "钱德勒爆发出一阵狂笑：'哈哈！新邻居加一分！'\n罗斯翻了个大大的白眼，气急败坏：'这不好笑！那是我心爱的制冰格！'\n莫妮卡拍手：'行了，所有人，咖啡馆集合，免得罗斯在这里发霉。'",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "relationships": {
                    "chandler": 10,
                    "ross": -2
                },
                "drama": 8,
                "flags": { "ross_fossil_mocked": true }
            },
            "choices": [
                {
                    "text": "跟着大家出门",
                    "next_node": "ep1_0_prelude.meet_phoebe"
                }
            ]
        },
        "ross_comfort_c": {
            "text": "罗斯接过水，可怜巴巴地喝了一口：'卡罗尔说她爱上了别人……一个女人。我甚至都没法跟那个男的打一架！'\n乔伊认真地点头：'如果你想打架，我可以教你几招，但我不打女人。'",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "emotion": "sad",
            "effects": {
                "relationships": {
                    "ross": 8
                },
                "drama": 5
            },
            "choices": [
                {
                    "text": "拍拍罗斯的肩膀：'走吧，去喝杯咖啡。'",
                    "next_node": "ep1_0_prelude.meet_phoebe"
                }
            ]
        },
        "meet_phoebe": {
            "text": "刚走到楼梯口，一个神神叨叨的女孩蹦了上来。\n'嗨！我感觉到了一股极度混乱的能量场！'菲比指着你，'你是新搬来的对不对？我是菲比！宇宙告诉我今天会遇到一个跟箱子搏斗的人！'\n她不由分说地在你手腕上系了一根脏兮兮的彩色毛线。",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "background": "assets/bg_hallway.svg",
            "effects": {
                "relationships": {
                    "phoebe": 12
                }
            },
            "choices": [
                {
                    "text": "警惕地看着毛线：'这东西……洗过吗？'",
                    "next_node": "ep1_0_prelude.phoebe_touch"
                },
                {
                    "text": "配合她的演出：'没错，我的灵体刚跟瓦楞纸箱打了一架。'",
                    "next_node": "ep1_0_prelude.phoebe_vibe"
                }
            ]
        },
        "phoebe_touch": {
            "text": "菲比理直气壮：'当然没有，洗了就破坏它的原生磁场了！'\n莫妮卡在旁边倒抽了一口凉气，显然对'没洗过'三个字产生了生理不适。\n菲比对你眨眨眼：'走吧，我们去咖啡馆，那里的沙发有吸取负能量的特殊功效。'",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "phoebe": 5,
                    "monica": 5
                }
            },
            "choices": [
                {
                    "text": "和大家一起前往 Central Perk",
                    "next_node": "ep1_0_prelude.first_coffee"
                }
            ]
        },
        "phoebe_vibe": {
            "text": "菲比兴奋地倒吸一口气：'我就知道！你身上有一种特别像陈年海带的光环！'\n罗斯幽幽地飘过来：'海带又怎样……最后都会被冲上沙滩风干……就像我的婚姻。'\n菲比拍了拍罗斯的头：'乖，一会儿给你买个大松饼。'",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "phoebe": 15,
                    "ross": 2
                }
            },
            "choices": [
                {
                    "text": "和大家一起前往 Central Perk",
                    "next_node": "ep1_0_prelude.first_coffee"
                }
            ]
        },
        "first_coffee": {
            "text": "Central Perk 咖啡馆。那张标志性的橙色大沙发上挤满了这群怪人。\n莫妮卡在强迫症发作擦桌子，钱德勒在抱怨座位太硬，乔伊在直勾勾地盯着隔壁桌女生的腿。\n罗斯坐在最边上，手里捏着咖啡杯像捏着仇人：'我不想单身……我只想再次结婚。'",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "background": "assets/bg_central.svg",
            "choices": [
                {
                    "text": "嘲笑罗斯：'别乱许愿，万一现在天上掉个新娘下来砸死你呢？'",
                    "next_node": "ep1_0_prelude.first_night"
                },
                {
                    "text": "加入乔伊：'隔壁桌那个穿红裙子的确实不错。'",
                    "next_node": "ep1_0_prelude.first_night"
                }
            ]
        },
        "first_night": {
            "text": "你在沙发上找了个舒服的角落。\n你刚搬来纽约不到两个小时，就认识了一个强迫症厨师、一个毒舌男、一个饿死鬼演员、一个神婆，还有一个怨妇般的古生物学家。\n这就是你的新生活。乱七八糟，但似乎还挺有乐子的。\n\n【第0集：你好，新邻居 · 完】",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "relationships": {
                    "monica": 2,
                    "chandler": 2,
                    "joey": 2,
                    "phoebe": 2,
                    "ross": 2
                }
            },
            "choices": []
        }
    },
    "ep1_1_pilot": {
        "start": {
            "text": "Central Perk 咖啡馆。钱德勒正手舞足蹈地描述他的梦：'……然后我低头一看，发现我两腿之间，有一部电话！'\n众人无语。乔伊认真发问：'那你接了吗？'\n只有罗斯依然盯着咖啡杯碎碎念：'我不想单身……我只想再次结婚。'",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/player.png",
            "choices": [
                {
                    "text": "吐槽罗斯：'你这嘴是开了光吗？再许愿小心上帝真扔个女的下来。'",
                    "next_node": "ep1_1_pilot.prophecy"
                }
            ]
        },
        "prophecy": {
            "text": "钱德勒刚想接茬，话音未落——\n'砰！'咖啡馆的大门被粗暴地撞开！",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "choices": [
                {
                    "text": "猛地回头看向大门口",
                    "next_node": "ep1_1_pilot.rachel_appears"
                }
            ]
        },
        "rachel_appears": {
            "text": "一个穿着夸张大裙摆婚纱、浑身湿透的漂亮女孩跌跌撞撞冲了进来。她看起来像个刚从巨型蛋糕上逃亡的糖人，慌乱地四处张望。\n咖啡馆里瞬间安静了。\n莫妮卡大跌眼镜地站起来：'……瑞秋？！'",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/rachel.svg",
            "emotion": "shocked",
            "effects": {
                "drama": 30
            },
            "choices": [
                {
                    "text": "看热闹不嫌事大：'莫妮卡，你的朋友出场方式都这么费婚纱吗？'",
                    "next_node": "ep1_1_pilot.rachel_explain"
                }
            ]
        },
        "rachel_explain": {
            "text": "瑞秋喘着粗气：'我当时在看那个装肉汁的纯银底托……我突然发现，我对那个底托都比对巴里有感觉！然后我就跑了！'\n钱德勒小声嘀咕：'懂了，下次我也跟一个肉汁底托求婚。'\n乔伊则盯着瑞秋猛看：'所以，你现在单身？'",
            "speaker": "瑞秋",
            "avatar": "assets/rachel.svg",
            "emotion": "sad",
            "background": "assets/bg_central.svg",
            "effects": {
                "drama": 15,
                "relationships": {
                    "rachel": 5,
                    "joey": 2
                }
            },
            "choices": [
                {
                    "text": "务实发问：'落跑新娘，那你今晚睡天桥还是睡长椅？'",
                    "next_node": "ep1_1_pilot.rachel_practical"
                }
            ]
        },
        "rachel_practical": {
            "text": "瑞秋呆住了，嘴唇开始发抖：'我……我不知道。我爸刚刚停掉了我所有的信用卡。我连怎么煮咖啡都不会！'\n莫妮卡绝望地揉了揉眉心：'老天，你先住我那儿吧。'\n乔伊热心地凑过去：'别担心，我可以教你怎么生活！而且我很擅长……你知道的。'",
            "speaker": "环境叙述",
            "avatar": "assets/rachel.svg",
            "effects": {
                "relationships": {
                    "rachel": 5,
                    "monica": 5,
                    "joey": -2
                },
                "drama": 5
            },
            "choices": [
                {
                    "text": "看戏完毕，直接跳到当晚的公寓里",
                    "next_node": "ep1_1_pilot.rachel_phone_call"
                }
            ]
        },
        "rachel_phone_call": {
            "text": "当晚，莫妮卡公寓。\n瑞秋正对着电话咆哮：'爸爸！我不要嫁给他！如果所有人都在说我是一只鞋，但万一我想当个包呢？！'\n挂掉电话后，瑞秋盯着钱包里一排金光闪闪的信用卡发呆。莫妮卡拿出一把巨大的剪刀，面无表情：'瑞秋，剪断它们。'",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/rachel.svg",
            "emotion": "sad",
            "choices": [
                {
                    "text": "带头在桌子上打节拍起哄：'剪！剪！剪！'",
                    "next_node": "ep1_1_pilot.cut_cheer"
                },
                {
                    "text": "冷嘲热讽：'留着吧，不然明天你只能靠吃莫妮卡掉在地毯上的面包屑充饥了。'",
                    "next_node": "ep1_1_pilot.cut_sarcasm"
                }
            ]
        },
        "cut_cheer": {
            "text": "你一带头，乔伊和钱德勒立刻加入战局，疯狂拍桌子：'Cut! Cut! Cut!'\n在这种群魔乱舞的洗脑氛围下，瑞秋大喊一声闭上眼，'咔嚓'剪断了第一张运通黑卡！漫天的塑料碎片四溅！莫妮卡兴奋地挥拳！",
            "speaker": "环境叙述",
            "avatar": "assets/monica.svg",
            "emotion": "happy",
            "background": "assets/bg_monica_room.svg",
            "effects": {
                "drama": 20,
                "relationships": {
                    "monica": 10,
                    "joey": 8,
                    "chandler": 8
                },
                "flags": { "helped_rachel_move": true }
            },
            "choices": [
                {
                    "text": "见证历史时刻",
                    "next_node": "ep1_1_pilot.welcome_to_real_world"
                },
                {
                    "text": "🔄 [二周目] 用你对瑞秋的了解安抚她：'放心，你比你想象的坚强得多。'",
                    "next_node": "ep1_1_pilot.welcome_to_real_world",
                    "condition": { "new_game_plus": true }
                }
            ]
        },
        "cut_sarcasm": {
            "text": "瑞秋气呼呼地瞪着你，反而被激起了大小姐的逆反心理：'我偏不！我才不吃面包屑！' 咔嚓一声，她自己动手把卡剪成了两半！\n钱德勒满意地点头：'激将法，用得不错。你很有当反派的潜质。'",
            "speaker": "环境叙述",
            "avatar": "assets/chandler.svg",
            "background": "assets/bg_monica_room.svg",
            "effects": {
                "drama": 15,
                "relationships": {
                    "chandler": 10,
                    "rachel": 5
                },
                "flags": { "mocked_rachel_cards": true }
            },
            "choices": [
                {
                    "text": "见证历史时刻",
                    "next_node": "ep1_1_pilot.welcome_to_real_world"
                }
            ]
        },
        "welcome_to_real_world": {
            "text": "看着满桌子的塑料残骸，瑞秋像个泄气的皮球瘫在沙发上：'完了，我现在彻底是个穷光蛋了。'\n莫妮卡走过去搂住她，说出了那句全剧最狠也最暖的台词：\n\n'欢迎来到现实世界！它糟糕得要命……但你会爱上它的。'\n\n你喝了一口手里的啤酒，看着这群神经病，知道接下来的日子绝不会无聊了。\n\n【第1-1集 · 完】",
            "speaker": "莫妮卡",
            "avatar": "assets/monica.svg",
            "emotion": "happy",
            "background": "assets/bg_monica_room.svg",
            "effects": {
                "relationships": {
                    "rachel": 5,
                    "monica": 5
                }
            },
            "choices": []
        }
    },
    "ep1_2_sonogram": {
        "start": {
            "text": "莫妮卡的公寓（4号门）里正上演着堪比凶案现场的混乱。\n瑞秋正跪在地毯上，绝望地像只寻回犬一样乱刨：'我的天哪！那是巴瑞奶奶的订婚戒指！他要是知道我弄丢了，绝对会用牙医钻头把我给超度的！'\n莫妮卡则在一旁对着刚出炉的千层面神经质地深呼吸：'你确定掉进肉酱里了？！我父母马上就要来吃晚饭了！如果我妈吃到你的戒指，她会嘲笑我的厨艺直到下个世纪！'",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/player.png",
            "choices": [
                {
                    "text": "化身人体粉碎机：'别慌，千层面交给我，我用胃酸帮你们把戒指萃取出来。'",
                    "next_node": "ep1_2_sonogram.eat_lasagna"
                },
                {
                    "text": "理智分析：'瑞秋，你最后一次戴着它是什么时候？揉面团还是偷吃芝士的时候？'",
                    "next_node": "ep1_2_sonogram.find_ring"
                },
                {
                    "text": "直击灵魂：'为什么不直接告诉巴瑞戒指丢了？反正你连婚都逃了。'",
                    "next_node": "ep1_2_sonogram.tell_barry"
                }
            ]
        },
        "eat_lasagna": {
            "text": "乔伊不知从哪冒了出来，紧紧握住你的手，仿佛找到了失散多年的兄弟：'{name}，我就知道我们是一路人！加我一个，我连肉带戒指一起吞！'\n莫妮卡用足以杀人的眼神瞪着你们：'谁敢碰我的千层面，我就让他变成明天的千层面肉馅！'",
            "speaker": "乔伊 & 莫妮卡",
            "avatar": "assets/joey.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "joey": 15,
                    "monica": -5
                },
                "drama": 10
            },
            "choices": [
                {
                    "text": "为了保命乖乖退后，这时门突然开了",
                    "next_node": "ep1_2_sonogram.ross_bomb"
                }
            ]
        },
        "find_ring": {
            "text": "瑞秋崩溃地揪住头发：'我不知道！我只记得我当时在想，如果把这枚戒指当了，我是不是就能在纽约活下去了……然后它就不见了！它一定是对我的贫穷感到绝望，自己跑了！'\n钱德勒靠在沙发上吐槽：'按照现在的通胀率，那枚戒指顶多能让你交半年房租，外加一杯不加糖浆的拿铁。'",
            "speaker": "环境叙述",
            "avatar": "assets/rachel.svg",
            "effects": {
                "relationships": {
                    "rachel": 10,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "正准备继续翻找，门突然开了",
                    "next_node": "ep1_2_sonogram.ross_bomb"
                }
            ]
        },
        "tell_barry": {
            "text": "瑞秋瞪大眼睛看着你，仿佛你提出了什么反人类的建议：'告诉巴瑞？！你知道牙医对牙齿和贵重金属的执念有多深吗？！'\n莫妮卡在旁边绝望地补刀：'那可是他奶奶传下来的传家宝。瑞秋，你不仅逃了他的婚，你还谋杀了他的传家宝。'\n钱德勒举起手：'我有个提议——我们去黑市买个一模一样的假货。哦等等，瑞秋现在连买个假货的钱都没有。'",
            "speaker": "环境叙述",
            "avatar": "assets/rachel.svg",
            "effects": {
                "relationships": {
                    "rachel": 5
                },
                "drama": 5
            },
            "choices": [
                {
                    "text": "大家正乱作一团，门突然开了",
                    "next_node": "ep1_2_sonogram.ross_bomb"
                }
            ]
        },
        "ross_bomb": {
            "text": "就在这时，罗斯像一具失去灵魂的丧尸飘了进来。他脸色惨白，整个人散发着一种'恐龙刚在他面前灭绝'的绝望感。\n'卡罗尔……怀孕了。' 罗斯机械地吐出这几个字。\n全场瞬间死寂。这颗重磅炸弹直接把千层面危机给炸成了灰烬。瑞秋甚至忘了哭。",
            "speaker": "环境叙述",
            "avatar": "assets/ross.svg",
            "emotion": "shocked",
            "effects": {
                "drama": 20
            },
            "choices": [
                {
                    "text": "惊恐追问：'怀孕？！等等，孩子是你的，还是她那个新女友苏珊的？'",
                    "next_node": "ep1_2_sonogram.ross_panic_a"
                },
                {
                    "text": "硬核安慰：'往好处想罗斯，至少你证明了你的生物学功能还在正常运转！'",
                    "next_node": "ep1_2_sonogram.ross_panic_b"
                },
                {
                    "text": "默默递过去一杯水，给这个倒霉蛋一点喘息的时间。",
                    "next_node": "ep1_2_sonogram.ross_panic_c"
                },
                {
                    "text": "🔄 [二周目] 提前剧透：'罗斯，放心，一切都会好起来的。你会成为一个好父亲。'",
                    "next_node": "ep1_2_sonogram.geller_parents",
                    "condition": { "new_game_plus": true }
                }
            ]
        },
        "ross_panic_a": {
            "text": "罗斯极其幽怨地瞪了你一眼，声音都在发抖：'从生物学角度来说，显然是我的！但这不意味着我现在有心情庆祝！我要怎么面对一个一半像我、一半可能像苏珊的婴儿？！'\n钱德勒拍了拍手：'哇哦，医学界的奇迹。'\n罗斯深吸一口气，快要哭出来了：'最讽刺的是，卡罗尔和苏珊看起来比我还要兴奋！她们甚至已经开始讨论婴儿房要刷什么颜色了！我感觉我只是个捐精的！'",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "effects": {
                "relationships": {
                    "ross": -5,
                    "chandler": 10
                }
            },
            "choices": [
                {
                    "text": "听罗斯继续倒苦水，直到莫妮卡的父母敲门",
                    "next_node": "ep1_2_sonogram.geller_parents"
                }
            ]
        },
        "ross_panic_b": {
            "text": "罗斯痛苦地捂住脸，顺着门框滑到了地上：'我不知道……我本来计划的是在一个完美的婚姻里迎接孩子，而不是和我的前妻以及她的同性伴侣组成一个奇怪的三人委员会，来投票表决给孩子买什么牌子的纸尿裤！'\n莫妮卡同情地看着哥哥，刚想安慰，罗斯接着说：'而且苏珊还想让孩子跟她姓！我连自己制冰格的抚养权都没争到！'",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "emotion": "sad",
            "effects": {
                "relationships": {
                    "ross": 15,
                    "monica": 5
                }
            },
            "choices": [
                {
                    "text": "陪他一起消化这个惨烈的消息，直到敲门声响起",
                    "next_node": "ep1_2_sonogram.geller_parents"
                }
            ]
        },
        "ross_panic_c": {
            "text": "罗斯接过水杯，手指微微发抖。沉默了很久，他抬起头，眼神空洞：'你知道最奇怪的是什么吗？当我听到这个消息的时候，我居然在想……孩子会不会有苏珊的下巴？'\n他顿了顿：'等等，从遗传学上来说，它不可能有苏珊的下巴对吧？对吧？！告诉我不可能！'\n菲比认真地掐指一算：'不好说，如果苏珊的能量场足够强，也许能改变基因序列呢。'\n罗斯：'……我现在需要的不是魔法，是一杯能让我昏迷的烈酒。'",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "effects": {
                "relationships": {
                    "ross": 15,
                    "phoebe": 5
                },
                "flags": { "comforted_ross_carol": true }
            },
            "choices": [
                {
                    "text": "在一片混乱中，门口传来了敲门声",
                    "next_node": "ep1_2_sonogram.geller_parents"
                }
            ]
        },
        "geller_parents": {
            "text": "'咚咚咚！'\n莫妮卡的父母，杰克和朱迪·盖勒走了进来。朱迪的目光像雷达一样扫过房间，立刻锁定了莫妮卡：'哦，莫妮卡，看看你的头发。还有这乱糟糟的靠枕。你就是用这种态度来迎接你的父母……和这盘看起来烤糊了的千层面的吗？'\n莫妮卡紧张得脖子都红了。作为第七人，你决定如何帮她解围？",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "choices": [
                {
                    "text": "张口就来：'盖勒太太，我是莫妮卡新聘请的私人管家，年薪十万美金，刚上岗还不熟练。'",
                    "next_node": "ep1_2_sonogram.defend_rich"
                },
                {
                    "text": "献祭罗斯：'盖勒太太，比起千层面，您听说了吗？罗斯要和他的女同性恋前妻生孩子了！'",
                    "next_node": "ep1_2_sonogram.defend_divert"
                },
                {
                    "text": "（好感度≥15可选项）强硬反击：'盖勒太太，莫妮卡是个出色的厨师，如果您不饿，我可以把千层面倒掉。'",
                    "next_node": "ep1_2_sonogram.defend_bestie",
                    "condition": {
                        "relationship_min": 15,
                        "character": "monica"
                    }
                }
            ]
        },
        "defend_rich": {
            "text": "朱迪愣住了，上下打量着你。杰克则眼睛一亮：'十万美金？！现在的服务业这么赚钱吗？年轻人，我有几只稳赚不赔的股票推荐给你！'\n莫妮卡在父母背后向你投来无比感激的目光。虽然你扯了一个弥天大谎，但成功让朱迪闭上了挑剔的嘴。\n钱德勒小声对你说：'等会儿给我开张支票，管家大人。'",
            "speaker": "环境叙述",
            "effects": {
                "drama": 25,
                "relationships": {
                    "monica": 20,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "艰难地开启这场修罗场晚宴",
                    "next_node": "ep1_2_sonogram.dinner"
                }
            ]
        },
        "defend_divert": {
            "text": "'什么？！' 朱迪和杰克同时惊呼，瞬间把所有的火力转移到了正在喝水的罗斯身上。\n罗斯一口水喷了出来，用极其幽怨和难以置信的眼神死死盯着你。\n你成功用罗斯献祭，换取了莫妮卡的平安。莫妮卡虽然觉得很抱歉，但嘴角还是忍不住上扬了一个得救的弧度。\n朱迪冲到罗斯面前：'罗斯！你怎么能让这种事发生？！我和你爸爸是怎么教育你的？！'",
            "speaker": "环境叙述",
            "effects": {
                "drama": 30,
                "relationships": {
                    "monica": 15,
                    "ross": -15
                }
            },
            "choices": [
                {
                    "text": "在盖勒家的一片混乱中开始晚宴",
                    "next_node": "ep1_2_sonogram.dinner"
                }
            ]
        },
        "defend_bestie": {
            "text": "朱迪惊讶地看着你，仿佛看到了什么稀有动物。杰克则若有所思地摸了摸下巴。\n空气凝固了足足三秒。莫妮卡的眼眶泛红，她没想到你会这么直接地顶撞她妈。\n朱迪清了清嗓子，有点下不来台：'……现在的年轻人真是牙尖嘴利。不过……这千层面闻起来倒也勉强能入口。'\n对于朱迪来说，这已经是最高级别的让步了。莫妮卡悄悄在桌下对你竖起了大拇指。",
            "speaker": "环境叙述",
            "emotion": "love",
            "effects": {
                "relationships": {
                    "monica": 25
                },
                "drama": 15
            },
            "choices": [
                {
                    "text": "在一种诡异的平衡中开始晚宴",
                    "next_node": "ep1_2_sonogram.dinner"
                }
            ]
        },
        "dinner": {
            "text": "晚宴正式开始。莫妮卡的千层面果然是人间美味（而且幸运的是，没人吃到瑞秋的戒指）。\n罗斯鼓起勇气宣布了卡罗尔怀孕的消息。杰克和朱迪的反应极其精彩。\n'所以我们要当祖父母了？' 朱迪的声音都在发抖，'我的儿子，和一个……和一个……'\n'女人。' 罗斯木然地替她补完。\n杰克点点头，喝了口酒：'好吧。至少这样你不用担心婆媳关系了，因为她们根本没有婆婆。'\n餐桌上再次陷入了漫长的死寂。",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/ross.svg",
            "effects": {
                "drama": 15
            },
            "choices": [
                {
                    "text": "埋头狂吃，假装自己是个透明的干饭机器",
                    "next_node": "ep1_2_sonogram.hospital"
                }
            ]
        },
        "hospital": {
            "text": "几天后，罗斯从医院回来了。\n他手里拿着一盘B超录像带，脸上的表情像是刚看完一部自己是男配角的电影。他把录像带塞进播放器，大家围在电视机前。\n屏幕上有一团模糊不清的黑白影像在跳动。\n'看，那是它的心脏。' 罗斯指着屏幕上的一个小光点。\n瑞秋凑近了看：'好小啊……'\n钱德勒摸着下巴：'是啊，这么小的一个点，将来居然要花掉你二十五万美金的大学学费。'",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/ross.svg",
            "effects": {
                "relationships": {
                    "ross": 5,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "看着屏幕，跟着吐槽：'而且还要跟你争夺遥控器的控制权。'",
                    "next_node": "ep1_2_sonogram.epilogue"
                }
            ]
        },
        "epilogue": {
            "text": "听到你的吐槽，罗斯翻了个白眼，但嘴角却忍不住上扬了。\n'我还是不敢相信，我要当爸爸了。' 罗斯轻声说。\n瑞秋在千层面里找到了戒指并还给了巴瑞；莫妮卡熬过了父母的挑剔大考；而罗斯，正在学着接受他这乱七八糟的人生新篇章。\n菲比认真地盯着屏幕：'我感应到了，这个孩子将来一定很喜欢吃曲奇。'\n你坐在沙发角落，看着这群人围着一台破电视机看一团黑白像素。纽约的雨早就停了，生活还在继续。\n\n【第1-2集 · 千层面与B超风波 · 完】",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/player.png",
            "effects": {
                "relationships": {
                    "ross": 5,
                    "phoebe": 2
                }
            },
            "choices": []
        }
    },
    "ep1_3_thumb": {
        "start": {
            "text": "中央公园咖啡馆。你正端着咖啡，菲比突然像中了彩票一样冲进来，把一张支票拍在桌上。\n'你们绝对不敢相信！我把银行多给我的钱送给了一个流浪汉，他回赠了我一罐苏打水，结果……' 菲比兴奋地压低声音：'我打开一喝，里面居然泡着一根大拇指！'\n全场陷入了死一般的寂静，只有乔伊还在嚼着松饼。",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/phoebe.svg",
            "choices": [
                {
                    "text": "干呕一声：'菲比，告诉我你发现的时候还没咽下去！'",
                    "next_node": "ep1_3_thumb.thumb_gross"
                },
                {
                    "text": "两眼放光：'等等，食品安全事故？这简直是摇钱树！赔了多少钱？'",
                    "next_node": "ep1_3_thumb.thumb_money"
                },
                {
                    "text": "顺着她的脑回路：'所以……大拇指的主人还好吗？'",
                    "next_node": "ep1_3_thumb.thumb_kind"
                }
            ]
        },
        "thumb_gross": {
            "text": "菲比理直气壮地耸耸肩：'当然没有，但我确实尝出了一股诡异的陈年火腿味。不过好消息是，饮料公司为了封口，直接赔了我7000美金！'\n乔伊瞪大了眼睛，甚至放下了手里的松饼：'7000美金？！哪条街的超市能买到这种加肉的苏打水？我也要去买！'",
            "speaker": "环境叙述",
            "avatar": "assets/joey.svg",
            "effects": {
                "relationships": {
                    "phoebe": 5,
                    "joey": 5
                }
            },
            "choices": [
                {
                    "text": "看着这群疯子，大家决定转移阵地回莫妮卡家",
                    "next_node": "ep1_3_thumb.chandler_smoking"
                }
            ]
        },
        "thumb_money": {
            "text": "菲比骄傲地扬起下巴：'他们直接赔了我7000美金！'\n钱德勒靠在沙发上吐槽：'所以现在的市场行情是，一根大拇指值7000刀？那如果我在汉堡里吃出一整只脚，我是不是就能在曼哈顿买套海景房了？'\n莫妮卡皱眉：'钱德勒，闭嘴。'",
            "speaker": "环境叙述",
            "avatar": "assets/chandler.svg",
            "effects": {
                "relationships": {
                    "chandler": 10
                },
                "drama": 5
            },
            "choices": [
                {
                    "text": "在大家的吐槽声中，一起转移阵地回莫妮卡公寓",
                    "next_node": "ep1_3_thumb.chandler_smoking"
                }
            ]
        },
        "thumb_kind": {
            "text": "菲比愣了一下，随即感动地看着你：'哦，你是第一个关心大拇指主人的人！我觉得他一定是个不小心被机器切到手的倒霉蛋。但我用这根大拇指换来了7000美金的封口费！'\n钱德勒在旁边嘀咕：'这是一个关于资本主义和人体器官的温馨童话。'",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "effects": {
                "relationships": {
                    "phoebe": 15,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "和大家一起回莫妮卡公寓",
                    "next_node": "ep1_3_thumb.chandler_smoking"
                }
            ]
        },
        "chandler_smoking": {
            "text": "晚上，莫妮卡的公寓里烟雾缭绕。钱德勒的戒烟计划彻底破产，正堂而皇之地在客厅里吞云吐雾，面对众人的指责，他开始像条疯狗一样乱咬以转移注意力：\n'嘿，别用那种眼神看我！每个人都有缺点！乔伊你吃东西吧唧嘴！莫妮卡你笑起来像猪叫！罗斯你把每个词的音节都咬得死死的！{name}你——呃，你也有缺点，我只是暂时还没发现！'",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/chandler.svg",
            "emotion": "angry",
            "choices": [
                {
                    "text": "加入战场，煽风点火：'没错！而且罗斯喷的发胶多得能防弹！'",
                    "next_node": "ep1_3_thumb.join_flaws"
                },
                {
                    "text": "直接反击钱德勒：'我的缺点就是太纵容你在这里制造二手烟了。'",
                    "next_node": "ep1_3_thumb.stop_flaws"
                },
                {
                    "text": "举手投降：'别带我，我只是个无辜的围观群众。'",
                    "next_node": "ep1_3_thumb.peace_maker"
                }
            ]
        },
        "join_flaws": {
            "text": "钱德勒兴奋地用夹着烟的手指着你：'看到没！群众的眼睛是雪亮的！'\n罗斯摸了摸自己坚硬的头发，气得满脸通红；莫妮卡则发出了标志性的'猪叫笑声'以示抗议。公寓里的抓马指数瞬间爆表！\n乔伊在一旁委屈地停止了咀嚼：'我吧唧嘴是因为食物值得被大声赞美……'",
            "speaker": "环境叙述",
            "effects": {
                "drama": 20,
                "relationships": {
                    "chandler": 15,
                    "ross": -10,
                    "monica": -5
                }
            },
            "choices": [
                {
                    "text": "就在大家互相攻击时，罗斯突然想起了什么",
                    "next_node": "ep1_3_thumb.ross_dog"
                }
            ]
        },
        "stop_flaws": {
            "text": "莫妮卡感激地看着你：'听到了吗钱德勒？连新邻居都嫌弃你。掐掉它！'\n钱德勒深吸了一大口，恋恋不舍地把烟按死，幽怨地看着你：'叛徒。'\n乔伊松了口气：'太好了，现在没人注意我吧唧嘴了。' 所有人立刻转头死死盯着他。乔伊：'……我闭嘴。'",
            "speaker": "环境叙述",
            "effects": {
                "relationships": {
                    "monica": 10,
                    "chandler": -5
                }
            },
            "choices": [
                {
                    "text": "就在气氛稍微缓和时，罗斯突然崩溃了",
                    "next_node": "ep1_3_thumb.ross_dog"
                }
            ]
        },
        "peace_maker": {
            "text": "钱德勒翻了个白眼：'在这个房间里，没有人是无辜的。'\n莫妮卡抢过钱德勒的烟掐断：'好了，互相伤害到此为止。'\n紧张的气氛稍微消散了一些。罗斯似乎松了一口气。乔伊则认真地说：'其实我觉得吧唧嘴是一种失传的进食艺术……'\n所有人齐声大喊：'闭嘴乔伊！'",
            "speaker": "环境叙述",
            "effects": {
                "relationships": {
                    "chandler": 5,
                    "monica": 5,
                    "joey": -2
                },
                "drama": -5
            },
            "choices": [
                {
                    "text": "在短暂的和谐中，罗斯突然想起了什么",
                    "next_node": "ep1_3_thumb.ross_dog"
                }
            ]
        },
        "ross_dog": {
            "text": "罗斯突然捂住额头，眼神中充满了三观崩塌的震惊：'我刚和我妈通了电话……奇奇死了！'\n所有人一脸茫然。罗斯崩溃大喊：'我童年的爱犬！我妈刚告诉我，它根本没有被送去什么能自由奔跑的米尔福德农场！那是骗局！它早就死了！'",
            "speaker": "环境叙述",
            "avatar": "assets/ross.svg",
            "emotion": "sad",
            "choices": [
                {
                    "text": "同情但无语：'罗斯，你都快三十岁了，难道你真以为一只狗能活二十几年？'",
                    "next_node": "ep1_3_thumb.comfort_ross"
                },
                {
                    "text": "地狱笑话出击：'往好处想，也许米尔福德农场根本不是养老院，而是个狗肉加工厂呢？'",
                    "next_node": "ep1_3_thumb.joke_ross"
                },
                {
                    "text": "一本正经地胡说八道：'也许奇奇在那边学会了开拖拉机，然后死于一场悲惨的农业事故。'",
                    "next_node": "ep1_3_thumb.share_ross"
                }
            ]
        },
        "comfort_ross": {
            "text": "罗斯吸了吸鼻子，显得有些可怜：'我只是以为它骨骼清奇……好吧，你们说得对，我是个白痴。'\n莫妮卡走过去拍了拍哥哥：'别难过，至少在你的记忆里，它一直在大草原上追兔子。'\n钱德勒：'是啊，直到它被现实的卡车狠狠碾过。'",
            "speaker": "罗斯",
            "emotion": "sad",
            "effects": {
                "relationships": {
                    "ross": 5,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "几天后，莫妮卡的感情生活迎来了大转折",
                    "next_node": "ep1_3_thumb.alan_breakup"
                }
            ]
        },
        "joke_ross": {
            "text": "钱德勒笑得差点从沙发上滚下来。罗斯极度幽怨地瞪了你一眼：'我真不敢相信你竟然拿一只有哮喘的死狗开玩笑，{name}！你是个没有心的怪物！'\n虽然罗斯受伤了，但你成功在钱德勒心里确立了'地狱笑话大师'的地位。\n菲比认真地说：'我觉得奇奇现在一定在宇宙的某个角落，变成了一颗没有哮喘的星星。'",
            "speaker": "环境叙述",
            "emotion": "angry",
            "effects": {
                "drama": 15,
                "relationships": {
                    "chandler": 15,
                    "ross": -15,
                    "phoebe": 5
                }
            },
            "choices": [
                {
                    "text": "几天后，莫妮卡的感情生活迎来了大转折",
                    "next_node": "ep1_3_thumb.alan_breakup"
                }
            ]
        },
        "share_ross": {
            "text": "乔伊竟然深信不疑地倒抽一口凉气：'天哪！农场真是个危险的地方！'\n罗斯无语地看着你们俩：'奇奇是一只连台阶都爬不明白的狗！它怎么可能开拖拉机！'\n你耸耸肩：'你看，只要找到一个更荒谬的逻辑，你就不会为农场的谎言伤心了。'\n罗斯愣了一下，叹了口气：'……谢谢，虽然这招很烂，但我确实没那么想哭了。'",
            "speaker": "环境叙述",
            "effects": {
                "relationships": {
                    "ross": 10,
                    "joey": 10
                }
            },
            "choices": [
                {
                    "text": "几天后，莫妮卡的感情生活迎来了大转折",
                    "next_node": "ep1_3_thumb.alan_breakup"
                }
            ]
        },
        "alan_breakup": {
            "text": "几天后的中央公园。莫妮卡深吸一口气，宣布：'我还是决定和阿兰分手了。'\n话音刚落，其余五个人竟然爆发出极其惨烈的哀嚎，仿佛天塌了一样！\n乔伊捂住脸：'不！阿兰！他答应教我怎么用舌头舔到鼻尖的！'\n钱德勒瘫在沙发上：'我的人生从此失去了意义。阿兰是唯一一个懂我笑话的人。'\n莫妮卡翻了个白眼：'你们能别表现得像你们失恋了吗？另外，阿兰如释重负，因为他觉得你们几个简直像个甩不掉的连体邪教。'",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/monica.svg",
            "choices": [
                {
                    "text": "无情拆穿：'阿兰说得对，你们六个现在的样子真的很像一个急需心理干预的邪教组织。'",
                    "next_node": "ep1_3_thumb.epilogue"
                },
                {
                    "text": "跟着凑热闹：'什么？阿兰走了？我连他的面都没见着！我也失恋了！'",
                    "next_node": "ep1_3_thumb.comfort_monica"
                }
            ]
        },
        "comfort_monica": {
            "text": "钱德勒立刻指着你：'看！连{name}都感受到了阿兰的魅力！阿兰是个神！'\n莫妮卡无奈地揉了揉眉心：'老天，你们真的是没救了。你知道最可悲的是什么吗？我分手的原因不仅是没感觉，更因为……我甚至吃我朋友们的醋！'\n她看着这群神经病，叹了口气：'我一定是疯了才一直和你们混在一起。'",
            "speaker": "莫妮卡",
            "avatar": "assets/monica.svg",
            "background": "assets/bg_central.svg",
            "effects": {
                "relationships": {
                    "chandler": 5,
                    "monica": 5
                }
            },
            "choices": [
                {
                    "text": "在咖啡馆的吐槽声中，看着这群人",
                    "next_node": "ep1_3_thumb.epilogue"
                }
            ]
        },
        "epilogue": {
            "text": "大家互相看了看彼此。\n罗斯手里拿着咖啡杯，乔伊正偷吃钱德勒的松饼，菲比在摆弄她的吉他，而瑞秋正靠在莫妮卡的肩膀上。\n'也许我们是有点太缠人了。' 莫妮卡笑着耸了耸肩，'但谁在乎呢？'\n钱德勒看着你：'嘿，第七人。欢迎加入这个极度需要心理干预的邪教。一旦进来，可就出不去了。'\n你坐在他们中间，喝了一口手里的咖啡。虽然这群人全是奇葩，但这杯咖啡确实挺香的。\n\n【第1-3集 · 大拇指与完美男友 · 完】",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/player.png",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "monica": 2,
                    "rachel": 2,
                    "joey": 2,
                    "phoebe": 2,
                    "chandler": 2,
                    "ross": 2
                }
            },
            "choices": []
        }
    },
    "ep1_4_stephanopoulos": {
        "start": {
            "text": "十月初的傍晚，Central Perk 咖啡馆。\n瑞秋正紧紧攥着一个信封，像拿着彩票一样激动：'我的第一张工资支票！我人生中第一次靠自己赚的钱！你们觉得有多少？'\n而在沙发另一端，罗斯正像一滩烂泥一样瘫着：'卡罗尔今天把我的恐龙模型也搬走了……她为什么要拿走一只能喷水的双冠龙？'\n乔伊凑到你耳边：'我们今晚得想办法把罗斯拖出去。游骑兵队的冰球比赛，我有三张票——确切地说，我刚从钱德勒的硬币罐里'借'了点钱买的。'",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/player.png",
            "choices": [
                {
                    "text": "先去围观瑞秋的工资单",
                    "next_node": "ep1_4_stephanopoulos.rachel_check"
                },
                {
                    "text": "先去嘲笑角落里的罗斯",
                    "next_node": "ep1_4_stephanopoulos.ross_comfort"
                }
            ]
        },
        "rachel_check": {
            "text": "瑞秋满怀期待地撕开信封，脸上的笑容瞬间凝固，甚至开始微微抽搐。\n'……$73？'她的声音尖锐得差点震碎咖啡杯，'七十三美金？！那个叫 FICA 的混蛋到底是谁，他凭什么从我的支票里抢钱？！'\n莫妮卡无奈地扶额：'欢迎来到税务世界，瑞秋。'\n钱德勒靠过来：'往好处想，如果你每天不吃不喝，攒个十年就能买得起你脚上那双靴子了。'",
            "speaker": "瑞秋",
            "avatar": "assets/rachel.svg",
            "emotion": "angry",
            "effects": {
                "drama": 8,
                "relationships": {
                    "rachel": 5,
                    "chandler": 3
                }
            },
            "choices": [
                {
                    "text": "无情补刀：'这点钱大概只够在曼哈顿买个带拉链的纸箱。'",
                    "next_node": "ep1_4_stephanopoulos.rachel_comfort"
                },
                {
                    "text": "看热闹不嫌事大：'所以你要去街头打劫那个叫 FICA 的人吗？算我一个。'",
                    "next_node": "ep1_4_stephanopoulos.rachel_share"
                },
                {
                    "text": "花4刀请她喝咖啡，体验一把当大款的快感",
                    "next_node": "ep1_4_stephanopoulos.rachel_coffee",
                    "condition": {
                        "cash_min": 4
                    }
                }
            ]
        },
        "rachel_comfort": {
            "text": "瑞秋气呼呼地把支票拍在桌上：'我端了整整一个星期的盘子！那个秃头男人的卡布奇诺要求比登月还复杂，结果他只给了我两毛五的小费！'\n莫妮卡叹气：'这就是服务业，习惯就好。'\n瑞秋瞪大眼睛：'习惯？我爸爸随便给我买个发圈都不止七十三美金！'",
            "speaker": "瑞秋",
            "avatar": "assets/rachel.svg",
            "emotion": "sad",
            "effects": {
                "relationships": {
                    "rachel": 5
                }
            },
            "choices": [
                {
                    "text": "继续听这群人瞎扯",
                    "next_node": "ep1_4_stephanopoulos.group_evening"
                }
            ]
        },
        "rachel_share": {
            "text": "菲比突然从沙发背后冒出来，眼神发亮：'如果你真的要打劫，我知道黑市怎么走！我有个叫'长刀比利'的朋友可以提供装备！'\n瑞秋绝望地捂住脸：'我不想打劫，我只想要回我的钱！'\n你耸耸肩：'放弃吧，FICA 是联邦保险费，打劫国税局你可能得去关塔那摩度假了。'",
            "speaker": "环境叙述",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "rachel": 5,
                    "phoebe": 8
                },
                "drama": 5
            },
            "choices": [
                {
                    "text": "继续听大家瞎扯",
                    "next_node": "ep1_4_stephanopoulos.group_evening"
                }
            ]
        },
        "rachel_coffee": {
            "text": "你对古恩瑟打了个响指，端来一杯最贵的焦糖玛奇朵。你把咖啡推到瑞秋面前：'喝吧，算我的。就当救济纽约最新晋的赤贫阶层了。'\n瑞秋感动得差点哭出来：'{name}，你是我现在唯一的金主了！如果我饿死了，记得把我的骨灰装在一个名牌包里。'\n钱德勒举手：'既然你这么大方，能借我点钱买包烟吗？' 你无情地拒绝了他。",
            "speaker": "瑞秋",
            "avatar": "assets/rachel.svg",
            "emotion": "happy",
            "effects": {
                "cash": -4,
                "relationships": {
                    "rachel": 15,
                    "chandler": -2
                }
            },
            "choices": [
                {
                    "text": "继续听大家讨论今晚的计划",
                    "next_node": "ep1_4_stephanopoulos.group_evening"
                }
            ]
        },
        "ross_comfort": {
            "text": "你走到罗斯身边。他看起来像刚参加完自己的葬礼：'你懂那种感觉吗？那是一只绝版的霸王龙，它甚至还能发出吼叫！而现在，它正在卡罗尔和苏珊的女同性恋爱巢里！'\n钱德勒从沙发上探过头：'罗斯，如果你再为了一个塑料玩具哭鼻子，我就把你也送去那个女同性恋爱巢。'\n罗斯瞪了他一眼：'你根本不懂古生物学者的浪漫！'",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "emotion": "sad",
            "effects": {
                "relationships": {
                    "ross": 5,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "大家开始讨论晚上的计划",
                    "next_node": "ep1_4_stephanopoulos.group_evening"
                }
            ]
        },
        "group_evening": {
            "text": "天色渐暗，大家开始分配阵营。\n乔伊兴奋地挥舞着冰球票：'今晚，纽约游骑兵队主场！罗斯，你需要暴力和流血来治愈你的心碎！'\n莫妮卡从厨房探出头：'瑞秋、菲比，今晚女生之夜！我准备了红酒和面膜，我们可以一边做面部护理一边痛骂前男友！'\n菲比闭上眼睛：'我感应到了，冰球馆里充满了肾上腺素和断牙的腥味，而公寓里有奶酪的香气。'\n\n所有人都看向你，等你做决定。作为第七人，你想去哪边凑热闹？",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/player.png",
            "effects": {
                "drama": 5
            },
            "choices": [
                {
                    "text": "跟男生去看冰球，期待看到有人被打掉牙",
                    "next_node": "ep1_4_stephanopoulos.hockey_start"
                },
                {
                    "text": "加入女生睡衣派对，准备八卦和吃白食",
                    "next_node": "ep1_4_stephanopoulos.slumber_start"
                },
                {
                    "text": "（抓马指数≥15才能选）先去看会儿冰球，再回来看女生发疯",
                    "next_node": "ep1_4_stephanopoulos.hockey_start",
                    "condition": {
                        "drama_min": 15
                    }
                }
            ]
        },
        "hockey_start": {
            "text": "麦迪逊广场花园。你们四个挤在狂热的球迷中间。\n乔伊疯狂挥舞着巨大的泡沫手指大喊：'LET'S GO RANGERS！'\n钱德勒被周围的汗味熏得直皱眉：'谁能告诉我，为什么一群成年男人要在冰面上为了一个黑色橡胶饼打得头破血流？'\n罗斯则缩在座位上，碎碎念：'今天是10月20日。你们知道今天是什么日子吗？这是我和卡罗尔第一次……那个的日子。'",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "drama": 5,
                "relationships": {
                    "joey": 5,
                    "chandler": 3
                }
            },
            "choices": [
                {
                    "text": "打断施法：'看！他们打起来了！那个红衣服的把蓝衣服的按在冰上摩擦！'",
                    "next_node": "ep1_4_stephanopoulos.hockey_excite"
                },
                {
                    "text": "花3刀买杯啤酒堵住罗斯的嘴",
                    "next_node": "ep1_4_stephanopoulos.hockey_beer",
                    "condition": {
                        "cash_min": 3
                    }
                },
                {
                    "text": "和钱德勒一起吐槽这群野蛮人",
                    "next_node": "ep1_4_stephanopoulos.hockey_rules"
                }
            ]
        },
        "hockey_excite": {
            "text": "罗斯被冰面上的斗殴吸引了注意力：'等等……那个被打倒的姿势极度危险！他的颈椎随时会断裂！这比迅猛龙捕猎还要残暴！'\n乔伊拍手大笑：'没错罗斯！这就是冰球！'\n就在这时，比赛进入了白热化，双方球员在防护玻璃前疯狂拼抢——",
            "speaker": "环境叙述",
            "avatar": "assets/ross.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "ross": 5,
                    "joey": 5
                }
            },
            "choices": [
                {
                    "text": "然后，悲剧发生了",
                    "next_node": "ep1_4_stephanopoulos.hockey_puck"
                }
            ]
        },
        "hockey_beer": {
            "text": "你把啤酒塞进罗斯手里。罗斯喝了一大口，愁眉苦脸：'卡罗尔从来不让我喝这么多，她说会影响我的精子质量……哦等等，她现在不需要我的精子了。'\n钱德勒：'罗斯，求你了，别在这个充满荷尔蒙的地方谈论你的生殖细胞。'\n就在罗斯准备继续哀叹时——",
            "speaker": "环境叙述",
            "avatar": "assets/ross.svg",
            "emotion": "sad",
            "effects": {
                "cash": -3,
                "relationships": {
                    "ross": 8,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "突发意外降临",
                    "next_node": "ep1_4_stephanopoulos.hockey_puck"
                }
            ]
        },
        "hockey_rules": {
            "text": "你和钱德勒疯狂吐槽。钱德勒：'我敢打赌，那个没牙的守门员平时一定用他的球棍当开瓶器。'\n你：'而且他们的护具看起来像是从上个世纪的废品回收站捡来的。'\n旁边一个满脸横肉的球迷死死盯着你们。你们明智地闭上了嘴。\n就在这时——",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "effects": {
                "relationships": {
                    "chandler": 10
                },
                "drama": 5
            },
            "choices": [
                {
                    "text": "冰球场上突然发生异动",
                    "next_node": "ep1_4_stephanopoulos.hockey_puck"
                }
            ]
        },
        "hockey_puck": {
            "text": "一颗黑色的冰球以每小时八十英里的速度，像炮弹一样飞越了防护网，直冲观众席而来！\n乔伊激动地站起来想接，钱德勒本能地抱头蹲防。\n而罗斯——还沉浸在他的悲伤中，刚刚抬起头。\n'砰！'\n冰球精准无比地砸在了罗斯的脸上。罗斯甚至没来得及哼一声，就直挺挺地向后倒去。全场倒吸一口凉气！",
            "speaker": "环境叙述",
            "avatar": "assets/ross.svg",
            "emotion": "shocked",
            "effects": {
                "drama": 20,
                "relationships": {
                    "ross": -5
                }
            },
            "choices": [
                {
                    "text": "惊恐万分：'快！快叫救护车！他死定了吗？！'",
                    "next_node": "ep1_4_stephanopoulos.hockey_hospital"
                },
                {
                    "text": "没良心大笑：'抱歉罗斯，但这个爆头真的是太精准了！'",
                    "next_node": "ep1_4_stephanopoulos.hockey_laugh"
                },
                {
                    "text": "眼疾手快：赶紧把那颗惹祸的冰球捡起来当纪念品！",
                    "next_node": "ep1_4_stephanopoulos.hockey_souvenir"
                }
            ]
        },
        "hockey_hospital": {
            "text": "急诊室里，罗斯捂着肿得像紫色大包包一样的脸，生无可恋。\n前台护士甩过来一张单子：'没有保险卡？填表，去那边排队。可能要等四个小时。'\n乔伊拿着那个冰球兴奋地比划：'看！上面还有罗斯的鼻纹！这绝对能卖个好价钱！'",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "emotion": "sad",
            "effects": {
                "relationships": {
                    "ross": 5,
                    "joey": 5
                }
            },
            "choices": [
                {
                    "text": "在急诊室熬到半夜，终于回到了公寓",
                    "next_node": "ep1_4_stephanopoulos.reunion"
                }
            ]
        },
        "hockey_laugh": {
            "text": "钱德勒本来想忍住，但看到你笑了，也忍不住爆笑出声。乔伊一边喊着'我的天哪'一边疯狂地笑。\n罗斯捂着鼻子，愤怒地瞪着你们：'我可能脑震荡了，而你们在笑？！'\n你：'对不起罗斯，但你刚才倒下的姿势真的很像那些被陨石砸中的恐龙。'",
            "speaker": "环境叙述",
            "avatar": "assets/ross.svg",
            "emotion": "angry",
            "effects": {
                "relationships": {
                    "ross": -10,
                    "chandler": 15,
                    "joey": 10
                },
                "drama": 15
            },
            "choices": [
                {
                    "text": "笑够了之后，赶紧把他拖去医院",
                    "next_node": "ep1_4_stephanopoulos.reunion"
                }
            ]
        },
        "hockey_souvenir": {
            "text": "你一把抢过那颗冰球塞进兜里：'干得漂亮罗斯！你用你的脸为我们赢得了一颗官方比赛用球！'\n钱德勒：'你确定不要先看看他是不是还活着吗？'\n罗斯痛苦地呻吟：'……我的鼻子。它还在脸上吗？'",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "emotion": "sad",
            "effects": {
                "relationships": {
                    "ross": -5,
                    "joey": 10,
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "带着战利品和伤员前往医院",
                    "next_node": "ep1_4_stephanopoulos.reunion"
                }
            ]
        },
        "slumber_start": {
            "text": "莫妮卡的公寓里。三个穿着睡衣的女人正在喝红酒。\n瑞秋依然无法从 $73 的打击中走出来：'我不敢相信我竟然为了这点钱被人使唤了一整周！我以前随便一顿下午茶都不止这些！'\n莫妮卡递给她一杯酒：'喝吧，酒精会麻痹你的贫穷感。'\n就在这时，菲比拿着莫妮卡的望远镜在窗边惊呼：'我的天哪！你们快来看！对面楼里有个没穿衣服的极品男人！而且他是……乔治·斯特凡诺普洛斯！'",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/monica.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "monica": 5,
                    "rachel": 5,
                    "phoebe": 5
                }
            },
            "choices": [
                {
                    "text": "化身变态偷窥狂：'让开让开！望远镜给我！他在干嘛？！'",
                    "next_node": "ep1_4_stephanopoulos.slumber_mask"
                },
                {
                    "text": "假装正经：'等等，乔治·斯特凡诺普洛斯是谁？披萨外卖员吗？'",
                    "next_node": "ep1_4_stephanopoulos.slumber_listen"
                }
            ]
        },
        "slumber_mask": {
            "text": "你一把抢过望远镜，四个脑袋挤在一扇小窗户前疯狂偷窥。\n'他在吃披萨！' 瑞秋尖叫，'哦天哪，那是白宫通讯主任！他掌握着国家的机密，而他的胸肌居然这么好看！'\n莫妮卡兴奋得脸都红了：'他拿起了毛巾！他要擦哪里？！'",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "emotion": "shocked",
            "effects": {
                "relationships": {
                    "phoebe": 10,
                    "monica": 10,
                    "rachel": 10
                },
                "drama": 15
            },
            "choices": [
                {
                    "text": "继续毫无底线地疯狂偷窥",
                    "next_node": "ep1_4_stephanopoulos.slumber_spy"
                }
            ]
        },
        "slumber_listen": {
            "text": "莫妮卡震惊地看着你：'那是克林顿总统的高级助理！白宫通讯主任！整个华盛顿最性感的政客！'\n瑞秋急切地抢过望远镜：'他在干嘛？！哦天哪，他看起来就像那些不用为七十三美金发愁的有钱人！我好想嫁给他！'",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "relationships": {
                    "rachel": 5,
                    "monica": 5
                }
            },
            "choices": [
                {
                    "text": "被她们感染，也凑过去一起偷窥",
                    "next_node": "ep1_4_stephanopoulos.slumber_spy"
                }
            ]
        },
        "slumber_spy": {
            "text": "突然，对面的乔治似乎察觉到了什么，猛地拉上了窗帘。\n'不！！' 四个女人同时爆发出惨绝人寰的哀嚎，仿佛错过了几个亿。\n瑞秋绝望地瘫倒在地板上：'完了，魔法消失了。我又变回了那个只有七十三美金的穷光蛋服务员。'",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "drama": 10
            },
            "choices": [
                {
                    "text": "还没来得及安慰她，门被推开了",
                    "next_node": "ep1_4_stephanopoulos.slumber_deep"
                }
            ]
        },
        "slumber_deep": {
            "text": "门砰地一声开了。男生们从急诊室回来了。\n罗斯站在门口，脸上贴着纱布，左眼眶黑得像只成精的熊猫，手里还握着一颗冰球。\n莫妮卡尖叫：'罗斯！你的脸怎么了？！是被流浪汉打了吗？！'",
            "speaker": "瑞秋",
            "avatar": "assets/rachel.svg",
            "emotion": "shocked",
            "effects": {
                "drama": 10
            },
            "choices": [
                {
                    "text": "迎接伤员",
                    "next_node": "ep1_4_stephanopoulos.reunion"
                }
            ]
        },
        "reunion": {
            "text": "乔伊得意洋洋地把罗斯推到沙发上：'这是光荣的勋章！一颗时速八十英里的冰球直接命中！你们真该看看当时的场面！'\n钱德勒瘫在椅子上：'我们在急诊室等了四个小时。期间罗斯用他那漏风的鼻子，给我们讲了整整两个小时的迅猛龙骨骼构造。这是我人生中最漫长的一天。'\n瑞秋看着罗斯那惨兮兮的脸，突然笑了：'不知怎么的，看到你这么惨，我突然觉得我的七十三美金也没那么糟了。'\n罗斯幽怨地看着她：'不客气。能用我的毁容换来你的心理平衡，真是我的荣幸。'",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/ross.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "ross": 5,
                    "joey": 5,
                    "chandler": 5,
                    "monica": 5,
                    "rachel": 5,
                    "phoebe": 5
                }
            },
            "choices": [
                {
                    "text": "看着这群疯子，忍不住笑出声",
                    "next_node": "ep1_4_stephanopoulos.share_night"
                }
            ]
        },
        "share_night": {
            "text": "深夜的公寓里，大家挤在一起分吃最后一块披萨。\n一边是偷窥政客失败的失落女孩们，一边是刚从医院急诊室逃回来的倒霉男生们。\n在这个乱七八糟的夜晚，没有人升职加薪，没有人脱单，大家依然穷得叮当响，还有人被砸成了熊猫眼。\n但奇怪的是，公寓里却充满了放肆的笑声。",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "rachel": 5,
                    "monica": 5,
                    "joey": 5,
                    "chandler": 5,
                    "ross": 5,
                    "phoebe": 5
                }
            },
            "choices": [
                {
                    "text": "迎接新的一天",
                    "next_node": "ep1_4_stephanopoulos.epilogue"
                }
            ]
        },
        "epilogue": {
            "text": "你回到自己的公寓，躺在床上。隔壁隐约传来钱德勒的嘲讽声和罗斯气急败坏的辩解。\n你看着天花板，虽然你的银行卡余额也没好到哪去，但你确信，搬到这个疯人院绝对是你做过最正确的决定。\n纽约，晚安。\n\n【第1-4集 · 乔治·斯特凡诺普洛斯之夜 · 完】",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "drama": -5
            },
            "choices": []
        }
    },
    // === 第1-5集 · 德国洗衣粉与分手大作战 ===
    "ep1_5_laundry": {
        "start": {
            "text": "周末。大家在莫妮卡的公寓讨论晚上的计划。\n罗斯准备带瑞秋去公共洗衣房；钱德勒在狂喝浓缩咖啡，计划今晚跟珍妮丝分手；乔伊正在忽悠莫妮卡陪他去一场「兄妹」双人约会。\n你决定加入哪边的阵营？",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/player.png",
            "choices": [
                {
                    "text": "带上洗衣液，跟罗斯和瑞秋去公共洗衣房",
                    "next_node": "ep1_5_laundry.laundry_arrive"
                },
                {
                    "text": "去咖啡馆，看钱德勒如何执行分手计划",
                    "next_node": "ep1_5_laundry.breakup_arrive"
                },
                {
                    "text": "换件体面的衣服，加入乔伊和莫妮卡的约会",
                    "next_node": "ep1_5_laundry.date_arrive"
                },
                {
                    "text": "🔄 [二周目] 利用前世记忆：'今晚你们三个的计划我都知道了，让我来安排。'",
                    "next_node": "ep1_5_laundry.breakup_arrive",
                    "condition": { "new_game_plus": true }
                }
            ]
        },
        "laundry_arrive": {
            "text": "公共洗衣房。瑞秋提着一个巨大的洗衣篮，面对一整排洗衣机发呆。她显然不知道怎么把衣服分类。\n罗斯站在一旁，试图显得专业：「首先，我们要把深色和浅色分开……」",
            "speaker": "环境叙述",
            "background": "assets/bg_hallway.svg",
            "avatar": "assets/rachel.svg",
            "emotion": "shocked",
            "effects": {
                "relationships": {
                    "ross": 2,
                    "rachel": 2
                }
            },
            "choices": [
                {
                    "text": "亲自上手帮忙分类（需要 家政 ≥ 15）",
                    "next_node": "ep1_5_laundry.laundry_help",
                    "condition": {
                        "stats_min": { "domestic": 15 }
                    }
                },
                {
                    "text": "站在旁边，把表现机会留给罗斯",
                    "next_node": "ep1_5_laundry.laundry_watch"
                }
            ]
        },
        "laundry_help": {
            "text": "你熟练地将衣物按颜色和材质分好。瑞秋崇拜地看着你：「你简直是个洗衣专家！我差点就把那条红内裤放进白衬衫里了。」\n罗斯在旁边显得有点失落，因为你抢了他的风头。",
            "speaker": "环境叙述",
            "avatar": "assets/rachel.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "rachel": 8,
                    "ross": -3
                },
                "stats": {
                    "stress": -5
                }
            },
            "choices": [
                {
                    "text": "准备把衣服放进洗衣机",
                    "next_node": "ep1_5_laundry.laundry_bully"
                }
            ]
        },
        "laundry_watch": {
            "text": "罗斯耐心地指导瑞秋。虽然瑞秋还是把几件不该混洗的衣服扔在了一起，但两人互动得不错。罗斯看起来很高兴。",
            "speaker": "环境叙述",
            "avatar": "assets/ross.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "ross": 5
                }
            },
            "choices": [
                {
                    "text": "准备把衣服放进洗衣机",
                    "next_node": "ep1_5_laundry.laundry_bully"
                }
            ]
        },
        "laundry_bully": {
            "text": "就在瑞秋准备用一台空洗衣机时，一个凶悍的中年女人推着洗衣车走过来，直接把瑞秋的篮子推开。\n「这台机器我看上了。」女人冷冷地说。",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "drama": 5
            },
            "choices": [
                {
                    "text": "上前理论：「排队懂不懂？这是我们先来的！」",
                    "next_node": "ep1_5_laundry.laundry_fight"
                },
                {
                    "text": "推了一下罗斯：「到你出场了，保护她。」",
                    "next_node": "ep1_5_laundry.laundry_ross_defend"
                }
            ]
        },
        "laundry_fight": {
            "text": "女人轻蔑地看了你一眼：「那又怎样？」\n眼看你要和对方吵起来，罗斯突然站了出来，挡在瑞秋面前。他拿起一盒超大号德国洗衣粉：「听着！如果你不让开，我就用这盒东德去污粉跟你死磕到底！」\n女人看着罗斯的架势，翻了个白眼，推车走开了。",
            "speaker": "罗斯",
            "avatar": "assets/ross.svg",
            "emotion": "angry",
            "effects": {
                "drama": 10,
                "relationships": {
                    "ross": 5,
                    "rachel": 5
                }
            },
            "choices": [
                {
                    "text": "开始洗衣服",
                    "next_node": "ep1_5_laundry.laundry_success"
                }
            ]
        },
        "laundry_ross_defend": {
            "text": "罗斯深吸一口气，走上前去，虽然声音有些发抖但态度很坚决：「对不起，但这台机器是我朋友的。请你让开。」\n女人盯着罗斯看了一会儿，似乎没料到这个书呆子会反抗。她最终妥协，冷哼一声离开了。\n瑞秋惊喜地看着罗斯。",
            "speaker": "环境叙述",
            "avatar": "assets/ross.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "ross": 10,
                    "rachel": 5
                }
            },
            "choices": [
                {
                    "text": "开始洗衣服",
                    "next_node": "ep1_5_laundry.laundry_success"
                }
            ]
        },
        "laundry_success": {
            "text": "一个小时后。瑞秋看着自己洗好并叠得整整齐齐的衣服，激动得跳了起来。\n「我做到了！这是我人生中第一次自己洗衣服！我觉得我现在无所不能！」\n她激动地转过身，抱住罗斯，用力亲了他一下。罗斯整个人瞬间僵在原地。",
            "speaker": "瑞秋",
            "avatar": "assets/rachel.svg",
            "emotion": "love",
            "effects": {
                "relationships": {
                    "ross": 10,
                    "rachel": 5
                }
            },
            "choices": [
                {
                    "text": "假装没看见，准备回公寓",
                    "next_node": "ep1_5_laundry.epilogue"
                }
            ]
        },
        "breakup_arrive": {
            "text": "Central Perk 咖啡馆。钱德勒面前摆着第四杯浓缩咖啡。\n「她马上就到了。」钱德勒紧张得抖腿，「我要怎么开口？直接说'我们结束了'？还是假装得了失忆症？」\n菲比喝了一口茶，平静地说：「你应该像撕创可贴一样，快、准、狠。」",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/chandler.svg",
            "emotion": "shocked",
            "effects": {
                "stats": { "stress": 5 }
            },
            "choices": [
                {
                    "text": "赞同菲比：「没错，长痛不如短痛。」",
                    "next_node": "ep1_5_laundry.breakup_bandaid"
                },
                {
                    "text": "提出馊主意：「你可以跟她说你要被调去也门工作了。」",
                    "next_node": "ep1_5_laundry.breakup_yemen"
                }
            ]
        },
        "breakup_bandaid": {
            "text": "钱德勒深吸一口气：「好，像撕创可贴一样。」\n话音刚落，「OH... MY... GOD！」珍妮丝穿透力极强的声音在咖啡馆门口响起。\n钱德勒瞬间像泄了气的皮球，刚刚建立的心理防线彻底崩溃。",
            "speaker": "环境叙述",
            "avatar": "assets/chandler.svg",
            "emotion": "sad",
            "effects": {
                "drama": 10
            },
            "choices": [
                {
                    "text": "看钱德勒怎么应付",
                    "next_node": "ep1_5_laundry.breakup_janice"
                }
            ]
        },
        "breakup_yemen": {
            "text": "钱德勒眼睛一亮：「去也门！这主意不错！也门没有电话对吧？」\n菲比白了你一眼：「不要给他提供逃避现实的选项。」\n正说着，「OH... MY... GOD！」珍妮丝出现了。钱德勒吓得差点把咖啡杯捏碎。",
            "speaker": "环境叙述",
            "avatar": "assets/phoebe.svg",
            "emotion": "angry",
            "effects": {
                "relationships": {
                    "chandler": 5,
                    "phoebe": -2
                },
                "drama": 15,
                "flags": { "helped_chandler_yemen": true }
            },
            "choices": [
                {
                    "text": "看钱德勒怎么应付",
                    "next_node": "ep1_5_laundry.breakup_janice"
                }
            ]
        },
        "breakup_janice": {
            "text": "珍妮丝坐下，捏了捏钱德勒的脸：「看看我的小甜心。你今天想跟我说什么？」\n钱德勒看着珍妮丝，喉咙动了动，最后挤出一句：「我……我去给你买杯咖啡。」\n他立刻站起来，落荒而逃到了吧台边。菲比叹了口气。",
            "speaker": "环境叙述",
            "avatar": "assets/chandler.svg",
            "emotion": "sad",
            "effects": {
                "drama": 5
            },
            "choices": [
                {
                    "text": "跟去吧台嘲笑钱德勒",
                    "next_node": "ep1_5_laundry.breakup_bar"
                },
                {
                    "text": "留在座位上跟珍妮丝搭话",
                    "next_node": "ep1_5_laundry.breakup_chat"
                }
            ]
        },
        "breakup_bar": {
            "text": "你在吧台边找到钱德勒。他端着咖啡，手抖得厉害：「我不行。看着她的眼睛，我连一句重话都说不出来。」\n菲比走了过来：「这就是你的极限了吗？让我来处理。」",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "emotion": "sad",
            "choices": [
                {
                    "text": "看菲比的操作",
                    "next_node": "ep1_5_laundry.breakup_phoebe"
                }
            ]
        },
        "breakup_chat": {
            "text": "你坐在珍妮丝对面。她冲你笑了笑，笑声像某种小型机械运转的声音。你觉得耳朵有点难受。\n很快，钱德勒和菲比端着咖啡回来了。菲比直接坐在了珍妮丝旁边。",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "stats": { "stress": 10 }
            },
            "choices": [
                {
                    "text": "看菲比的操作",
                    "next_node": "ep1_5_laundry.breakup_phoebe"
                }
            ]
        },
        "breakup_phoebe": {
            "text": "菲比看着珍妮丝，语气温和但没有任何商量的余地：「珍妮丝，钱德勒想跟你分手。但他是个懦夫，说不出口。你们结束了。」\n珍妮丝愣了两秒，眼泪涌了出来，转身跑出了咖啡馆。\n钱德勒惊呆了，看着菲比就像看着一个超级英雄：「你……怎么做到的？」",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "phoebe": 10,
                    "chandler": 15
                },
                "drama": 5
            },
            "choices": [
                {
                    "text": "准备回公寓",
                    "next_node": "ep1_5_laundry.epilogue"
                }
            ]
        },
        "date_arrive": {
            "text": "高档餐厅。莫妮卡看着对面的安吉拉和鲍勃，压低声音问乔伊：「你跟我说鲍勃是安吉拉的哥哥！那他们刚才为什么在桌子底下牵手？！」\n乔伊心虚地回答：「他们其实是一对。我想追回安吉拉，所以需要你帮我把鲍勃引开。」",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/monica.svg",
            "emotion": "angry",
            "effects": {
                "drama": 10
            },
            "choices": [
                {
                    "text": "声讨乔伊：「这太缺德了，莫妮卡，我们走。」",
                    "next_node": "ep1_5_laundry.date_leave"
                },
                {
                    "text": "劝说莫妮卡：「来都来了，而且鲍勃长得挺帅的。」",
                    "next_node": "ep1_5_laundry.date_stay"
                }
            ]
        },
        "date_leave": {
            "text": "莫妮卡把餐巾摔在桌上：「没错！我绝不配合这种骗局！」\n乔伊急忙拉住她：「拜托！算我欠你的！而且这顿饭我没带钱包，你能先垫一下吗？」\n莫妮卡彻底怒了。为了报复乔伊，她直接撕开了鲍勃衬衫的扣子，然后拉着你愤然离席。乔伊在后面面对账单欲哭无泪。",
            "speaker": "环境叙述",
            "avatar": "assets/monica.svg",
            "emotion": "angry",
            "effects": {
                "drama": 25,
                "relationships": {
                    "monica": 15,
                    "joey": -10
                }
            },
            "choices": [
                {
                    "text": "回公寓",
                    "next_node": "ep1_5_laundry.epilogue"
                }
            ]
        },
        "date_stay": {
            "text": "莫妮卡看了一眼正在切牛排的鲍勃，他的肌肉线条确实很完美。\n「他确实很符合我的审美。」莫妮卡咬了咬牙，「但我不是为了帮你，乔伊，我是为了我自己。」\n接下来的晚餐变成了奇怪的拉锯战。",
            "speaker": "环境叙述",
            "avatar": "assets/monica.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "joey": 10,
                    "monica": 5
                }
            },
            "choices": [
                {
                    "text": "继续看他们吃饭",
                    "next_node": "ep1_5_laundry.date_dinner"
                }
            ]
        },
        "date_dinner": {
            "text": "乔伊疯狂向安吉拉献殷勤，而莫妮卡则用审讯般的语气质问鲍勃，试图找出他的缺点。\n鲍勃显得很茫然。由于你在场，气氛显得更加诡异，四个人加上你，就像在开一场奇怪的商务会议。",
            "speaker": "环境叙述",
            "avatar": "assets/joey.svg",
            "emotion": "happy",
            "effects": {
                "drama": 15
            },
            "choices": [
                {
                    "text": "帮乔伊分散鲍勃的注意力（需要 幽默感 ≥ 20）",
                    "next_node": "ep1_5_laundry.date_wingman",
                    "condition": {
                        "stats_min": { "humor": 20 }
                    }
                },
                {
                    "text": "默默吃饭，不参与这趟浑水",
                    "next_node": "ep1_5_laundry.date_quiet"
                }
            ]
        },
        "date_wingman": {
            "text": "你用几个恰到好处的笑话成功吸引了鲍勃的注意，并把他拉进了一场关于体育比赛的漫长讨论中。乔伊趁机成功要到了安吉拉的单独约会。\n乔伊在桌下偷偷对你竖起大拇指。",
            "speaker": "环境叙述",
            "avatar": "assets/joey.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "joey": 15,
                    "monica": 5
                }
            },
            "choices": [
                {
                    "text": "晚餐结束，回公寓",
                    "next_node": "ep1_5_laundry.epilogue"
                }
            ]
        },
        "date_quiet": {
            "text": "你安静地吃完了自己的牛排。最终，由于莫妮卡的态度过于强硬，鲍勃找借口提前离开了。乔伊也搞砸了和安吉拉的聊天。\n这场诡异的饭局草草收场，乔伊还得想办法向朋友借钱买单。",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "relationships": {
                    "joey": -5
                }
            },
            "choices": [
                {
                    "text": "晚餐结束，回公寓",
                    "next_node": "ep1_5_laundry.epilogue"
                }
            ]
        },
        "epilogue": {
            "text": "深夜。大家在莫妮卡的公寓重新集合。\n罗斯脸上挂着难以掩饰的傻笑；钱德勒因为摄入过多咖啡因正在客厅里暴走；乔伊在抱怨他没能赢回安吉拉。\n无论今晚发生了什么，只要回到这个公寓，一切麻烦似乎都变得可以被原谅了。\n\n【第1-5集：德国洗衣粉与分手大作战 · 完】",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/player.png",
            "effects": {
                "stats": {
                    "stress": -15
                },
                "relationships": {
                    "monica": 2,
                    "chandler": 2,
                    "joey": 2,
                    "phoebe": 2,
                    "ross": 2,
                    "rachel": 2
                }
            },
            "choices": []
        }
    },
    // === 第1-6集 · 阿尔·帕西诺的屁股替身 ===
    "ep1_6_butt": {
        "start": {
            "text": "中央公园咖啡馆。乔伊正兴奋地挥舞着一张通告单：「各位，我要参演阿尔·帕西诺的新电影了！……作为他的屁股替身！」\n钱德勒则在一旁傻笑，他刚交了一个叫奥罗拉的完美女友——完美之处在于她不仅有个丈夫，还有另一个男朋友。\n而莫妮卡正因为被大家嘲笑是「规则狂」而气急败坏：「我才不是控制狂！我其实是个不拘小节的疯丫头（Kook）！」\n这一天的抓马已经蓄势待发，你想围观哪一场灾难？",
            "speaker": "环境叙述",
            "background": "assets/bg_central.svg",
            "avatar": "assets/player.png",
            "choices": [
                {
                    "text": "跟乔伊去片场，见证好莱坞最伟大的「臀部演技」",
                    "next_node": "ep1_6_butt.joey_set"
                },
                {
                    "text": "留下来听钱德勒吹嘘他那扭曲的多边形恋情",
                    "next_node": "ep1_6_butt.chandler_aurora"
                },
                {
                    "text": "回公寓，测试莫妮卡「不拘小节」的心理极限",
                    "next_node": "ep1_6_butt.monica_kook"
                }
            ]
        },
        "joey_set": {
            "text": "好莱坞片场，浴室布景外。\n乔伊紧紧裹着浴袍，正在疯狂做深蹲。他神情凝重地转头对你说：「这场戏是帕西诺刚杀完人走进浴室。我的屁股不能只是个普通的屁股，它必须传达出那种'深沉、忧郁且善于分析'的复杂情感。」\n你看着他过度紧绑的下半身，感到一阵窒息。",
            "speaker": "环境叙述",
            "background": "assets/bg_hallway.svg",
            "avatar": "assets/joey.svg",
            "emotion": "shocked",
            "effects": {
                "relationships": {
                    "joey": 2
                }
            },
            "choices": [
                {
                    "text": "鼓励他的方法派演技：「没错！用你的臀大肌展现你的灵魂！」（需要 幽默感 ≥ 20）",
                    "next_node": "ep1_6_butt.joey_act_hard",
                    "condition": {
                        "stats_min": { "humor": 20 }
                    }
                },
                {
                    "text": "无情泼冷水：「乔伊，你只是个洗澡的背景板，别夹得太紧。」",
                    "next_node": "ep1_6_butt.joey_act_normal"
                }
            ]
        },
        "joey_act_hard": {
            "text": "乔伊受到了极大的鼓舞，大喊一声「看我的」，脱下浴袍走入镜头。\n你清楚地看到他在花洒下疯狂地收缩和舒展臀部肌肉，仿佛那两块肉在发摩斯密码。\n导演崩溃地大喊：「卡！那个替身！你的屁股戏太多了！你在抢帕西诺的戏！你被解雇了！」",
            "speaker": "环境叙述",
            "avatar": "assets/joey.svg",
            "emotion": "shocked",
            "effects": {
                "drama": 15,
                "relationships": {
                    "joey": 8
                },
                "stats": {
                    "humor": 5
                }
            },
            "choices": [
                {
                    "text": "安慰失业的「屁股」，一起回家",
                    "next_node": "ep1_6_butt.joey_fired"
                }
            ]
        },
        "joey_act_normal": {
            "text": "乔伊叹了口气，试图放松下来走进镜头。\n但他显然满脑子都在思考如何「不夹紧」，导致他走起路来像个半身不遂的木偶。\n导演不耐烦地挥手：「卡！那个替身僵硬得像块木板！换人！」乔伊垂头丧气地被赶了下来。",
            "speaker": "环境叙述",
            "avatar": "assets/joey.svg",
            "emotion": "sad",
            "effects": {
                "relationships": {
                    "joey": 5
                }
            },
            "choices": [
                {
                    "text": "带他去吃点好的，然后回家",
                    "next_node": "ep1_6_butt.joey_fired"
                }
            ]
        },
        "joey_fired": {
            "text": "回公寓的路上，乔伊极其沮丧：「我连当个屁股都不够格。阿尔·帕西诺一定对我的臀部很失望。」\n你拍了拍他的肩膀：「往好处想，至少你保住了作为一名演员的完整性。而且，是他们不懂欣赏你深沉的臀部。」\n乔伊吸了吸鼻子：「你说得对。它确实很深沉。」",
            "speaker": "乔伊",
            "avatar": "assets/joey.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "joey": 10
                }
            },
            "choices": [
                {
                    "text": "返回公寓集合",
                    "next_node": "ep1_6_butt.epilogue"
                }
            ]
        },
        "chandler_aurora": {
            "text": "钱德勒瘫在沙发上，满脸春风：「奥罗拉简直是人类情感史上的奇迹！她丈夫瑞克提供情感支持，男朋友伊桑陪她看戏，而我！我只需要负责最有趣的部分！没有责任，没有承诺，我就是个时间管理大师的究极受益者！」",
            "speaker": "钱德勒",
            "background": "assets/bg_central.svg",
            "avatar": "assets/chandler.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "chandler": 2
                }
            },
            "choices": [
                {
                    "text": "一针见血：「说实话，你就是不敢拥有一段正常的关系。」",
                    "next_node": "ep1_6_butt.chandler_truth"
                },
                {
                    "text": "跟风起哄：「这简直是男人的终极梦想！干杯！」",
                    "next_node": "ep1_6_butt.chandler_cheer"
                }
            ]
        },
        "chandler_truth": {
            "text": "钱德勒的笑容僵了一下，随即用标志性的防卫反击：「我当然敢！我只是……暂时很享受这种不用在周日早上陪人逛宜家的自由！你们这些凡人根本不懂什么是现代爱情！」\n但仅仅三天后，他就笑不出来了。",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "emotion": "angry",
            "effects": {
                "relationships": {
                    "chandler": 5
                }
            },
            "choices": [
                {
                    "text": "看钱德勒的梦幻泡泡破裂",
                    "next_node": "ep1_6_butt.chandler_breakup"
                }
            ]
        },
        "chandler_cheer": {
            "text": "钱德勒兴奋地跟你碰杯：「没错！我现在感觉自己就像《花花公子》的封面男郎！」\n你看着他得意的样子，默默在心里给他倒计时。\n果然，仅仅三天后，他的梦幻男郎体验卡就到期了。",
            "speaker": "环境叙述",
            "avatar": "assets/player.png",
            "effects": {
                "relationships": {
                    "chandler": 2
                }
            },
            "choices": [
                {
                    "text": "看钱德勒的梦幻泡泡破裂",
                    "next_node": "ep1_6_butt.chandler_breakup"
                }
            ]
        },
        "chandler_breakup": {
            "text": "几天后，钱德勒像个被掏空灵魂的丧尸一样飘进咖啡馆。\n「她又找了个叫安德鲁的家伙！」钱德勒绝望地抱住头，「这太拥挤了！我以为我在玩一场没有负担的单人游戏，结果我只是一块被反复切分的披萨！我居然……我居然想要她只属于我一个人！」\n他终于意识到，自己其实是个渴望传统恋爱的俗人。\n菲比端着咖啡走过来：「钱德勒，你知道你为什么会受伤吗？因为你一直在假装不在乎。但其实你比谁都在乎。」\n钱德勒抬起红肿的眼睛看着她。",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "emotion": "sad",
            "effects": {
                "drama": 10,
                "relationships": {
                    "chandler": 8
                }
            },
            "choices": [
                {
                    "text": "陪失恋的披萨回公寓",
                    "next_node": "ep1_6_butt.epilogue"
                },
                {
                    "text": "对菲比说：'你说得对，他需要学会真诚。'",
                    "next_node": "ep1_6_butt.phoebe_support"
                }
            ]
        },
        "phoebe_support": {
            "text": "菲比认真地看着你，眼睛里闪过一丝温柔：「你是这里唯一一个听懂我在说什么的人。」\n她轻轻哼起了一段没有名字的旋律，清澈的声音在咖啡馆里回荡。\n钱德勒愣住了，乔伊停止了嚼三明治，连罗斯都放下了手中的杂志。\n「这是什么歌？」你问。\n「还没写完呢，」菲比笑着说，「但今晚，也许我们可以一起把它写完。」\n\n🌙 解锁隐藏支线：午夜歌声",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "effects": {
                "relationships": {
                    "phoebe": 10,
                    "chandler": 5
                },
                "stats": { "stress": -5 },
                "flags": { "stood_with_phoebe": true }
            },
            "choices": [
                {
                    "text": "见证这段意外的温柔时刻",
                    "next_node": "ep1_6_butt.epilogue"
                }
            ]
        },
        "monica_kook": {
            "text": "莫妮卡为了向大家证明自己是个「随性的人」，故意把一双鞋子脱在了客厅正中间。\n然而灾难发生了——瑞秋为了表现友好，打扫了客厅，并顺手将那张标志性的绿色搁脚凳（Ottoman）推偏了五度，甚至把它放在了地毯的边缘！\n莫妮卡死死盯着那个搁脚凳，瞳孔地震，眼角开始疯狂抽搐。",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/monica.svg",
            "emotion": "shocked",
            "effects": {
                "stats": {
                    "stress": 10
                }
            },
            "choices": [
                {
                    "text": "火上浇油：走过去，故意把茶几上的杯子也挪歪一点",
                    "next_node": "ep1_6_butt.monica_chaos"
                },
                {
                    "text": "暗中相助：偷偷用脚把凳子踢回原位（需要 家政 ≥ 20）",
                    "next_node": "ep1_6_butt.monica_fix",
                    "condition": {
                        "stats_min": { "domestic": 20 }
                    }
                }
            ]
        },
        "monica_chaos": {
            "text": "你挪动杯子的瞬间，莫妮卡的理智线彻底断裂。\n她发出一声非人类的尖叫，冲过去把杯子对齐到毫米，然后一把将绿色搁脚凳拽回原位：「它不该在那里！它倾斜的角度不对！它在尖叫！你们听不到吗？它在尖叫！」\n她大喘着气，终于承认：「好吧！我不是疯丫头！我是个控制狂！我好多了！」",
            "speaker": "莫妮卡",
            "avatar": "assets/monica.svg",
            "emotion": "angry",
            "effects": {
                "drama": 20,
                "relationships": {
                    "monica": -5
                },
                "stats": {
                    "stress": 15
                }
            },
            "choices": [
                {
                    "text": "欣赏完这场强迫症爆发，准备收场",
                    "next_node": "ep1_6_butt.epilogue"
                }
            ]
        },
        "monica_fix": {
            "text": "你趁瑞秋不注意，悄悄用脚尖把搁脚凳推回了那个完美契合地毯纹理的坐标。\n莫妮卡的呼吸瞬间平复了。她向你投来一个饱含深情、极度感激的眼神，仿佛你刚刚从火场里救出了她的孩子。\n你们建立了一种只有强迫症才懂的深厚地下友谊。",
            "speaker": "环境叙述",
            "avatar": "assets/monica.svg",
            "emotion": "love",
            "effects": {
                "relationships": {
                    "monica": 15
                },
                "stats": {
                    "stress": -10,
                    "domestic": 5
                }
            },
            "choices": [
                {
                    "text": "深藏功与名，准备吃晚饭",
                    "next_node": "ep1_6_butt.epilogue"
                }
            ]
        },
        "epilogue": {
            "text": "深夜的莫妮卡公寓。\n乔伊因为「屁股演技太好」而失业，正窝在沙发里吃薯片；钱德勒刚刚主动结束了他那段拥有四个男人的拥挤恋情，看着天花板叹气；而莫妮卡正在愉快地用卷尺测量每个沙发的间距。\n你喝了一口啤酒，看着这群麻烦精。嗯，又是纽约鸡飞狗跳、但一切都好的一天。\n\n【第1-6集：阿尔·帕西诺的屁股替身 · 完】",
            "speaker": "环境叙述",
            "background": "assets/bg_monica_room.svg",
            "avatar": "assets/player.png",
            "effects": {
                "stats": {
                    "stress": -20
                },
                "relationships": {
                    "monica": 2,
                    "chandler": 2,
                    "joey": 2,
                    "phoebe": 2,
                    "ross": 2,
                    "rachel": 2
                }
            },
            "choices": []
        }
    },
    // === 第1-7集 · 停电夜 ===
    "ep1_7_blackout": {"start":{"text":"晚上好，第七人。你正坐在莫妮卡的客厅里，突然之间，所有的灯光瞬间熄灭！整个纽约市陷入了死寂的黑暗。\n莫妮卡在黑暗中大喊：'大家都别动！我确切地知道我的应急蜡烛在哪个抽屉的第几个格子里！'","speaker":"环境叙述","background":"assets/bg_monica_room.svg","avatar":"assets/player.png","effects":{"drama":10},"choices":[{"text":"吐槽她：'如果你连火柴按字母顺序排列了我也不会惊讶的。'","next_node":"ep1_7_blackout.candle_lit"}]},"candle_lit":{"text":"几根蜡烛被点亮了，微弱的光线照亮了大家的脸。\n瑞秋有些害怕地缩在沙发上：'天哪，这简直像恐怖电影的开头。'\n罗斯却显得有些异样的兴奋，他死死盯着瑞秋被烛光映照的侧脸，似乎觉得这是一个完美的表白时机。\n而此时，钱德勒不在房间里，他被困在了银行的 ATM 机隔间里（据说和一个维密模特在一起）。","speaker":"环境叙述","avatar":"assets/rachel.svg","choices":[{"text":"加入菲比，在黑暗中唱诡异的民谣","next_node":"ep1_7_blackout.phoebe_song"},{"text":"暗中观察罗斯，看他怎么搞砸这次表白","next_node":"ep1_7_blackout.ross_fail"}]},"phoebe_song":{"text":"菲比拨动吉他弦，用幽怨的嗓音唱道：'纽约停电了，牛奶变酸了，而我还在等着那个属于我的发光体~'\n乔伊认真地点头：'这首歌真的很有深度。'\n你和他们一起在黑暗中度过了一个奇妙的夜晚。","speaker":"菲比","avatar":"assets/phoebe.svg","effects":{"relationships":{"phoebe":10,"joey":5}},"choices":[{"text":"突然，阳台传来一声惨叫！","next_node":"ep1_7_blackout.cat_attack"}]},"ross_fail":{"text":"你看到罗斯深吸一口气，挪到了瑞秋身边。\n'瑞秋，其实我一直想告诉你……' 罗斯的声音因为紧张而发抖，'我……我……'\n就在罗斯即将把那个字说出口的瞬间，一只不知从哪来的巨大的黑猫突然跳到了他的肩膀上，狠狠地抓住了他的毛衣！","speaker":"环境叙述","avatar":"assets/ross.svg","effects":{"relationships":{"ross":5,"rachel":5},"drama":15},"choices":[{"text":"看着罗斯被猫疯狂折磨","next_node":"ep1_7_blackout.cat_attack"}]},"cat_attack":{"text":"大家七手八脚地把那只凶悍的黑猫从罗斯身上拽下来。罗斯的表白被彻底打断，他绝望地瘫在地上，像一个破布娃娃。\n就在这时，灯光闪烁了几下，突然大亮！整个纽约恢复了供电！\n钱德勒刚好推门进来，满脸生无可恋：'别问。如果你们问我在 ATM 机里发生了什么，我会把你们灭口。'","speaker":"环境叙述","background":"assets/bg_monica_room.svg","avatar":"assets/chandler.svg","choices":[{"text":"纽约的夜晚再次亮起……","next_node":"ep1_7_blackout.epilogue"}]},"epilogue":{"text":"你看着这群重新在灯光下吵闹的朋友们，笑了笑。\n虽然停电带来了混乱、被猫抓伤的背、以及夭折的表白，但在这个小小的公寓里，你从未感到过黑暗。\n\n【第1-7集 · 停电夜 · 完】","speaker":"环境叙述","avatar":"assets/player.png","effects":{"stats":{"stress":-50}},"choices":[]}},
    // === 第1-10集 · 除夕夜 ===
    "ep1_10_newyear": {"start":{"text":"除夕夜，纽约的街头灯火通明。你和这群疯子挤在莫妮卡的公寓里，准备迎接新的一年。\n罗斯的猴子马修在客厅里上蹿下跳，乔伊在吃第三块披萨，菲比在弹吉他唱一首关于新年决心的歌。\n零点的钟声即将敲响。这一年，你经历了太多。\n\n【第1-10集 · 除夕夜 · 待扩展完整剧情】","speaker":"环境叙述","background":"assets/bg_monica_room.svg","avatar":"assets/player.png","effects":{"stats":{"stress":-30},"relationships":{"monica":5,"chandler":5,"joey":5,"phoebe":5,"ross":5,"rachel":5}},"choices":[]}},
    // === 支线事件 ===
    "side_joey_pizza": {
        "start": {
            "text": "乔伊神秘兮兮地把你拉到角落：'兄弟，我发现了纽约最好吃的披萨店。不是那种游客去的垃圾店，是真正的、正宗的、意大利老奶奶用手揉出来的披萨。'\n他的眼睛里闪烁着一种近乎宗教般的虔诚。",
            "speaker": "乔伊",
            "avatar": "assets/joey.svg",
            "emotion": "happy",
            "effects": { "relationships": { "joey": 3 } },
            "choices": [
                { "text": "'走！带我去！'", "next_node": "side_joey_pizza.go_together" },
                { "text": "'乔伊，你说的不会又是那家免费续杯的自助餐厅吧？'", "next_node": "side_joey_pizza.tease" }
            ]
        },
        "go_together": {
            "text": "你们走了二十个街区，来到一家连招牌都没有的小店。乔伊用意大利语跟老板叽里咕噜说了一通（你怀疑有80%是瞎编的）。\n端上来的披萨薄底酥脆，芝士拉丝拉到天花板。乔伊咬了一口，眼眶居然红了：'这……这就是我外婆的味道。'\n'你外婆不是波兰人吗？'\n'闭嘴，吃你的披萨。'",
            "speaker": "环境叙述",
            "avatar": "assets/joey.svg",
            "emotion": "happy",
            "effects": { "relationships": { "joey": 8 }, "stats": { "stress": -15, "humor": 3 }, "cash": -8 },
            "choices": [
                { "text": "跟乔伊一起把整个披萨消灭干净", "next_node": "side_joey_pizza.ending_good" }
            ]
        },
        "tease": {
            "text": "乔伊一脸受伤：'你怎么能这么说！那家自助餐厅……好吧上次确实食物中毒了。但这次不一样！我用我的演员名誉担保！'\n他停顿了一下：'好吧，用钱德勒的名誉担保。'\n你们还是去了。披萨确实不错——虽然乔伊吃了三份才勉强停下。",
            "speaker": "环境叙述",
            "avatar": "assets/joey.svg",
            "effects": { "relationships": { "joey": 5 }, "stats": { "humor": 5, "stress": -10 }, "cash": -5 },
            "choices": [
                { "text": "看着乔伊心满意足地打嗝", "next_node": "side_joey_pizza.ending_good" }
            ]
        },
        "ending_good": {
            "text": "回公寓的路上，乔伊搭着你的肩膀：'你知道吗，能一起吃披萨的人才是真正的朋友。'\n他认真地看着你：'以后你就是我的披萨兄弟了。这可不是随便给的称号。'\n你觉得，这可能是你来纽约之后收到的最真诚的友谊认证。",
            "speaker": "乔伊",
            "avatar": "assets/joey.svg",
            "emotion": "happy",
            "effects": { "relationships": { "joey": 5 }, "stats": { "stress": -10 } },
            "choices": []
        }
    },
    "side_monica_cooking": {
        "start": {
            "text": "莫妮卡拦住了正要出门的你：'等等！你上次帮我收拾厨房的时候，我注意到你切洋葱的手法……简直惨不忍睹。'\n她双手叉腰，一副不容拒绝的样子：'从今天开始，我要教你做菜。这对你对我都有好处。'\n'对我有什么好处？'\n'你以后切洋葱不会哭得像个婴儿。'",
            "speaker": "莫妮卡",
            "avatar": "assets/monica.svg",
            "emotion": "happy",
            "effects": { "relationships": { "monica": 3 } },
            "choices": [
                { "text": "欣然接受：'好的，莫妮卡大厨！'", "next_node": "side_monica_cooking.accept" },
                { "text": "试图逃跑：'呃，我突然想起我有……'", "next_node": "side_monica_cooking.escape_fail" }
            ]
        },
        "accept": {
            "text": "莫妮卡满意地点头，然后掏出了一个巨大的文件夹——里面是她精心整理的《烹饪入门教程：从零到米其林》。\n'这是我花了三个通宵做的。每个步骤都有配图和精确到毫克的配料表。'\n你翻了翻，发现第37页居然有「如何正确握刀：力学分析图」。\n接下来的三个小时，你在莫妮卡的严格指导下（'不不不！顺时针搅拌！我说的是顺时针！'），做出了一份……勉强能吃的意大利面。",
            "speaker": "环境叙述",
            "avatar": "assets/monica.svg",
            "emotion": "happy",
            "background": "assets/bg_monica_room.svg",
            "effects": { "relationships": { "monica": 10 }, "stats": { "domestic": 10, "stress": 5 } },
            "choices": [
                { "text": "端着你的作品向大家炫耀", "next_node": "side_monica_cooking.ending_showoff" }
            ]
        },
        "escape_fail": {
            "text": "你刚转身，莫妮卡就像拎小鸡一样把你拽了回来。'别想跑！我已经把你的名字写在了我的教学计划表上！'\n她掏出一张Excel表格——上面密密麻麻排了十二周的课程。你看到了「第七周：法式甜点的精确温控」和「第十一周：分子料理入门」。\n'莫妮卡，我只是想学煮个方便面……'\n'基础不牢，地动山摇！'",
            "speaker": "莫妮卡",
            "avatar": "assets/monica.svg",
            "emotion": "angry",
            "effects": { "relationships": { "monica": 5 }, "stats": { "domestic": 5, "stress": 8 } },
            "choices": [
                { "text": "认命地系上围裙", "next_node": "side_monica_cooking.ending_showoff" }
            ]
        },
        "ending_showoff": {
            "text": "你端着一盘卖相一般但味道还行的意大利面走出厨房。乔伊尝了一口：'嗯……还不错！虽然比莫妮卡的差远了，但比我烤的袜子强多了。'\n莫妮卡骄傲地拍拍你的肩膀：'看吧，我就说你有潜力。下周二是甜点课，别迟到。'\n你感觉自己刚报名了一个无法退出的烹饪训练营。但说实话……还挺开心的。",
            "speaker": "环境叙述",
            "avatar": "assets/monica.svg",
            "emotion": "happy",
            "effects": { "relationships": { "monica": 5 }, "stats": { "domestic": 5, "stress": -10 } },
            "choices": []
        }
    },
    "side_chandler_joke": {
        "start": {
            "text": "钱德勒端着咖啡坐到你对面，一脸严肃：'我需要你的帮助。'\n你紧张起来：'怎么了？'\n'下周办公室有个搞笑比赛，奖品是一天带薪假。我需要一个搭档来测试我的笑话。你是我认识的人里唯一会笑我笑话的人——不是嘲笑的那种。'\n他停顿了一下：'虽然乔伊也会笑，但他连天气预报都能笑。'",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "effects": { "relationships": { "chandler": 3 } },
            "choices": [
                { "text": "'行，让我听听你的杀手锏。'", "next_node": "side_chandler_joke.hear_jokes" },
                { "text": "'我也可以参赛！我们来比一场！'", "next_node": "side_chandler_joke.competition" }
            ]
        },
        "hear_jokes": {
            "text": "钱德勒清了清嗓子，开始了他的表演：\n'我的老板让我做一份关于"团队精神"的报告。所以我把报告交给了别人做。'\n你笑了。\n'为什么电脑去看了医生？因为它得了病毒。'\n你礼貌地笑了。\n'我昨天去了一家"自助"餐厅，结果他们让我自己洗碗。'\n你笑出了声。钱德勒满意地点头：'不错，你的笑点和我一样低。我们是天生的搭档。'",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "emotion": "happy",
            "effects": { "relationships": { "chandler": 8 }, "stats": { "humor": 5, "stress": -15 } },
            "choices": [
                { "text": "帮他完善笑话的节奏", "next_node": "side_chandler_joke.ending_help" }
            ]
        },
        "competition": {
            "text": "钱德勒挑了挑眉：'哦？你想挑战笑话之王？好，来吧。'\n你们开始了即兴对决：\n你：'为什么莫妮卡的冰箱永远是满的？因为她连空气都要分类存放。'\n钱德勒：'为什么罗斯的婚姻这么短？因为他连结婚证都要写三篇论文来论证。'\n你：'为什么乔伊总是迟到？因为他的手表只显示披萨送达时间。'\n钱德勒大笑：'好吧，你赢了。但这是因为你的素材库太好了——住在他们隔壁简直是作弊。'",
            "speaker": "环境叙述",
            "avatar": "assets/chandler.svg",
            "emotion": "happy",
            "effects": { "relationships": { "chandler": 10 }, "stats": { "humor": 8, "stress": -15, "charm": 3 } },
            "choices": [
                { "text": "约定下次再战", "next_node": "side_chandler_joke.ending_rival" }
            ]
        },
        "ending_help": {
            "text": "你们花了整个下午完善笑话的节奏和时机。钱德勒最后站起来，郑重其事地伸出手：'谢谢你。有了你，我觉得这次比赛我至少能进前三。'\n他想了想：'如果赢了，我请你喝咖啡。如果输了……也请你喝咖啡，因为你需要安慰我。'\n你笑了。这大概就是钱德勒式的感谢方式。",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "emotion": "happy",
            "effects": { "relationships": { "chandler": 5 }, "stats": { "humor": 3, "stress": -10 } },
            "choices": []
        },
        "ending_rival": {
            "text": "钱德勒拍了拍你的肩膀：'你知道吗，能跟我过招的人不多。乔伊只会说"我不懂但很好笑"，罗斯会分析笑话的逻辑漏洞，而莫妮卡会说"这个笑点不够积极向上"。'\n他认真地看着你：'你是真正的对手，也是真正的搭档。以后办公室的搞笑比赛，我们组队。'\n你感觉自己刚通过了钱德勒·宾的友谊终极考核。",
            "speaker": "钱德勒",
            "avatar": "assets/chandler.svg",
            "emotion": "happy",
            "effects": { "relationships": { "chandler": 5 }, "stats": { "humor": 3, "charm": 3, "stress": -10 } },
            "choices": []
        }
    },
    // === 蝴蝶支线：午夜歌声 ===
    "side_phoenix_song": {
        "start": {
            "text": "深夜，你路过 Central Perk，发现里面还亮着灯。菲比独自坐在那张橙色沙发上，怀里抱着吉他，轻轻哼着一段没有歌词的旋律。\n她看到你，笑了：'你来了。我一直在等一个会听我说话的人。'\n她拨动琴弦：'还记得那天你说的话吗？关于钱德勒需要学会真诚……那一刻我就知道，你懂音乐是什么。来，帮我把这首歌唱完。'",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "effects": { "relationships": { "phoebe": 3 } },
            "choices": [
                { "text": "'好，我们一起写。'", "next_node": "side_phoenix_song.co_write" },
                { "text": "'你弹，我听着就好。'", "next_node": "side_phoenix_song.listen" }
            ]
        },
        "co_write": {
            "text": "你们坐在打烊的咖啡馆里，借着窗外路灯的光，一句一句地拼凑歌词。\n菲比弹了一个和弦：'这一句写——我们在深夜相遇，像两颗迷路的星星。'\n你接道：'但我们没有迷路，因为我们找到了彼此。'\n菲比愣住了，然后笑得像个孩子：'天哪，你居然有写歌的天赋！'\n窗外开始下雨，雨声打在玻璃上，成了最好的伴奏。",
            "speaker": "环境叙述",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "effects": { "relationships": { "phoebe": 10 }, "stats": { "charm": 5, "stress": -20 } },
            "choices": [
                { "text": "在雨声中，听菲比唱完整首歌", "next_node": "side_phoenix_song.ending_good" }
            ]
        },
        "listen": {
            "text": "菲比闭上眼睛，手指在琴弦上跳跃。没有歌词，只有旋律——时而低沉如叹息，时而明亮如笑声。\n你发现这首歌里有罗斯离婚的哀伤，有莫妮卡的倔强，有钱德勒的自嘲，有乔伊的天真，有瑞秋的勇气。\n还有你——一个闯入这群人生活的陌生人，却成了他们故事的一部分。\n菲比睁开眼：'这首歌，我叫它《第六人》。'\n'可是我是第七人。'\n'没关系，在音乐里，每个人都是第一人。'",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "effects": { "relationships": { "phoebe": 8 }, "stats": { "stress": -15, "charm": 3 } },
            "choices": [
                { "text": "在余音中，静静微笑", "next_node": "side_phoenix_song.ending_good" }
            ]
        },
        "ending_good": {
            "text": "天快亮了。菲比把吉他放回琴盒，认真地看着你：'你知道吗，我给很多人唱过歌，但大多数人只听到跑调和奇怪的歌词。只有你会停下来，真正地听。'\n她站起来，在你额头上轻轻弹了一下：'这是音乐精灵的祝福。从今以后，你的耳朵会被保护，永远不会被无聊的噪音污染。'\n你觉得，这可能是你收到过的最菲比的礼物。\n\n🎵 解锁成就：午夜知音",
            "speaker": "菲比",
            "avatar": "assets/phoebe.svg",
            "emotion": "happy",
            "effects": { "relationships": { "phoebe": 5 }, "stats": { "stress": -10 }, "traits": ["午夜知音"] },
            "choices": []
        }
    }
};

// ============================================================
// 回忆相册数据 (P1-5)
// ============================================================
const ALBUM_DATA = {
    characters: [
        { id: "char_monica_10",   char: "monica",   threshold: 10,  title: "莫妮卡的规矩",     text: "她给你列了一张'来我家的12条规矩'，其中第7条是'进门必须闻一下空气清新剂'。你觉得她在测试你的服从性。" },
        { id: "char_monica_25",   char: "monica",   threshold: 25,  title: "盖勒家的感恩节",   text: "莫妮卡邀请你参加感恩节晚餐。你帮她削了30个土豆。她的妈妈在电话里问'那个帮忙削土豆的人是谁'，莫妮卡骄傲地回答：'我的人。'" },
        { id: "char_monica_50",   char: "monica",   threshold: 50,  title: "永远的家人",       text: "莫妮卡把4号公寓的一把钥匙交给你。不是备用钥匙——是正式的。'你随时可以来，'她说，'但请记得换鞋。'" },
        { id: "char_chandler_10", char: "chandler", threshold: 10,  title: "钱德勒的工作",     text: "你问钱德勒是做什么的。他停顿了五秒：'统计和数据重组……算了，连我自己都不知道自己在干嘛。'" },
        { id: "char_chandler_25", char: "chandler", threshold: 25,  title: "感恩节的火鸡",     text: "钱德勒告诉你他最害怕感恩节——因为有一年他爸妈在他吃火鸡的时候宣布离婚。'从那以后，火鸡对我来说就不仅仅是火鸡了。'" },
        { id: "char_chandler_50", char: "chandler", threshold: 50,  title: "最佳损友",         text: "钱德勒看着你认真地说：'我这辈子说过最好笑的笑话，就是我自己的人生。但你让我觉得，这个笑话其实没那么糟。'" },
        { id: "char_joey_10",     char: "joey",     threshold: 10,  title: "乔伊的冰箱",       text: "你打开了乔伊的冰箱。里面只有啤酒和一盒标注了'乔伊勿动'的三明治——当然，那是他自己写的。" },
        { id: "char_joey_25",     char: "joey",     threshold: 25,  title: "试镜的秘密",       text: "乔伊告诉你他试镜的秘诀：'他们要悲伤的，你就想想最后一块披萨被别人吃了。要愤怒的，就想两次。'" },
        { id: "char_joey_50",     char: "joey",     threshold: 50,  title: "兄弟的承诺",       text: "乔伊把你拉到沙发上：'从今天起，这个座位永远给你留着。不管你什么时候来，这里都是你的位置。'" },
        { id: "char_phoebe_10",   char: "phoebe",   threshold: 10,  title: "菲比的前世",       text: "菲比认真地告诉你，她的灵媒祖母说她前世是一只猫。'所以我特别能理解猫的感受。这也是我唱《臭臭猫》的原因。'" },
        { id: "char_phoebe_25",   char: "phoebe",   threshold: 25,  title: "街头智慧",         text: "菲比教你在纽约生存的三条规则：1. 不要跟穿西装的鸽子说话 2. 永远相信直觉 3. 如果有人请你吃东西，先闻一下。" },
        { id: "char_phoebe_50",   char: "phoebe",   threshold: 50,  title: "灵魂伴侣",         text: "菲比为你写了一首歌：'你来到纽约~口袋里只有梦想~但你有六个朋友~所以你什么都不缺~'她弹完最后一个和弦：'这是宇宙安排的。'" },
        { id: "char_ross_10",     char: "ross",     threshold: 10,  title: "古生物学之爱",     text: "罗斯给你展示了他办公室里的化石收藏。其中一块标着'1987年初恋纪念'——那是他高中时送给暗恋对象的，被退回来了。" },
        { id: "char_ross_25",     char: "ross",     threshold: 25,  title: "离婚博物馆",       text: "罗斯苦笑：'我有三次离婚经历，每一段都是一部化石——压在地层里，偶尔被翻出来供人参观。'" },
        { id: "char_ross_50",     char: "ross",     threshold: 50,  title: "命名的荣誉",       text: "罗斯在博物馆为你申请了一块化石的命名权。'第七人三叶虫，'他骄傲地念着，'它会永远在那里。就像我们的友谊。'" },
        { id: "char_rachel_10",   char: "rachel",   threshold: 10,  title: "信用卡剪碎日",     text: "瑞秋描述她剪碎信用卡那天的感受：'就像把安全网剪掉了。但奇怪的是，我落地的时候发现——地其实没那么远。'" },
        { id: "char_rachel_25",   char: "rachel",   threshold: 25,  title: "时尚的觉醒",       text: "瑞秋告诉你她第一次自己买鞋的经历：'我在鞋店站了两个小时，最后买了一双$30的平底鞋。那是我人生中最贵的$30——因为它代表自由。'" },
        { id: "char_rachel_50",   char: "rachel",   threshold: 50,  title: "最好的朋友",       text: "瑞秋在橙色沙发上靠着你的肩膀：'你知道吗，我以前觉得朋友就是一起逛街的人。但你让我知道，真正的朋友是在你最狼狈的时候，依然选择坐在你身边的人。'" }
    ],
    cg: [
        { id: "cg_prelude_shout",    node: "ep1_0_prelude.route_shout",      title: "走廊初遇",       text: "纸箱破裂，零食散落一地。钱德勒靠在门框上，乔伊盯着你的多力多滋。这就是你纽约生活的开始。" },
        { id: "cg_prelude_clean",    node: "ep1_0_prelude.route_clean",      title: "强迫症认证",     text: "你蹲在地上按颜色分拣饼干渣。莫妮卡打开门的那一刻，她知道——她找到了同类。" },
        { id: "cg_pilot_arrive",     node: "ep1_1_pilot.rachel_arrive",      title: "落跑新娘",       text: "穿着婚纱的瑞秋冲进咖啡馆，雨水顺着她的面纱滴落。六个人的命运在这一刻交汇。" },
        { id: "cg_sonogram",         node: "ep1_2_sonogram.start",           title: "新生命的震动",   text: "B超室里的沉默。罗斯看着屏幕，钱德勒握紧了拳头。一个新生命正在到来。" },
        { id: "cg_thumb",            node: "ep1_3_thumb.start",              title: "大拇指传奇",     text: "钱德勒被困在ATM隔间里，外面是一个持枪的女人。他低头看了看自己的大拇指——上面画着一张脸。" },
        { id: "cg_stephanopoulos",   node: "ep1_4_stephanopoulos.start",     title: "冰球之夜",       text: "冰球场上的怒火。罗斯把球砸向了柱子，然后转身面对所有人。抓马指数：MAX。" },
        { id: "cg_blackout",         node: "ep1_7_blackout.start",           title: "停电的纽约",     text: "整个城市陷入黑暗。但在4号公寓里，六支蜡烛照亮了六张脸。有些故事，只在黑暗中才能说出口。" },
        { id: "cg_newyear",          node: "ep1_10_newyear.start",           title: "新年钟声",       text: "五、四、三、二、一——新年快乐。六个人拥抱在一起。这是你在纽约的第一个新年，但绝不是最后一个。" },
        { id: "cg_true_ending",      node: "__true_ending__",               title: "挚友永恒",       text: "橙色沙发上挤了七个人。没有人抱怨太挤——因为真正的朋友之间，从来不需要多余的空间。你看着这六张笑脸，终于明白：纽约最贵的不是公寓，是这些愿意为你腾出位置的人。" }
    ],
    secrets: [
        { id: "secret_monica_tea",      char: "monica",   title: "莫妮卡的秘密",     text: "你发现莫妮卡有一个秘密抽屉，里面装满了各种标签贴纸——按照颜色、形状和字母顺序排列。她说这是'应急储备'。" },
        { id: "secret_chandler_cry",    char: "chandler", title: "钱德勒的眼泪",     text: "凌晨三点，你路过走廊听到钱德勒的公寓里传来轻微的抽泣声。第二天他见到你，笑着说'昨晚看了一部烂喜剧，笑哭了。'" },
        { id: "secret_joey_audition",   char: "joey",     title: "乔伊的试镜日记",   text: "你在沙发缝里发现了一本小笔记本。乔伊在里面记录了每一次被拒绝的试镜——共247次。每一页最后都写着'但下一次会成功'。" },
        { id: "secret_phoebe_guitar",   char: "phoebe",   title: "菲比的第一把吉他",  text: "菲比告诉你，她的第一把吉他是在垃圾桶里捡到的。'只有四根弦，但我用它写出了《臭臭猫》。少两根弦，多两倍灵魂。'" },
        { id: "secret_ross_diary",      char: "ross",     title: "罗斯的恐龙日记",   text: "罗斯从8岁开始写'恐龙日记'——每天记录一种恐龙的习性。现在已经写到了第7422天。他不好意思地承认：'这是我坚持最久的事情。'" },
        { id: "secret_rachel_letter",   char: "rachel",   title: "瑞秋未寄出的信",   text: "你帮瑞秋整理房间时发现了一封写给父亲的信。信里写着：'爸，我不是不想回来，但我终于找到了自己想成为的人。'" }
    ]
};

// 用 Set 缓存所有 album 条目 ID（快速查找）
const _ALBUM_IDS_SET = new Set(
    [...ALBUM_DATA.characters, ...ALBUM_DATA.cg, ...ALBUM_DATA.secrets].map(e => e.id)
);

// ============================================================
// ============================================================
// 日常模式地图配置 (v5.0 融合模式)
// ============================================================
const DAILY_MAP = [
    {
        location: "☕ 中央公园咖啡馆",
        bg: "assets/bg_central.svg",
        cssClass: "loc-cafe",
        color: "#D4A574",
        mapX: "25%", mapY: "75%",
        actions: [
            {
                id: "work_cafe",
                name: "兼职端盘子",
                ap: -1,
                condition: { stats_min: { fitness: 5 } },
                effects: { cash: 15, stats: { stress: 10, fitness: 2 }, energy: -8, social: 3 },
                text: "你在这里端了几个小时盘子。瑞秋把订单弄乱了，古恩瑟翻了个白眼，但你还是拿到了一点小费。",
                textVariants: [
                    "今天客人不多，你趁机偷喝了半杯没人认领的拿铁。古恩瑟假装没看见。",
                    "一个客人抱怨咖啡太凉，你灵机一动说'这是纽约最新的冰萃风格'。他居然信了。",
                    "瑞秋今天居然没搞砸任何订单。整个咖啡馆弥漫着一种不正常的平静。"
                ],
                dialogue: [
                    { speaker: "瑞秋", text: "等等，3号桌点的是卡布奇诺还是拿铁来着？", avatar: "assets/rachel.svg" },
                    { speaker: "古恩瑟", text: "……是美式。你刚才当着他的面把糖倒进了咖啡壶里。" },
                    { speaker: "环境叙述", text: "你默默叹了口气。这就是在中央公园咖啡馆打工的日常。" }
                ],
                dialogueVariants: [
                    [
                        { speaker: "客人", text: "你好，我要一杯……呃……就是那种上面有白色泡沫的。", avatar: "assets/player.png" },
                        { speaker: "环境叙述", text: "你花了五分钟才搞明白他要的是卡布奇诺。服务业的日常。" }
                    ],
                    [
                        { speaker: "瑞秋", text: "我刚打碎了第三个杯子。你觉得古恩瑟会发现吗？", avatar: "assets/rachel.svg" },
                        { speaker: "古恩瑟", text: "我已经发现了。杯子的费用从你工资里扣。", avatar: "assets/player.png" },
                        { speaker: "环境叙述", text: "瑞秋的表情像是世界末日。你默默递给她一个扫把。" }
                    ]
                ]
            },
            {
                id: "chill_cafe",
                name: "抢占橙色沙发",
                ap: -1,
                condition: { stats_min: { charm: 5 } },
                effects: { cash: -4, stats: { stress: -15 }, energy: 5 },
                text: "一杯拿铁，一个靠窗的座位。听着菲比弹吉他，你感觉纽约的节奏慢了下来。",
                textVariants: [
                    "你蜷缩在那张著名的橙色沙发上，看着窗外的行人匆匆走过。每个人都有目的地，而你选择哪里也不去。",
                    "今天沙发的争夺战格外激烈——你和一个不认识的家伙同时坐下，最后你们决定共享。纽约人的默契。",
                    "你点了杯美式，翻开一本从莫妮卡那里借来的书。虽然看了三页就睡着了，但这是高质量的午睡。"
                ]
            },
            {
                id: "listen_phoebe",
                name: "听菲比唱《臭臭猫》",
                ap: -1,
                condition: { stats_min: { humor: 5 } },
                effects: { stats: { humor: 5, stress: -10, luck: 1 }, relationships: { phoebe: 2 }, social: 3 },
                text: "菲比抱着吉他，深情地唱起了她的代表作。虽然歌词令人费解，但你发现自己竟然跟着打起了拍子。",
                textVariants: [
                    "今天菲比唱了一首新歌：《冻僵的猫》。据说是《臭臭猫》的冬季特别版。旁边桌的客人默默戴上了耳机。",
                    "菲比边弹吉他边跟你讲她新歌的灵感：'昨晚我梦见一只猫在弹钢琴，它弹得比我好。所以我写了这首歌来打败它。'",
                    "你闭上眼睛听着菲比的歌声。虽然跑调了三次，但有一种奇怪的治愈感。这就是菲比的魔力。"
                ],
                dialogue: [
                    { speaker: "菲比", text: "♪ Smelly cat, smelly cat, what are they feeding you~ ♪", avatar: "assets/phoebe.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "旁边桌的客人露出了困惑的表情，但菲比完全不在意。这就是她的魅力所在。" }
                ]
            },
            {
                id: "open_mic",
                name: "上台客串脱口秀",
                ap: -1,
                condition: { stats_min: { humor: 30 } },
                effects: { cash: 5, stats: { charm: 5, stress: -10 }, relationships: { chandler: 2 }, energy: -5, social: 3 },
                text: "你讲了几个钱德勒教你的地狱笑话，居然收到了几块钱的打赏！"
            },
            {
                id: "rachel_free_coffee",
                name: "瑞秋请你喝咖啡",
                ap: -1,
                condition: { flag_required: "helped_rachel_move", flag_forbidden: "mocked_rachel_cards", day_min: 10 },
                effects: { cash: 5, relationships: { rachel: 3 }, social: 3 },
                text: "瑞秋看到你走进来，笑着递给你一杯拿铁：'上次搬家你帮了大忙，这杯算我的！'",
                dialogue: [
                    { speaker: "瑞秋", text: "嘿！等等，这杯我请！你上次帮我剪卡的时候，我就决定以后要报答你。", avatar: "assets/rachel.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "古恩瑟在吧台后面翻了个白眼，但瑞秋已经把咖啡塞到你手里了。免费的咖啡果然更好喝。" }
                ]
            },
            {
                id: "bartend_cafe",
                name: "客串调酒师",
                ap: -1,
                condition: { stats_min: { cooking: 25 } },
                effects: { cash: 25, stats: { stress: 15, charm: 3, cooking: 2 }, energy: -10, social: 3 },
                text: "古恩瑟破例让你试试调酒。你凭手感调出一杯像样的长岛冰茶，小费比端盘子翻了一倍。",
                dialogue: [
                    { speaker: "古恩瑟", text: "……居然没调坏。行，今天吧台归你了。", avatar: "assets/player.png" },
                    { speaker: "环境叙述", text: "你小心翼翼地摇着调酒壶，感觉自己像个真正的纽约调酒师。虽然主要是因为古恩瑟在旁边盯着你。" }
                ]
            },
            {
                id: "manage_cafe",
                name: "管理咖啡馆（高级打工）",
                ap: -1,
                condition: { career_min: { cafe: 3 } },
                effects: { cash: 40, stats: { stress: 20, charm: 5, cooking: 3 }, energy: -10, social: 5 },
                text: "你接管了咖啡馆的日常运营，安排排班、处理客诉、优化菜单。古恩瑟终于可以安心擦杯子了。"
            },
            {
                id: "cafe_couple_banter",
                name: "围观情侣拌嘴",
                ap: -1,
                condition: { npcRelation_min: { monica_chandler: 40 } },
                effects: { stats: { humor: 5, stress: -10 }, relationships: { monica: 2, chandler: 2 }, social: 3 },
                text: "莫妮卡和钱德勒又在咖啡馆拌嘴了。钱德勒说莫妮卡的清洁清单比他的报税单还长，莫妮卡说至少她的清单不会被退回来。你和其他人笑成一团。"
            }
        ]
    },
    {
        location: "🚪 4号公寓（莫妮卡家）",
        bg: "assets/bg_monica_room.svg",
        cssClass: "loc-monica",
        color: "#E88DB5",
        mapX: "28%", mapY: "40%",
        actions: [
            {
                id: "clean_monica",
                name: "帮莫妮卡深度清洁",
                ap: -1,
                condition: { stats_min: { domestic: 10 } },
                effects: { stats: { domestic: 5, stress: 5, cooking: 2, fitness: 3 }, relationships: { monica: 3 }, energy: -8, social: 3 },
                text: "莫妮卡对你擦玻璃的手法表示了极其严苛的赞赏。",
                dialogue: [
                    { speaker: "莫妮卡", text: "天哪，你竟然连茶几底下的死角都擦了！你是上帝派来的清洁天使吗？！", avatar: "assets/monica.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "莫妮卡激动得差点把消毒喷雾喷到你脸上。你觉得自己可能打开了什么潘多拉的盒子。" }
                ]
            },
            {
                id: "eat_monica",
                name: "蹭饭",
                ap: -1,
                condition: { relationship_min: 15, character: "monica", stats_min: { cooking: 8 } },
                effects: { stats: { stress: -25 }, energy: 25, social: 3 },
                text: "莫妮卡的千层面治愈了你疲惫的灵魂。",
                dialogue: [
                    { speaker: "莫妮卡", text: "来，尝尝我新改良的配方。这次我少放了一克盐，多烤了两分钟。", avatar: "assets/monica.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "你咬了一口，感觉整个人都被治愈了。这就是莫妮卡·盖勒的魔法。" }
                ]
            },
            {
                id: "chat_rachel",
                name: "陪瑞秋看时尚杂志",
                ap: -1,
                condition: { stats_min: { charm: 8 } },
                effects: { stats: { charm: 5 }, relationships: { rachel: 2 }, cash: -2, social: 3 },
                text: "瑞秋拉着你翻了整整一个小时的《Vogue》，你对时尚的理解从'穿暖'进化到了'穿好看'。",
                dialogue: [
                    { speaker: "瑞秋", text: "你看这条裙子！如果我们凑钱买，我可以改成两种穿法！", avatar: "assets/rachel.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "你看了看价格标签，决定假装没听见。但瑞秋已经把你的钱包掏出来了。" }
                ]
            },
            {
                id: "taste_test",
                name: "充当暗黑料理小白鼠",
                ap: -1,
                condition: { relationship_min: 30, character: "monica" },
                effects: { stats: { domestic: 5, stress: 15, cooking: 3 }, relationships: { monica: 5 }, energy: -3, social: 3, flags: { ate_monica_dark_food: true } },
                text: "莫妮卡逼你试吃她加了芥末和肉豆蔻的洋葱塔。你的味蕾崩溃了，但她非常感激你的奉献。"
            },
            {
                id: "cooking_class",
                name: "莫妮卡私人烹饪课",
                ap: -1,
                condition: { flag_required: "ate_monica_dark_food" },
                effects: { stats: { domestic: 2, cooking: 5 }, relationships: { monica: 2 }, energy: -5, social: 3 },
                text: "因为你上次勇敢地试吃了黑暗料理，莫妮卡决定正式收你为徒。今天教你做意大利肉酱面——这次没有芥末。",
                dialogue: [
                    { speaker: "莫妮卡", text: "记住，肉酱的关键是慢炖！不是你上次那种大火猛攻，把锅底烧穿的做法。", avatar: "assets/monica.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "今天的烹饪课出奇地顺利。你只烧焦了一点点，莫妮卡感动得差点颁给你一个毕业证书。" }
                ]
            },
            {
                id: "heavy_lifting",
                name: "帮莫妮卡搬重物",
                ap: -1,
                condition: { stats_min: { fitness: 20 } },
                effects: { stats: { fitness: 3, stress: 8 }, relationships: { monica: 4 }, energy: -10, social: 3 },
                text: "莫妮卡买了一台新的立式搅拌机，但快递只送到楼下。你二话不说扛上了四楼。莫妮卡看你的眼神从'邻居'升级到了'恩人'。",
                dialogue: [
                    { speaker: "莫妮卡", text: "天哪！你一个人搬上来的？！等等我去给你倒水！不，倒果汁！不，做一顿饭！", avatar: "assets/monica.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "你喘着粗气坐在厨房椅子上。这台搅拌机比你想象的重三倍。但莫妮卡端出的千层面让一切都值了。" }
                ]
            },
            {
                id: "monica_dinner_party",
                name: "六人聚餐之夜",
                ap: -2,
                condition: { npcRelation_min: { monica_chandler: 30, joey_chandler: 40 } },
                effects: { stats: { stress: -20, humor: 5, cooking: 3 }, relationships: { monica: 3, chandler: 2, joey: 2, ross: 1, rachel: 1, phoebe: 1 }, social: 5, cash: -5 },
                text: "莫妮卡主持了一场六人聚餐。你帮忙打下手，钱德勒讲笑话暖场，乔伊一个人吃掉了三份千层面。这才是纽约生活该有的样子。"
            }
        ]
    },
    {
        location: "🛋️ 3号公寓（乔伊家）",
        bg: "assets/bg_hallway.svg",
        cssClass: "loc-joey",
        color: "#F5C96B",
        mapX: "72%", mapY: "40%",
        actions: [
            {
                id: "foosball",
                name: "决战桌上足球",
                ap: -1,
                condition: { stats_min: { fitness: 8 } },
                effects: { stats: { humor: 5, stress: -10, fitness: 2 }, energy: -3, social: 3 },
                text: "你和乔伊在桌上足球桌上大战了三百回合。",
                textVariants: [
                    "今天的桌上足球比赛异常激烈。乔伊甚至给他的球员起了名字——'旋风左脚'和'死亡右翼'。",
                    "你使出了一记完美的旋转射门。乔伊目瞪口呆：'你是不是背着我偷偷练了？！'",
                    "钱德勒在旁边解说：'哦！精彩的犯规！等等，桌上足球有犯规吗？'你和乔伊同时无视了他。"
                ],
                dialogue: [
                    { speaker: "乔伊", text: "看我的旋转射门！没人能挡住我的……呃……那个小塑料人！", avatar: "assets/joey.svg", emotion: "happy" },
                    { speaker: "钱德勒", text: "你刚才差点把桌子掀了。这不叫射门，这叫暴力拆迁。", avatar: "assets/chandler.svg" },
                    { speaker: "环境叙述", text: "最终比分 10:8，你险胜。乔伊不服气地要求再来一局。" }
                ],
                dialogueVariants: [
                    [
                        { speaker: "乔伊", text: "等等，我刚才进了几个？我数到第六个就忘了。", avatar: "assets/joey.svg" },
                        { speaker: "钱德勒", text: "两个。你进了两个。其他八个都是他进的。", avatar: "assets/chandler.svg" },
                        { speaker: "乔伊", text: "……我们重新开始。这次我认真数。", avatar: "assets/joey.svg", emotion: "happy" }
                    ]
                ]
            },
            {
                id: "watch_tv_joey",
                name: "瘫沙发看《护滩使者》",
                ap: -1,
                effects: { stats: { stress: -15 }, energy: 10 },
                text: "你和乔伊、钱德勒一起瘫在真皮沙发上，看着电视里 Baywatch 的慢动作奔跑。没人说话，但这种沉默很舒服。",
                textVariants: [
                    "乔伊指着电视里的某个角色：'我上个月试镜的就是这个角色！他们说我'太有深度了'。'钱德勒：'他们说的可能是你的肚腩。'",
                    "你们三个看着看着就睡着了。醒来时电视已经在播凌晨的购物广告，乔伊正在梦里跟电视购物主持人讨价还价。",
                    "今天播的是经典重播。乔伊坚持说他在背景里看到了自己，但那明明是个金发女郎。"
                ]
            },
            {
                id: "order_pizza",
                name: "赞助披萨外卖",
                ap: -1,
                condition: { cash_min: 10 },
                effects: { cash: -10, relationships: { joey: 8, chandler: 5 }, stats: { stress: -10 }, energy: 10, social: 3 },
                text: "你豪气地掏出 $10 请客。乔伊感动得差点亲你。",
                textVariants: [
                    "你点了双份芝士披萨。乔伊看到外卖小哥的瞬间，眼睛亮得像看到了圣诞老人。",
                    "今天披萨送得特别快。乔伊：'这就是爱的速度。'钱德勒：'这是因为他们终于把你列入了VIP客户名单。'",
                    "你刚掏出钱包，乔伊已经把盘子摆好了。他的准备速度比你付款还快。"
                ],
                dialogue: [
                    { speaker: "乔伊", text: "兄弟！你就是我的英雄！来，最大那块归你！", avatar: "assets/joey.svg", emotion: "happy" },
                    { speaker: "钱德勒", text: "乔伊上次说'最大那块归你'的时候，我拿到的是最小的。", avatar: "assets/chandler.svg" },
                    { speaker: "环境叙述", text: "你们三个一边吃披萨一边争论到底谁吃的最多。这就是纽约的夜晚。" }
                ]
            },
            {
                id: "chandler_late_night",
                name: "钱德勒的午夜脱口秀",
                ap: -1,
                condition: { flag_required: "helped_chandler_yemen", relationship_min: 20, character: "chandler" },
                effects: { stats: { humor: 8, stress: -10 }, relationships: { chandler: 5 }, energy: -3, social: 3 },
                text: "因为当初你给了钱德勒那个'去也门'的馊主意，他觉得你是最懂他幽默的人。深夜，他在沙发上即兴表演了一段单口喜剧——主题是'如何用逃跑解决一切人生问题'。",
                dialogue: [
                    { speaker: "钱德勒", text: "各位观众，今晚的主题是——逃避。第一课：当你的女朋友问'我们谈谈'的时候，正确的回答是'好的，我去收拾行李。'", avatar: "assets/chandler.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "你笑得前仰后合。钱德勒难得露出了不需要用自嘲来掩饰的真心笑容。" }
                ]
            },
            {
                id: "rehearse_lines",
                name: "陪乔伊对剧本",
                ap: -1,
                condition: { relationship_min: 20, character: "joey", stats_min: { humor: 10, charm: 10 } },
                effects: { stats: { charm: 5, stress: 5, fitness: 1 }, relationships: { joey: 5 }, energy: -5, social: 3 },
                text: "你演一个被谋杀的医生，乔伊演凶手。他入戏太深，差点真把你掐死。"
            }
        ]
    },
    {
        location: "🦖 自然历史博物馆",
        bg: "assets/bg_central.svg",
        cssClass: "loc-museum",
        color: "#7CB8E4",
        mapX: "50%", mapY: "20%",
        actions: [
            {
                id: "listen_ross",
                name: "听罗斯讲白垩纪化石",
                ap: -1,
                condition: { stats_min: { charm: 8 } },
                effects: { stats: { charm: 5, stress: 15 }, relationships: { ross: 3 }, social: 3 },
                text: "罗斯拉着你在化石展厅里讲了整整一个小时。",
                textVariants: [
                    "罗斯今天讲的是恐龙的交配习性。你表示'这个话题是不是有点太详细了'，但罗斯已经完全沉浸在学术世界里。",
                    "你站在一块腕足动物化石前，罗斯滔滔不绝地讲了四十分钟。你只听懂了最后一句：'所以这就是为什么我的前妻们都不理解我。'",
                    "罗斯兴奋地指着一块化石：'看！这是我亲自参与修复的！'你看了看旁边的介绍牌，上面写的是实习生的名字。你选择不说破。"
                ],
                dialogue: [
                    { speaker: "罗斯", text: "你看这块化石！这是霸王龙的第三颗臼齿！你知道它意味着什么吗？", avatar: "assets/ross.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "你不知道，但你努力摆出了'我很感兴趣'的表情。罗斯越讲越兴奋，你越听越困。" },
                    { speaker: "环境叙述", text: "但看到罗斯终于露出了离婚以来的第一个真心笑容，你觉得这一个小时的酷刑是值得的。" }
                ]
            },
            {
                id: "ross_fossil_lecture",
                name: "罗斯的私人化石讲座",
                ap: -1,
                condition: { flag_required: "comforted_ross_carol", relationship_min: 15, character: "ross" },
                effects: { stats: { charm: 3, stress: -5 }, relationships: { ross: 5 }, energy: -3, social: 3 },
                text: "因为你当初在B超事件中默默递水支持了罗斯，他把你当成了知己。今天他专门给你开了一场私人化石讲座，还允许你亲手触摸一块三叶虫化石。",
                dialogue: [
                    { speaker: "罗斯", text: "你知道吗？这块化石是我在研究生时期亲手挖出来的。我只允许我信任的人碰它。", avatar: "assets/ross.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "罗斯讲解的时候眼里闪着光。你第一次觉得听恐龙故事是一件幸福的事。" }
                ]
            },
            {
                id: "work_museum",
                name: "帮忙整理恐龙骨架",
                ap: -1,
                condition: { relationship_min: 20, character: "ross", stats_min: { fitness: 10 } },
                effects: { cash: 20, stats: { stress: 10, charm: 3, fitness: 4 }, energy: -8, social: 3 },
                text: "罗斯给你争取到了一份博物馆的临时工作。虽然只是搬箱子和擦展柜，但时薪比端盘子高多了。",
                dialogue: [
                    { speaker: "罗斯", text: "小心！那块化石有六千五百万年的历史了！比我的婚姻还脆弱！", avatar: "assets/ross.svg", emotion: "shocked" },
                    { speaker: "环境叙述", text: "你小心翼翼地把箱子放下。罗斯松了一口气，拍了拍你的肩膀：'你比我的研究生靠谱多了。'" }
                ]
            },
            {
                id: "premium_work_museum",
                name: "主导化石修复（高级打工）",
                ap: -2,
                condition: { relationship_min: 40, character: "ross", stats_min: { charm: 20, fitness: 15 }, flag_forbidden: "ross_fossil_mocked" },
                effects: { cash: 50, stats: { stress: 25 }, relationships: { ross: 5 }, energy: -10, social: 3 },
                text: "你小心翼翼地粘好了一块三叶虫化石，罗斯甚至想把你的名字写进他的论文致谢里。"
            },
            {
                id: "curate_museum",
                name: "策划特展（馆长级）",
                ap: -2,
                condition: { career_min: { museum: 3 } },
                effects: { cash: 80, stats: { stress: 30, charm: 5, luck: 3 }, relationships: { ross: 8 }, energy: -12, social: 5 },
                text: "你策划的「恐龙与人类」特展大获成功。罗斯在开幕式上激动地宣布你为博物馆的荣誉策展人。"
            }
        ]
    },
    {
        location: "🛍️ 纽约街头",
        bg: "assets/bg_hallway.svg",
        cssClass: "loc-street",
        color: "#A89F94",
        mapX: "80%", mapY: "75%",
        actions: [
            {
                id: "street_walk",
                name: "街头漫步",
                ap: -1,
                effects: { energy: -3, stats: { fitness: 2, luck: 1 } },
                text: "你在纽约的街头闲逛，看看会发生什么。",
                textVariants: [
                    "你在街角看到一个街头艺人用垃圾桶演奏贝多芬。你给了他一块钱，他回了你一个飞吻。",
                    "一个西装革履的男人边走边打电话，结果撞上了路灯柱。纽约的日常，你见怪不怪了。",
                    "你路过一家宠物店，橱窗里的小狗对你摇了摇尾巴。你差点冲动消费，但想起了莫妮卡说的'预算'。",
                    "今天纽约的天气好得不像话。你怀疑这是老天爷在为明天的暴雨做补偿。"
                ]
            },
            {
                id: "flea_market",
                name: "逛复古跳蚤市场",
                ap: -1,
                condition: { cash_min: 20, stats_min: { luck: 8 } },
                effects: { cash: -20, energy: -3, stats: { luck: 1 } },
                text: "你在跳蚤市场淘到了一件有趣的旧物。"
            },
            {
                id: "lucky_find",
                name: "跳蚤市场捡漏",
                ap: -1,
                condition: { stats_min: { luck: 15 }, cash_min: 10 },
                effects: { cash: -10, stats: { luck: 2 }, energy: -3 },
                text: "凭借敏锐的直觉，你在跳蚤市场的角落发现了一件被低估的古董——转手就赚了一笔！",
                dialogue: [
                    { speaker: "摊主", text: "这个？这个五块钱拿走。放了三年没人要。", avatar: "assets/player.png" },
                    { speaker: "环境叙述", text: "你拿着它走进旁边的古董店，老板眼睛都亮了。你忍住没笑出声。" }
                ]
            },
            {
                id: "luxury_spa",
                name: "去水疗中心挥霍",
                ap: -1,
                condition: { cash_min: 80, stats_min: { charm: 15 } },
                effects: { cash: -80, stats: { stress: -80, charm: 10 }, energy: 30 },
                text: "你花重金做了一个全身热石SPA。你的钱包在流血，但你的灵魂得到了彻底的升华！"
            }
        ]
    },
    {
        location: "🏠 第七人公寓",
        bg: "assets/bg_hallway.svg",
        cssClass: "loc-home",
        color: "#B8A9E8",
        mapX: "50%", mapY: "58%",
        actions: [
            {
                id: "sleep",
                name: "蒙头大睡",
                ap: -1,
                effects: { stats: { stress: -25 }, energy: 40 },
                text: "你拉上窗帘，把自己扔进被窝。梦里没有账单，没有压力，只有纽约的霓虹灯在窗外闪烁。",
                textVariants: [
                    "你一觉睡到自然醒。窗外传来莫妮卡和罗斯的争吵声——完美的纽约闹钟。",
                    "你做了个梦，梦见自己变成了中央公园咖啡馆的橙色沙发。所有人都想坐在你身上。这梦真奇怪。",
                    "半夜被隔壁乔伊家的桌上足球声吵醒，你翻了个身继续睡。在纽约，你学会了在任何噪音中入睡。"
                ]
            },
            {
                id: "organize",
                name: "整理房间",
                ap: -1,
                condition: { stats_min: { domestic: 5 } },
                effects: { stats: { domestic: 3, stress: -10, cooking: 1 }, energy: -3 },
                text: "你把纸箱里的东西一一归位。虽然房间还是很小，但至少看起来像个家了。",
                textVariants: [
                    "你在床底下找到了一只失踪已久的袜子。它已经和灰尘融为一体，成为了新的生态系统。",
                    "你把书架整理了一遍，发现三本从未读过的书和一张写着'减肥计划'的纸条。你选择性地忽略了后者。",
                    "今天你挑战了厨房——虽然只是把过期的麦片扔掉，但这就是进步。"
                ]
            },
            {
                id: "eat_home",
                name: "叫外卖补充体力",
                ap: -1,
                condition: { cash_min: 8, stats_min: { cooking: 5 } },
                effects: { cash: -8, energy: 30, stats: { stress: -5 } },
                text: "你点了一份外卖套餐，狼吞虎咽地吃完。体力恢复了不少。",
                textVariants: [
                    "你叫了一份中餐外卖。宫保鸡丁配白米饭，纽约的经典穷人套餐。",
                    "外卖小哥按门铃的时候你差点从床上弹起来。这份汉堡薯条来得太及时了。",
                    "你一边吃外卖一边看窗外的纽约夜景。虽然食物一般，但独处的时光很治愈。"
                ]
            },
            {
                id: "cook_home",
                name: "在家做饭",
                ap: -1,
                condition: { upgrade_required: "kitchen" },
                effects: { stats: { cooking: 3, stress: -5, domestic: 2 }, energy: -5 },
                text: "你在自己的小厨房里做了一顿简单的晚餐。虽然只是番茄炒蛋，但比外卖有成就感多了。",
                textVariants: [
                    "你挑战了莫妮卡教你的意面。味道……至少能吃。进步的空间很大。",
                    "今天尝试做了一份三明治。生菜、番茄、芝士——你感觉自己离大厨又近了一步。"
                ]
            },
            {
                id: "watch_tv",
                name: "窝沙发看电视",
                ap: -1,
                condition: { upgrade_required: "tv" },
                effects: { stats: { stress: -15, humor: 2 }, energy: -3 },
                text: "你窝在沙发上看了一整晚的肥皂剧。虽然剧情狗血到离谱，但你的压力值清零了。",
                textVariants: [
                    "你打开电视，正好在放《沙滩救护队》。你假装是冲着剧情看的，而不是……算了。",
                    "深夜脱口秀的主持人又在吐槽纽约的天气。你笑着笑着就睡着了。"
                ]
            }
        ]
    }
];

// ============================================================
// 事件池配置 (v5.0 融合模式)
// ============================================================
const EVENT_POOL = [
    {
        id: "ep0_intro",
        type: "main",
        trigger: { time_window: { startDay: 1, endDay: 1 } },
        force_trigger: { day: 1, timePhase: 0 },
        start_node: "ep1_0_prelude.start",
        isMandatory: true
    },
    {
        id: "ep1_rachel_arrives",
        type: "main",
        trigger: { time_window: { startDay: 2, endDay: 4 } },
        force_trigger: { day: 4, timePhase: 1 },
        start_node: "ep1_1_pilot.start",
        isMandatory: true
    },
    {
        id: "ep2_sonogram",
        type: "main",
        trigger: { time_window: { startDay: 6, endDay: 9 } },
        force_trigger: { day: 9, timePhase: 2 },
        start_node: "ep1_2_sonogram.start",
        isMandatory: true
    },
    {
        id: "ep3_thumb",
        type: "main",
        trigger: { time_window: { startDay: 10, endDay: 14 } },
        force_trigger: { day: 14, timePhase: 1 },
        start_node: "ep1_3_thumb.start",
        isMandatory: true
    },
    {
        id: "ep4_stephanopoulos",
        type: "main",
        trigger: { time_window: { startDay: 15, endDay: 20 } },
        force_trigger: { day: 20, timePhase: 2 },
        start_node: "ep1_4_stephanopoulos.start",
        isMandatory: true
    },
    {
        id: "ep5_laundry",
        type: "main",
        trigger: { time_window: { startDay: 21, endDay: 25 } },
        force_trigger: { day: 25, timePhase: 1 },
        start_node: "ep1_5_laundry.start",
        isMandatory: true
    },
    {
        id: "ep6_butt",
        type: "main",
        trigger: { time_window: { startDay: 26, endDay: 30 } },
        force_trigger: { day: 30, timePhase: 1 },
        start_node: "ep1_6_butt.start",
        isMandatory: true
    },

    // === 支线事件：纯条件触发 ===
    {
        id: "side_joey_pizza",
        type: "side",
        trigger: {
            relationship_min: { joey: 20 },
            stats_min: { humor: 15 },
            location: "loc-joey"
        },
        start_node: "side_joey_pizza.start",
        cooldown: 7
    },
    {
        id: "side_monica_cooking",
        type: "side",
        trigger: {
            relationship_min: { monica: 25 },
            stats_min: { domestic: 20 }
        },
        start_node: "side_monica_cooking.start",
        cooldown: 10
    },
    {
        id: "side_chandler_joke",
        type: "side",
        trigger: {
            relationship_min: { chandler: 30 },
            stats_min: { humor: 30 }
        },
        start_node: "side_chandler_joke.start",
        cooldown: 7
    },
    {
        id: "side_phoenix_song",
        type: "side",
        trigger: {
            flag_required: "stood_with_phoebe",
            location: "loc-cafe"
        },
        start_node: "side_phoenix_song.start",
        cooldown: 15
    },
    // === 新增主线事件 ===
    {
        id: "ep7_blackout",
        type: "main",
        trigger: { time_window: { startDay: 31, endDay: 35 } },
        force_trigger: { day: 35, timePhase: 2 },
        start_node: "ep1_7_blackout.start",
        isMandatory: true
    },
    {
        id: "ep10_new_year",
        type: "main",
        trigger: { time_window: { startDay: 40, endDay: 45 } },
        force_trigger: { day: 45, timePhase: 2 },
        start_node: "ep1_10_newyear.start",
        isMandatory: true,
        isFinale: true
    }
];

// ============================================================
// NPC 关系网配置 (P1-1)
// ============================================================
const NPC_RELATIONS_INIT = {
    monica_chandler: 25,
    ross_rachel: 15,
    joey_chandler: 35
};

const JEALOUSY_RULES = [
    { trigger: "monica",   jealous: "chandler", threshold: 5, delta: -1 },
    { trigger: "rachel",   jealous: "ross",     threshold: 8, delta: -1 },
    { trigger: "chandler", jealous: "monica",   threshold: 5, delta: -1 },
    { trigger: "joey",     jealous: "chandler", threshold: 8, delta: -1 },
    { trigger: "phoebe",   jealous: "monica",   threshold: 10, delta: -1 },
    { trigger: "ross",     jealous: "rachel",   threshold: 8, delta: -1 }
];

// ============================================================
// 职业路径配置 (P2-2)
// ============================================================
const CAREER_PATHS = {
    cafe: [
        { level: 1, name: "端盘子", actionId: "work_cafe",    pay: 15, condition: {} },
        { level: 2, name: "调酒师", actionId: "bartend_cafe", pay: 25, condition: { stats_min: { cooking: 25 } } },
        { level: 3, name: "经理",   actionId: "manage_cafe",  pay: 40, condition: { stats_min: { charm: 30 }, relationship_min: 25, character: "rachel" } }
    ],
    museum: [
        { level: 1, name: "搬箱子", actionId: "work_museum",        pay: 20, condition: { relationship_min: 20, character: "ross" } },
        { level: 2, name: "修复师", actionId: "premium_work_museum", pay: 50, condition: { stats_min: { charm: 20, fitness: 15 }, relationship_min: 40, character: "ross" } },
        { level: 3, name: "馆长",   actionId: "curate_museum",      pay: 80, condition: { relationship_min: 40, character: "ross", stats_min: { charm: 40 } } }
    ]
};

// ============================================================
// 随机事件配置 (v5.0 融合模式)
// ============================================================
const RANDOM_EVENTS = [
    // === 原有 5 个 ===
    {
        id: "taxi_splash",
        trigger: { location: "loc-street", chance: 0.3 },
        text: "一辆出租车飞驰而过，溅了你一身脏水。这就是纽约的欢迎仪式。",
        effects: { stats: { stress: 15 } }
    },
    {
        id: "find_money",
        trigger: { location: "loc-street", chance: 0.15 },
        text: "你在人行道上发现了一张皱巴巴的 $10 纸币。纽约偶尔也会给你一点甜头。",
        effects: { cash: 10 }
    },
    {
        id: "phoebe_busking",
        trigger: { location: "loc-cafe", chance: 0.25 },
        text: "菲比今天不在咖啡馆唱歌。她搬到了街角，用一个翻倒的水桶当鼓，唱着一首关于袜子精灵的歌。",
        effects: { stats: { humor: 3, stress: -5 }, relationships: { phoebe: 2 } }
    },
    {
        id: "naked_guy",
        trigger: { location: "loc-home", chance: 0.1 },
        text: "你在走廊里遇到了传说中的'裸体男'。他友好地向你点了点头。你决定不往下看。",
        effects: { drama: 10, stats: { stress: 10 } }
    },
    {
        id: "ross_rant",
        trigger: { location: "loc-museum", chance: 0.3 },
        text: "罗斯今天心情很差，因为他发现有个实习生把三叠纪和侏罗纪的展品标签搞混了。他拉着你讲了半个小时的'正确地质年代划分'。",
        effects: { stats: { stress: 10, charm: 3 }, relationships: { ross: 2 } }
    },
    // === 新增 12 个彩蛋 ===
    {
        id: "rain_storm",
        trigger: { chance: 0.15 },
        text: "⛈️ 突降暴雨！你没带伞，被淋成了落汤鸡。",
        effects: { stats: { stress: 15 } }
    },
    {
        id: "couch_money",
        trigger: { location: "loc-cafe", chance: 0.12 },
        text: "💵 运气爆棚！你在中央公园的沙发缝里捡到了钱。",
        effects: { cash: 15, stats: { stress: -5 } }
    },
    {
        id: "ugly_naked_guy_cello",
        trigger: { location: "loc-home", chance: 0.08 },
        text: "👀 你抬头看窗外，刚好看到对面的【丑陋裸男】正在练习大提琴。画面太美你不敢看。",
        effects: { stats: { stress: 10, humor: 5 } }
    },
    {
        id: "janice_encounter",
        trigger: { chance: 0.08 },
        text: "🗣️ 'OH... MY... GOD!' 你在街角撞见了珍妮斯（Janice），你的耳膜受到了暴击。",
        effects: { stats: { stress: 25 }, drama: 10 }
    },
    {
        id: "gunther_jealous",
        trigger: { location: "loc-cafe", chance: 0.15 },
        text: "☕ 古恩瑟（Gunther）以为你想搭讪瑞秋，给你端来了一杯极其苦涩的浓缩咖啡。",
        effects: { stats: { stress: 5 } }
    },
    {
        id: "pigeon_steal",
        trigger: { location: "loc-street", chance: 0.12 },
        text: "🐦 一只凶悍的纽约鸽子抢走了你的热狗！",
        effects: { stats: { stress: 10 }, cash: -5 }
    },
    {
        id: "subway_delay",
        trigger: { location: "loc-street", chance: 0.15 },
        text: "🚇 纽约地铁又停运了，你在闷热的车厢里被困了半小时。",
        effects: { stats: { stress: 20 } }
    },
    {
        id: "free_pizza",
        trigger: { location: "loc-joey", chance: 0.1 },
        text: "🍕 披萨店送错了外卖，白嫖了一份超级至尊披萨！",
        effects: { stats: { stress: -20, humor: 5 } }
    },
    {
        id: "mr_heckles",
        trigger: { location: "loc-home", chance: 0.1 },
        text: "🧹 楼下的海克斯先生（Mr. Heckles）觉得你走路太大声，拿着扫帚疯狂捅天花板。",
        effects: { stats: { stress: 15 } }
    },
    {
        id: "marcel_mischief",
        trigger: { chance: 0.06 },
        text: "🐒 罗斯的猴子马修（Marcel）突然跳到你头上，试图偷走你的钥匙。",
        effects: { stats: { stress: 10 }, relationships: { ross: -2 } }
    },
    {
        id: "smelly_cat_cover",
        trigger: { chance: 0.12 },
        text: "🎸 你在街头听到有人翻唱《臭臭猫》，虽然跑调，但心情莫名的好。",
        effects: { stats: { stress: -10 } }
    },
    {
        id: "ursula_encounter",
        trigger: { chance: 0.08 },
        text: "👱‍♀️ 你遇到一个长得极像菲比的女服务员（乌苏拉），但她对你极其冷漠恶劣。",
        effects: { stats: { stress: 10, humor: 5 } }
    }
];

// ============================================================
// 传闻池配置 (P2-1 八卦系统)
// ============================================================
const RUMOR_POOL = [
    {
        id: "rumor_cafe_regular",
        trigger: { location: "loc-cafe", count: 3 },
        text: "☕ 听说咖啡馆来了个出手阔绰的常客，古恩瑟开始紧张了……",
        effects: { drama: 5 },
        unlockDialogue: "cafe_gossip_drama"
    },
    {
        id: "rumor_museum_ghost",
        trigger: { location: "loc-museum", count: 3 },
        text: "🦕 博物馆有人说半夜看到化石动了……罗斯表示'化石当然不会动，但三叠纪的气氛确实诡异'。",
        effects: { drama: 8 },
        unlockDialogue: "museum_ghost_story"
    },
    {
        id: "rumor_joey_party",
        trigger: { location: "loc-joey", count: 3 },
        text: "🎉 乔伊的公寓连续三天传出派对声……邻居们开始猜测他是不是在拍真人秀。",
        effects: { drama: 6 },
        unlockDialogue: "joey_party_rumor"
    },
    {
        id: "rumor_home_noise",
        trigger: { location: "loc-home", count: 3 },
        text: "🏠 走廊里有人议论：'那个新搬来的第七人，动静可真不小啊……'",
        effects: { drama: 4 },
        unlockDialogue: null
    },
    {
        id: "rumor_street_celebrity",
        trigger: { location: "loc-street", count: 3 },
        text: "🌟 街头传言你认识中央公园咖啡馆的那群人——在纽约，这算半个名人了。",
        effects: { drama: 7 },
        unlockDialogue: null
    }
];

// 高 drama 专属对话变体 (P2-1)
const HIGH_DRAMA_VARIANTS = {
    "loc-cafe": [
        "古恩瑟小声问你：'听说你最近和莫妮卡走得很近？钱德勒知道吗？' 他递过来一杯浓缩咖啡——这次居然是正常口味的。",
        "瑞秋凑过来八卦：'嘿，你知道吗，整个咖啡馆都在传你的事。' 你环顾四周，发现确实好几个人在偷看你。",
        "咖啡馆的常客们窃窃私语。有人甚至拿出小本子在记录什么——大概是在写关于你的'纽约生存日记'。"
    ],
    "loc-museum": [
        "博物馆的实习生悄悄问你：'听说你是罗斯的朋友？他最近好像和瑞秋又……' 你假装没听懂。",
        "一个参观者拦住你：'请问你就是那个住在莫妮卡对门的人吗？能合个影吗？' 你一脸懵逼。",
        "罗斯紧张地拉住你：'别到处说我和瑞秋的事！虽然……算了，其实也没啥好说的。' 他看起来完全不像'没啥好说的'的样子。"
    ],
    "loc-joey": [
        "乔伊兴冲冲地对你说：'兄弟！你上八卦杂志了！虽然只是一个路人甲的背景板，但那背影绝对是你的！'",
        "钱德勒意味深长地看着你：'所以……所有人都在谈论你。你是不是做了什么我不知道的事？' 他试图用幽默掩饰好奇。"
    ]
};
