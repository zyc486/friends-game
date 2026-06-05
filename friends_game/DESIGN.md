# 《老友记：第七人》v5.0 融合生存模拟系统 设计与实施文档

> 本文档是项目的完整技术规格与实施蓝图。可直接交给 AI 编程助手执行开发。

---

## 一、项目概述

### 1.1 定位

将现有的纯视觉小说（Visual Novel）引擎升级为 **"时间驱动的生存模拟 + 剧情事件拦截"** 的融合模式。玩家扮演初到纽约的"第七人"，在日常生活中自由安排日程（打工、社交、休息），同时在时间轴的特定节点被拉入原剧经典剧情。

### 1.2 技术栈

- 纯前端：HTML + CSS + JavaScript（无框架依赖）
- 数据存储：localStorage（存档）+ JSON 文件（剧本数据）
- 音频：Web Audio API（程序化生成，无外部音频文件）
- 运行环境：浏览器（支持 file:// 和 HTTP 两种协议）

### 1.3 核心设计原则

- **双模式无缝切换**：日常生存模式 ↔ 主线剧情模式，共享同一套 UI 框架
- **混合触发机制**：主线用弹性时间窗 + 强制兜底，支线用纯条件触发
- **复用现有架构**：不另起炉灶，在现有 DOM 结构和渲染管线上扩展

---

## 二、全局状态设计

### 2.1 DEFAULT_STATE 扩展

```javascript
const DEFAULT_STATE = {
    // === 原有状态（保留） ===
    cash: 200,
    drama: 0,
    currentNode: null,
    playerName: "第七人",
    relationships: { monica: 0, chandler: 0, joey: 0, phoebe: 0, ross: 0, rachel: 0 },
    visitedNodes: [],
    achievements: [],
    decisionStack: [],
    undoCount: 0,
    inventory: [],
    traits: [],

    // === 新增：时间系统 ===
    day: 1,                    // 当前天数
    timePhase: 0,              // 0:上午(Morning), 1:下午(Afternoon), 2:晚上(Evening)
    ap: 3,                     // 当前行动力 (Action Points)
    maxAp: 3,                  // 最大行动力（受压力影响会变化）

    // === 新增：养成属性 ===
    stats: {
        stress: 0,             // 压力值 (0-100)
        humor: 0,              // 幽默感 (影响与钱德勒/乔伊的互动)
        domestic: 0,           // 家政/厨艺 (影响与莫妮卡的互动)
        charm: 0               // 魅力/情商 (影响与瑞秋/罗斯的互动)
    },

    // === 新增：事件与模式管理 ===
    triggeredEvents: [],       // 已触发的事件ID列表
    isDailyMode: true,         // 当前是否处于自由日常模式
    bailoutUsed: {},           // 记录各角色救急使用次数 { chandler: 2, joey: 1, ... }
    dailyCostStage: 0          // 当前每日扣费阶段 (0:免租, 1:$5, 2:$10)
};
```

### 2.2 存档策略

- 本版本为全新游戏，不兼容旧存档
- 首次加载时清除旧的 `friends_game_save` 数据
- 自动存档在每次 `renderNode` 和 `advanceTime` 后触发

---

## 三、核心系统设计

### 3.1 时间系统 (Time System)

**时间单位**：天 (Day) × 时段 (Phase)

| Phase | 名称 | 图标 |
|-------|------|------|
| 0 | 上午 Morning | 🌅 |
| 1 | 下午 Afternoon | ☕ |
| 2 | 晚上 Evening | 🌙 |

**时间推进规则**：
1. 玩家每次执行日常行动，消耗 1 AP
2. AP ≤ 0 时：恢复满 AP，timePhase + 1
3. timePhase > 2 时：timePhase 归 0，day + 1，触发跨天结算

**跨天结算**：
- 阶梯式生活费扣除
- 压力自然衰减 -5（不低于 0）
- 检查压力对 AP 的侵蚀
- 检查破产状态

### 3.2 行动力与压力联动 (AP & Stress)

| 压力区间 | 状态 | 每日恢复 AP | 效果 |
|----------|------|-------------|------|
| 0 - 79 | 🟢 正常 | 3 | 无特殊效果 |
| 80 - 99 | 🟡 亚健康 | 2 | 上午时段被锁定，只给 2 AP |
| 100 | 🔴 崩溃 | 0 | 强制跳过一整天，压力清零至 50，抓马 +10 |

**压力来源**：
- 打工行动（+10 ~ +15）
- 听罗斯讲恐龙（+15）
- 破产时硬撑（+20）
- 随机负面事件

**压力消解**：
- 休息/娱乐行动（-15 ~ -30）
- 蹭饭（-25，需好感度门槛）
- 每日自然衰减 -5

### 3.3 经济系统 (Economy)

**收入来源**：

| 行动 | 收入 | 备注 |
|------|------|------|
| 咖啡馆端盘子 | +$15 | 基础打工 |
| 帮罗斯整理化石 | +$20 | 需罗斯好感 ≥20，压力 +10 |
| 随机事件收入 | +$5~$10 | 街头漫步触发 |

**支出项目**：

| 项目 | 金额 | 备注 |
|------|------|------|
| 喝咖啡 | -$4 | 降压 + 社交 |
| 买礼物 | -$8~$25 | 商店购买 |
| 赞助披萨 | -$10 | 提升乔伊/钱德勒好感 |
| 街头购物 | -$20 | 获得随机道具 |
| 每日生活费 | $0 / -$5 / -$10 | 按阶段递增 |

**生活费阶段**：

| 阶段 | 天数范围 | 每日扣款 | 叙事包装 |
|------|----------|----------|----------|
| 蜜月期 | Day 1 - 3 | $0 | 前房客留下的水电费还没结算 |
| 初尝现实 | Day 4 - 10 | -$5 | 账单开始寄到信箱 |
| 纽约真面目 | Day 11+ | -$10 | 房租催缴单正式贴门 |

**破产处理（老友救急系统）**：

当跨天结算时现金 < 0，弹出选择界面：

| 选项 | 条件 | 效果 |
|------|------|------|
| 找钱德勒 | 好感 ≥20 | 获得 $20，钱德勒好感 -5 |
| 找莫妮卡 | 好感 ≥20 | 消耗 1 AP 做家务，获得 $15，压力 +10 |
| 找乔伊 | 好感 ≥30 | 获得 $10（从钱德勒钱包偷的），抓马 +15 |
| 硬撑 | 无条件 | AP -1，压力 +20，继续游戏 |

### 3.4 养成属性系统 (Stats)

**三大属性**：

| 属性 | 英文 | 影响角色 | 获取方式 |
|------|------|----------|----------|
| 幽默感 | humor | 钱德勒、乔伊 | 打桌上足球、听菲比唱歌、街头随机事件 |
| 家政 | domestic | 莫妮卡 | 帮莫妮卡打扫、日常烹饪相关 |
| 魅力 | charm | 瑞秋、罗斯 | 陪瑞秋看杂志、博物馆参观、社交行动 |

**属性在剧情模式中的作用**：

**A. 隐性浮动收益（不卡关，但结果不同）**：
- 同一个选项，属性高的玩家获得更好的结果
- 例：安慰罗斯时，魅力 ≥20 → 好感 +15；魅力 <20 → 好感 +5
- 高属性时弹出额外飘字提示

**B. 显性炫技选项（高门槛，灰色锁定）**：
- 某些剧情中出现带属性门槛的专属选项
- 不达标时显示为灰色 + 🔒 标记
- 达标后解锁特殊对话分支，获得额外收益
- 例：[幽默感 > 40] 在盖勒夫妇面前用笑话化解尴尬

---

## 四、场景与日常行动配置

### 4.1 场景总览

| # | 地点 | Emoji | 定位 | 背景图 |
|---|------|-------|------|--------|
| 1 | 中央公园咖啡馆 | ☕ | 打工赚钱、轻度社交 | bg_central.svg |
| 2 | 4号公寓（莫妮卡家）| 🚪 | 终极降压、家政提升 | bg_monica_room.svg |
| 3 | 3号公寓（乔伊家）| 🛋️ | 刷幽默感、基友社交 | bg_hallway.svg |
| 4 | 自然历史博物馆 | 🦖 | 罗斯专属、高收益打工 | bg_central.svg |
| 5 | 纽约街头/商店 | 🛍️ | 消费、买礼物、随机事件 | bg_hallway.svg |
| 6 | 第七人公寓 | 🏠 | 安全底线、纯降压 | bg_hallway.svg |

### 4.2 DAILY_MAP 完整配置

```javascript
const DAILY_MAP = [
    {
        location: "☕ 中央公园咖啡馆",
        bg: "assets/bg_central.svg",
        cssClass: "loc-cafe",
        actions: [
            {
                id: "work_cafe",
                name: "兼职端盘子",
                ap: -1,
                effects: { cash: 15, stats: { stress: 10 } },
                text: "你在这里端了几个小时盘子。瑞秋把订单弄乱了，古恩瑟翻了个白眼，但你还是拿到了一点小费。",
                // 短场景对话（混合反馈：有角色互动时走对话）
                dialogue: [
                    { speaker: "瑞秋", text: "等等，3号桌点的是卡布奇诺还是拿铁来着？", avatar: "assets/rachel.svg" },
                    { speaker: "古恩瑟", text: "……是美式。你刚才当着他的面把糖倒进了咖啡壶里。", avatar: "assets/player.png" },
                    { speaker: "环境叙述", text: "你默默叹了口气。这就是在中央公园咖啡馆打工的日常。" }
                ]
            },
            {
                id: "chill_cafe",
                name: "抢占橙色沙发",
                ap: -1,
                effects: { cash: -4, stats: { stress: -15 } },
                text: "一杯拿铁，一个靠窗的座位。听着菲比弹吉他，你感觉纽约的节奏慢了下来。",
                // 纯数值：无 dialogue 字段，走快节奏
            },
            {
                id: "listen_phoebe",
                name: "听菲比唱《臭臭猫》",
                ap: -1,
                effects: { stats: { humor: 5, stress: -10 }, relationships: { phoebe: 2 } },
                text: "菲比抱着吉他，深情地唱起了她的代表作。虽然歌词令人费解，但你发现自己竟然跟着打起了拍子。",
                dialogue: [
                    { speaker: "菲比", text: "♪ Smelly cat, smelly cat, what are they feeding you~ ♪", avatar: "assets/phoebe.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "旁边桌的客人露出了困惑的表情，但菲比完全不在意。这就是她的魅力所在。" }
                ]
            }
        ]
    },
    {
        location: "🚪 4号公寓（莫妮卡家）",
        bg: "assets/bg_monica_room.svg",
        cssClass: "loc-monica",
        actions: [
            {
                id: "clean_monica",
                name: "帮莫妮卡深度清洁",
                ap: -1,
                effects: { stats: { domestic: 5, stress: 5 }, relationships: { monica: 3 } },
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
                condition: { relationship_min: 15, character: "monica" },
                effects: { stats: { stress: -25 } },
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
                effects: { stats: { charm: 5 }, relationships: { rachel: 2 }, cash: -2 },
                text: "瑞秋拉着你翻了整整一个小时的《Vogue》，你对时尚的理解从'穿暖'进化到了'穿好看'。",
                dialogue: [
                    { speaker: "瑞秋", text: "你看这条裙子！如果我们凑钱买，我可以改成两种穿法！", avatar: "assets/rachel.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "你看了看价格标签，决定假装没听见。但瑞秋已经把你的钱包掏出来了。" }
                ]
            }
        ]
    },
    {
        location: "🛋️ 3号公寓（乔伊家）",
        bg: "assets/bg_hallway.svg",
        cssClass: "loc-joey",
        actions: [
            {
                id: "foosball",
                name: "决战桌上足球",
                ap: -1,
                effects: { stats: { humor: 5, stress: -10 } },
                text: "你和乔伊在桌上足球桌上大战了三百回合。",
                dialogue: [
                    { speaker: "乔伊", text: "看我的旋转射门！没人能挡住我的……呃……那个小塑料人！", avatar: "assets/joey.svg", emotion: "happy" },
                    { speaker: "钱德勒", text: "你刚才差点把桌子掀了。这不叫射门，这叫暴力拆迁。", avatar: "assets/chandler.svg" },
                    { speaker: "环境叙述", text: "最终比分 10:8，你险胜。乔伊不服气地要求再来一局。" }
                ],
                // 随机结果：赢了加乔伊好感，输了加钱德勒好感
                randomEffects: [
                    { condition: "win", effects: { relationships: { joey: 3 } } },
                    { condition: "lose", effects: { relationships: { chandler: 3 } } }
                ]
            },
            {
                id: "watch_tv",
                name: "瘫沙发看《护滩使者》",
                ap: -1,
                effects: { stats: { stress: -15 } },
                text: "你和乔伊、钱德勒一起瘫在真皮沙发上，看着电视里 Baywatch 的慢动作奔跑。没人说话，但这种沉默很舒服。"
            },
            {
                id: "order_pizza",
                name: "赞助披萨外卖",
                ap: -1,
                condition: { cash_min: 10 },
                effects: { cash: -10, relationships: { joey: 8, chandler: 5 }, stats: { stress: -10 } },
                text: "你豪气地掏出 $10 请客。乔伊感动得差点亲你。",
                dialogue: [
                    { speaker: "乔伊", text: "兄弟！你就是我的英雄！来，最大那块归你！", avatar: "assets/joey.svg", emotion: "happy" },
                    { speaker: "钱德勒", text: "乔伊上次说'最大那块归你'的时候，我拿到的是最小的。", avatar: "assets/chandler.svg" },
                    { speaker: "环境叙述", text: "你们三个一边吃披萨一边争论到底谁吃的最多。这就是纽约的夜晚。" }
                ]
            }
        ]
    },
    {
        location: "🦖 自然历史博物馆",
        bg: "assets/bg_central.svg",
        cssClass: "loc-museum",
        actions: [
            {
                id: "listen_ross",
                name: "听罗斯讲白垩纪化石",
                ap: -1,
                effects: { stats: { charm: 5, stress: 15 }, relationships: { ross: 3 } },
                text: "罗斯拉着你在化石展厅里讲了整整一个小时。",
                dialogue: [
                    { speaker: "罗斯", text: "你看这块化石！这是霸王龙的第三颗臼齿！你知道它意味着什么吗？", avatar: "assets/ross.svg", emotion: "happy" },
                    { speaker: "环境叙述", text: "你不知道，但你努力摆出了'我很感兴趣'的表情。罗斯越讲越兴奋，你越听越困。" },
                    { speaker: "环境叙述", text: "但看到罗斯终于露出了离婚以来的第一个真心笑容，你觉得这一个小时的酷刑是值得的。" }
                ]
            },
            {
                id: "work_museum",
                name: "帮忙整理恐龙骨架",
                ap: -1,
                condition: { relationship_min: 20, character: "ross" },
                effects: { cash: 20, stats: { stress: 10, charm: 3 } },
                text: "罗斯给你争取到了一份博物馆的临时工作。虽然只是搬箱子和擦展柜，但时薪比端盘子高多了。",
                dialogue: [
                    { speaker: "罗斯", text: "小心！那块化石有六千五百万年的历史了！比我的婚姻还脆弱！", avatar: "assets/ross.svg", emotion: "shocked" },
                    { speaker: "环境叙述", text: "你小心翼翼地把箱子放下。罗斯松了一口气，拍了拍你的肩膀：'你比我的研究生靠谱多了。'" }
                ]
            }
        ]
    },
    {
        location: "🛍️ 纽约街头",
        bg: "assets/bg_hallway.svg",
        cssClass: "loc-street",
        actions: [
            {
                id: "flea_market",
                name: "逛复古跳蚤市场",
                ap: -1,
                effects: { cash: -20 },
                text: "你在跳蚤市场淘到了一件有趣的旧物。",
                // 获得随机礼物道具
                randomItems: [
                    { id: "comic_book", name: "二手漫画书", target: "chandler", delta: 10 },
                    { id: "guitar_string", name: "旧吉他弦", target: "phoebe", delta: 8 },
                    { id: "vintage_dress", name: "复古连衣裙", target: "rachel", delta: 10 },
                    { id: "fossil_keychain", name: "化石钥匙扣", target: "ross", delta: 8 },
                    { id: "kitchen_timer", name: "复古厨房计时器", target: "monica", delta: 10 },
                    { id: "pizza_socks", name: "披萨图案袜子", target: "joey", delta: 8 }
                ]
            },
            {
                id: "street_walk",
                name: "街头漫步",
                ap: -1,
                effects: {},
                text: "你在纽约的街头闲逛，看看会发生什么。",
                // 触发随机盲盒事件
                randomEncounter: true
            }
        ]
    },
    {
        location: "🏠 第七人公寓",
        bg: "assets/bg_hallway.svg",
        cssClass: "loc-home",
        actions: [
            {
                id: "sleep",
                name: "蒙头大睡",
                ap: -1,
                effects: { stats: { stress: -25 } },
                text: "你拉上窗帘，把自己扔进被窝。梦里没有账单，没有压力，只有纽约的霓虹灯在窗外闪烁。"
            },
            {
                id: "organize",
                name: "整理房间",
                ap: -1,
                effects: { stats: { domestic: 3, stress: -10 } },
                text: "你把纸箱里的东西一一归位。虽然房间还是很小，但至少看起来像个家了。"
            }
        ]
    }
];
```

### 4.3 随机事件系统 (Random Encounters)

在日常行动执行中，有概率触发轻量级随机事件：

```javascript
const RANDOM_EVENTS = [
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
        trigger: { location: "loc-hallway", chance: 0.1 },
        text: "你在走廊里遇到了传说中的'裸体男'。他友好地向你点了点头。你决定不往下看。",
        effects: { drama: 10, stats: { stress: 10 } }
    },
    {
        id: "ross_rant",
        trigger: { location: "loc-museum", chance: 0.3 },
        text: "罗斯今天心情很差，因为他发现有个实习生把三叠纪和侏罗纪的展品标签搞混了。他拉着你讲了半个小时的'正确地质年代划分'。",
        effects: { stats: { stress: 10, charm: 3 }, relationships: { ross: 2 } }
    }
];
```

---

## 五、事件触发系统

### 5.1 EVENT_POOL 配置

```javascript
const EVENT_POOL = [
    // === 主线事件：弹性时间窗 + 强制兜底 ===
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
        isMandatory: true,
        isFinale: true  // 最终集，触发后进入大结局结算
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
    }
];
```

### 5.2 主线事件触发逻辑

```
每次时间推进后：
├── 遍历 EVENT_POOL
│   ├── 跳过已触发的事件（在 triggeredEvents 中）
│   ├── 主线事件 (type: "main")
│   │   ├── 检查强制兜底：day == force_trigger.day && timePhase == force_trigger.timePhase
│   │   │   └── YES → 强制触发
│   │   └── 检查弹性时间窗：startDay <= day <= endDay
│   │       └── YES → 概率触发（或直接触发）
│   ├── 支线事件 (type: "side")
│   │   ├── 检查好感度条件
│   │   ├── 检查属性条件
│   │   ├── 检查地点条件（如有）
│   │   └── 检查冷却期
│   │       └── 全部满足 → 触发
│   └── 无事件 → 继续日常模式
```

---

## 六、UI 设计规格

### 6.1 状态栏扩展

在现有的 `#status-bar` 中新增时间显示和行动力槽：

```html
<div class="status-left">
    <!-- 新增：时间显示 -->
    <span class="stat-chip time-chip">
        <span class="chip-icon">📆</span>
        <span id="time-display">Day 1 🌅</span>
    </span>
    <!-- 新增：行动力槽 -->
    <span class="stat-chip ap-chip">
        <span class="chip-icon">⚡</span>
        <span id="ap-display">3/3</span>
    </span>
    <!-- 原有：现金 -->
    <span class="stat-chip cash-chip">
        <span class="chip-icon">💰</span>
        <span id="cash-value">200</span>
    </span>
    <!-- 原有：抓马值 -->
    <span class="stat-chip drama-chip">
        <span class="chip-icon">🔥</span>
        <span id="drama-value">0</span>
    </span>
    <!-- 新增：压力值 -->
    <span class="stat-chip stress-chip">
        <span class="chip-icon">😤</span>
        <span id="stress-value">0</span>
    </span>
    <!-- 原有：进度条 -->
    <div class="ep-progress-bar">
        <div class="ep-progress-fill" id="episode-progress-fill"></div>
        <span class="ep-progress-label" id="episode-progress-label">0%</span>
    </div>
</div>
```

### 6.2 日常模式 UI（地图卡片）

当 `isDailyMode = true` 时，主舞台区域显示网格布局的地点卡片：

```html
<div id="daily-map" class="daily-map-container">
    <div class="daily-header">
        <h2>📆 Day 1 - 🌅 上午</h2>
        <p>时间还早，纽约的街头熙熙攘攘。你要安排点什么？</p>
    </div>
    <div class="daily-grid">
        <!-- 每个地点是一张毛玻璃卡片 -->
        <div class="location-card loc-cafe" onclick="selectLocation(0)">
            <div class="location-icon-wrapper">☕</div>
            <span class="location-name">中央公园咖啡馆</span>
            <span class="location-hint">打工 · 社交 · 听歌</span>
        </div>
        <div class="location-card loc-monica" onclick="selectLocation(1)">
            <div class="location-icon-wrapper">🚪</div>
            <span class="location-name">4号公寓（莫妮卡家）</span>
            <span class="location-hint">蹭饭 · 家政 · 聊天</span>
        </div>
        <!-- ... 更多地点 ... -->
    </div>
</div>
```

### 6.3 地点展开（手风琴交互）

点击地点卡片后，卡片展开显示该地点下的行动选项：

```html
<!-- 展开后的行动列表 -->
<div class="location-expanded loc-cafe">
    <div class="location-header">
        <span class="location-icon">☕</span>
        <h3>中央公园咖啡馆</h3>
        <button class="back-btn" onclick="renderDailyMap()">← 返回</button>
    </div>
    <div class="action-list">
        <button class="action-btn" onclick="doAction('work_cafe')">
            <span class="action-name">☕ 兼职端盘子</span>
            <span class="action-cost">⚡ -1</span>
            <span class="action-preview">+$15 | 压力 +10</span>
        </button>
        <button class="action-btn" onclick="doAction('chill_cafe')">
            <span class="action-name">🛋️ 抢占橙色沙发</span>
            <span class="action-cost">⚡ -1 | 💰 -$4</span>
            <span class="action-preview">压力 -15</span>
        </button>
        <button class="action-btn" onclick="doAction('listen_phoebe')">
            <span class="action-name">🎸 听菲比唱歌</span>
            <span class="action-cost">⚡ -1</span>
            <span class="action-preview">幽默 +5 | 菲比好感 +2</span>
        </button>
    </div>
</div>
```

### 6.4 CSS 样式规范

```css
/* === 时间与行动力 Chip === */
.time-chip { background: rgba(52, 152, 219, .15); color: #2980B9; }
.ap-chip { background: rgba(241, 196, 15, .15); color: #D4AC0D; }
.stress-chip { background: rgba(231, 76, 60, .1); color: #C0392B; }

/* === 日常模式地图容器 === */
.daily-map-container {
    padding: 20px;
    max-width: 800px;
    margin: 0 auto;
}

.daily-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
    margin-top: 20px;
}

/* === 地点卡片（毛玻璃风格） === */
.location-card {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 2px dashed rgba(0, 0, 0, 0.08);
    border-radius: 16px;
    padding: 20px;
    text-align: center;
    cursor: pointer;
    transition: all 0.25s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
}

.location-card:hover {
    border-color: var(--c-chandler);
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.location-card:active {
    transform: scale(0.97);
}

/* === 地点图标底座 === */
.location-icon-wrapper {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    font-size: 26px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

/* 各地点不同的马卡龙底色 */
.loc-cafe .location-icon-wrapper { background: rgba(245, 201, 107, 0.25); }
.loc-monica .location-icon-wrapper { background: rgba(232, 141, 181, 0.25); }
.loc-joey .location-icon-wrapper { background: rgba(110, 207, 178, 0.25); }
.loc-museum .location-icon-wrapper { background: rgba(124, 184, 228, 0.25); }
.loc-street .location-icon-wrapper { background: rgba(184, 169, 232, 0.25); }
.loc-home .location-icon-wrapper { background: rgba(168, 159, 148, 0.25); }

/* === 行动按钮 === */
.action-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 14px 18px;
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid rgba(0, 0, 0, 0.06);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 14px;
}

.action-btn:hover {
    background: rgba(255, 255, 255, 0.95);
    border-color: var(--c-chandler);
}

.action-btn .action-cost {
    font-size: 12px;
    color: var(--text-light);
}

.action-btn .action-preview {
    font-size: 11px;
    color: var(--text-light);
    opacity: 0.7;
}

/* === 压力警告色 === */
body.stress-warning .stress-chip { animation: pulse-red 1.5s infinite; }
body.stress-critical .stress-chip { animation: pulse-red 0.8s infinite; background: rgba(231, 76, 60, 0.3); }

@keyframes pulse-red {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
}

/* === 移动端适配 === */
@media (max-width: 600px) {
    .daily-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
    }
    .location-card {
        padding: 14px;
    }
    .location-icon-wrapper {
        width: 42px;
        height: 42px;
        font-size: 22px;
    }
}
```

---

## 七、引擎核心函数

### 7.1 时间推进函数 advanceTime

```javascript
function advanceTime(cost) {
    gameState.ap -= Math.abs(cost);
    refreshStatusUI();

    if (gameState.ap <= 0) {
        // AP 耗尽，推进时段
        gameState.ap = calculateMaxAp(); // 根据压力计算最大 AP
        gameState.timePhase += 1;

        if (gameState.timePhase > 2) {
            // 跨天结算
            gameState.timePhase = 0;
            gameState.day += 1;

            // 1. 阶梯式生活费
            let dailyCost = 0;
            if (gameState.day > 10) dailyCost = 10;
            else if (gameState.day > 3) dailyCost = 5;
            if (dailyCost > 0) {
                gameState.cash -= dailyCost;
                _enqueueFloat(`📋 账单 -$${dailyCost}`, "pos-bad");
            }

            // 2. 压力自然衰减
            gameState.stats.stress = Math.max(0, gameState.stats.stress - 5);

            // 3. 检查压力崩溃
            if (gameState.stats.stress >= 100) {
                handleStressBreakdown();
                return;
            }

            // 4. 检查破产
            if (gameState.cash < 0) {
                handleBankruptcy();
                return;
            }

            _enqueueFloat(`☀️ 新的一天：Day ${gameState.day}`, "pos-info");
        }
    }

    refreshStatusUI();
    _processFloatQueue();

    // 检查事件拦截
    if (!checkEventInterceptor()) {
        renderDailyMode();
    }
}

function calculateMaxAp() {
    if (gameState.stats.stress >= 100) return 0;
    if (gameState.stats.stress >= 80) return 2;
    return 3;
}
```

> **破产机制设计说明**：破产检查 `if (gameState.cash < 0)` 仅在**跨天结算（深夜生活费扣除后）**触发。这意味着玩家白天买东西变成负数后，可以顶着负债继续在当天打工赚钱——只要在午夜前把现金补回 0 以上就不会触发救急。这是**有意设计**，允许短期透支。但 `executeDailyAction` 中必须检查 `condition.cash_min`，对有前置消费要求的行动（如买披萨 $10）在现金不足时禁用按钮，防止主动恶意透支。

### 7.2 压力崩溃处理

```javascript
function handleStressBreakdown() {
    gameState.stats.stress = 50;
    gameState.drama += 10;
    gameState.day += 1; // 强制跳过一天
    gameState.timePhase = 0;
    gameState.ap = calculateMaxAp();

    typewriterEffect(
        "你因为压力过载，在走廊里对着空气大喊大叫。莫妮卡强行把你拖进公寓，按在沙发上喝了一整天的甘菊茶。你什么事都没干成。",
        () => {
            _enqueueFloat("💥 压力崩溃！跳过一天", "pos-bad");
            _enqueueFloat("😤 压力 -50 | 🔥 抓马 +10", "pos-bad");
            _processFloatQueue();
            setTimeout(() => {
                if (!checkEventInterceptor()) {
                    renderDailyMode();
                }
            }, 2000);
        }
    );
}
```

### 7.3 破产处理（老友救急）

```javascript
function handleBankruptcy() {
    // 收集可用的救急选项
    const options = [];

    if ((gameState.relationships.chandler || 0) >= 20) {
        options.push({
            id: "chandler",
            name: "找钱德勒借钱",
            desc: "他会一边吐槽你是'财政黑洞'，一边塞给你 $20",
            icon: "💚",
            effect: () => {
                gameState.cash += 20;
                gameState.relationships.chandler -= 5;
                _enqueueFloat("+$20（钱德勒的冷笑话资助）", "pos-good");
                _enqueueFloat("钱德勒 好感 -5 💔", "pos-bad");
            }
        });
    }

    if ((gameState.relationships.monica || 0) >= 20) {
        options.push({
            id: "monica",
            name: "找莫妮卡打工还债",
            desc: "帮她大扫除，她付你 $15 劳务费",
            icon: "💖",
            effect: () => {
                gameState.cash += 15;
                gameState.stats.stress += 10;
                gameState.stats.domestic += 3;
                _enqueueFloat("+$15（莫妮卡的劳务费）", "pos-good");
                _enqueueFloat("😤 压力 +10", "pos-bad");
            }
        });
    }

    if ((gameState.relationships.joey || 0) >= 30) {
        options.push({
            id: "joey",
            name: "找乔伊帮忙",
            desc: "他会从钱德勒钱包里偷 $10 借给你",
            icon: "💛",
            effect: () => {
                gameState.cash += 10;
                gameState.drama += 15;
                _enqueueFloat("+$10（乔伊的神仙操作）", "pos-good");
                _enqueueFloat("🔥 抓马 +15", "pos-bad");
            }
        });
    }

    // 硬撑选项始终存在
    options.push({
        id: "stubborn",
        name: "硬撑",
        desc: "没人能帮你，自己扛吧",
        icon: "😤",
        effect: () => {
            gameState.ap = Math.max(0, gameState.ap - 1);
            gameState.stats.stress += 20;
            _enqueueFloat("⚡ AP -1 | 😤 压力 +20", "pos-bad");
        }
    });

    // 显示选择弹窗
    showBailoutModal(options);
}

function showBailoutModal(options) {
    let html = '<p style="margin-bottom:16px;color:#856404;font-size:14px">你的现金变成了负数。纽约的账单不会等你，但也许你的朋友们会？</p>';
    options.forEach(opt => {
        html += `<div class="ep-card ep-unlocked" onclick="executeBailout('${opt.id}')" style="cursor:pointer">
            <div class="ep-left">
                <span class="ep-status">${opt.icon}</span>
                <div class="ep-info">
                    <span class="ep-title">${opt.name}</span>
                    <span class="ep-subtitle">${opt.desc}</span>
                </div>
            </div>
        </div>`;
    });
    _showModal("bailout-modal", "🆘 纽约求生指南", "现金不足，选择你的出路", html);

    // 存储选项供回调使用
    window._bailoutOptions = options;
}

window.executeBailout = function(id) {
    const opt = window._bailoutOptions?.find(o => o.id === id);
    if (opt) {
        opt.effect();
        refreshStatusUI();
        _processFloatQueue();
    }
    const modal = document.getElementById("bailout-modal");
    if (modal) _closeModal(modal);
    setTimeout(() => {
        if (!checkEventInterceptor()) {
            renderDailyMode();
        }
    }, 500);
};
```

### 7.4 事件拦截器

```javascript
function checkEventInterceptor() {
    for (const event of EVENT_POOL) {
        if (gameState.triggeredEvents.includes(event.id)) continue;

        let shouldTrigger = false;

        if (event.type === "main") {
            // 强制兜底检查
            const ft = event.force_trigger;
            if (ft && gameState.day === ft.day && gameState.timePhase === ft.timePhase) {
                shouldTrigger = true;
            }
            // 弹性时间窗检查
            const tw = event.trigger?.time_window;
            if (tw && gameState.day >= tw.startDay && gameState.day <= tw.endDay) {
                // 在时间窗内，有概率触发（这里用 50% 概率，兜底保证最终触发）
                shouldTrigger = Math.random() < 0.5 || shouldTrigger;
            }
        } else if (event.type === "side") {
            // 支线：检查所有条件
            shouldTrigger = checkSideEventConditions(event);
        }

        if (shouldTrigger) {
            gameState.triggeredEvents.push(event.id);
            gameState.isDailyMode = false;

            // 如果是最终集，标记
            if (event.isFinale) {
                gameState._isFinaleEvent = true;
            }

            typewriterEffect("🎬 剧情触发……", () => {
                setTimeout(() => renderNode(event.start_node), 800);
            });
            return true;
        }
    }
    return false;
}

function checkSideEventConditions(event) {
    const trigger = event.trigger;
    if (!trigger) return false;

    // 检查冷却期
    if (event.cooldown && event._lastTriggered) {
        if (gameState.day - event._lastTriggered < event.cooldown) return false;
    }

    // 检查好感度
    if (trigger.relationship_min) {
        for (const [char, min] of Object.entries(trigger.relationship_min)) {
            if ((gameState.relationships[char] || 0) < min) return false;
        }
    }

    // 检查属性
    if (trigger.stats_min) {
        for (const [stat, min] of Object.entries(trigger.stats_min)) {
            if ((gameState.stats[stat] || 0) < min) return false;
        }
    }

    // 检查地点（可选）
    if (trigger.location) {
        // 需要在日常模式选地点时额外检查，这里先返回 true
    }

    return true;
}
```

### 7.5 日常模式渲染器

```javascript
function renderDailyMode() {
    gameState.isDailyMode = true;

    const phaseNames = ["🌅 上午", "☕ 下午", "🌙 晚上"];
    const phaseEmoji = ["🌅", "☕", "🌙"];

    // 隐藏立绘
    renderAvatar(null, null);

    // 切换背景为素雅渐变
    DOM.bgLayer.style.backgroundImage = "";
    DOM.bgLayer.style.background = "linear-gradient(135deg, #F5E6D3 0%, #E0D8ED 100%)";

    // 更新说话人标签
    DOM.speakerTag.textContent = `📆 Day ${gameState.day} - ${phaseNames[gameState.timePhase]}`;
    DOM.speakerTag.style.background = "#8B7E72";

    // 显示日常提示文本
    DOM.textContent.textContent = "时间还早，纽约的街头熙熙攘攘。你要安排点什么？";

    // 清空选项区，渲染地图卡片
    DOM.choicesContainer.innerHTML = "";
    renderDailyMap();

    // 更新状态栏
    refreshStatusUI();
    updateStressUI();
}

function renderDailyMap() {
    DOM.choicesContainer.innerHTML = "";

    const mapContainer = document.createElement("div");
    mapContainer.className = "daily-map-container";

    DAILY_MAP.forEach((loc, index) => {
        const card = document.createElement("div");
        card.className = `location-card ${loc.cssClass || ""}`;
        card.innerHTML = `
            <div class="location-icon-wrapper">${loc.location.charAt(0)}</div>
            <span class="location-name">${loc.location}</span>
            <span class="location-hint">${loc.actions.map(a => a.name.split("（")[0].split(" ")[0]).join(" · ")}</span>
        `;
        card.onclick = () => selectLocation(index);
        mapContainer.appendChild(card);
    });

    DOM.choicesContainer.appendChild(mapContainer);
}

function selectLocation(index) {
    const loc = DAILY_MAP[index];
    if (!loc) return;

    // 切换背景
    renderBackground(loc.bg);

    DOM.choicesContainer.innerHTML = "";

    // 返回按钮
    const backBtn = document.createElement("button");
    backBtn.className = "choice-btn back-btn";
    backBtn.textContent = "← 返回地图";
    backBtn.onclick = () => renderDailyMap();
    DOM.choicesContainer.appendChild(backBtn);

    // 地点标题
    const title = document.createElement("div");
    title.className = "location-title";
    title.textContent = loc.location;
    DOM.choicesContainer.appendChild(title);

    // 行动按钮
    loc.actions.forEach(action => {
        const btn = document.createElement("button");
        btn.className = "choice-btn action-btn";

        const costText = [];
        costText.push(`⚡ ${Math.abs(action.ap)}`);
        if (action.effects?.cash && action.effects.cash < 0) costText.push(`💰 $${Math.abs(action.effects.cash)}`);
        if (action.effects?.cash && action.effects.cash > 0) costText.push(`+$${action.effects.cash}`);

        btn.innerHTML = `<span class="action-name">${action.name}</span><span class="action-cost">${costText.join(" | ")}</span>`;

        // 检查前置条件
        if (action.condition) {
            const condMet = checkDailyCondition(action.condition);
            if (!condMet) {
                btn.classList.add("disabled");
                btn.disabled = true;
                btn.title = getConditionHint(action.condition);
            }
        }

        // 检查 AP 是否足够
        if (gameState.ap < Math.abs(action.ap)) {
            btn.classList.add("disabled");
            btn.disabled = true;
            btn.title = "⚡ 行动力不足";
        }

        if (!btn.disabled) {
            btn.onclick = () => executeDailyAction(action, loc);
        }

        DOM.choicesContainer.appendChild(btn);
    });
}

function checkDailyCondition(condition) {
    if (!condition) return true;
    if (condition.relationship_min && condition.character) {
        if ((gameState.relationships[condition.character] || 0) < condition.relationship_min) return false;
    }
    if (condition.cash_min !== undefined && gameState.cash < condition.cash_min) return false;
    if (condition.stats_min) {
        for (const [stat, min] of Object.entries(condition.stats_min)) {
            if ((gameState.stats[stat] || 0) < min) return false;
        }
    }
    return true;
}

function getConditionHint(condition) {
    if (!condition) return "";
    if (condition.relationship_min && condition.character) {
        const charName = CHARACTERS[condition.character]?.name || condition.character;
        return `💖 需要与${charName}好感度 ≥ ${condition.relationship_min}`;
    }
    if (condition.cash_min !== undefined) return `💰 需要 $${condition.cash_min}`;
    if (condition.stats_min) {
        const statNames = { stress: "压力", humor: "幽默感", domestic: "家政", charm: "魅力" };
        for (const [stat, min] of Object.entries(condition.stats_min)) {
            return `📊 需要${statNames[stat] || stat} ≥ ${min}`;
        }
    }
    return "条件不满足";
}

function executeDailyAction(action, loc) {
    // 1. 播放行动文本或短场景对话
    if (action.dialogue && action.dialogue.length > 0) {
        // 方案B：短场景对话
        renderShortScene(action.dialogue, () => {
            applyDailyEffects(action.effects);
            advanceTime(Math.abs(action.ap));
        });
    } else {
        // 方案A：纯数值快节奏
        typewriterEffect(action.text, () => {
            applyDailyEffects(action.effects);
            setTimeout(() => advanceTime(Math.abs(action.ap)), 800);
        });
    }
}

function renderShortScene(dialogue, onComplete) {
    let index = 0;

    function showNext() {
        if (index >= dialogue.length) {
            if (onComplete) onComplete();
            return;
        }

        const line = dialogue[index];
        renderSpeaker(line.speaker);
        if (line.avatar) renderAvatar(line.avatar, line.emotion || null);

        typewriterEffect(line.text, () => {
            index++;
            setTimeout(showNext, 600);
        });
    }

    showNext();
}

function applyDailyEffects(effects) {
    if (!effects) return;

    // 复用现有的 applyEffects，但需要扩展 stats 支持
    if (effects.stats) {
        for (const [stat, delta] of Object.entries(effects.stats)) {
            if (gameState.stats[stat] !== undefined) {
                gameState.stats[stat] = Math.max(0, Math.min(100, gameState.stats[stat] + delta));
                if (delta !== 0) {
                    const statNames = { stress: "压力", humor: "幽默", domestic: "家政", charm: "魅力" };
                    _enqueueFloat(`${statNames[stat] || stat} ${delta > 0 ? "+" : ""}${delta}`, delta > 0 && stat === "stress" ? "pos-bad" : "pos-good");
                }
            }
        }
    }

    // 复用原有的 cash 和 relationships 处理
    if (effects.cash) {
        gameState.cash += effects.cash;
        _enqueueFloat(effects.cash > 0 ? `+$${effects.cash} 💰` : `-$${Math.abs(effects.cash)} 💰`, effects.cash > 0 ? "pos-good" : "pos-bad");
    }

    if (effects.relationships) {
        for (const [char, delta] of Object.entries(effects.relationships)) {
            if (gameState.relationships[char] !== undefined) {
                gameState.relationships[char] = Math.max(-100, Math.min(100, gameState.relationships[char] + delta));
                if (delta !== 0) {
                    const label = CHARACTERS[char]?.name || char;
                    _enqueueFloat(`${label} ${delta > 0 ? "+" : ""}${delta} 💖`, delta > 0 ? "pos-love" : "pos-bad");
                }
            }
        }
    }

    refreshStatusUI();
    refreshRelationshipUI();
    updateStressUI();
    _processFloatQueue();
}
```

### 7.6 压力 UI 更新

```javascript
function updateStressUI() {
    const stressEl = document.getElementById("stress-value");
    if (stressEl) stressEl.textContent = gameState.stats.stress;

    document.body.classList.remove("stress-warning", "stress-critical");
    if (gameState.stats.stress >= 100) {
        document.body.classList.add("stress-critical");
    } else if (gameState.stats.stress >= 80) {
        document.body.classList.add("stress-warning");
    }

    // 更新 AP 显示
    const apEl = document.getElementById("ap-display");
    const maxAp = calculateMaxAp();
    if (apEl) apEl.textContent = `${gameState.ap}/${maxAp}`;

    // 更新时间显示
    const timeEl = document.getElementById("time-display");
    const phaseEmoji = ["🌅", "☕", "🌙"];
    if (timeEl) timeEl.textContent = `Day ${gameState.day} ${phaseEmoji[gameState.timePhase]}`;
}
```

### 7.7 剧情结束回到日常模式

修改现有的 `renderChoices` 函数，当剧情结束时回到日常模式：

```javascript
function renderChoices(choices) {
    _stopAutoAdvance();
    DOM.choicesContainer.innerHTML = "";

    if (!choices || choices.length === 0) {
        // 剧情结束
        _checkEpisodeComplete();

        // 如果是最终集，进入大结局结算
        if (gameState._isFinaleEvent) {
            gameState._isFinaleEvent = false;
            setTimeout(() => showFinalSettlement(), 1500);
            return;
        }

        // 否则回到日常模式
        showToast("🎬 本段剧情结束");
        setTimeout(() => {
            renderDailyMode();
        }, 1500);
        return;
    }

    // ... 原有的选项渲染逻辑 ...
}
```

### 7.8 大结局结算

```javascript
function showFinalSettlement() {
    // 计算评级
    const cashRating = gameState.cash >= 200 ? "S" : gameState.cash >= 100 ? "A" : gameState.cash >= 50 ? "B" : gameState.cash >= 0 ? "C" : "D";
    const stressAvg = gameState.stats.stress; // 简化处理
    const stressRating = stressAvg <= 30 ? "S" : stressAvg <= 50 ? "A" : stressAvg <= 70 ? "B" : "C";

    // 关系总结
    let relHTML = "";
    for (const [k, info] of Object.entries(CHARACTERS)) {
        const v = gameState.relationships[k] || 0;
        let status = "😐 陌生人";
        if (v >= 50) status = "💚 挚友";
        else if (v >= 30) status = "😊 好友";
        else if (v >= 15) status = "🙂 熟人";
        else if (v < 0) status = "😤 不对付";
        relHTML += `<div class="modal-rel-item">
            <span class="modal-rel-name" style="color:${info.color}">${info.name}</span>
            <span class="modal-rel-val">${status} (${v > 0 ? "+" : ""}${v})</span>
        </div>`;
    }

    // 成就统计
    const achCount = gameState.achievements?.length || 0;

    const modal = document.createElement("div");
    modal.id = "final-settlement";
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content" style="max-width:500px">
            <div class="modal-dots">
                <span class="modal-dot d-r"></span>
                <span class="modal-dot d-b"></span>
                <span class="modal-dot d-y"></span>
                <span class="modal-dot d-r"></span>
                <span class="modal-dot d-b"></span>
                <span class="modal-dot d-y"></span>
            </div>
            <h2 class="modal-title">🎬 第一季完结！</h2>
            <p class="modal-subtitle">— 你的纽约生存报告 —</p>

            <div class="modal-stats">
                <div class="modal-stat-row">
                    <span>📅 生存天数</span>
                    <span class="modal-stat-val">${gameState.day} 天</span>
                </div>
                <div class="modal-stat-row">
                    <span>💰 最终存款</span>
                    <span class="modal-stat-val">$${gameState.cash} (${cashRating})</span>
                </div>
                <div class="modal-stat-row">
                    <span>😤 压力管理</span>
                    <span class="modal-stat-val">${stressRating}</span>
                </div>
                <div class="modal-stat-row">
                    <span>🔥 抓马指数</span>
                    <span class="modal-stat-val">${gameState.drama}</span>
                </div>
                <div class="modal-stat-row">
                    <span>🏆 成就解锁</span>
                    <span class="modal-stat-val">${achCount} / ${ACHIEVEMENTS.length}</span>
                </div>
            </div>

            <div class="modal-rel-section">
                <p class="modal-rel-title">💖 六人组羁绊总结</p>
                <div class="modal-rel-grid">${relHTML}</div>
            </div>

            <div class="modal-btns">
                <button class="modal-btn modal-btn-restart">🔄 二周目</button>
                <button class="modal-btn modal-btn-load">📂 读取存档</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    modal.querySelector(".modal-btn-restart").addEventListener("click", () => {
        modal.classList.add("fade-out");
        setTimeout(() => {
            modal.remove();
            resetGame();
        }, 500);
    });
    modal.querySelector(".modal-btn-load").addEventListener("click", () => {
        modal.classList.add("fade-out");
        setTimeout(() => {
            modal.remove();
            showSaveSlotModal("load");
        }, 500);
    });
    requestAnimationFrame(() => modal.classList.add("show"));
}
```

---

## 八、游戏启动流程

```javascript
// 修改 initGame 函数
async function initGame() {
    // ... 原有的 DOM 缓存 ...

    // 检查是否为全新游戏
    const isNewGame = !localStorage.getItem("friends_game_save_v5");

    if (isNewGame) {
        // 清除旧版存档
        localStorage.removeItem("friends_game_save");
        for (let i = 1; i <= 3; i++) localStorage.removeItem(`friends_game_save_${i}`);
        localStorage.removeItem("friends_unlocked_eps");

        gameState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    } else {
        // 加载 v5 存档
        try {
            gameState = JSON.parse(localStorage.getItem("friends_game_save_v5"));
            _patchSaveData(gameState);
        } catch {
            gameState = JSON.parse(JSON.stringify(DEFAULT_STATE));
        }
    }

    refreshStatusUI();
    refreshRelationshipUI();

    if (isNewGame) {
        // 新游戏：直接进入日常模式
        // 事件拦截器会在 Day 1 Phase 0 自动捕获并强制播放序章
        renderDailyMode();
    } else {
        // 读档：根据 isDailyMode 决定显示什么
        if (gameState.isDailyMode) {
            renderDailyMode();
        } else {
            renderNode(gameState.currentNode);
        }
    }
}
```

---

## 九、实施里程碑

### M1：时间骨架（核心可运行）

**目标**：能"过完一天"，时间能推进，日常模式 UI 能显示

**改动范围**：
- `game.js`：扩展 DEFAULT_STATE、实现 advanceTime、renderDailyMode、calculateMaxAp、updateStressUI
- `index.html`：状态栏加时间/AP/压力显示
- `style.css`：日常模式的地点卡片样式
- `data.js`：DAILY_MAP 数据配置（先做 2-3 个地点验证）

**验收标准**：
- 点击"新游戏"能进入日常模式
- 能选择地点、执行行动
- AP 耗尽后时间推进
- 跨天结算正常工作
- 状态栏实时更新

**任务分解与进度**：

| # | 任务 | 状态 | 完成日期 |
|---|------|------|----------|
| 1 | 状态扩展 + 状态栏 UI（DEFAULT_STATE、_patchSaveData、refreshStatusUI、HTML chips、CSS） | ✅ 完成 | 2026-06-05 |
| 2 | 核心函数（calculateMaxAp、updateStressUI、advanceTime、handleStressBreakdown、handleBankruptcy、checkDailyCondition） | ✅ 完成 | 2026-06-05 |
| 3 | 日常模式 UI（renderDailyMode、renderDailyMap、selectLocation、executeDailyAction、renderShortScene、applyDailyEffects、CSS 卡片样式） | ✅ 完成 | 2026-06-05 |
| 4 | DAILY_MAP 数据配置（6 地点 16 行动 + EVENT_POOL 5 主线事件） | ✅ 完成 | 2026-06-05 |
| 5 | initGame 改造 + 存档系统（v5 key、日常模式入口、saveGame/loadGame/resetGame、checkEventInterceptor） | ✅ 完成 | 2026-06-05 |

> **M1 完成总结**：共修改 3 个文件（game.js、index.html、style.css）+ 1 个数据文件（data.js）。新增约 500 行代码。游戏现在点击"新戏登场"会进入日常模式，可以选地点、执行行动、推进时间。状态栏实时显示时间/AP/压力。存档系统已迁移到 v5 key。

### M2：事件拦截器（主线能触发）

**目标**：日常行动几天后，主线剧情自动切入，播完后回到日常

**改动范围**：
- `game.js`：实现 checkEventInterceptor、修改 renderChoices 的剧情结束逻辑
- `data.js`：EVENT_POOL 配置、现有 5 集剧本迁入

**验收标准**：
- Day 2 进入咖啡馆时触发瑞秋逃婚剧情
- 剧情结束后回到日常模式
- 强制兜底触发正常工作

**任务分解与进度**：

| # | 任务 | 状态 | 完成日期 |
|---|------|------|----------|
| 1 | renderChoices 改造：剧情结束时回到日常模式（含 finale 分支） | ✅ 完成 | 2026-06-05 |
| 2 | renderDailyMode 入口加 checkEventInterceptor 调用（解决序章 Day 1 Phase 0 时序问题） | ✅ 完成 | 2026-06-05 |
| 3 | 调用链验证：新游戏→序章→日常→行动→推进→拦截→剧情→回日常 | ✅ 完成 | 2026-06-05 |

> **M2 完成总结**：renderChoices 剧情结束时不再弹旧版 completion modal，而是回到日常模式。renderDailyMode 入口处增加事件拦截检查，确保序章在 Day 1 Phase 0 正确触发。checkEventInterceptor 的强制兜底和弹性时间窗机制已就位。

### M3：养成深度（好玩起来）

**目标**：日常行动有短场景对话、支线事件、压力/AP 联动、救急系统

**改动范围**：
- `game.js`：renderShortScene、applyDailyEffects 扩展、handleBankruptcy、handleStressBreakdown
- `data.js`：日常行动的 dialogue 对话文本、支线事件配置、随机事件配置
- `style.css`：破产弹窗、崩溃动画

**验收标准**：
- 角色互动行动播放短场景对话
- 压力 ≥80 时 AP 减少
- 现金 < 0 时弹出救急选择
- 支线事件在条件满足时触发
- 大结局结算弹窗正常显示

**任务分解与进度**：

| # | 任务 | 状态 | 完成日期 |
|---|------|------|----------|
| 1 | showFinalSettlement 大结局结算弹窗（S/A/B/C/D 评级 + 好感度总结 + 二周目/读档按钮） | ✅ 完成 | 2026-06-05 |
| 2 | 随机事件集成（RANDOM_EVENTS 5 个事件 + _checkRandomEvent + executeDailyAction 集成） | ✅ 完成 | 2026-06-05 |
| 3 | 支线事件数据（EVENT_POOL 3 个支线 + data.js 占位节点 + 地点校验集成） | ✅ 完成 | 2026-06-05 |

> **M3 完成总结**：showFinalSettlement 提供完整的纽约生存报告（生存天数、存款评级、压力管理、抓马指数、成就、六人组羁绊）。随机事件系统在每次日常行动后按概率触发（出租车溅水、街头捡钱、菲比卖唱等）。支线事件框架就位（乔伊披萨梦、莫妮卡厨艺对决、钱德勒笑话之夜），占位节点可播放，待后续扩展完整剧情分支。

---

## 十、文件清单

| 文件 | 改动类型 | 说明 |
|------|----------|------|
| `game.js` | 大幅修改 | 核心引擎：时间系统、事件拦截、日常模式渲染、救急系统 |
| `index.html` | 小幅修改 | 状态栏新增时间/AP/压力显示 |
| `style.css` | 中幅修改 | 日常模式卡片样式、压力警告动画 |
| `data.js` | 大幅修改 | DAILY_MAP、EVENT_POOL、RANDOM_EVENTS 配置数据 |
| `DESIGN.md` | 新增 | 本设计文档 |

> **script 引入顺序**：`data.js` 必须在 `game.js` **之前**加载。`index.html` 底部的引入顺序应为：
> ```html
> <script src="data.js"></script>
> <script src="game.js"></script>
> ```
> 原因：`game.js` 中的函数会引用 `DAILY_MAP`、`EVENT_POOL` 等在 `data.js` 中定义的全局常量。如果顺序颠倒，会导致 `ReferenceError`。
