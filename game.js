// game.js — 老友记互动游戏引擎 v6.0
// 双模式系统：剧情模式 · 自由模式 · 独立存档 · 模式切换
// ============================================================

// 游戏模式常量
const GAME_MODES = {
    STORY: 'story',   // 剧情模式：专注体验故事，跳过日常
    FREE: 'free'      // 自由模式：自由探索，日常活动 + 可选剧情
};

// 存档 key 映射
const SAVE_KEYS = {
    story: 'friends_story_save',
    free: 'friends_free_save'
};

// 当前选择的模式（首页用）
let _selectedMode = null;

// 获取当前模式的存档 key
function getCurrentSaveKey() {
    if (gameState && gameState.gameMode) {
        return SAVE_KEYS[gameState.gameMode] || SAVE_KEYS.free;
    }
    return SAVE_KEYS.free;
}

// 统一角色注册表
const CHARACTERS = {
    monica:   { name: "莫妮卡", color: "#E88DB5", avatar: "assets/monica.svg",   letter: "M" },
    chandler: { name: "钱德勒", color: "#6ECFB2", avatar: "assets/chandler.svg", letter: "C" },
    joey:     { name: "乔伊",   color: "#F5C96B", avatar: "assets/joey.svg",     letter: "J" },
    phoebe:   { name: "菲比",   color: "#B8A9E8", avatar: "assets/phoebe.svg",   letter: "P" },
    ross:     { name: "罗斯",   color: "#7CB8E4", avatar: "assets/ross.svg",     letter: "R" },
    rachel:   { name: "瑞秋",   color: "#F2A0B8", avatar: "assets/rachel.svg",   letter: "R" }
};

// 派生查找表
const SPEAKER_COLORS = { "环境叙述": "#8B7E72", "玩家": "#A89F94", "乔伊 & 钱德勒": "#E8A84C" };
const AVATAR_FALLBACK_COLORS = { "assets/player.png": "#A89F94" };
const AVATAR_FALLBACK_LETTER = { "assets/player.png": "我" };
for (const [, ch] of Object.entries(CHARACTERS)) {
    SPEAKER_COLORS[ch.name] = ch.color;
    AVATAR_FALLBACK_COLORS[ch.avatar] = ch.color;
    AVATAR_FALLBACK_LETTER[ch.avatar] = ch.letter;
}

const BG_FALLBACK_GRADIENTS = {
    "assets/bg_hallway.svg":     "linear-gradient(135deg, #D7CEC5 0%, #B8A99A 50%, #A89F94 100%)",
    "assets/bg_central.svg":     "linear-gradient(135deg, #E0D8ED 0%, #B8A9E8 40%, #F5C96B 100%)",
    "assets/bg_monica_room.svg": "linear-gradient(135deg, #E88DB5 0%, #D4A574 50%, #B8A99A 100%)"
};

const DEFAULT_STATE = {
    cash: 200, drama: 0, currentNode: "ep1_0_prelude.start",
    playerName: "第七人",
    relationships: { monica: 0, chandler: 0, joey: 0, phoebe: 0, ross: 0, rachel: 0 },
    visitedNodes: [], achievements: [], decisionStack: [], undoCount: 0,
    inventory: [], traits: [],

    // === 游戏模式 ===
    gameMode: GAME_MODES.FREE,  // 当前游戏模式

    // === 时间系统 ===
    day: 1,                    // 当前天数
    timePhase: 0,              // 0:上午(Morning), 1:下午(Afternoon), 2:晚上(Evening)
    ap: 3,                     // 当前行动力
    maxAp: 3,                  // 最大行动力（受压力影响）

    // === 养成属性 ===
    stats: {
        stress: 0,             // 压力值 (0-100)
        humor: 0,              // 幽默感
        domestic: 0,           // 家政/厨艺
        charm: 0               // 魅力/情商
    },

    // === 事件与模式管理 ===
    triggeredEvents: [],       // 已触发的事件ID列表
    isDailyMode: true,         // 当前是否处于自由日常模式
    bailoutUsed: {},           // 各角色救急使用次数
    milestonesTriggered: {},   // 已触发的好感度里程碑
    playthrough: 0,            // 周目数（0 = 一周目）

    // === 剧情模式专用 ===
    currentEpisodeIndex: 0,    // 当前播放到第几集
    storyAutoPlay: true        // 剧情模式自动播放
};

let gameState = null;
const EPISODE_REGISTRY = [
    { key: "ep1_0_prelude",        startNode: "ep1_0_prelude.start",        title: "第0集",  subtitle: "你好，新邻居" },
    { key: "ep1_1_pilot",          startNode: "ep1_1_pilot.start",          title: "第1-1集", subtitle: "落跑新娘与现实世界" },
    { key: "ep1_2_sonogram",       startNode: "ep1_2_sonogram.start",       title: "第1-2集", subtitle: "千层面与B超风波" },
    { key: "ep1_3_thumb",          startNode: "ep1_3_thumb.start",          title: "第1-3集", subtitle: "大拇指与完美男友" },
    { key: "ep1_4_stephanopoulos", startNode: "ep1_4_stephanopoulos.start", title: "第1-4集", subtitle: "乔治·斯特凡诺普洛斯之夜" },
    { key: "ep1_5_laundry",        startNode: "ep1_5_laundry.start",        title: "第1-5集", subtitle: "德国洗衣粉与分手大作战" },
    { key: "ep1_6_butt",           startNode: "ep1_6_butt.start",           title: "第1-6集", subtitle: "阿尔·帕西诺的屁股替身" },
    { key: "ep1_7_blackout",       startNode: "ep1_7_blackout.start",       title: "第1-7集", subtitle: "停电之夜" },
    { key: "ep1_10_newyear",       startNode: "ep1_10_newyear.start",       title: "第1-10集", subtitle: "新年快乐" }
];

const DOM = {};
let _typeTimer = null, _typeClickHandler = null;
let _autoPlay = false, _skipMode = false, _typewriterSpeed = 1.0;
let _isCurrentNodeRevisited = false; // 当前节点是否为重访（用于跳过打字机）
const _imgCache = {};
let _unlockedEpsCache = null;
let _currentBg = null;
let _autoAdvanceTimer = null;
let _totalSpent = 0, _undoCount = 0;
let _floatQueue = [], _floatProcessing = false;
let _visitedToday = new Set(); // 今天去过的地点 cssClass
let _lastAction = null; // { actionIdx, locIdx } 上一次执行的行动
let _skippedToday = new Set(); // 今天被跳过的主线事件 ID（跨天后清除，允许重新触发）

// 音频引擎
let _audioCtx = null, _audioEnabled = true;
let _bgmPlaying = false, _bgmNodes = [];

// 对话记录
let _dialogueLog = [];

// 关系时间线
let _relationshipLog = [];

// 文字大小设置
let _textScale = 1.0;

// 成就注册表
const ACHIEVEMENTS = [
    { id: "ep1_0",      icon: "🏠", name: "新邻居",       desc: "完成第0集" },
    { id: "ep1_1",      icon: "💒", name: "落跑新娘",     desc: "完成第1-1集" },
    { id: "ep1_2",      icon: "👶", name: "B超风波",      desc: "完成第1-2集" },
    { id: "ep1_3",      icon: "👍", name: "大拇指传奇",   desc: "完成第1-3集" },
    { id: "ep1_4",      icon: "🏒", name: "冰球之夜",     desc: "完成第1-4集" },
    { id: "ep1_5",      icon: "🧺", name: "洗衣大作战",   desc: "完成第1-5集" },
    { id: "ep1_6",      icon: "🎬", name: "屁股替身",     desc: "完成第1-6集" },
    { id: "ep1_7",      icon: "🔦", name: "停电之夜",     desc: "完成第1-7集" },
    { id: "ep1_10",     icon: "🎆", name: "新年快乐",     desc: "完成第1-10集" },
    { id: "all_friends", icon: "💖", name: "六人组挚友",   desc: "与所有人好感度≥20" },
    { id: "drama_king",  icon: "🔥", name: "抓马之王",     desc: "抓马指数达到80" },
    { id: "big_spender", icon: "💸", name: "一掷千金",     desc: "累计花费超过$50" },
    { id: "peacekeeper", icon: "☮️",  name: "和平使者",     desc: "抓马指数保持在10以下通关" },
    { id: "speedrun",    icon: "⚡", name: "速通达人",     desc: "使用快进模式通关" },
    { id: "undo_master", icon: "↩️",  name: "后悔药大师",   desc: "使用回溯功能3次" },
    { id: "gift_giver",  icon: "🎁", name: "送礼达人",     desc: "第一次送出道具" },
    { id: "shopaholic",  icon: "🛍️", name: "购物狂",       desc: "在商店购买3件道具" }
];

// ============================================================
// 商店道具注册表
// ============================================================
const SHOP_ITEMS = {
    cheesecake:   { name: "芝士蛋糕",     icon: "🍰", price: 15, desc: "莫妮卡的最爱",     favChar: "monica",   favDelta: 10 },
    fossil_model: { name: "恐龙化石模型", icon: "🦴", price: 25, desc: "罗斯会疯狂",       favChar: "ross",     favDelta: 12 },
    guitar_pick:  { name: "吉他拨片",     icon: "🎸", price: 10, desc: "菲比的音乐灵魂",   favChar: "phoebe",   favDelta: 8 },
    cologne:      { name: "古龙水",       icon: "🧴", price: 20, desc: "乔伊的约会神器",   favChar: "joey",     favDelta: 10 },
    joke_book:    { name: "笑话大全",     icon: "📖", price: 12, desc: "钱德勒的武器库",   favChar: "chandler", favDelta: 8 },
    fashion_mag:  { name: "时尚杂志",     icon: "👗", price: 18, desc: "瑞秋的灵感来源",   favChar: "rachel",   favDelta: 10 },
    coffee_gift:  { name: "精品咖啡豆",   icon: "☕", price: 8,  desc: "谁都需要的温暖",   favChar: null,       favDelta: 5 },
    flower_bouquet:{ name: "花束",         icon: "💐", price: 22, desc: "万能的道歉神器",   favChar: null,       favDelta: 8 }
};

// ============================================================
// 好感度里程碑系统
// ============================================================
const REL_MILESTONES = [
    {
        threshold: 10, label: "初识",
        events: {
            monica:   { icon: "🍪", title: "莫妮卡的认可",     text: "莫妮卡递给你一把备用钥匙：'你可以随时来我家——但进门必须换拖鞋。这是规矩。'\n你感觉自己刚通过了世界上最严格的入职考试。", effects: { stats: { stress: -10 } } },
            chandler: { icon: "🤝", title: "钱德勒的冷笑话",   text: "钱德勒走到你面前，一脸严肃：'我觉得我们可以成为朋友。'\n他停顿了一下：'当然，如果你能忍受我的笑话的话。这算是入职测试。'\n你勉强笑了一下。他满意地点头：'恭喜你，通过了。'", effects: { stats: { humor: 3 } } },
            joey:     { icon: "🍕", title: "乔伊的友谊认证",   text: "乔伊从口袋里掏出一块披萨递给你：'吃吧。这是乔伊·崔比亚尼的友谊认证——你吃了这块披萨，我们就是兄弟了。'\n披萨是凉的，但你还是吃了。乔伊感动得差点哭出来。", effects: { stats: { stress: -5 } } },
            phoebe:   { icon: "🎸", title: "菲比的新歌",       text: "菲比突然开始弹吉他，唱了一首即兴创作的歌：'新邻居~新邻居~你看起来不像坏人~但如果你是~我会用吉他砸你的头~'\n唱完她灿烂一笑：'这是你的专属欢迎曲！'", effects: { stats: { humor: 5, stress: -5 } } },
            ross:     { icon: "🦕", title: "罗斯的学术分享",   text: "罗斯兴奋地塞给你一本小册子：'这是我写的关于恐龙灭绝的论文！我签了名！'\n你看了看，签名比论文正文还大。但你还是认真地收好了。罗斯感动得眼眶都红了。", effects: { stats: { charm: 3 } } },
            rachel:   { icon: "☕", title: "瑞秋的咖啡",       text: "瑞秋偷偷给你端来一杯咖啡：'别告诉古恩瑟，这是我免费续的。'\n她眨了眨眼：'这是我们的小秘密。你是我在这里第一个真正的朋友。'\n你觉得这杯免费续杯的咖啡比任何付费的都好喝。", effects: { stats: { stress: -8 } } }
        }
    },
    {
        threshold: 25, label: "好友",
        events: {
            monica:   { icon: "🏠", title: "莫妮卡的信任",     text: "莫妮卡把一张写满密密麻麻字的纸递给你：'这是我公寓的清洁排班表。我把它交给你——因为你是我见过的唯一一个会主动擦踢脚线的人。'\n这大概是莫妮卡能给出的最高级别信任了。", effects: { stats: { domestic: 5 }, relationships: { monica: 3 } } },
            chandler: { icon: "💬", title: "钱德勒的真心话",   text: "钱德勒突然认真起来：'你知道吗，我其实不太擅长交朋友。我的幽默感只是一种防御机制。'\n他停顿了一秒：'但跟你在一起的时候，我觉得……不需要防御什么。'\n你还没来得及感动，他又补了一句：'当然，我刚才那句话也是防御机制的一部分。'", effects: { stats: { humor: 5, charm: 3 }, relationships: { chandler: 3 } } },
            joey:     { icon: "🎭", title: "乔伊的试镜邀请",   text: "乔伊拉着你的手：'下周我有个试镜，他们需要一个'看起来很普通的朋友'。我觉得你完美符合！'\n你不知道该感动还是该生气。但乔伊已经把剧本塞到你手里了。", effects: { stats: { charm: 5 }, relationships: { joey: 3 } } },
            phoebe:   { icon: "🔮", title: "菲比的预言",       text: "菲比闭上眼睛，双手合十：'我感应到了……你身上有一种特殊的能量。'\n她睁开眼睛：'这种能量叫做'好人'。我的灵媒祖母说过，遇到这种人要紧紧抓住。'\n她紧紧抱了你一下。你感觉自己的灵魂被净化了——虽然你不太信这些。", effects: { stats: { stress: -15 }, relationships: { phoebe: 3 } } },
            ross:     { icon: "📚", title: "罗斯的课堂通行证", text: "罗斯给你一张博物馆的终身VIP通行证：'这是我的朋友折扣。你可以随时来看化石，不用排队。'\n他压低声音：'而且你可以免费参加我的导览团——虽然其他人要付$20。'\n你觉得自己拥有了纽约最独特的社交资产。", effects: { stats: { charm: 3 }, relationships: { ross: 3 } } },
            rachel:   { icon: "👗", title: "瑞秋的时尚顾问",   text: "瑞秋拉着你进了她的房间，从衣柜里翻出一件衬衫：'这件送你！我买了两件，但这件更适合你。'\n你看了看标签——$80。瑞秋看出你的犹豫：'别担心，这是员工折扣价。实际只花了……$75。'\n你决定不追问她是怎么拿到员工折扣的。", effects: { stats: { charm: 5 }, relationships: { rachel: 3 } } }
        }
    },
    {
        threshold: 50, label: "挚友",
        events: {
            monica:   { icon: "💛", title: "莫妮卡的感恩",     text: "感恩节前夕，莫妮卡眼眶泛红地站在你面前：'你知道吗，在纽约找到一个真正理解我的人有多难？'\n她深吸一口气：'你不仅理解我的强迫症，你还帮我把调料架按字母顺序重新排列了。没有人——没有人——为我做过这种事。'\n她给了你一个用力过猛的拥抱。你的脊椎发出了声响，但你觉得值得。", effects: { stats: { stress: -25, domestic: 5 }, relationships: { monica: 5 } } },
            chandler: { icon: "🫂", title: "钱德勒的独白",     text: "深夜，你和钱德勒坐在走廊里。他难得沉默了很久。\n'我一直觉得自己是朋友圈里那个'好笑但不被认真对待'的人。'他看着天花板，'但你……你从来不用我的笑话来定义我。'\n他转头看你：'谢谢你把我当一个完整的人，而不只是一个行走的段子机。'\n然后他立刻补了一句：'当然，我确实是一个行走的段子机。但这不是重点。'", effects: { stats: { humor: 5, charm: 5 }, relationships: { chandler: 5 } } },
            joey:     { icon: "❤️", title: "乔伊的承诺",       text: "乔伊站在你面前，一脸少有的严肃：'兄弟，我有件事要跟你说。'\n你紧张起来。\n'如果有一天你没地方住了——你可以住我这里。沙发是你的。'他指了指那张破旧的真皮沙发，'虽然弹簧有点问题，但它是全纽约最舒服的沙发。'\n他拍拍你的肩膀：'这是乔伊·崔比亚尼的承诺。我说到做到——除非你跟我抢最后一块披萨。'", effects: { stats: { stress: -20 }, relationships: { joey: 5 } } },
            phoebe:   { icon: "✨", title: "菲比的歌",         text: "菲比在咖啡馆里弹起了吉他，但这次她没有唱《臭臭猫》。\n'这首歌，献给我在纽约遇到的最特别的灵魂之一。'\n她开始唱：'你来到这座城市~带着一个纸箱和一个梦想~你找到了我们~而我们找到了家~'\n唱完后，整个咖啡馆安静了三秒——然后爆发出掌声。菲比对你眨了眨眼：'这是你应得的。'", effects: { stats: { stress: -30, humor: 5 }, relationships: { phoebe: 5 } } },
            ross:     { icon: "🦖", title: "罗斯的致敬",       text: "罗斯激动地拿着一张证书冲到你面前：'看！博物馆同意了！'\n你接过证书——上面写着'第七人化石'的命名权。罗斯指着一块三叶虫化石：'从今天起，这块化石以你的名字命名。它会永远留在博物馆里。'\n他眼眶泛红：'这是我能想到的最好的方式来感谢你——用永恒来感谢。'\n你觉得这比任何奖杯都珍贵。", effects: { stats: { charm: 10 }, relationships: { ross: 5 } } },
            rachel:   { icon: "💕", title: "瑞秋的告白",       text: "瑞秋拉着你坐到橙色沙发上，一脸认真：'我有件事一直想跟你说。'\n'我刚来纽约的时候，觉得自己什么都不是——只是一个被宠坏的富家女。但你……你让我知道，我可以成为更好的自己。'\n她的眼睛闪着光：'你是我在这座城市里第一个真正信任的人。不是因为你需要我，而是因为你选择留在我身边。'\n她给了你一个温暖的拥抱。你觉得自己来纽约的决定是对的。", effects: { stats: { stress: -20, charm: 5 }, relationships: { rachel: 5 } } }
        }
    }
];

// 检查并触发好感度里程碑
function _checkRelationshipMilestone(char, oldVal, newVal) {
    if (!gameState.milestonesTriggered) gameState.milestonesTriggered = {};

    for (const milestone of REL_MILESTONES) {
        const key = `${char}_${milestone.threshold}`;
        if (gameState.milestonesTriggered[key]) continue;

        // 跨越阈值时触发（从低到高）
        if (oldVal < milestone.threshold && newVal >= milestone.threshold) {
            gameState.milestonesTriggered[key] = true;
            const evt = milestone.events[char];
            if (evt) {
                // 延迟显示，避免和飘字重叠
                setTimeout(() => _showMilestoneEvent(char, milestone, evt), 1200);
            }
        }
    }
}

// 显示里程碑事件
function _showMilestoneEvent(char, milestone, evt) {
    const charInfo = CHARACTERS[char];
    const modal = document.createElement("div");
    modal.id = "milestone-modal";
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content" style="max-width:420px">
            <div class="modal-dots">
                <span class="modal-dot d-r"></span><span class="modal-dot d-b"></span><span class="modal-dot d-y"></span>
            </div>
            <div style="text-align:center;font-size:48px;margin-bottom:8px">${evt.icon}</div>
            <h2 class="modal-title">${evt.title}</h2>
            <p class="modal-subtitle" style="color:${charInfo.color}">💖 ${charInfo.name} · 好感度达到 ${milestone.threshold}（${milestone.label}）</p>
            <p style="margin:16px 0;color:var(--text-secondary);font-size:14px;line-height:1.8;white-space:pre-line">${evt.text.replace(/\{name\}/g, escapeHTML(gameState.playerName))}</p>
            <div class="modal-btns" style="margin-top:20px">
                <button class="modal-btn" style="background:${charInfo.color};color:#fff;border-color:${charInfo.color}">✨ 太棒了！</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector(".modal-btn").addEventListener("click", () => {
        modal.classList.add("fade-out");
        setTimeout(() => modal.remove(), 400);
    });
    requestAnimationFrame(() => modal.classList.add("show"));
    _playSuccessSound();

    // 应用里程碑奖励效果
    if (evt.effects) {
        applyEffects(evt.effects);
    }
}

// ============================================================
// 剧本异步加载器 (v5.0 JSON化)
// ============================================================
async function loadStoryData() {
    window.STORY_DATA = {};
    const episodeFiles = [
        'ep1_0_prelude',
        'ep1_1_pilot',
        'ep1_2_sonogram',
        'ep1_3_thumb',
        'ep1_4_stephanopoulos',
        'ep1_5_laundry',
        'ep1_6_butt',
        'ep1_7_blackout',
        'ep1_10_newyear'
    ];

    // 检测是否可以使用 fetch（file:// 协议下 fetch 会被 CORS 阻止）
    const canFetch = location.protocol === 'http:' || location.protocol === 'https:';

    if (canFetch) {
        // HTTP 模式：通过 fetch 加载 JSON 文件
        for (const ep of episodeFiles) {
            try {
                const response = await fetch(`data/${ep}.json`);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                window.STORY_DATA[data.chapter_id] = data.nodes;
                console.log(`[引擎] 剧本 ${ep} 加载成功 (${Object.keys(data.nodes).length} 个节点)`);
            } catch (error) {
                console.warn(`[引擎] 剧本 ${ep} fetch 失败，尝试内嵌备用:`, error.message);
                if (typeof EMBEDDED_STORY_DATA !== 'undefined' && EMBEDDED_STORY_DATA[ep]) {
                    window.STORY_DATA[ep] = EMBEDDED_STORY_DATA[ep];
                    console.log(`[引擎] 已回退加载内嵌剧本 ${ep}`);
                }
            }
        }
        // 补充加载 EMBEDDED_STORY_DATA 中未被 fetch 覆盖的数据（如支线事件）
        if (typeof EMBEDDED_STORY_DATA !== 'undefined') {
            for (const [key, nodes] of Object.entries(EMBEDDED_STORY_DATA)) {
                if (!window.STORY_DATA[key]) {
                    window.STORY_DATA[key] = nodes;
                    console.log(`[引擎] 补充加载内嵌数据 ${key} (${Object.keys(nodes).length} 个节点)`);
                }
            }
        }
    } else if (typeof EMBEDDED_STORY_DATA !== 'undefined') {
        // file:// 模式：使用内嵌数据（data.js）
        console.log('[引擎] 检测到 file:// 协议，使用内嵌剧本数据');
        for (const [key, nodes] of Object.entries(EMBEDDED_STORY_DATA)) {
            window.STORY_DATA[key] = nodes;
            console.log(`[引擎] 剧本 ${key} 加载成功 (${Object.keys(nodes).length} 个节点)`);
        }
    } else {
        console.error('[引擎] 无法加载剧本数据：fetch 不可用且内嵌数据不存在');
        // 显示友好提示
        setTimeout(() => {
            const tip = document.createElement('div');
            tip.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#fff3cd;border:2px solid #ffc107;border-radius:12px;padding:24px 32px;z-index:99999;max-width:400px;text-align:center;font-family:sans-serif;box-shadow:0 8px 32px rgba(0,0,0,0.2)';
            tip.innerHTML = '<h3 style="margin:0 0 12px;color:#856404">⚠️ 游戏数据加载失败</h3><p style="margin:0 0 16px;color:#664d03;font-size:14px">请通过本地服务器运行游戏，或将 <code>data.js</code> 文件放在同目录下。</p><p style="margin:0;font-size:12px;color:#999">启动服务器: <code style="background:#f0f0f0;padding:2px 6px;border-radius:4px">python -m http.server 8080</code></p>';
            document.body.appendChild(tip);
        }, 1000);
    }

    // 加载用户 Mod（从 localStorage 读取导入的 JSON）
    try {
        const mods = JSON.parse(localStorage.getItem('friends_mods') || '[]');
        for (const mod of mods) {
            if (mod.chapter_id && mod.nodes) {
                window.STORY_DATA[mod.chapter_id] = mod.nodes;
                // 自动注册到 EPISODE_REGISTRY
                if (!EPISODE_REGISTRY.find(e => e.key === mod.chapter_id)) {
                    EPISODE_REGISTRY.push({
                        key: mod.chapter_id,
                        startNode: `${mod.chapter_id}.start`,
                        title: mod.metadata?.title || '自定义剧本',
                        subtitle: mod.metadata?.subtitle || '玩家创作'
                    });
                }
                console.log(`[引擎] Mod "${mod.chapter_id}" 加载成功`);
            }
        }
    } catch (e) {
        console.warn('[引擎] Mod 加载失败:', e);
    }
}

// ============================================================
// 模式选择系统
// ============================================================

// 首页：选择模式
function selectMode(mode) {
    _selectedMode = mode;

    // 更新 UI 选中状态
    document.getElementById('mode-story').classList.toggle('selected', mode === 'story');
    document.getElementById('mode-free').classList.toggle('selected', mode === 'free');

    // 显示开始按钮
    const startButtons = document.getElementById('start-buttons');
    const startBtnText = document.getElementById('start-btn-text');
    startButtons.style.display = 'flex';

    // 检查是否有对应模式的存档
    const saveKey = SAVE_KEYS[mode];
    const hasSave = localStorage.getItem(saveKey);

    // 更新按钮文本
    if (hasSave) {
        startBtnText.textContent = '开始新游戏（将覆盖存档）';
    } else {
        startBtnText.textContent = mode === 'story' ? '开始剧情之旅' : '开始自由探索';
    }

    // 绑定新游戏按钮
    document.getElementById('btn-new-game').onclick = () => startNewGame(mode);
}

// 返回模式选择
function backToModeSelect() {
    _selectedMode = null;
    document.getElementById('mode-story').classList.remove('selected');
    document.getElementById('mode-free').classList.remove('selected');
    document.getElementById('start-buttons').style.display = 'none';
}

// 继续游戏
function continueGame(mode) {
    const saveKey = SAVE_KEYS[mode];
    const saveData = localStorage.getItem(saveKey);
    if (saveData) {
        try {
            gameState = JSON.parse(saveData);
            _patchSaveData(gameState);
            gameState.gameMode = mode;
            hideTitleScreen();
            initGameForMode(mode, false);
        } catch (e) {
            showToast('❌ 存档损坏，无法加载');
        }
    }
}

// 开始新游戏
function startNewGame(mode) {
    // 检查是否有对应模式的存档
    const saveKey = SAVE_KEYS[mode];
    const hasSave = localStorage.getItem(saveKey);

    // 如果有存档，先确认是否覆盖
    if (hasSave) {
        const modeName = mode === 'story' ? '剧情模式' : '自由模式';
        if (!confirm(`确定要开始新的${modeName}吗？当前存档将被覆盖！`)) return;
    }

    // 使用精美的模态框输入名字（替代原生 prompt）
    _showNameInput((playerName) => {
        // 创建新存档
        gameState = JSON.parse(JSON.stringify(DEFAULT_STATE));
        gameState.gameMode = mode;
        gameState.playerName = playerName;

        // 保存到对应的存档 key
        try { localStorage.setItem(saveKey, JSON.stringify(gameState)); } catch {}

        hideTitleScreen();
        initGameForMode(mode, true);
    });
}

// 保存游戏（根据当前模式）
function saveGame() {
    const saveKey = getCurrentSaveKey();
    try {
        localStorage.setItem(saveKey, JSON.stringify(gameState));
        _showSaveIndicator();
    } catch (e) {
        console.error('[存档] 保存失败:', e);
    }
}

// 隐藏标题画面
function hideTitleScreen() {
    const titleScreen = document.getElementById('title-screen');
    if (titleScreen) {
        titleScreen.classList.add('fade-out');
        setTimeout(() => { titleScreen.style.display = 'none'; }, 800);
    }
}

// 显示标题画面
function showTitleScreen() {
    const titleScreen = document.getElementById('title-screen');
    if (titleScreen) {
        titleScreen.style.display = 'flex';
        titleScreen.classList.remove('fade-out');
        // 刷新存档状态
        updateSaveButtons();
    }
}

// 更新存档按钮状态
function updateSaveButtons() {
    const storySave = localStorage.getItem(SAVE_KEYS.story);
    const freeSave = localStorage.getItem(SAVE_KEYS.free);

    const btnStory = document.getElementById('btn-continue-story');
    const btnFree = document.getElementById('btn-continue-free');

    if (btnStory) {
        btnStory.disabled = !storySave;
        if (storySave) {
            try {
                const data = JSON.parse(storySave);
                btnStory.querySelector('.btn-icon').textContent = '📺';
                btnStory.innerHTML = `<span class="btn-icon">📺</span> 继续剧情模式 (Day ${data.day || 1})`;
            } catch {}
        }
    }

    if (btnFree) {
        btnFree.disabled = !freeSave;
        if (freeSave) {
            try {
                const data = JSON.parse(freeSave);
                btnFree.innerHTML = `<span class="btn-icon">🗺️</span> 继续自由模式 (Day ${data.day || 1})`;
            } catch {}
        }
    }
}

// 返回首页
// ============================================================
// 根据模式初始化游戏
// ============================================================
function initGameForMode(mode, isNewGame) {
    document.body.classList.add("game-started");

    // 初始化 DOM 引用
    DOM.cashValue = document.getElementById("cash-value");
    DOM.dramaValue = document.getElementById("drama-value");
    DOM.timeDisplay = document.getElementById("time-display");
    DOM.apDisplay = document.getElementById("ap-display");
    DOM.stressValue = document.getElementById("stress-value");
    DOM.bgLayer = document.getElementById("bg-layer");
    DOM.avatarLayer = document.getElementById("avatar-layer");
    DOM.avatarImg = document.getElementById("avatar-img");
    DOM.avatarPlaceholder = document.getElementById("avatar-placeholder");
    DOM.speakerTag = document.getElementById("speaker-tag");
    DOM.textContent = document.getElementById("text-content");
    DOM.choicesContainer = document.getElementById("choices-container");

    // 设置玩家名字
    if (!gameState.playerName) gameState.playerName = "第七人";
    const nameEl = document.getElementById("player-name-display");
    if (nameEl) nameEl.textContent = gameState.playerName;

    // 根据模式调整 UI
    if (mode === GAME_MODES.STORY) {
        // 剧情模式：隐藏日常相关的 UI
        document.body.classList.add('story-mode');
        document.body.classList.remove('free-mode');
    } else {
        // 自由模式：显示所有 UI
        document.body.classList.add('free-mode');
        document.body.classList.remove('story-mode');
    }

    refreshStatusUI();
    refreshRelationshipUI();

    if (isNewGame) {
        if (mode === GAME_MODES.STORY) {
            // 剧情模式：直接开始第一集
            startStoryEpisode(0);
        } else {
            // 自由模式：进入日常模式
            renderDailyMode();
        }
    } else {
        // 读档
        if (mode === GAME_MODES.STORY) {
            // 剧情模式：继续当前剧情节点
            renderNode(gameState.currentNode);
        } else {
            // 自由模式：根据 isDailyMode 决定
            if (gameState.isDailyMode) {
                renderDailyMode();
            } else {
                renderNode(gameState.currentNode);
            }
        }
    }

    // 加载文字大小设置
    const savedScale = localStorage.getItem("friends_text_scale");
    if (savedScale) { _textScale = parseFloat(savedScale); document.documentElement.style.setProperty("--text-scale", _textScale); }

    // 初始化手势
    _initGestures();
    // 初始化送礼拖拽区
    _initGiftDropZone();
}

// ============================================================
// 剧情模式专用函数
// ============================================================

// 开始播放某一集
function startStoryEpisode(index) {
    if (index >= EPISODE_REGISTRY.length) {
        // 所有集数播放完毕
        showFinalSettlement();
        return;
    }

    const ep = EPISODE_REGISTRY[index];
    gameState.currentEpisodeIndex = index;
    gameState.currentNode = ep.startNode;
    gameState.isDailyMode = false;

    // 显示集数标题
    showToast(`📺 ${ep.title} · ${ep.subtitle}`);

    // 延迟一下再开始播放
    setTimeout(() => {
        renderNode(ep.startNode);
    }, 1500);
}

// 剧情模式：当一集结束时调用
function onStoryEpisodeComplete() {
    const nextIndex = gameState.currentEpisodeIndex + 1;

    if (nextIndex < EPISODE_REGISTRY.length) {
        // 显示过渡提示
        const nextEp = EPISODE_REGISTRY[nextIndex];
        showToast(`🎬 即将进入：${nextEp.title} · ${nextEp.subtitle}`);

        // 延迟后开始下一集
        setTimeout(() => {
            startStoryEpisode(nextIndex);
        }, 2000);
    } else {
        // 全部剧集播放完毕
        showFinalSettlement();
    }
}

// 剧情模式：跳到指定集数
function jumpToEpisode(index) {
    if (index >= 0 && index < EPISODE_REGISTRY.length) {
        startStoryEpisode(index);
    }
}

// ============================================================
// 初始化（兼容旧版本）
// ============================================================
function initGame() {
    // 加载暗色模式偏好
    if (localStorage.getItem("friends_dark_mode") === "1") {
        document.documentElement.classList.add("dark-mode");
    }

    // 检查是否有旧版存档需要迁移
    const oldSave = localStorage.getItem("friends_game_save_v5");
    if (oldSave) {
        // 迁移到自由模式存档
        try {
            const data = JSON.parse(oldSave);
            data.gameMode = GAME_MODES.FREE;
            localStorage.setItem(SAVE_KEYS.free, JSON.stringify(data));
            localStorage.removeItem("friends_game_save_v5");
            console.log('[迁移] 旧版存档已迁移到自由模式');
        } catch {}
    }

    // 检查是否有可继续的存档
    updateSaveButtons();

    // 显示标题画面
    showTitleScreen();
}

function _patchSaveData(s) {
    if (!s.relationships || typeof s.relationships !== "object") s.relationships = {};
    for (const k of Object.keys(DEFAULT_STATE.relationships))
        if (s.relationships[k] === undefined) s.relationships[k] = 0;
    if (s.cash === undefined) s.cash = DEFAULT_STATE.cash;
    if (s.drama === undefined) s.drama = DEFAULT_STATE.drama;
    if (!s.currentNode) s.currentNode = DEFAULT_STATE.currentNode;
    if (!s.visitedNodes) s.visitedNodes = [];
    if (!s.achievements) s.achievements = [];
    if (!s.decisionStack) s.decisionStack = [];
    if (!s.playerName) s.playerName = "第七人";
    if (s.undoCount === undefined) s.undoCount = 0;
    if (!s.inventory) s.inventory = [];
    if (!s.traits) s.traits = [];
    // 时间系统字段
    if (s.day === undefined) s.day = 1;
    if (s.timePhase === undefined) s.timePhase = 0;
    if (s.ap === undefined) s.ap = 3;
    if (s.maxAp === undefined) s.maxAp = 3;
    if (!s.stats || typeof s.stats !== "object") s.stats = { stress: 0, humor: 0, domestic: 0, charm: 0 };
    if (s.stats.stress === undefined) s.stats.stress = 0;
    if (s.stats.humor === undefined) s.stats.humor = 0;
    if (s.stats.domestic === undefined) s.stats.domestic = 0;
    if (s.stats.charm === undefined) s.stats.charm = 0;
    if (!s.triggeredEvents) s.triggeredEvents = [];
    if (s.isDailyMode === undefined) s.isDailyMode = true;
    if (!s.bailoutUsed || typeof s.bailoutUsed !== "object") s.bailoutUsed = {};
    if (!s.milestonesTriggered || typeof s.milestonesTriggered !== "object") s.milestonesTriggered = {};
    if (s.playthrough === undefined) s.playthrough = 0;
    if (s.dailyCostStage === undefined) s.dailyCostStage = 0;
    if (s.currentEpisodeIndex === undefined) s.currentEpisodeIndex = 0;
    if (s.storyAutoPlay === undefined) s.storyAutoPlay = true;
}

// ============================================================
// 音频引擎 (Web Audio API, 无外部文件依赖)
// ============================================================
function _initAudio() {
    if (_audioCtx) return;
    try {
        _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (_audioCtx.state === "suspended") _audioCtx.resume();
        _audioEnabled = localStorage.getItem("friends_audio_off") !== "true";
    } catch { _audioEnabled = false; }
}

function _playClickSound() {
    if (!_audioEnabled || !_audioCtx) return;
    const o = _audioCtx.createOscillator(), g = _audioCtx.createGain();
    o.connect(g); g.connect(_audioCtx.destination);
    o.frequency.setValueAtTime(800, _audioCtx.currentTime);
    o.frequency.exponentialRampToValueAtTime(600, _audioCtx.currentTime + 0.08);
    g.gain.setValueAtTime(0.08, _audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, _audioCtx.currentTime + 0.1);
    o.start(); o.stop(_audioCtx.currentTime + 0.1);
}

function _playTypeSound(char) {
    if (!_audioEnabled || !_audioCtx) return;
    const o = _audioCtx.createOscillator(), g = _audioCtx.createGain();
    o.connect(g); g.connect(_audioCtx.destination);
    o.type = "triangle";
    // 根据字符类型微调音高：标点符号更低沉，文字更清脆
    let baseFreq = 400 + Math.random() * 80;
    if (char && "，。！？、…—".includes(char)) baseFreq = 300 + Math.random() * 50;
    else if (char && char === "\n") baseFreq = 250;
    o.frequency.setValueAtTime(baseFreq, _audioCtx.currentTime);
    g.gain.setValueAtTime(0.03, _audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, _audioCtx.currentTime + 0.05);
    o.start(); o.stop(_audioCtx.currentTime + 0.05);
}

function _playSuccessSound() {
    if (!_audioEnabled || !_audioCtx) return;
    [523, 659, 784].forEach((freq, i) => {
        const o = _audioCtx.createOscillator(), g = _audioCtx.createGain();
        o.connect(g); g.connect(_audioCtx.destination);
        o.type = "sine";
        o.frequency.setValueAtTime(freq, _audioCtx.currentTime + i * 0.12);
        g.gain.setValueAtTime(0.06, _audioCtx.currentTime + i * 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, _audioCtx.currentTime + i * 0.12 + 0.3);
        o.start(_audioCtx.currentTime + i * 0.12);
        o.stop(_audioCtx.currentTime + i * 0.12 + 0.3);
    });
}

function _playTransitionSound() {
    if (!_audioEnabled || !_audioCtx) return;
    const o = _audioCtx.createOscillator(), g = _audioCtx.createGain();
    o.connect(g); g.connect(_audioCtx.destination);
    o.type = "sine";
    o.frequency.setValueAtTime(300, _audioCtx.currentTime);
    o.frequency.exponentialRampToValueAtTime(500, _audioCtx.currentTime + 0.2);
    g.gain.setValueAtTime(0.05, _audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, _audioCtx.currentTime + 0.3);
    o.start(); o.stop(_audioCtx.currentTime + 0.3);
}

function toggleAudio() {
    _audioEnabled = !_audioEnabled;
    localStorage.setItem("friends_audio_off", !_audioEnabled);
    if (!_audioEnabled) stopBGM(); else startBGM();
    const btn = document.getElementById("btn-audio");
    if (btn) btn.textContent = _audioEnabled ? "🔊" : "🔇";
    showToast(_audioEnabled ? "🔊 音效已开启" : "🔇 音效已关闭");
}

// ============================================================
// 背景音乐 (Web Audio API 程序化生成)
// ============================================================
function startBGM() {
    if (!_audioEnabled || !_audioCtx || _bgmPlaying) return;
    _bgmPlaying = true;
    _playBGMLoop();
    _startAmbient(_currentBg);
}

function stopBGM() {
    _bgmPlaying = false;
    _bgmNodes.forEach(n => { try { n.stop(); } catch {} });
    _bgmNodes = [];
    _stopAmbient();
}

// ============================================================
// 环境音场 (根据背景切换白噪音风格)
// ============================================================
let _ambientNodes = [];
let _ambientPlaying = false;

function _startAmbient(bgSrc) {
    if (!_audioCtx || !_audioEnabled) return;
    _stopAmbient();
    _ambientPlaying = true;
    _playAmbientLayer(bgSrc);
}

function _stopAmbient() {
    _ambientPlaying = false;
    _ambientNodes.forEach(n => { try { n.stop(); } catch {} });
    _ambientNodes = [];
}

function _playAmbientLayer(bgSrc) {
    if (!_ambientPlaying || !_audioCtx) return;
    const now = _audioCtx.currentTime;
    // 创建一层低频环境噪音
    const bufferSize = _audioCtx.sampleRate * 2;
    const buffer = _audioCtx.createBuffer(1, bufferSize, _audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    // 粉噪音（比白噪音更柔和）
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
        b6 = white * 0.115926;
    }
    const source = _audioCtx.createBufferSource();
    source.buffer = buffer; source.loop = true;
    // 根据背景调整滤波器
    const filter = _audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    const gain = _audioCtx.createGain();
    if (bgSrc && bgSrc.includes("central")) {
        // 咖啡馆：略高频，更嘈杂
        filter.frequency.value = 800;
        gain.gain.value = 0.015;
    } else if (bgSrc && bgSrc.includes("hallway")) {
        // 走廊：低频回响
        filter.frequency.value = 400;
        gain.gain.value = 0.01;
    } else {
        // 公寓：温暖低频
        filter.frequency.value = 600;
        gain.gain.value = 0.012;
    }
    source.connect(filter); filter.connect(gain); gain.connect(_audioCtx.destination);
    source.start();
    _ambientNodes.push(source);
}

function _playBGMLoop() {
    if (!_bgmPlaying || !_audioCtx) return;
    // 根据当前背景选择不同的音阶风格
    const bg = _currentBg || "";
    let scale, noteCount, interval;
    if (bg.includes("central")) {
        // 咖啡馆：温暖的爵士音阶
        scale = [261.6, 293.7, 329.6, 349.2, 392.0, 440.0, 466.2, 523.3];
        noteCount = 5; interval = 700;
    } else if (bg.includes("hallway")) {
        // 走廊：空旷的五声音阶
        scale = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3];
        noteCount = 3; interval = 1000;
    } else {
        // 公寓/默认：柔和的大调
        scale = [261.6, 329.6, 392.0, 440.0, 523.3];
        noteCount = 4; interval = 800;
    }
    const now = _audioCtx.currentTime;
    for (let i = 0; i < noteCount; i++) {
        const freq = scale[Math.floor(Math.random() * scale.length)];
        const o = _audioCtx.createOscillator(), g = _audioCtx.createGain();
        o.connect(g); g.connect(_audioCtx.destination);
        o.type = "sine";
        o.frequency.setValueAtTime(freq, now + i * 0.8);
        g.gain.setValueAtTime(0, now + i * 0.8);
        g.gain.linearRampToValueAtTime(0.02, now + i * 0.8 + 0.15);
        g.gain.linearRampToValueAtTime(0, now + i * 0.8 + 0.75);
        o.start(now + i * 0.8);
        o.stop(now + i * 0.8 + 0.8);
        _bgmNodes.push(o);
    }
    setTimeout(() => _playBGMLoop(), noteCount * interval);
}

// ============================================================
// 对话记录系统
// ============================================================
function _logDialogue(speaker, text) {
    if (!text) return;
    const processed = text.replace(/\{name\}/g, gameState?.playerName || "第七人");
    // 只取前200字作为摘要
    const summary = processed.length > 200 ? processed.substring(0, 200) + "…" : processed;
    _dialogueLog.push({ speaker: speaker || "旁白", text: summary, time: Date.now() });
    if (_dialogueLog.length > 200) _dialogueLog.shift();
}

// 快速回溯：显示最近 5 条对话
function showBacklog() {
    const existing = document.getElementById("backlog-overlay");
    if (existing) { existing.remove(); return; }

    const count = Math.min(5, _dialogueLog.length);
    if (count === 0) { showToast("📭 还没有对话记录"); return; }

    const overlay = document.createElement("div");
    overlay.id = "backlog-overlay";

    let entriesHTML = '';
    for (let i = _dialogueLog.length - count; i < _dialogueLog.length; i++) {
        const entry = _dialogueLog[i];
        const speakerColor = SPEAKER_COLORS[entry.speaker] || "#8B7E72";
        entriesHTML += `<div class="backlog-entry"><span class="backlog-speaker" style="color:${speakerColor}">${escapeHTML(entry.speaker)}</span><span class="backlog-text">${escapeHTML(entry.text)}</span></div>`;
    }

    overlay.innerHTML = `<div>
        <div class="backlog-header"><span class="backlog-title">📜 最近对话</span><button class="backlog-close" onclick="document.getElementById('backlog-overlay').remove()">✕</button></div>
        ${entriesHTML}
        <div class="backlog-footer">点击空白处关闭</div>
    </div>`;

    document.body.appendChild(overlay);

    // 点击空白处关闭
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.remove();
    });

    requestAnimationFrame(() => overlay.classList.add("show"));
}

function showDialogueLog() {
    if (_dialogueLog.length === 0) { showToast("📭 还没有对话记录"); return; }
    let html = '<div class="log-scroll">';
    for (let i = _dialogueLog.length - 1; i >= 0; i--) {
        const entry = _dialogueLog[i];
        html += `<div class="log-entry"><span class="log-speaker">${escapeHTML(entry.speaker)}</span><span class="log-text">${escapeHTML(entry.text)}</span></div>`;
    }
    html += '</div>';
    _showModal("log-modal", "📜 对话记录", `共 ${_dialogueLog.length} 条`, html, "log-modal-content");
}

// ============================================================
// 关系时间线
// ============================================================
function _logRelationship(char, delta, reason) {
    if (!delta) return;
    _relationshipLog.push({ char, delta, reason: reason || "选择", time: Date.now() });
    if (_relationshipLog.length > 100) _relationshipLog.shift();
}

function showRelationshipTimeline() {
    let html = '<div class="log-scroll">';
    const charNames = {};
    for (const [k, v] of Object.entries(CHARACTERS)) charNames[k] = v.name;
    for (let i = _relationshipLog.length - 1; i >= 0; i--) {
        const e = _relationshipLog[i];
        const name = charNames[e.char] || e.char;
        const emoji = e.delta > 0 ? "💚" : "💔";
        html += `<div class="log-entry"><span class="log-speaker">${name}</span><span class="log-text">${emoji} ${e.delta > 0 ? "+" : ""}${e.delta} · ${escapeHTML(e.reason)}</span></div>`;
    }
    if (_relationshipLog.length === 0) html += '<div class="log-entry"><span class="log-text" style="color:var(--text-light)">暂无记录</span></div>';
    html += '</div>';
    _showModal("timeline-modal", "💖 关系时间线", "你的每个选择都在改变关系", html, "log-modal-content");
}

// ============================================================
// 剧集目录 (双模式通用)
// ============================================================
function showEpisodeDir() {
    let html = '<div class="episode-list">';

    EPISODE_REGISTRY.forEach((ep, index) => {
        const isCurrent = gameState.currentNode?.startsWith(ep.key);
        const isVisited = gameState.visitedNodes?.some(n => n.startsWith(ep.key));
        const isUnlocked = index === 0 || gameState.visitedNodes?.some(n => n.startsWith(EPISODE_REGISTRY[index - 1]?.key));

        let statusText = '🔒 未解锁';
        let statusClass = 'locked';
        if (isCurrent) {
            statusText = '📍 当前';
            statusClass = 'current';
        } else if (isVisited) {
            statusText = '✅ 已完成';
            statusClass = 'completed';
        } else if (isUnlocked) {
            statusText = '▶️ 可进入';
            statusClass = 'unlocked';
        }

        html += `
            <div class="episode-item ${statusClass}" ${isUnlocked ? `onclick="closeToolbarMenus();jumpToEpisodeFromDir(${index})"` : ''}>
                <span class="episode-num">${ep.icon || '📺'}</span>
                <div class="episode-info">
                    <div class="episode-title">${ep.title}</div>
                    <div class="episode-subtitle">${ep.subtitle}</div>
                </div>
                <span class="episode-status">${statusText}</span>
            </div>
        `;
    });

    html += '</div>';
    html += `<p style="margin-top:12px;font-size:12px;color:var(--text-light);text-align:center">
        💡 在自由模式中，你也可以通过提升好感度和属性来解锁更多剧情选项
    </p>`;

    _showModal("episode-dir-modal", "📚 剧集目录", `共 ${EPISODE_REGISTRY.length} 集`, html);
}

// 从剧集目录跳转到指定集数
function jumpToEpisodeFromDir(index) {
    const ep = EPISODE_REGISTRY[index];
    if (!ep) return;

    // 关闭模态框
    const modal = document.getElementById("episode-dir-modal");
    if (modal) _closeModal(modal);

    if (gameState.gameMode === GAME_MODES.STORY) {
        // 剧情模式：直接跳转
        startStoryEpisode(index);
    } else {
        // 自由模式：询问是否进入
        const confirmMsg = `是否进入 ${ep.title} · ${ep.subtitle}？`;
        if (confirm(confirmMsg)) {
            gameState.currentEpisodeIndex = index;
            gameState.currentNode = ep.startNode;
            gameState.isDailyMode = false;
            renderNode(ep.startNode);
        }
    }
}

// ============================================================
// 设置面板
// ============================================================
function showSettings() {
    const speedLabels = { 0.5: "慢速", 1.0: "正常", 1.5: "快速", 2.0: "极速" };
    const mods = JSON.parse(localStorage.getItem('friends_mods') || '[]');
    const modListHTML = mods.length > 0
        ? mods.map((m, i) => `<div class="ep-card ep-unlocked" style="cursor:default">
            <div class="ep-left"><span class="ep-status">📦</span>
            <div class="ep-info"><span class="ep-title">${escapeHTML(m.metadata?.title || m.chapter_id)}</span>
            <span class="ep-subtitle">${escapeHTML(m.metadata?.subtitle || '')} · ${Object.keys(m.nodes || {}).length} 个节点</span></div></div>
            <button class="settings-toggle" onclick="removeMod(${i});showSettings()" style="font-size:11px;padding:4px 8px;color:var(--accent-red,#E25B5B)">删除</button></div>`).join('')
        : '<div style="text-align:center;padding:12px;color:var(--text-light);font-size:13px">暂无已导入的 Mod</div>';

    const isDark = document.documentElement.classList.contains("dark-mode");
    const html = `
        <div class="settings-group">
            <div class="settings-row"><span>🌙 暗色模式</span><button class="settings-toggle" onclick="toggleDarkMode();showSettings()">${isDark ? "已开启" : "已关闭"}</button></div>
            <div class="settings-row"><span>🔊 音效</span><button class="settings-toggle" onclick="toggleAudio();showSettings()">${_audioEnabled ? "已开启" : "已关闭"}</button></div>
            <div class="settings-row"><span>🎵 背景音乐</span><button class="settings-toggle" onclick="toggleBGMSetting();showSettings()">${_bgmPlaying ? "已开启" : "已关闭"}</button></div>
            <div class="settings-row"><span>🐌 打字速度</span><button class="settings-toggle" onclick="cycleTypewriterSpeed();showSettings()">${speedLabels[_typewriterSpeed] || "正常"}</button></div>
            <div class="settings-row"><span>🔤 文字大小</span>
                <div class="settings-btn-group">
                    <button class="settings-btn-sm" onclick="adjustTextSize(-0.1);showSettings()">A-</button>
                    <span class="settings-val">${Math.round(_textScale * 100)}%</span>
                    <button class="settings-btn-sm" onclick="adjustTextSize(0.1);showSettings()">A+</button>
                </div>
            </div>
        </div>
        <div style="margin-top:16px;border-top:1px solid rgba(0,0,0,0.06);padding-top:14px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <span style="font-size:13px;font-weight:600">📦 Mod 管理</span>
                <button class="settings-toggle" onclick="importModFile()">导入 Mod</button>
            </div>
            ${modListHTML}
        </div>`;
    _showModal("settings-modal", "⚙️ 设置", "个性化你的游戏体验", html);
}

function importModFile() {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = '.json';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const data = JSON.parse(ev.target.result);
                if (!data.chapter_id || !data.nodes) {
                    showToast("❌ 无效的 Mod 文件"); return;
                }
                const mods = JSON.parse(localStorage.getItem('friends_mods') || '[]');
                const existIdx = mods.findIndex(m => m.chapter_id === data.chapter_id);
                if (existIdx >= 0) mods[existIdx] = data;
                else mods.push(data);
                localStorage.setItem('friends_mods', JSON.stringify(mods));
                showToast(`✅ Mod「${data.metadata?.title || data.chapter_id}」导入成功！重启后生效`);
                showSettings();
            } catch (err) { showToast("❌ JSON 解析失败: " + err.message); }
        };
        reader.readAsText(file);
    };
    input.click();
}

function removeMod(index) {
    const mods = JSON.parse(localStorage.getItem('friends_mods') || '[]');
    if (index >= 0 && index < mods.length) {
        const name = mods[index].metadata?.title || mods[index].chapter_id;
        mods.splice(index, 1);
        localStorage.setItem('friends_mods', JSON.stringify(mods));
        showToast(`🗑️ 已移除 Mod「${name}」`);
    }
}

function toggleBGMSetting() {
    if (_bgmPlaying) stopBGM(); else startBGM();
    showToast(_bgmPlaying ? "🎵 背景音乐已开启" : "🎵 背景音乐已关闭");
}

function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle("dark-mode");
    localStorage.setItem("friends_dark_mode", isDark ? "1" : "0");
    showToast(isDark ? "🌙 暗色模式已开启" : "☀️ 亮色模式已开启");
}

function adjustTextSize(delta) {
    _textScale = Math.max(0.8, Math.min(1.4, _textScale + delta));
    document.documentElement.style.setProperty("--text-scale", _textScale);
    localStorage.setItem("friends_text_scale", _textScale);
}

// ============================================================
// 商店系统
// ============================================================
function showShop() {
    let html = '';
    for (const [id, item] of Object.entries(SHOP_ITEMS)) {
        const owned = gameState.inventory?.includes(id);
        const canAfford = gameState.cash >= item.price;
        const favName = item.favChar ? CHARACTERS[item.favChar]?.name : "所有人";
        html += `<div class="ep-card ${canAfford && !owned ? 'ep-unlocked' : owned ? 'ep-current' : 'ep-locked'}"
            ${canAfford && !owned ? `onclick="buyItem('${id}');closeToolbarMenus()"` : ''} style="cursor:${canAfford && !owned ? 'pointer' : 'default'}">
            <div class="ep-left">
                <span class="ep-status" style="font-size:24px">${item.icon}</span>
                <div class="ep-info">
                    <span class="ep-title">${item.name} ${owned ? '✓' : ''}</span>
                    <span class="ep-subtitle">${item.desc} · 偏好: ${favName} · 好感 +${item.favDelta}</span>
                </div>
            </div>
            <span class="ep-badge" style="background:${owned ? '#6ECFB2' : canAfford ? '#F5C96B' : '#ccc'}">${owned ? '已拥有' : '$' + item.price}</span>
        </div>`;
    }
    _showModal("shop-modal", "🛒 中央公园商店", `💰 余额: $${gameState.cash}`, html);
}

function buyItem(itemId) {
    const item = SHOP_ITEMS[itemId];
    if (!item) return;
    if (gameState.cash < item.price) { showToast("💰 现金不足！"); return; }
    if (gameState.inventory.includes(itemId)) { showToast("📦 你已经拥有这个道具了"); return; }
    gameState.cash -= item.price;
    gameState.inventory.push(itemId);
    // 购物狂成就
    const buyCount = gameState.inventory.length;
    if (buyCount >= 3) _unlockAchievement("shopaholic");
    refreshStatusUI();
    showToast(`🛒 购买成功: ${item.icon} ${item.name}`);
    _playSuccessSound();
    // 刷新商店界面
    const modal = document.getElementById("shop-modal");
    if (modal) { _closeModal(modal); setTimeout(() => showShop(), 450); }
}

// ============================================================
// 背包系统 (支持拖拽送礼)
// ============================================================
function showInventory() {
    const items = gameState.inventory || [];
    if (items.length === 0) {
        _showModal("inventory-modal", "🎒 我的背包", "", '<div style="text-align:center;padding:20px;color:var(--text-light)">背包空空如也…<br>去<a href="javascript:closeToolbarMenus();showShop()" style="color:var(--c-chandler)">商店</a>逛逛吧！</div>');
        return;
    }
    let html = '<div class="inventory-grid">';
    for (const itemId of items) {
        const item = SHOP_ITEMS[itemId];
        if (!item) continue;
        const favName = item.favChar ? CHARACTERS[item.favChar]?.name : "所有人";
        html += `<div class="inventory-item" draggable="true" data-item-id="${itemId}"
            ondragstart="onInventoryDragStart(event, '${itemId}')">
            <span class="inventory-icon">${item.icon}</span>
            <span class="inventory-name">${item.name}</span>
            <span class="inventory-fav">💗 ${favName}</span>
        </div>`;
    }
    html += '</div><p style="text-align:center;font-size:12px;color:var(--text-light);margin-top:12px">💡 拖拽道具到角色立绘上即可送礼</p>';
    _showModal("inventory-modal", "🎒 我的背包", `共 ${items.length} 件道具`, html);
}

// 拖拽送礼系统
let _dragItemId = null;

function onInventoryDragStart(e, itemId) {
    _dragItemId = itemId;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', itemId);
    // 关闭背包弹窗以便看到立绘
    const modal = document.getElementById("inventory-modal");
    if (modal) _closeModal(modal);
}

function _initGiftDropZone() {
    const avatarLayer = document.getElementById("avatar-layer");
    if (!avatarLayer) return;

    avatarLayer.addEventListener("dragover", (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        avatarLayer.classList.add("gift-drop-hover");
    });

    avatarLayer.addEventListener("dragleave", () => {
        avatarLayer.classList.remove("gift-drop-hover");
    });

    avatarLayer.addEventListener("drop", (e) => {
        e.preventDefault();
        avatarLayer.classList.remove("gift-drop-hover");
        const itemId = e.dataTransfer.getData('text/plain') || _dragItemId;
        if (!itemId) return;
        _giveGift(itemId);
        _dragItemId = null;
    });

    // 移动端：长按立绘打开背包快速送礼
    let longPressTimer = null;
    avatarLayer.addEventListener("touchstart", () => {
        longPressTimer = setTimeout(() => {
            if (gameState.inventory?.length > 0) _showQuickGiftMenu();
        }, 600);
    }, { passive: true });
    avatarLayer.addEventListener("touchend", () => {
        if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
    }, { passive: true });
}

function _giveGift(itemId) {
    const item = SHOP_ITEMS[itemId];
    if (!item) return;
    if (!gameState.inventory.includes(itemId)) { showToast("🎒 你没有这个道具"); return; }

    // 从背包移除
    gameState.inventory = gameState.inventory.filter(i => i !== itemId);

    // 计算好感度加成
    let targetChar = item.favChar;
    // 如果当前场景有说话人，优先送给说话人
    const currentNode = window.STORY_DATA?.[gameState.currentNode?.split(".")[0]]?.[gameState.currentNode?.split(".").slice(1).join(".")];
    const speaker = currentNode?.speaker;
    if (speaker) {
        for (const [key, ch] of Object.entries(CHARACTERS)) {
            if (ch.name === speaker) { targetChar = key; break; }
        }
    }

    const delta = item.favDelta || 5;
    if (targetChar && gameState.relationships[targetChar] !== undefined) {
        const oldVal = gameState.relationships[targetChar];
        const newVal = Math.min(100, oldVal + delta);
        gameState.relationships[targetChar] = newVal;
        const charName = CHARACTERS[targetChar]?.name || targetChar;
        _enqueueFloat(`${charName} +${delta} 💖（${item.icon} ${item.name}）`, "pos-love");
        _logRelationship(targetChar, delta, `送礼: ${item.name}`);
        _checkRelationshipMilestone(targetChar, oldVal, newVal);
        refreshRelationshipUI();

        // 特殊送礼成就
        if (!gameState.achievements.includes("gift_giver")) {
            _unlockAchievement("gift_giver");
        }
    } else {
        // 送给所有人
        for (const key of Object.keys(gameState.relationships)) {
            gameState.relationships[key] = Math.min(100, gameState.relationships[key] + 2);
        }
        _enqueueFloat(`全员 +2 💖（${item.icon} ${item.name}）`, "pos-love");
        refreshRelationshipUI();
    }

    refreshStatusUI();
    _processFloatQueue();
    showToast(`🎁 送出了 ${item.icon} ${item.name}！`);
    _playSuccessSound();
    saveGame();
}

function _showQuickGiftMenu() {
    const items = gameState.inventory || [];
    if (items.length === 0) return;
    let html = '<div class="inventory-grid" style="gap:8px">';
    for (const itemId of items) {
        const item = SHOP_ITEMS[itemId];
        if (!item) continue;
        html += `<div class="inventory-item" onclick="closeQuickGift();_giveGift('${itemId}')" style="cursor:pointer">
            <span class="inventory-icon">${item.icon}</span>
            <span class="inventory-name">${item.name}</span>
        </div>`;
    }
    html += '</div>';
    _showModal("quick-gift-modal", "🎁 快速送礼", "选择要送出的道具", html);
}

window.closeQuickGift = function() {
    const modal = document.getElementById("quick-gift-modal");
    if (modal) _closeModal(modal);
};

// ============================================================
// 手势支持 (移动端)
// ============================================================
let _gesturesInitialized = false;
function _initGestures() {
    if (_gesturesInitialized) return; // 防止重复注册
    _gesturesInitialized = true;

    let touchStartX = 0, touchStartY = 0, touchStartTime = 0;
    document.addEventListener("touchstart", (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
    }, { passive: true });

    document.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        const dt = Date.now() - touchStartTime;

        // 右滑打开侧边栏 (从屏幕左边缘开始)
        if (dx > 80 && Math.abs(dy) < 50 && touchStartX < 40 && dt < 500) {
            const sidebar = document.getElementById("sidebar");
            if (sidebar && !sidebar.classList.contains("show")) toggleSidebar();
        }
        // 左滑关闭侧边栏
        if (dx < -80 && Math.abs(dy) < 50 && dt < 500) {
            const sidebar = document.getElementById("sidebar");
            if (sidebar && sidebar.classList.contains("show")) toggleSidebar();
        }
    }, { passive: true });
}

// ============================================================
// 新集数解锁通知
// ============================================================
function _showUnlockNotification(epKey) {
    const ep = EPISODE_REGISTRY.find(e => e.key === epKey);
    if (!ep) return;
    const modal = document.createElement("div");
    modal.id = "unlock-modal";
    modal.innerHTML = `<div class="modal-backdrop"></div>
        <div class="modal-content unlock-content">
            <div class="unlock-icon">🎬</div>
            <h2 class="modal-title">新集数解锁！</h2>
            <p class="modal-subtitle">${ep.title} · ${ep.subtitle}</p>
            <div class="modal-btns" style="margin-top:20px">
                <button class="modal-btn unlock-go">立即前往</button>
                <button class="modal-btn ep-btn-close">稍后再看</button>
            </div>
        </div>`;
    document.body.appendChild(modal);
    _bindModalClose(modal);
    modal.querySelector(".unlock-go")?.addEventListener("click", () => {
        _closeModal(modal);
        setTimeout(() => renderNode(ep.startNode), 400);
    });
    requestAnimationFrame(() => modal.classList.add("show"));
    _playSuccessSound();
}

window.closeUnlockAndGo = function(nodeId) {
    // 保留兼容性，但主要逻辑已移至 addEventListener
    const modal = document.getElementById("unlock-modal");
    if (modal) _closeModal(modal);
    if (nodeId) setTimeout(() => renderNode(nodeId), 400);
};

// ============================================================
// 分支探索度
// ============================================================
function _getExplorationPercent() {
    if (!window.STORY_DATA) return 0;
    const total = Object.values(window.STORY_DATA).reduce((s, ch) => s + Object.keys(ch).length, 0);
    const visited = new Set(gameState?.visitedNodes || []).size;
    return total > 0 ? Math.round(visited / total * 100) : 0;
}

document.addEventListener("click", () => { _initAudio(); }, { once: true });

// ============================================================
// 图片加载 (缓存)
// ============================================================
function _loadImg(src) {
    if (!src) return Promise.reject();
    if (_imgCache[src]) return Promise.resolve(_imgCache[src]);
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => { _imgCache[src] = img; resolve(img); };
        img.onerror = reject;
        img.src = src;
    });
}

// ============================================================
// 状态栏
// ============================================================
function refreshStatusUI() {
    if (!DOM.cashValue) return;
    DOM.cashValue.textContent = gameState.cash;
    DOM.dramaValue.textContent = gameState.drama;
    // 时间系统 UI
    if (DOM.timeDisplay) {
        const phaseIcons = ["🌅", "☕", "🌙"];
        const phaseNames = ["上午", "下午", "晚上"];
        const pt = gameState.playthrough || 0;
        const ptLabel = pt > 0 ? ` 🔄${pt + 1}周目` : '';
        DOM.timeDisplay.textContent = `Day ${gameState.day} ${phaseIcons[gameState.timePhase] || "🌅"} ${phaseNames[gameState.timePhase] || "上午"}${ptLabel}`;
    }
    if (DOM.apDisplay) {
        DOM.apDisplay.textContent = `${gameState.ap}/${gameState.maxAp}`;
    }
    if (DOM.stressValue) {
        DOM.stressValue.textContent = gameState.stats.stress;
        // 压力警告样式
        const stressChip = DOM.stressValue.closest(".stress-chip");
        if (stressChip) {
            stressChip.classList.toggle("stress-warning", gameState.stats.stress >= 80);
            stressChip.classList.toggle("stress-danger", gameState.stats.stress >= 100);
        }
    }
    updateEpisodeProgress();
    refreshStatsPanel();
}

// 属性面板
function refreshStatsPanel() {
    const stats = gameState?.stats;
    if (!stats) return;
    const humorVal = document.getElementById("stats-humor-val");
    const domesticVal = document.getElementById("stats-domestic-val");
    const charmVal = document.getElementById("stats-charm-val");
    const humorBar = document.getElementById("stats-humor-bar");
    const domesticBar = document.getElementById("stats-domestic-bar");
    const charmBar = document.getElementById("stats-charm-bar");
    if (humorVal) humorVal.textContent = stats.humor;
    if (domesticVal) domesticVal.textContent = stats.domestic;
    if (charmVal) charmVal.textContent = stats.charm;
    if (humorBar) humorBar.style.width = Math.min(100, stats.humor) + "%";
    if (domesticBar) domesticBar.style.width = Math.min(100, stats.domestic) + "%";
    if (charmBar) charmBar.style.width = Math.min(100, stats.charm) + "%";
}

function toggleStatsPanel() {
    const panel = document.getElementById("stats-panel");
    if (!panel) return;
    const isOpen = panel.classList.contains("show");
    panel.classList.toggle("show");
    if (!isOpen) {
        // 点击外部关闭
        setTimeout(() => {
            const closeHandler = (e) => {
                if (!panel.contains(e.target) && !e.target.closest("#stats-chip")) {
                    panel.classList.remove("show");
                    document.removeEventListener("click", closeHandler);
                }
            };
            document.addEventListener("click", closeHandler);
        }, 10);
    }
}

function refreshRelationshipUI() {
    for (const [char, info] of Object.entries(CHARACTERS)) {
        const val = gameState.relationships[char] || 0;
        const fill = document.getElementById(`rel-${char}`);
        const num = document.getElementById(`rel-num-${char}`);
        if (!fill || !num) continue;
        const pct = Math.max(0, Math.min(100, (val + 100) / 2));
        fill.style.width = pct + "%";
        num.textContent = (val > 0 ? "+" : "") + val;
        if (val >= 50) { fill.style.background = `linear-gradient(90deg, ${info.color}, ${info.color}cc)`; fill.style.boxShadow = `0 0 8px ${info.color}66`; }
        else if (val >= 20) { fill.style.background = `linear-gradient(90deg, ${info.color}, ${info.color}88)`; fill.style.boxShadow = "none"; }
        else if (val >= 5) { fill.style.background = "linear-gradient(90deg, #D4A574, #E8C9A8)"; fill.style.boxShadow = "none"; }
        else if (val >= 0) { fill.style.background = "linear-gradient(90deg, #C8BDB0, #DDD4C8)"; fill.style.boxShadow = "none"; }
        else if (val >= -20) { fill.style.background = "linear-gradient(90deg, #D4726A, #E8A098)"; fill.style.boxShadow = "none"; }
        else { fill.style.background = "linear-gradient(90deg, #C0392B, #E74C3C)"; fill.style.boxShadow = "0 0 6px rgba(231,76,60,0.3)"; }
    }
}

// ============================================================
// 时间系统核心函数 (v5.0 融合模式)
// ============================================================

function calculateMaxAp() {
    if (gameState.stats.stress >= 100) return 0;
    if (gameState.stats.stress >= 80) return 2;
    return 3;
}

function updateStressUI() {
    if (DOM.stressValue) DOM.stressValue.textContent = gameState.stats.stress;

    document.body.classList.remove("stress-warning", "stress-critical");
    if (gameState.stats.stress >= 100) {
        document.body.classList.add("stress-critical");
    } else if (gameState.stats.stress >= 80) {
        document.body.classList.add("stress-warning");
    }

    if (DOM.apDisplay) {
        const maxAp = calculateMaxAp();
        DOM.apDisplay.textContent = `${gameState.ap}/${maxAp}`;
    }

    if (DOM.timeDisplay) {
        const phaseEmoji = ["🌅", "☕", "🌙"];
        DOM.timeDisplay.textContent = `Day ${gameState.day} ${phaseEmoji[gameState.timePhase] || "🌅"}`;
    }
}

function advanceTime(cost) {
    gameState.ap -= Math.abs(cost);

    if (gameState.ap <= 0) {
        gameState.timePhase += 1;

        if (gameState.timePhase > 2) {
            // === 跨天结算 ===
            _visitedToday.clear();
            _skippedToday.clear();

            // 1. 检查压力崩溃（在跨天前检查，崩溃由 handleStressBreakdown 负责递增天数）
            if (gameState.stats.stress >= 100) {
                handleStressBreakdown();
                return;
            }

            // 2. 正常跨天：递增天数
            gameState.timePhase = 0;
            gameState.day += 1;

            // 3. 阶梯式生活费（按新天数计算）
            let dailyCost = 0;
            if (gameState.day > 10) dailyCost = 10;
            else if (gameState.day > 3) dailyCost = 5;
            if (dailyCost > 0) {
                gameState.cash -= dailyCost;
                _enqueueFloat(`📋 账单 -$${dailyCost}`, "pos-bad");
            }

            // 4. 压力自然衰减
            gameState.stats.stress = Math.max(0, gameState.stats.stress - 5);

            // 5. 检查破产
            if (gameState.cash < 0) {
                handleBankruptcy();
                return;
            }

            _enqueueFloat(`☀️ 新的一天：Day ${gameState.day}`, "pos-info");
        }

        // 跨天/跨时段后，基于最新压力计算满 AP
        gameState.ap = calculateMaxAp();
    }

    refreshStatusUI();
    _processFloatQueue();

    if (typeof checkEventInterceptor === "function" && checkEventInterceptor()) return;
    renderDailyMode();
}

function handleStressBreakdown() {
    // 压力崩溃：跳过一整天，由本函数负责递增天数
    // 注意：崩溃时不收生活费（你躺在床上什么都没干）

    gameState.stats.stress = 50;
    gameState.drama += 10;
    gameState.day += 1;
    gameState.timePhase = 0;
    gameState.ap = calculateMaxAp();

    // 使用飘字+Toast展示崩溃信息（日常模式下 typewriter 区域被隐藏，不可用）
    showToast("💥 压力崩溃！你被莫妮卡强制休息了一天");
    _enqueueFloat("💥 压力崩溃！跳过一天", "pos-bad");
    _enqueueFloat("😤 压力 -50 | 🔥 抓马 +10", "pos-bad");
    _processFloatQueue();

    setTimeout(() => {
        if (typeof checkEventInterceptor === "function" && checkEventInterceptor()) return;
        renderDailyMode();
    }, 2000);
}

function handleBankruptcy() {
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
    window._bailoutOptions = options;
}

window.executeBailout = function(id) {
    const opt = window._bailoutOptions?.find(o => o.id === id);
    if (opt) {
        opt.effect();
        // 破产解决后重置 AP，避免玩家卡在 0 AP
        gameState.ap = calculateMaxAp();
        refreshStatusUI();
        _processFloatQueue();
    }
    const modal = document.getElementById("bailout-modal");
    if (modal) _closeModal(modal);
    setTimeout(() => {
        if (typeof checkEventInterceptor === "function" && checkEventInterceptor()) return;
        renderDailyMode();
    }, 500);
};

function checkDailyCondition(condition) {
    if (!condition) return true;
    if (condition.relationship_min && condition.character) {
        const charKey = (condition.character || "").toLowerCase();
        if ((gameState.relationships[charKey] || 0) < condition.relationship_min) return false;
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
        const charKey = (condition.character || "").toLowerCase();
        const charName = CHARACTERS[charKey]?.name || condition.character;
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

// ============================================================
// 大结局结算 (v5.0 融合模式)
// ============================================================
function showFinalSettlement() {
    const cashRating = gameState.cash >= 200 ? "S" : gameState.cash >= 100 ? "A" : gameState.cash >= 50 ? "B" : gameState.cash >= 0 ? "C" : "D";
    const stressRating = gameState.stats.stress <= 30 ? "S" : gameState.stats.stress <= 50 ? "A" : gameState.stats.stress <= 70 ? "B" : "C";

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

    const achCount = gameState.achievements?.length || 0;
    const playthrough = (gameState.playthrough || 0) + 1;
    const modal = document.createElement("div");
    modal.id = "final-settlement";
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content" style="max-width:500px">
            <div class="modal-dots">
                <span class="modal-dot d-r"></span><span class="modal-dot d-b"></span><span class="modal-dot d-y"></span>
                <span class="modal-dot d-r"></span><span class="modal-dot d-b"></span><span class="modal-dot d-y"></span>
            </div>
            <h2 class="modal-title">🎬 第一季完结！</h2>
            <p class="modal-subtitle">— 你的纽约生存报告（第${playthrough}周目） —</p>
            <div class="modal-stats">
                <div class="modal-stat-row"><span>📅 生存天数</span><span class="modal-stat-val">${gameState.day} 天</span></div>
                <div class="modal-stat-row"><span>💰 最终存款</span><span class="modal-stat-val">$${gameState.cash} (${cashRating})</span></div>
                <div class="modal-stat-row"><span>😤 压力管理</span><span class="modal-stat-val">${stressRating}</span></div>
                <div class="modal-stat-row"><span>🔥 抓马指数</span><span class="modal-stat-val">${gameState.drama}</span></div>
                <div class="modal-stat-row"><span>🏆 成就解锁</span><span class="modal-stat-val">${achCount} / ${ACHIEVEMENTS.length}</span></div>
            </div>
            <div class="modal-rel-section">
                <p class="modal-rel-title">💖 六人组羁绊总结</p>
                <div class="modal-rel-grid">${relHTML}</div>
            </div>
            <div style="margin:16px 0;padding:12px 16px;background:rgba(110,207,178,.1);border-radius:var(--radius-sm);border:1px solid rgba(110,207,178,.2);font-size:13px;color:var(--text-secondary)">
                <p style="margin:0 0 6px;font-weight:700;color:var(--c-chandler)">🔄 二周目继承内容：</p>
                <p style="margin:0;line-height:1.6">• 好感度最高的角色关系保留（上限 20）<br>• 获得 10% 最终存款作为起步资金（上限 $50）<br>• 所有已解锁成就保留<br>• 解锁二周目专属对话选项</p>
            </div>
            <div class="modal-btns">
                <button class="modal-btn modal-btn-restart" style="background:var(--c-chandler);color:#fff;border-color:var(--c-chandler)">🔄 开始二周目</button>
                <button class="modal-btn modal-btn-load">📂 读取存档</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector(".modal-btn-restart").addEventListener("click", () => {
        modal.classList.add("fade-out");
        setTimeout(() => { modal.remove(); startNewGamePlus(); }, 500);
    });
    modal.querySelector(".modal-btn-load").addEventListener("click", () => {
        modal.classList.add("fade-out");
        setTimeout(() => { modal.remove(); showSaveSlotModal("load"); }, 500);
    });
    requestAnimationFrame(() => modal.classList.add("show"));
}

// 二周目：继承部分属性开始新游戏
function startNewGamePlus() {
    const currentMode = gameState.gameMode;
    const oldAchievements = [...(gameState.achievements || [])];
    const oldRelationships = { ...gameState.relationships };
    const oldCash = gameState.cash;
    const oldPlaythrough = gameState.playthrough || 0;
    const oldMilestones = { ...(gameState.milestonesTriggered || {}) };

    // 找出好感度最高的角色
    let bestChar = null, bestVal = 0;
    for (const [char, val] of Object.entries(oldRelationships)) {
        if (val > bestVal) { bestVal = val; bestChar = char; }
    }

    // 清除当前模式的存档
    const baseKey = SAVE_KEYS[currentMode] || SAVE_KEYS.free;
    localStorage.removeItem(baseKey);
    for (let i = 1; i <= 3; i++) localStorage.removeItem(`${baseKey}_${i}`);

    // 重置游戏状态
    _totalSpent = 0; _undoCount = 0; _currentBg = null;
    _autoPlay = false; _skipMode = false; _updateAutoSkipUI();
    _visitedToday.clear(); _skippedToday.clear(); _lastAction = null;
    clearTimeout(_shortSceneTimer); _shortSceneTimer = null;
    _currentLocationCssClass = null; _actionLock = false;

    gameState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    gameState.gameMode = currentMode;
    gameState.playthrough = oldPlaythrough + 1;

    // 继承好感度最高的角色关系（上限 20）
    if (bestChar && bestVal > 0) {
        gameState.relationships[bestChar] = Math.min(20, bestVal);
    }

    // 继承 10% 存款（上限 $50）
    if (oldCash > 0) {
        gameState.cash = Math.min(50, Math.floor(oldCash * 0.1));
    }

    // 继承成就
    gameState.achievements = oldAchievements;

    // 继承里程碑记录（保留已触发的）
    gameState.milestonesTriggered = oldMilestones;

    // 保存
    try { localStorage.setItem(baseKey, JSON.stringify(gameState)); } catch {}

    const nameEl = document.getElementById("player-name-display");
    if (nameEl) nameEl.textContent = gameState.playerName;

    refreshStatusUI(); refreshRelationshipUI();

    showToast(`🔄 第${gameState.playthrough}周目开始！欢迎回到纽约`);

    if (currentMode === GAME_MODES.STORY) {
        startStoryEpisode(0);
    } else {
        renderDailyMode();
    }
}

// ============================================================
// 事件拦截器 (v6.0 双模式系统)
// ============================================================
function checkEventInterceptor() {
    if (typeof EVENT_POOL === "undefined") return false;

    // 剧情模式不使用事件拦截器
    if (gameState.gameMode === GAME_MODES.STORY) return false;

    for (const event of EVENT_POOL) {
        if (gameState.triggeredEvents.includes(event.id)) continue;

        let shouldTrigger = false;

        if (event.type === "main") {
            // 今日已跳过的事件不再重复弹窗（跨天后自动清除，可重新触发）
            if (_skippedToday.has(event.id)) continue;

            // 自由模式：主线剧情改为可选触发
            const ft = event.force_trigger;
            const tw = event.trigger?.time_window;

            // 检查是否在触发时间窗口内
            const inForceWindow = ft && gameState.day === ft.day && gameState.timePhase === ft.timePhase;
            const inTimeWindow = tw && gameState.day >= tw.startDay && gameState.day <= tw.endDay;

            if (inForceWindow || inTimeWindow) {
                // 显示剧情选择弹窗
                showStoryEventChoice(event);
                return true;
            }
        } else if (event.type === "side") {
            shouldTrigger = checkSideEventConditions(event);

            if (shouldTrigger) {
                // 校验剧本节点是否存在
                const [sideChapter, sideNode] = (event.start_node || "").split(".");
                if (!sideChapter || !sideNode || !window.STORY_DATA?.[sideChapter]?.[sideNode]) {
                    console.warn(`[事件] 支线事件 "${event.id}" 的剧本节点 "${event.start_node}" 不存在，跳过`);
                    gameState.triggeredEvents.push(event.id); // 标记为已触发，避免反复尝试
                    continue;
                }

                gameState.triggeredEvents.push(event.id);
                gameState.isDailyMode = false;

                typewriterEffect("🎬 支线剧情触发……", () => {
                    setTimeout(() => renderNode(event.start_node), 800);
                });
                return true;
            }
        }
    }
    return false;
}

// 自由模式：显示剧情选择弹窗
function showStoryEventChoice(event) {
    const ep = EPISODE_REGISTRY.find(e => e.startNode === event.start_node);
    const title = ep ? `${ep.title} · ${ep.subtitle}` : '新剧情';
    const isFinale = event.isFinale;

    const modal = document.createElement("div");
    modal.id = "story-choice-modal";
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content" style="max-width:400px">
            <div class="modal-dots">
                <span class="modal-dot d-r"></span><span class="modal-dot d-b"></span><span class="modal-dot d-y"></span>
            </div>
            <h2 class="modal-title">📺 剧情事件</h2>
            <p class="modal-subtitle">${title}</p>
            <p style="margin:16px 0;color:var(--text-secondary);font-size:14px">
                ${isFinale ? '这是当前版本的最终章节，进入后将触发大结局结算。' : '是否现在进入剧情？你可以选择稍后再来。'}
            </p>
            <div class="modal-btns" style="margin-top:20px">
                <button class="modal-btn" id="story-choice-enter" style="background:var(--text-primary);color:#fff">
                    🎬 立即进入
                </button>
                <button class="modal-btn" id="story-choice-skip">
                    ⏭️ 稍后再看
                </button>
            </div>
            ${!isFinale ? '<p style="margin-top:12px;font-size:12px;color:var(--text-light)">💡 你也可以在"📚 剧集目录"中随时回顾已解锁的剧情</p>' : ''}
        </div>
    `;

    document.body.appendChild(modal);
    _bindModalClose(modal);

    // 绑定按钮事件
    modal.querySelector("#story-choice-enter").addEventListener("click", () => {
        _closeModal(modal);
        gameState.triggeredEvents.push(event.id);
        gameState.isDailyMode = false;

        if (event.isFinale) {
            gameState._isFinaleEvent = true;
        }

        typewriterEffect("🎬 剧情触发……", () => {
            setTimeout(() => renderNode(event.start_node), 800);
        });
    });

    modal.querySelector("#story-choice-skip").addEventListener("click", () => {
        _closeModal(modal);
        // 标记为今日跳过（跨天后会重新触发，不会永久丢失）
        _skippedToday.add(event.id);
        showToast("⏭️ 已跳过，明天会再次提醒你");
        setTimeout(() => renderDailyMode(), 500);
    });

    requestAnimationFrame(() => modal.classList.add("show"));
    _playTransitionSound();
}

function checkSideEventConditions(event) {
    const trigger = event.trigger;
    if (!trigger) return false;

    // 冷却期检查
    if (event.cooldown && event._lastTriggered) {
        if (gameState.day - event._lastTriggered < event.cooldown) return false;
    }

    // 好感度检查
    if (trigger.relationship_min) {
        for (const [char, min] of Object.entries(trigger.relationship_min)) {
            if ((gameState.relationships[char] || 0) < min) return false;
        }
    }

    // 属性检查
    if (trigger.stats_min) {
        for (const [stat, min] of Object.entries(trigger.stats_min)) {
            if ((gameState.stats[stat] || 0) < min) return false;
        }
    }

    // 地点检查：如果玩家指定了地点，必须匹配当前选中的地点
    if (trigger.location) {
        if (_currentLocationCssClass !== trigger.location) return false;
    }

    return true;
}

// ============================================================
// 日常模式渲染器 (v5.0 融合模式)
// ============================================================

function renderDailyMode() {
    // 先检查事件拦截（序章等主线事件可能在此触发）
    if (checkEventInterceptor()) return;

    gameState.isDailyMode = true;

    // 进入地图模式：隐藏对话框，展开舞台
    document.body.classList.add("map-mode");

    // 隐藏立绘
    renderAvatar(null, null);

    // 清空背景（地图容器自带背景）
    DOM.bgLayer.style.backgroundImage = "";
    DOM.bgLayer.style.background = "transparent";

    // 清空选项区，渲染地图卡片
    DOM.choicesContainer.innerHTML = "";
    renderDailyMap();

    // 更新状态栏
    refreshStatusUI();
    updateStressUI();
}

function renderDailyMap() {
    // 清除旧地图
    const oldMap = document.getElementById("daily-map");
    if (oldMap) oldMap.remove();

    // 隐藏对话框区域
    DOM.choicesContainer.innerHTML = "";
    DOM.textContent.textContent = "";

    // 地图直接渲染到 stage
    const mapContainer = document.createElement("div");
    mapContainer.id = "daily-map";
    mapContainer.className = "daily-map-container";

    (typeof DAILY_MAP !== "undefined" ? DAILY_MAP : []).forEach((loc, index) => {
        const pin = document.createElement("div");
        const visited = loc.cssClass && _visitedToday.has(loc.cssClass);
        pin.className = `map-pin ${loc.cssClass || ""}${visited ? " visited" : ""}`;
        pin.style.left = loc.mapX || "50%";
        pin.style.top = loc.mapY || "50%";

        // 地点颜色
        if (loc.color) {
            pin.style.setProperty("--pin-color", loc.color);
        }

        const icon = loc.location.charAt(0);
        const name = loc.location.substring(2); // 去掉 emoji 前缀
        pin.innerHTML = `
            <div class="map-pin-icon">${icon}</div>
            <span class="map-pin-label">${name}</span>
            ${visited ? '<span class="map-pin-visited">✓</span>' : ''}
        `;
        pin.onclick = (e) => { e.stopPropagation(); selectLocation(index); };
        mapContainer.appendChild(pin);
    });

    // 快速行动按钮（有上次行动记录时显示）
    if (_lastAction) {
        const loc = DAILY_MAP?.[_lastAction.locIdx];
        const action = loc?.actions?.[_lastAction.actionIdx];
        if (loc && action) {
            const quickBtn = document.createElement("button");
            quickBtn.className = "quick-action-btn";
            const canRepeat = gameState.ap >= Math.abs(action.ap) && (!action.condition || checkDailyCondition(action.condition));
            if (!canRepeat) quickBtn.classList.add("disabled");
            quickBtn.innerHTML = `⚡ ${action.name}`;
            quickBtn.title = `重复：${action.name}（${loc.location}）`;
            quickBtn.onclick = (e) => {
                e.stopPropagation();
                if (!canRepeat) return;
                const locObj = DAILY_MAP?.[_lastAction.locIdx];
                const actObj = locObj?.actions?.[_lastAction.actionIdx];
                if (actObj) executeDailyAction(actObj, locObj);
            };
            mapContainer.appendChild(quickBtn);
        }
    }

    // 地图挂到 stage 而非 dialogue-box
    DOM.bgLayer.parentNode.appendChild(mapContainer);
}

function selectLocation(index) {
    const loc = (typeof DAILY_MAP !== "undefined" ? DAILY_MAP : [])[index];
    if (!loc) return;

    _currentLocationCssClass = loc.cssClass || null;
    if (loc.cssClass) _visitedToday.add(loc.cssClass); // 记录今日访问

    // 关闭旧弹窗
    const old = document.getElementById("location-panel");
    if (old) old.remove();

    // 创建弹出面板
    const panel = document.createElement("div");
    panel.id = "location-panel";
    panel.className = `location-panel ${loc.cssClass || ""}`;

    const icon = loc.location.charAt(0);
    const name = loc.location.substring(2);

    let actionsHTML = "";
    loc.actions.forEach((action, aIdx) => {
        const costText = [];
        costText.push(`⚡${Math.abs(action.ap)}`);
        if (action.effects?.cash && action.effects.cash < 0) costText.push(`-$${Math.abs(action.effects.cash)}`);
        if (action.effects?.cash && action.effects.cash > 0) costText.push(`+$${action.effects.cash}`);

        // 检查条件
        let disabled = false;
        let hint = "";
        if (action.condition) {
            if (!checkDailyCondition(action.condition)) { disabled = true; hint = getConditionHint(action.condition); }
        }
        if (gameState.ap < Math.abs(action.ap)) { disabled = true; hint = "⚡ 行动力不足"; }

        const disabledCls = disabled ? "disabled" : "";
        const disabledAttr = disabled ? `disabled title="${hint}"` : "";

        actionsHTML += `
            <button class="panel-action-btn ${disabledCls}" ${disabledAttr} data-action-idx="${aIdx}">
                <span class="panel-action-name">${action.name}</span>
                <span class="panel-action-cost">${costText.join(" · ")}</span>
            </button>
        `;
    });

    panel.innerHTML = `
        <div class="panel-header">
            <span class="panel-icon">${icon}</span>
            <h3 class="panel-title">${name}</h3>
            <button class="panel-close-btn" id="panel-close">✕</button>
        </div>
        <div class="panel-actions">${actionsHTML}</div>
    `;

    document.body.appendChild(panel);

    // 绑定关闭
    document.getElementById("panel-close").onclick = () => { _currentLocationCssClass = null; panel.remove(); };

    // 绑定行动按钮
    panel.querySelectorAll(".panel-action-btn:not(.disabled)").forEach(btn => {
        btn.onclick = () => {
            const aIdx = parseInt(btn.dataset.actionIdx);
            const action = loc.actions[aIdx];
            if (action) {
                // 记录上次行动用于快速重复
                const locIdx = DAILY_MAP?.indexOf(loc);
                if (locIdx >= 0) _lastAction = { locIdx, actionIdx: aIdx };
                panel.remove();
                executeDailyAction(action, loc);
            }
        };
    });

    // 点击面板外部关闭
    setTimeout(() => {
        const closeOnOutside = (e) => {
            if (!panel.contains(e.target) && !e.target.closest(".map-pin")) {
                _currentLocationCssClass = null;
                panel.remove();
                document.removeEventListener("click", closeOnOutside);
            }
        };
        document.addEventListener("click", closeOnOutside);
    }, 100);

    requestAnimationFrame(() => panel.classList.add("show"));
}

// 从行动的文本变体中随机选择一个
function _pickActionText(action) {
    if (action.textVariants && action.textVariants.length > 0) {
        // 包含原始 text 在内的随机池
        const pool = [action.text, ...action.textVariants];
        return pool[Math.floor(Math.random() * pool.length)];
    }
    return action.text;
}

// 从行动的对话变体中随机选择一组
function _pickActionDialogue(action) {
    if (action.dialogueVariants && action.dialogueVariants.length > 0) {
        const pool = [action.dialogue, ...action.dialogueVariants];
        return pool[Math.floor(Math.random() * pool.length)];
    }
    return action.dialogue;
}

function executeDailyAction(action, loc) {
    if (_actionLock) return;
    _actionLock = true;
    setTimeout(() => { _actionLock = false; }, 500);

    const afterEffects = () => {
        const rEvt = _checkRandomEvent(loc);
        if (rEvt) {
            _enqueueFloat(rEvt.text, "pos-info");
            applyDailyEffects(rEvt.effects);
            setTimeout(() => advanceTime(Math.abs(action.ap)), 600);
        } else {
            advanceTime(Math.abs(action.ap));
        }
    };

    const dialogue = _pickActionDialogue(action);
    const text = _pickActionText(action);

    if (dialogue && dialogue.length > 0) {
        // 有对话的行动 → 短场景对话（角色互动）
        renderShortScene(dialogue, () => {
            applyDailyEffects(action.effects);
            afterEffects();
        });
    } else {
        // 纯数值行动 → 飘字反馈 + 立刻回地图
        _enqueueFloat(text, "pos-info");
        applyDailyEffects(action.effects);
        afterEffects();
    }
}

function _checkRandomEvent(loc) {
    if (typeof RANDOM_EVENTS === "undefined" || !loc) return null;
    const cssClass = loc.cssClass || "";
    for (const evt of RANDOM_EVENTS) {
        if (evt.trigger?.location === cssClass && Math.random() < (evt.trigger.chance || 0)) {
            return evt;
        }
    }
    return null;
}

let _shortSceneTimer = null;
let _currentLocationCssClass = null;  // 当前选中的地点 cssClass，用于支线事件地点校验
let _actionLock = false;              // 行动防连点锁

function renderShortScene(dialogue, onComplete) {
    // 清除上一次短场景的残留定时器，防止快速点击叠加
    clearTimeout(_shortSceneTimer);
    _shortSceneTimer = null;

    // 退出地图模式，显示对话框（否则文字区域被隐藏）
    document.body.classList.remove("map-mode");
    const oldMap = document.getElementById("daily-map");
    if (oldMap) oldMap.remove();

    let index = 0;
    let _sceneActive = true;

    function showNext() {
        if (!_sceneActive) return;
        if (index >= dialogue.length) {
            _sceneActive = false;
            if (onComplete) onComplete();
            return;
        }

        const line = dialogue[index];
        renderSpeaker(line.speaker);
        if (line.avatar) renderAvatar(line.avatar, line.emotion || null);

        typewriterEffect(line.text, () => {
            index++;
            _shortSceneTimer = setTimeout(showNext, 600);
        });
    }

    showNext();
}

function applyDailyEffects(effects) {
    if (!effects) return;

    // 养成属性
    if (effects.stats) {
        for (const [stat, delta] of Object.entries(effects.stats)) {
            if (gameState.stats[stat] !== undefined) {
                gameState.stats[stat] = Math.max(0, Math.min(100, gameState.stats[stat] + delta));
                if (delta !== 0) {
                    const statNames = { stress: "压力", humor: "幽默", domestic: "家政", charm: "魅力" };
                    const isBad = delta > 0 && stat === "stress";
                    _enqueueFloat(`${statNames[stat] || stat} ${delta > 0 ? "+" : ""}${delta}`, isBad ? "pos-bad" : "pos-good");
                }
            }
        }
    }

    // 金钱
    if (effects.cash) {
        gameState.cash += effects.cash;
        _enqueueFloat(effects.cash > 0 ? `+$${effects.cash} 💰` : `-$${Math.abs(effects.cash)} 💰`, effects.cash > 0 ? "pos-good" : "pos-bad");
    }

    // 抓马值
    if (typeof effects.drama === "number") {
        const old = gameState.drama;
        gameState.drama = Math.max(0, Math.min(100, gameState.drama + effects.drama));
        const diff = gameState.drama - old;
        if (diff !== 0) _enqueueFloat(`抓马 ${diff > 0 ? "+" : ""}${diff} 🔥`, diff > 0 ? "pos-bad" : "pos-good");
        if (gameState.drama >= 80) _unlockAchievement("drama_king");
        document.body.classList.toggle("drama-danger", gameState.drama >= 80);
        if (diff >= 15) {
            document.body.classList.add("screen-shake");
            setTimeout(() => document.body.classList.remove("screen-shake"), 400);
        }
    }

    // 好感度
    if (effects.relationships) {
        for (const [char, delta] of Object.entries(effects.relationships)) {
            if (gameState.relationships[char] !== undefined) {
                const oldVal = gameState.relationships[char];
                const newVal = Math.max(-100, Math.min(100, oldVal + delta));
                gameState.relationships[char] = newVal;
                if (delta !== 0) {
                    const label = CHARACTERS[char]?.name || char;
                    _enqueueFloat(`${label} ${delta > 0 ? "+" : ""}${delta} 💖`, delta > 0 ? "pos-love" : "pos-bad");
                    _logRelationship(char, delta, gameState.currentNode);
                    _checkRelationshipMilestone(char, oldVal, newVal);
                }
            }
        }
        if (Object.values(gameState.relationships).every(v => v >= 20)) _unlockAchievement("all_friends");
    }

    // 特质
    if (effects.traits && Array.isArray(effects.traits)) {
        for (const trait of effects.traits) {
            if (!gameState.traits.includes(trait)) {
                gameState.traits.push(trait);
                _enqueueFloat(`🏷️ 获得特质「${trait}」`, "pos-info");
            }
        }
    }

    // 道具
    if (effects.items && Array.isArray(effects.items)) {
        for (const item of effects.items) {
            if (!gameState.inventory.includes(item)) {
                gameState.inventory.push(item);
                const itemData = SHOP_ITEMS[item];
                _enqueueFloat(`🎒 获得道具「${itemData?.name || item}」`, "pos-good");
            }
        }
    }

    refreshStatusUI();
    refreshRelationshipUI();
    updateStressUI();
    _processFloatQueue();
}

// ============================================================
// Effects 系统 (带飘字队列)
// ============================================================
function applyEffects(effects) {
    if (!effects) return;
    if (typeof effects.cash === "number") {
        gameState.cash += effects.cash;
        _totalSpent = (_totalSpent || 0) + (effects.cash < 0 ? Math.abs(effects.cash) : 0);
        _enqueueFloat(effects.cash > 0 ? `+$${effects.cash} 💰` : `-$${Math.abs(effects.cash)} 💰`, effects.cash > 0 ? "pos-good" : "pos-bad");
        if (_totalSpent >= 50) _unlockAchievement("big_spender");
    }
    if (typeof effects.drama === "number") {
        const old = gameState.drama;
        gameState.drama = Math.max(0, Math.min(100, gameState.drama + effects.drama));
        const diff = gameState.drama - old;
        if (diff !== 0) _enqueueFloat(`抓马 ${diff > 0 ? "+" : ""}${diff} 🔥`, diff > 0 ? "pos-bad" : "pos-good");
        if (gameState.drama >= 80) _unlockAchievement("drama_king");
        // Drama 视觉化：≥80 时屏幕红色暗角
        document.body.classList.toggle("drama-danger", gameState.drama >= 80);
        // Drama 大幅上升时屏幕微震
        if (diff >= 15) {
            document.body.classList.add("screen-shake");
            setTimeout(() => document.body.classList.remove("screen-shake"), 400);
        }
    }
    if (effects.relationships) {
        for (const [char, delta] of Object.entries(effects.relationships)) {
            if (gameState.relationships[char] !== undefined) {
                const oldVal = gameState.relationships[char];
                const newVal = Math.max(-100, Math.min(100, oldVal + delta));
                gameState.relationships[char] = newVal;
                if (delta !== 0) {
                    const label = CHARACTERS[char]?.name || char;
                    _enqueueFloat(`${label} ${delta > 0 ? "+" : ""}${delta} 💖`, delta > 0 ? "pos-love" : "pos-bad");
                    _logRelationship(char, delta, gameState.currentNode);
                    _checkRelationshipMilestone(char, oldVal, newVal);
                }
            }
        }
        if (Object.values(gameState.relationships).every(v => v >= 20)) _unlockAchievement("all_friends");
    }
    // 特质标签系统
    if (effects.traits && Array.isArray(effects.traits)) {
        for (const trait of effects.traits) {
            if (!gameState.traits.includes(trait)) {
                gameState.traits.push(trait);
                _enqueueFloat(`🏷️ 获得特质「${trait}」`, "pos-info");
            }
        }
    }
    // 道具获取
    if (effects.items && Array.isArray(effects.items)) {
        for (const item of effects.items) {
            if (!gameState.inventory.includes(item)) {
                gameState.inventory.push(item);
                const itemData = SHOP_ITEMS[item];
                _enqueueFloat(`🎒 获得道具「${itemData?.name || item}」`, "pos-good");
            }
        }
    }
    refreshStatusUI();
    refreshRelationshipUI();
    _processFloatQueue();
}

// 飘文字队列系统 (交错显示，不重叠)
function _enqueueFloat(text, cssClass) {
    _floatQueue.push({ text, cssClass: cssClass || "pos-info" });
}

function _processFloatQueue() {
    if (_floatProcessing || _floatQueue.length === 0) return;
    _floatProcessing = true;
    _showNextFloat();
}

let _floatIndex = 0;
function _showNextFloat() {
    if (_floatQueue.length === 0) { _floatProcessing = false; _floatIndex = 0; return; }
    const { text, cssClass } = _floatQueue.shift();
    const el = document.createElement("div");
    el.className = `float-text ${cssClass}`;
    el.textContent = text;
    const x = Math.max(60, Math.min(window.innerWidth - 60, window.innerWidth / 2 + (Math.random() - 0.5) * 200));
    const y = 35 + (_floatIndex % 5) * 6; // 交错垂直位置: 35%, 41%, 47%, 53%, 59%
    el.style.left = x + "px"; el.style.top = y + "%";
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
    setTimeout(() => { if (el.parentNode) el.remove(); }, 2500); // 安全兜底
    _floatIndex++;
    setTimeout(_showNextFloat, 400);
}

// ============================================================
// 渲染节点
// ============================================================
function renderNode(nodeId) {
    if (!window.STORY_DATA) { console.error("[Game] STORY_DATA 未定义"); return; }
    const [chapterKey, ...rest] = nodeId.split(".");
    const nodeKey = rest.join(".");
    const chapter = window.STORY_DATA[chapterKey];
    if (!chapter) { console.error("[Game] 找不到章节:", chapterKey); return; }
    const node = chapter[nodeKey];
    if (!node) { console.error("[Game] 找不到节点:", nodeId); return; }

    // 退出地图模式，恢复正常对话框
    document.body.classList.remove("map-mode");
    const oldMap = document.getElementById("daily-map");
    if (oldMap) oldMap.remove();
    const oldPanel = document.getElementById("location-panel");
    if (oldPanel) oldPanel.remove();

    gameState.currentNode = nodeId;
    if (!gameState.visitedNodes) gameState.visitedNodes = [];
    // 记录是否为重访节点（在加入数组前检查）
    _isCurrentNodeRevisited = gameState.visitedNodes.includes(nodeId);
    if (!_isCurrentNodeRevisited) gameState.visitedNodes.push(nodeId);
    _trackEpisode(nodeId);
    applyEffects(node.effects);

    _logDialogue(node.speaker, node.text);
    _playTransitionSound();
    renderBackground(node.background);
    renderAvatar(node.avatar, node.emotion || _detectEmotion(node.text));
    renderSpeaker(node.speaker);
    typewriterEffect(node.text || "", () => renderChoices(node.choices));
    updateEpisodeProgress();
    // 自动存档
    saveGame();
}

function _showSaveIndicator() {
    let el = document.getElementById("save-indicator");
    if (!el) { el = document.createElement("div"); el.id = "save-indicator"; el.textContent = "💾"; document.body.appendChild(el); }
    el.classList.remove("show"); void el.offsetWidth;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 1200);
}

// ============================================================
// 背景 / 头像 / 说话人
// ============================================================
function renderBackground(bgSrc) {
    if (!bgSrc) { _currentBg = null; DOM.bgLayer.style.backgroundImage = ""; DOM.bgLayer.style.background = "linear-gradient(135deg, #F5E6D3 0%, #E0D8ED 100%)"; return; }
    if (bgSrc === _currentBg) return;
    _currentBg = bgSrc;
    _loadImg(bgSrc).then(() => {
        DOM.bgLayer.style.backgroundImage = `url('${bgSrc}')`;
        DOM.bgLayer.style.backgroundSize = "cover"; DOM.bgLayer.style.backgroundPosition = "center";
    }).catch(() => {
        DOM.bgLayer.style.backgroundImage = "";
        DOM.bgLayer.style.background = BG_FALLBACK_GRADIENTS[bgSrc] || "linear-gradient(135deg, #F5E6D3 0%, #E0D8ED 100%)";
    });
    // 切换环境音场
    if (_bgmPlaying) _startAmbient(bgSrc);
}

function renderAvatar(avatarSrc, emotion) {
    if (!avatarSrc) {
        DOM.avatarImg.style.display = "none";
        DOM.avatarPlaceholder.style.display = "flex"; DOM.avatarPlaceholder.style.background = "#A89F94"; DOM.avatarPlaceholder.textContent = "👤";
        _applyEmotion(null); _triggerAvatarAnim(); return;
    }
    _loadImg(avatarSrc).then(() => {
        DOM.avatarImg.src = avatarSrc; DOM.avatarImg.style.display = "block"; DOM.avatarPlaceholder.style.display = "none";
        _applyEmotion(emotion); _triggerAvatarAnim();
    }).catch(() => {
        DOM.avatarImg.style.display = "none";
        DOM.avatarPlaceholder.style.display = "flex";
        DOM.avatarPlaceholder.style.background = AVATAR_FALLBACK_COLORS[avatarSrc] || "#A89F94";
        DOM.avatarPlaceholder.textContent = AVATAR_FALLBACK_LETTER[avatarSrc] || "👤";
        _applyEmotion(null); _triggerAvatarAnim();
    });
}

// 表情系统
function _applyEmotion(emotion) {
    DOM.avatarLayer.classList.remove("emotion-happy", "emotion-sad", "emotion-angry", "emotion-shocked", "emotion-love");
    if (emotion) DOM.avatarLayer.classList.add(`emotion-${emotion}`);
}

function _detectEmotion(text) {
    if (!text) return null;
    const t = text.toLowerCase();
    const patterns = [
        { emotion: "happy",   words: ["大笑","笑","开心","高兴","兴奋","庆祝","鼓掌","欢呼","哈哈","太棒了","太好了","yeah","wow"] },
        { emotion: "sad",     words: ["哭","泪","悲伤","难过","伤心","痛苦","绝望","崩溃","呜呜","唉","啜泣","沮丧"] },
        { emotion: "angry",   words: ["怒","生气","愤怒","暴怒","咆哮","吼","骂","可恶","混蛋","该死","瞪","杀"] },
        { emotion: "shocked", words: ["震惊","惊呆","目瞪口呆","不敢相信","天哪","我的天","omg","什么？","居然","竟然","瞪大"] },
        { emotion: "love",    words: ["心动","喜欢","爱","拥抱","亲","温柔","甜蜜","感动","心疼","暖","幸福"] }
    ];
    for (const p of patterns) if (p.words.some(w => t.includes(w))) return p.emotion;
    return null;
}

function _triggerAvatarAnim() {
    DOM.avatarLayer.classList.remove("pop-in");
    void DOM.avatarLayer.offsetWidth;
    DOM.avatarLayer.classList.add("pop-in");
}

function renderSpeaker(speaker) {
    const name = speaker || "";
    DOM.speakerTag.textContent = name;
    DOM.speakerTag.style.background = SPEAKER_COLORS[name] || "#8B7E72";
    // 立绘说话高亮：根据说话人切换高亮/变暗状态
    _updateAvatarFocus(name);
}

// 立绘焦点系统：说话角色高亮，非说话角色变暗
function _updateAvatarFocus(speakerName) {
    const layer = DOM.avatarLayer;
    if (!layer) return;
    layer.classList.remove("speaking", "dimmed");
    // 如果当前立绘就是说话人 → 高亮；否则变暗
    const currentAvatar = gameState.currentNode ? _getCurrentNodeAvatar() : null;
    const currentSpeaker = speakerName;
    // 通过角色名匹配：如果立绘属于说话人就高亮
    let isSpeakerAvatar = false;
    for (const [, ch] of Object.entries(CHARACTERS)) {
        if (ch.name === currentSpeaker && currentAvatar === ch.avatar) {
            isSpeakerAvatar = true; break;
        }
    }
    // 环境叙述/玩家 时不做特殊处理
    if (currentSpeaker && currentSpeaker !== "环境叙述" && currentSpeaker !== "玩家") {
        layer.classList.add(isSpeakerAvatar ? "speaking" : "dimmed");
    }
}

function _getCurrentNodeAvatar() {
    if (!gameState.currentNode || !window.STORY_DATA) return null;
    const [chapterKey, ...rest] = gameState.currentNode.split(".");
    const nodeKey = rest.join(".");
    const node = window.STORY_DATA[chapterKey]?.[nodeKey];
    return node?.avatar || null;
}

// ============================================================
// 打字机 (自适应速度 + 仅文字区跳过)
// ============================================================
function typewriterEffect(fullText, onComplete) {
    _cleanupTypewriter(); _stopAutoAdvance();
    const processed = fullText.replace(/\{name\}/g, gameState.playerName);
    DOM.textContent.textContent = ""; DOM.choicesContainer.innerHTML = "";

    if (_skipMode || _isCurrentNodeRevisited) {
        DOM.textContent.textContent = processed;
        if (onComplete) onComplete(); return;
    }

    const textLen = processed.length;
    let charsPerTick = Math.max(1, Math.min(4, Math.floor(textLen / 40)));
    let baseSpeed = textLen < 60 ? 45 : textLen < 150 ? 36 : 28;
    const speed = Math.round(baseSpeed / _typewriterSpeed);
    let idx = 0, _typeSoundCounter = 0;

    _typeTimer = setInterval(() => {
        idx = Math.min(idx + charsPerTick, processed.length);
        DOM.textContent.textContent = processed.substring(0, idx);
        _typeSoundCounter++;
        // 每 3 个字符播放一次打字音，根据文字内容变化音调
        if (_typeSoundCounter % 3 === 0) {
            const lastChar = processed[idx - 1] || "";
            _playTypeSound(lastChar);
        }
        // 感叹号/问号时微震屏幕
        if (idx > 0 && "！？!?".includes(processed[idx - 1])) {
            DOM.textContent.style.transform = "translateX(1px)";
            setTimeout(() => { if (DOM.textContent) DOM.textContent.style.transform = ""; }, 50);
        }
        if (idx >= processed.length) { _cleanupTypewriter(); if (onComplete) onComplete(); }
    }, speed);

    // 仅文字区域可跳过打字机（避免误触）
    _typeClickHandler = (e) => {
        if (e.target !== DOM.textContent && e.target !== DOM.speakerTag) return;
        if (_typeTimer) { _cleanupTypewriter(); DOM.textContent.textContent = processed; if (onComplete) onComplete(); }
    };
    DOM.textContent.addEventListener("click", _typeClickHandler);
    DOM.speakerTag.addEventListener("click", _typeClickHandler);
}

function _cleanupTypewriter() {
    if (_typeTimer) { clearInterval(_typeTimer); _typeTimer = null; }
    if (_typeClickHandler) {
        DOM.textContent?.removeEventListener("click", _typeClickHandler);
        DOM.speakerTag?.removeEventListener("click", _typeClickHandler);
        _typeClickHandler = null;
    }
}

// ============================================================
// 渲染选项 (好感度门控 · 抓马门控 · 选择回溯)
// ============================================================
function renderChoices(choices) {
    _stopAutoAdvance();
    DOM.choicesContainer.innerHTML = "";
    if (!choices || choices.length === 0) {
        _checkEpisodeComplete();

        // 根据游戏模式处理剧情结束
        if (gameState.gameMode === GAME_MODES.STORY) {
            // 剧情模式：自动进入下一集
            showToast("🎬 本集结束");
            setTimeout(() => onStoryEpisodeComplete(), 1500);
        } else {
            // 自由模式：回到日常模式
            if (gameState._isFinaleEvent) {
                gameState._isFinaleEvent = false;
                if (typeof showFinalSettlement === "function") {
                    setTimeout(() => showFinalSettlement(), 1500);
                } else {
                    setTimeout(() => renderDailyMode(), 1500);
                }
            } else {
                showToast("🎬 本段剧情结束");
                gameState.isDailyMode = true;
                setTimeout(() => renderDailyMode(), 1500);
            }
        }
        return;
    }

    choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        let text = (choice.text || "……").replace(/\{name\}/g, gameState.playerName);
        btn.textContent = text;

        // 好感度门控
        if (choice.condition) {
            const cond = choice.condition;
            // 二周目门控
            if (cond.new_game_plus && (gameState.playthrough || 0) < 1) {
                btn.classList.add("disabled"); btn.disabled = true;
                btn.title = "🔄 需要二周目或以上才能解锁";
            }
            if (typeof cond.cash_min === "number" && gameState.cash < cond.cash_min) {
                btn.classList.add("disabled"); btn.disabled = true;
                btn.title = `💰 需要 $${cond.cash_min}（当前 $${gameState.cash}）`;
            }
            if (typeof cond.relationship_min === "number" && cond.character) {
                if (!_checkRelationship(cond.character, cond.relationship_min)) {
                    btn.classList.add("disabled"); btn.disabled = true;
                    btn.title = `💖 需要与${CHARACTERS[cond.character]?.name || cond.character}好感度 ≥ ${cond.relationship_min}`;
                }
            }
            if (typeof cond.drama_max === "number" && gameState.drama > cond.drama_max) {
                btn.classList.add("disabled"); btn.disabled = true;
                btn.title = `🔥 需要抓马指数 ≤ ${cond.drama_max}（当前 ${gameState.drama}）`;
            }
            if (typeof cond.drama_min === "number" && gameState.drama < cond.drama_min) {
                btn.classList.add("disabled"); btn.disabled = true;
                btn.title = `🔥 需要抓马指数 ≥ ${cond.drama_min}（当前 ${gameState.drama}）`;
            }
            // 特质标签门控
            if (cond.trait_required) {
                if (!gameState.traits || !gameState.traits.includes(cond.trait_required)) {
                    btn.classList.add("disabled"); btn.disabled = true;
                    btn.title = `🏷️ 需要特质「${cond.trait_required}」`;
                }
            }
            // 道具门控
            if (cond.item_required) {
                if (!gameState.inventory || !gameState.inventory.includes(cond.item_required)) {
                    btn.classList.add("disabled"); btn.disabled = true;
                    const itemData = SHOP_ITEMS[cond.item_required];
                    btn.title = `🎒 需要道具「${itemData?.name || cond.item_required}」`;
                }
            }
        }

        if (!btn.disabled) {
            btn.addEventListener("click", () => {
                _playClickSound();
                // 记录决策点供回溯
                _pushDecision(gameState.currentNode);
                btn.classList.add("selected");
                DOM.choicesContainer.querySelectorAll(".choice-btn").forEach(b => { if (b !== btn) b.classList.add("fade-out"); });
                setTimeout(() => makeChoice(choice.next_node), 350);
            });
        }
        DOM.choicesContainer.appendChild(btn);
    });

    // 自动播放
    if (_autoPlay && !_skipMode) {
        _autoAdvanceTimer = setTimeout(() => {
            const btn = DOM.choicesContainer.querySelector(".choice-btn:not(.disabled)");
            if (btn) btn.click();
        }, 1800);
    }
}

// ============================================================
// 做出选择
// ============================================================
function makeChoice(nextNode) {
    if (!nextNode) { console.error("[Game] next_node 为空"); return; }
    renderNode(nextNode);
}

function _checkRelationship(char, min) { return (gameState.relationships[char] || 0) >= min; }

// ============================================================
// 选择回溯
// ============================================================
function _pushDecision(nodeId) {
    if (!gameState.decisionStack) gameState.decisionStack = [];
    gameState.decisionStack.push({
        nodeId, cash: gameState.cash, drama: gameState.drama,
        relationships: { ...gameState.relationships },
        stats: { ...gameState.stats },
        visitedNodes: [...(gameState.visitedNodes || [])]
    });
    if (gameState.decisionStack.length > 20) gameState.decisionStack.shift();
}

function undoChoice() {
    if (!gameState.decisionStack || gameState.decisionStack.length === 0) {
        showToast("⚠️ 没有可以回溯的决策"); return;
    }
    _undoCount++;
    if (!gameState.undoCount) gameState.undoCount = 0;
    gameState.undoCount++;
    if (gameState.undoCount >= 3) _unlockAchievement("undo_master");
    const prev = gameState.decisionStack.pop();
    gameState.cash = prev.cash; gameState.drama = prev.drama;
    gameState.relationships = { ...prev.relationships };
    // 恢复属性（压力、幽默感、家政、魅力）
    if (prev.stats) gameState.stats = { ...prev.stats };
    if (prev.visitedNodes) gameState.visitedNodes = prev.visitedNodes;
    refreshStatusUI(); refreshRelationshipUI(); updateStressUI();
    renderNode(prev.nodeId);
    showToast("↩️ 已回溯到上一个选择");
}

// ============================================================
// 自动播放 / 快进 / 速度
// ============================================================
function toggleAutoPlay() {
    _autoPlay = !_autoPlay;
    if (_autoPlay) _skipMode = false;
    _updateAutoSkipUI();
    showToast(_autoPlay ? "▶ 自动播放已开启" : "⏸ 自动播放已关闭");
    if (_autoPlay && !_typeTimer) {
        const btn = DOM.choicesContainer?.querySelector(".choice-btn:not(.disabled)");
        if (btn) _autoAdvanceTimer = setTimeout(() => btn.click(), 1200);
    }
    if (!_autoPlay) _stopAutoAdvance();
}

function toggleSkip() {
    _skipMode = !_skipMode;
    if (_skipMode) _autoPlay = false;
    _updateAutoSkipUI();
    showToast(_skipMode ? "⏩ 快进模式已开启" : "⏩ 快进模式已关闭");
    if (_skipMode && _typeTimer) _typeClickHandler?.({ target: DOM.textContent });
    if (_skipMode) {
        const btn = DOM.choicesContainer?.querySelector(".choice-btn:not(.disabled)");
        if (btn) _autoAdvanceTimer = setTimeout(() => btn.click(), 300);
    }
    if (!_skipMode) _stopAutoAdvance();
}

function cycleTypewriterSpeed() {
    const speeds = [0.5, 1.0, 1.5, 2.0];
    const labels = ["慢速", "正常", "快速", "极速"];
    const idx = speeds.indexOf(_typewriterSpeed);
    _typewriterSpeed = speeds[(idx + 1) % speeds.length];
    const label = labels[(idx + 1) % speeds.length];
    const btn = document.getElementById("btn-speed");
    if (btn) btn.textContent = `🐌 速度: ${label}`;
    showToast(`打字速度: ${label}`);
}

// ============================================================
// 工具栏下拉菜单
// ============================================================
function toggleToolbarMenu(id) {
    const dd = document.getElementById(id);
    if (!dd) return;
    const wasOpen = dd.classList.contains("open");
    closeToolbarMenus();
    if (!wasOpen) {
        dd.classList.add("open");
        // 点击外部关闭
        setTimeout(() => {
            const handler = (e) => {
                if (!dd.contains(e.target)) {
                    dd.classList.remove("open");
                    document.removeEventListener("click", handler);
                }
            };
            document.addEventListener("click", handler);
        }, 10);
    }
}

function closeToolbarMenus() {
    document.querySelectorAll(".toolbar-dropdown.open").forEach(el => el.classList.remove("open"));
}

function _stopAutoAdvance() { if (_autoAdvanceTimer) { clearTimeout(_autoAdvanceTimer); _autoAdvanceTimer = null; } }

function _updateAutoSkipUI() {
    const a = document.getElementById("btn-auto"), s = document.getElementById("btn-skip");
    if (a) a.classList.toggle("active", _autoPlay);
    if (s) s.classList.toggle("active", _skipMode);
}

// ============================================================
// 存档 / 读档 / 重置 (双模式独立存档)
// ============================================================

// 获取当前模式的存档槽位 key
function getSaveSlotKey(slot) {
    const baseKey = getCurrentSaveKey();
    return slot === 0 ? baseKey : `${baseKey}_${slot}`;
}

// 保存到指定槽位
function saveToSlot(slot) {
    slot = slot || 0;
    const key = getSaveSlotKey(slot);
    try {
        localStorage.setItem(key, JSON.stringify(gameState));
        showToast(`✅ 已保存到槽位 ${slot + 1}！`);
    } catch (e) { showToast("❌ 保存失败: " + e.message); }
}

// 从指定槽位读取
function loadFromSlot(slot) {
    slot = slot || 0;
    const key = getSaveSlotKey(slot);
    const saved = localStorage.getItem(key);
    if (!saved) { showToast(`⚠️ 槽位 ${slot + 1} 没有存档`); return; }
    try {
        gameState = JSON.parse(saved); _patchSaveData(gameState);
        const nameEl = document.getElementById("player-name-display");
        if (nameEl) nameEl.textContent = gameState.playerName;
        refreshStatusUI(); refreshRelationshipUI();

        // 根据模式决定显示什么
        if (gameState.gameMode === GAME_MODES.STORY) {
            renderNode(gameState.currentNode);
        } else {
            if (gameState.isDailyMode) {
                renderDailyMode();
            } else {
                renderNode(gameState.currentNode);
            }
        }
        showToast(`✅ 已读取槽位 ${slot + 1}！`);
    } catch (e) { showToast("❌ 读取失败: " + e.message); }
}

// 重置当前模式的游戏
function resetGame() {
    const currentMode = gameState.gameMode;
    const modeName = currentMode === GAME_MODES.STORY ? '剧情模式' : '自由模式';
    if (!confirm(`确定要重置${modeName}吗？该模式的所有进度将丢失！`)) return;

    // 只清除当前模式的存档
    const baseKey = getCurrentSaveKey();
    localStorage.removeItem(baseKey);
    for (let i = 1; i <= 3; i++) localStorage.removeItem(`${baseKey}_${i}`);

    // 重置游戏状态
    _totalSpent = 0; _undoCount = 0; _currentBg = null;
    _autoPlay = false; _skipMode = false; _updateAutoSkipUI();
    clearTimeout(_shortSceneTimer); _shortSceneTimer = null;
    _currentLocationCssClass = null;
    _actionLock = false;
    _visitedToday.clear(); _skippedToday.clear(); _lastAction = null;
    _dialogueLog = []; _relationshipLog = [];

    gameState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    gameState.gameMode = currentMode; // 保持当前模式
    const nameEl = document.getElementById("player-name-display");
    if (nameEl) nameEl.textContent = gameState.playerName;
    refreshStatusUI(); refreshRelationshipUI();

    if (gameState.gameMode === GAME_MODES.STORY) {
        startStoryEpisode(0);
    } else {
        renderDailyMode();
    }
    showToast(`🔄 ${modeName}已重置`);
}

// ============================================================
// 存档槽位弹窗
// ============================================================
function showSaveSlotModal(action) {
    const title = action === "save" ? "💾 选择保存槽位" : "📂 选择读取槽位";
    const modeName = gameState.gameMode === GAME_MODES.STORY ? '剧情' : '自由';
    const baseKey = getCurrentSaveKey();

    const slots = [
        { key: baseKey, label: `槽位 1（自动·${modeName}模式）` },
        { key: `${baseKey}_1`, label: "槽位 2" },
        { key: `${baseKey}_2`, label: "槽位 3" },
        { key: `${baseKey}_3`, label: "槽位 4" }
    ];

    let listHTML = "";
    slots.forEach((s, i) => {
        let data = null;
        try { data = JSON.parse(localStorage.getItem(s.key)); } catch {}
        const hasData = !!data;
        const info = hasData ? _summarizeSave(data) : "— 空槽位 —";
        const cls = hasData ? "ep-unlocked" : "ep-locked";
        const clickable = action === "save" || hasData;
        const fnName = action === "save" ? "saveToSlot" : "loadFromSlot";
        listHTML += `<div class="ep-card ${cls}" ${clickable ? `onclick="closeModalThen('${fnName}', ${i})"` : ""}>
            <div class="ep-left"><span class="ep-status">${hasData ? "📄" : "📭"}</span>
            <div class="ep-info"><span class="ep-title">${s.label}</span><span class="ep-subtitle">${info}</span></div></div></div>`;
    });
    _showModal("save-slot-modal", title, `当前：${modeName}模式`, listHTML);
}

function _summarizeSave(data) {
    if (!data?.currentNode) return "未知进度";
    const ep = EPISODE_REGISTRY.find(e => e.key === data.currentNode.split(".")[0]);
    const mode = data.gameMode === GAME_MODES.STORY ? '📺' : '🗺️';
    return `${mode} ${ep ? ep.title + " " + ep.subtitle : data.currentNode.split(".")[0]} · Day ${data.day || 1} · $${data.cash ?? 0}`;
}

window.closeModalThen = function(fnName, arg) {
    const modal = document.getElementById("save-slot-modal") || document.getElementById("episode-modal");
    if (modal) { modal.classList.add("fade-out"); setTimeout(() => { modal.remove(); window[fnName](arg); }, 400); }
    else window[fnName](arg);
};

// ============================================================
// 存档导出 / 导入
// ============================================================

// 导出当前模式的所有存档槽位为 JSON 文件
function exportSave() {
    if (!gameState) { showToast("⚠️ 没有进行中的游戏"); return; }

    const modeName = gameState.gameMode === GAME_MODES.STORY ? '剧情' : '自由';
    const baseKey = getCurrentSaveKey();

    // 收集所有槽位
    const exportData = {
        _meta: {
            game: "Friends: The 7th Neighbor",
            version: "6.0",
            mode: gameState.gameMode,
            exportTime: new Date().toISOString()
        },
        slots: {}
    };

    const slotKeys = [baseKey, `${baseKey}_1`, `${baseKey}_2`, `${baseKey}_3`];
    slotKeys.forEach((key, i) => {
        const raw = localStorage.getItem(key);
        if (raw) {
            try { exportData.slots[`slot_${i}`] = JSON.parse(raw); } catch {}
        }
    });

    const slotCount = Object.keys(exportData.slots).length;
    if (slotCount === 0) { showToast("⚠️ 没有可导出的存档"); return; }

    // 生成下载
    const json = JSON.stringify(exportData, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `friends_${gameState.gameMode}_save_${date}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast(`📤 已导出 ${slotCount} 个${modeName}模式存档`);
}

// 导入存档文件
function importSave() {
    // 创建隐藏的文件输入
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.style.display = "none";

    input.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (evt) => {
            try {
                const data = JSON.parse(evt.target.result);

                // 校验文件格式
                if (!data._meta || !data._meta.game || data._meta.game !== "Friends: The 7th Neighbor") {
                    showToast("❌ 无效的存档文件");
                    return;
                }
                if (!data.slots || typeof data.slots !== "object") {
                    showToast("❌ 存档文件格式错误");
                    return;
                }

                const mode = data._meta.mode || GAME_MODES.FREE;
                const baseKey = SAVE_KEYS[mode] || SAVE_KEYS.free;
                const modeName = mode === GAME_MODES.STORY ? '剧情' : '自由';

                // 导入所有槽位
                let imported = 0;
                const slotKeys = [baseKey, `${baseKey}_1`, `${baseKey}_2`, `${baseKey}_3`];
                for (let i = 0; i < slotKeys.length; i++) {
                    const slotData = data.slots[`slot_${i}`];
                    if (slotData) {
                        localStorage.setItem(slotKeys[i], JSON.stringify(slotData));
                        imported++;
                    }
                }

                if (imported === 0) {
                    showToast("⚠️ 文件中没有有效的存档数据");
                    return;
                }

                // 刷新首页按钮状态
                updateSaveButtons();

                // 如果当前有游戏在进行，刷新 UI
                if (gameState && gameState.gameMode === mode) {
                    refreshStatusUI();
                    refreshRelationshipUI();
                }

                showToast(`📥 已导入 ${imported} 个${modeName}模式存档`);
            } catch (err) {
                console.error("[导入] 解析失败:", err);
                showToast("❌ 文件解析失败，请检查文件格式");
            }
        };
        reader.readAsText(file);
        input.remove();
    });

    document.body.appendChild(input);
    input.click();
}

// ============================================================
// 模态框工具
// ============================================================
function _showModal(id, title, subtitle, bodyHTML, extraClass) {
    const existing = document.getElementById(id);
    if (existing) existing.remove();
    const modal = document.createElement("div");
    modal.id = id;
    modal.innerHTML = `<div class="modal-backdrop"></div>
        <div class="modal-content ${extraClass || ""}">
            <h2 class="modal-title">${title}</h2>
            ${subtitle ? `<p class="modal-subtitle">${subtitle}</p>` : ""}
            <div class="ep-list">${bodyHTML}</div>
            <div class="modal-btns" style="margin-top:20px"><button class="modal-btn ep-btn-close">关闭</button></div>
        </div>`;
    document.body.appendChild(modal);
    _bindModalClose(modal);
    requestAnimationFrame(() => modal.classList.add("show"));
}

function _bindModalClose(modal) {
    modal.querySelector(".ep-btn-close")?.addEventListener("click", () => _closeModal(modal));
    modal.querySelector(".modal-backdrop")?.addEventListener("click", () => _closeModal(modal));
}

function _closeModal(modal) { if (modal) { modal.classList.add("fade-out"); setTimeout(() => modal.remove(), 400); } }

// ============================================================
// 选集目录
// ============================================================
// ============================================================
// 剧情回顾
// ============================================================
function showRecap() {
    if (!gameState.visitedNodes?.length) { showToast("📭 还没有任何剧情记录"); return; }
    const grouped = {};
    gameState.visitedNodes.forEach(n => { const k = n.split(".")[0]; if (!grouped[k]) grouped[k] = []; grouped[k].push(n); });
    let html = "";
    for (const [k, nodes] of Object.entries(grouped)) {
        const ep = EPISODE_REGISTRY.find(e => e.key === k);
        html += `<div class="recap-section"><div class="recap-ep-title">${ep ? ep.title + " · " + ep.subtitle : k}</div><div class="recap-count">共经过 ${nodes.length} 个场景</div></div>`;
    }
    const total = Object.values(window.STORY_DATA || {}).reduce((s, ch) => s + Object.keys(ch).length, 0);
    _showModal("recap-modal", "📖 剧情回顾", `已探索 ${gameState.visitedNodes.length} / ${total} 个场景`, html);
}

// ============================================================
// 角色档案
// ============================================================
function showProfile() {
    let html = `<div class="profile-player"><span class="profile-name-tag">🎭 ${escapeHTML(gameState.playerName)}</span></div>`;
    for (const [key, info] of Object.entries(CHARACTERS)) {
        const val = gameState.relationships[key] || 0;
        let status = "😐 陌生人";
        if (val >= 50) status = "💚 挚友"; else if (val >= 20) status = "😊 好友"; else if (val >= 5) status = "🙂 熟人"; else if (val < -5) status = "😤 不对付";
        html += `<div class="ep-card ep-unlocked" style="cursor:default">
            <div class="ep-left"><span class="ep-status" style="color:${info.color}">${info.letter}</span>
            <div class="ep-info"><span class="ep-title">${info.name}</span><span class="ep-subtitle">${status} · ${val > 0 ? "+" : ""}${val}</span></div></div></div>`;
    }
    _showModal("profile-modal", "👤 角色档案", `💰 $${gameState.cash} · 🔥 抓马 ${gameState.drama}`, html);
}

// ============================================================
// 成就系统
// ============================================================
function _unlockAchievement(id) {
    if (!gameState.achievements) gameState.achievements = [];
    if (gameState.achievements.includes(id)) return;
    gameState.achievements.push(id);
    const a = ACHIEVEMENTS.find(a => a.id === id);
    if (a) { showToast(`🏆 成就解锁: ${a.icon} ${a.name}`); _playSuccessSound(); }
}

function _checkEpisodeComplete() {
    const map = { ep1_0_prelude: "ep1_0", ep1_1_pilot: "ep1_1", ep1_2_sonogram: "ep1_2", ep1_3_thumb: "ep1_3", ep1_4_stephanopoulos: "ep1_4", ep1_5_laundry: "ep1_5", ep1_6_butt: "ep1_6", ep1_7_blackout: "ep1_7", ep1_10_newyear: "ep1_10" };
    const key = gameState.currentNode.split(".")[0];
    if (map[key]) _unlockAchievement(map[key]);
    if (key === "ep1_4_stephanopoulos" && gameState.drama <= 10) _unlockAchievement("peacekeeper");
    if (_skipMode) _unlockAchievement("speedrun");
}

function showAchievements() {
    let html = "";
    ACHIEVEMENTS.forEach(a => {
        const unlocked = gameState.achievements?.includes(a.id);
        const icon = unlocked ? a.icon : "🔒";
        const title = unlocked ? a.name : "???";
        const desc = unlocked ? a.desc : "尚未解锁，继续探索吧……";
        html += `<div class="ep-card ${unlocked ? "ep-unlocked" : "ep-locked"}" style="cursor:default">
            <div class="ep-left"><span class="ep-status">${icon}</span>
            <div class="ep-info"><span class="ep-title">${title}</span><span class="ep-subtitle">${desc}</span></div></div>
            ${unlocked ? '<span class="ep-badge" style="background:#F5C96B">已解锁</span>' : ""}</div>`;
    });
    _showModal("achievements-modal", "🏆 成就墙", `${gameState.achievements?.length || 0} / ${ACHIEVEMENTS.length} 已解锁`, html);
}

// ============================================================
// 剧集进度条
// ============================================================
function updateEpisodeProgress() {
    const chapterKey = gameState?.currentNode.split(".")[0];
    if (!chapterKey || !window.STORY_DATA?.[chapterKey]) return;
    const total = Object.keys(window.STORY_DATA[chapterKey]).length;
    const visited = gameState.visitedNodes.filter(n => n.startsWith(chapterKey)).length;
    const pct = Math.min(100, Math.round(visited / total * 100));
    const bar = document.getElementById("episode-progress-fill");
    const label = document.getElementById("episode-progress-label");
    if (bar) bar.style.width = pct + "%";
    if (label) label.textContent = `${pct}%`;
}

// ============================================================
// 集数追踪 (内存缓存)
// ============================================================
function _trackEpisode(nodeId) {
    if (!nodeId) return;
    const k = nodeId.split(".")[0];
    if (!_unlockedEpsCache) _unlockedEpsCache = new Set();
    if (!_unlockedEpsCache.has(k)) {
        const isFirstLoad = _unlockedEpsCache.size === 0;
        _unlockedEpsCache.add(k);
        try { localStorage.setItem("friends_unlocked_eps", JSON.stringify([..._unlockedEpsCache])); } catch {}
        // 非首次加载时，提示新集数解锁
        if (!isFirstLoad) {
            setTimeout(() => _showUnlockNotification(k), 1500);
        }
    }
}

function _getUnlockedEpisodes() {
    if (!_unlockedEpsCache) {
        try { _unlockedEpsCache = new Set(JSON.parse(localStorage.getItem("friends_unlocked_eps") || "[]")); }
        catch { _unlockedEpsCache = new Set(); }
    }
    return [..._unlockedEpsCache];
}

// ============================================================
// 移动端
// ============================================================
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar"), overlay = document.getElementById("sidebar-overlay");
    if (!sidebar || !overlay) return;
    const isOpen = sidebar.classList.contains("show");
    sidebar.classList.toggle("show"); overlay.classList.toggle("show");
    if (!isOpen) overlay.onclick = () => toggleSidebar();
}

// ============================================================
// 返回首页 (v6.0 双模式系统)
// ============================================================
function returnToTitle() {
    // 自动保存当前进度
    saveGame();

    // 清理游戏状态
    document.body.classList.remove("game-started");
    _cleanupTypewriter(); _stopAutoAdvance();
    _autoPlay = false; _skipMode = false; _updateAutoSkipUI();

    // 显示标题画面
    showTitleScreen();
}

// ============================================================
// 通关弹窗 (v6.0 双模式系统)
// ============================================================
function showCompletionModal() {
    let relHTML = "";
    for (const [k, info] of Object.entries(CHARACTERS)) {
        const v = gameState.relationships[k] || 0;
        let emoji = "😐"; if (v >= 50) emoji = "💚💚"; else if (v >= 20) emoji = "💚"; else if (v >= 5) emoji = "😊"; else if (v <= -20) emoji = "💔"; else if (v <= -5) emoji = "😤";
        relHTML += `<div class="modal-rel-item"><span class="modal-rel-name">${info.name}</span><span class="modal-rel-val">${emoji} ${v > 0 ? "+" : ""}${v}</span></div>`;
    }
    const achCount = gameState.achievements?.length || 0;
    const explorePct = _getExplorationPercent();
    const modeName = gameState.gameMode === GAME_MODES.STORY ? '剧情模式' : '自由模式';
    const modal = document.createElement("div"); modal.id = "completion-modal";
    modal.innerHTML = `<div class="modal-backdrop"></div><div class="modal-content">
        <div class="modal-dots"><span class="modal-dot d-r"></span><span class="modal-dot d-b"></span><span class="modal-dot d-y"></span><span class="modal-dot d-r"></span><span class="modal-dot d-b"></span><span class="modal-dot d-y"></span></div>
        <h2 class="modal-title">Congratulations!</h2><p class="modal-subtitle">— ${modeName}通关 —</p>
        <div class="modal-stats"><div class="modal-stat-row"><span>📅 生存天数</span><span class="modal-stat-val">Day ${gameState.day || 1}</span></div><div class="modal-stat-row"><span>💰 剩余现金</span><span class="modal-stat-val">$${gameState.cash}</span></div><div class="modal-stat-row"><span>🔥 抓马指数</span><span class="modal-stat-val">${gameState.drama}</span></div><div class="modal-stat-row"><span>🏆 成就</span><span class="modal-stat-val">${achCount}</span></div><div class="modal-stat-row"><span>🗺️ 探索度</span><span class="modal-stat-val">${explorePct}%</span></div></div>
        <div class="modal-rel-section"><p class="modal-rel-title">六人组好感度</p><div class="modal-rel-grid">${relHTML}</div></div>
        <div class="modal-btns"><button class="modal-btn modal-btn-restart">🔄 重新开始</button><button class="modal-btn modal-btn-load">📂 读取存档</button><button class="modal-btn" onclick="closeModalThen('returnToTitle')">🏠 返回首页</button></div></div>`;
    document.body.appendChild(modal);
    modal.querySelector(".modal-btn-restart").addEventListener("click", () => {
        modal.classList.add("fade-out");
        setTimeout(() => { modal.remove(); resetGame(); }, 500);
    });
    modal.querySelector(".modal-btn-load").addEventListener("click", () => {
        modal.classList.add("fade-out");
        setTimeout(() => { modal.remove(); showSaveSlotModal('load'); }, 500);
    });
    requestAnimationFrame(() => modal.classList.add("show"));
}

// ============================================================
// 首页 (v6.0 双模式系统 - 已重构到 initGame)
// ============================================================

// ============================================================
// 玩家命名
// ============================================================
function _showNameInput(onConfirm) {
    const existing = document.getElementById("name-modal");
    if (existing) existing.remove();
    const modal = document.createElement("div"); modal.id = "name-modal";
    modal.innerHTML = `<div class="modal-backdrop"></div><div class="modal-content" style="max-width:380px">
        <h2 class="modal-title">🎭 你是谁？</h2>
        <p class="modal-subtitle" style="margin-bottom:16px">给自己取个名字，成为六人组的第七人</p>
        <input type="text" id="name-input" class="name-input" placeholder="输入你的名字（留空则为第七人）" maxlength="10" autocomplete="off">
        <div class="modal-btns" style="margin-top:20px"><button class="modal-btn name-confirm" style="background:var(--c-chandler);color:#fff;border-color:var(--c-chandler)">开始故事</button></div></div>`;
    document.body.appendChild(modal);
    const input = modal.querySelector("#name-input");
    const confirmBtn = modal.querySelector(".name-confirm");
    const doConfirm = () => { const name = input.value.trim() || "第七人"; modal.classList.add("fade-out"); setTimeout(() => { modal.remove(); onConfirm(name); }, 400); };
    confirmBtn.addEventListener("click", doConfirm);
    input.addEventListener("keydown", e => { if (e.key === "Enter") doConfirm(); });
    requestAnimationFrame(() => { modal.classList.add("show"); input.focus(); });
}

// ============================================================
// Toast
// ============================================================
function showToast(msg) {
    let t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.remove("show"); void t.offsetWidth;
    t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2200);
}

// ============================================================
// 开发校验
// ============================================================
function validateStory() {
    if (!window.STORY_DATA) return;
    let issues = 0;
    for (const [ck, ch] of Object.entries(window.STORY_DATA)) {
        for (const [nk, node] of Object.entries(ch)) {
            const id = `${ck}.${nk}`;
            if (node.text === undefined) { console.warn(`[校验] ${id}: 缺少 text`); issues++; }
            node.choices?.forEach((c, i) => { if (!c.next_node && c.next_node !== null) { console.warn(`[校验] ${id} 选项${i}: 缺少 next_node`); issues++; } });
            node.effects?.relationships && Object.keys(node.effects.relationships).forEach(c => { if (!CHARACTERS[c]) { console.warn(`[校验] ${id}: 未知角色 "${c}"`); issues++; } });
        }
    }
    console.log(issues === 0 ? "[校验] ✅ 剧本无问题" : `[校验] ⚠️ ${issues} 个问题`);
}

// ============================================================
// 工具函数
// ============================================================
function escapeHTML(s) { const m = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }; return String(s).replace(/[&<>"']/g, c => m[c]); }

// ============================================================
// 键盘支持 + 启动
// ============================================================
document.addEventListener("DOMContentLoaded", async () => {
    // 1. 优先加载所有剧本数据（JSON 异步加载）
    await loadStoryData();

    // 2. 数据加载完毕后，再初始化首页和校验逻辑
    initGame();
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:")
        setTimeout(() => validateStory(), 500);

    // 键盘: 1-3 选选项, 空格跳过打字机
    document.addEventListener("keydown", e => {
        if (document.getElementById("title-screen")?.style.display !== "none") return;
        // 有模态框打开时，不触发游戏快捷键（避免误触）
        if (document.querySelector(".modal-content, .location-panel, #milestone-modal, #name-modal")) return;
        if (e.key === " " && _typeTimer) { e.preventDefault(); _typeClickHandler?.({ target: DOM.textContent }); }
        if (["1", "2", "3"].includes(e.key)) {
            const btns = DOM.choicesContainer?.querySelectorAll(".choice-btn:not(.disabled)");
            const idx = parseInt(e.key) - 1;
            if (btns?.[idx]) btns[idx].click();
        }
    });
});
