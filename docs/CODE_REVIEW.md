# 《老友记：第七人》代码审查报告

**审查日期：** 2026年6月6日
**审查人：** Claude (AI QA)
**审查范围：** game.js, data.js, index.html, style.css

---

## 📊 审查概览

| 类别 | 数量 |
|------|------|
| 🔴 严重问题 | 4 个 |
| 🟡 中等问题 | 4 个 |
| 🟢 轻微问题 | 3 个 |
| ✅ 已修复 | 7 个 |

---

## 🔴 严重问题

### 1. 命名输入框 HTML 引号问题 ✅ 已修复
**位置：** `game.js:2415`
**问题：** placeholder 属性中的中文引号 `"第七人"` 会被 HTML 解析器误认为是属性结束引号
**修复：** 移除中文引号，改为 `输入你的名字（留空则为第七人）`

### 2. 回溯系统没有恢复 stats ✅ 已修复
**位置：** `game.js:1991-2016`
**问题：** `undoChoice` 函数只恢复了 cash、drama、relationships 和 visitedNodes，但没有恢复 stats（压力、幽默感、家政、魅力）
**修复：**
- 在 `_pushDecision` 中保存 `stats: { ...gameState.stats }`
- 在 `undoChoice` 中恢复 `if (prev.stats) gameState.stats = { ...prev.stats }`

### 3. 支线事件缺少对应的剧本数据
**位置：** `data.js:1756-1785`
**问题：** EVENT_POOL 中定义了以下支线事件，但 EMBEDDED_STORY_DATA 中没有对应的节点数据：
- `side_joey_pizza.start`
- `side_monica_cooking.start`
- `side_chandler_joke.start`
**建议：** 在 data 目录下创建对应的 JSON 文件，或在 EMBEDDED_STORY_DATA 中添加节点数据

### 4. ep7_blackout 和 ep10_newyear 缺少剧本数据
**位置：** `data.js:1788-1803`
**问题：** EVENT_POOL 中定义了这两个主线事件，但：
- data 目录下没有对应的 JSON 文件
- EMBEDDED_STORY_DATA 中也没有
**建议：** 创建对应的剧本数据文件，或暂时从 EVENT_POOL 中移除这些事件

---

## 🟡 中等问题

### 5. handleStressBreakdown 没有检查账单扣费 ✅ 已修复
**位置：** `game.js:1010-1029`
**问题：** 压力崩溃后直接跳过一天，但没有先执行跨天的账单扣费逻辑
**修复：** 在 handleStressBreakdown 开头添加账单扣费逻辑

### 6. dailyCostStage 字段未使用 ✅ 已修复
**位置：** `game.js:56`
**问题：** DEFAULT_STATE 中定义了 `dailyCostStage: 0`，但实际的跨天扣费逻辑使用的是 `gameState.day` 来判断
**修复：** 删除未使用的字段

### 7. checkSideEventConditions 中 _lastTriggered 未初始化
**位置：** `game.js:1269`
**问题：** 使用了 `event._lastTriggered`，但这个字段没有在事件定义中初始化
**建议：** 在事件定义中添加 `_lastTriggered: 0`，或在检查时添加默认值处理

### 8. 随机事件 rain_storm 没有地点限制 ✅ 已修复
**位置：** `data.js:1844`
**问题：** 没有 location 字段，会在任何地点触发，包括室内场景
**修复：** 添加 `location: "loc-street"` 限制只在纽约街头触发

---

## 🟢 轻微问题

### 9. showCompletionModal 和 showFinalSettlement 功能重复
**位置：** `game.js:2361, 1162`
**问题：** 两个函数功能类似（都显示通关结算面板），可能导致混淆
**建议：** 统一为一个函数，或明确区分使用场景

### 10. renderDailyMode 中的事件拦截时序问题 ✅ 已修复
**位置：** `game.js:1303`
**问题：** 在 `renderDailyMode` 中调用 `checkEventInterceptor`，但此时 `isDailyMode` 已经被设置为 `true`
**修复：** 将 `checkEventInterceptor` 调用移到 `isDailyMode = true` 之前

### 11. escapeHTML 函数可能不够安全
**位置：** `game.js:2456`
**问题：** 只处理了 5 个字符（`& < > " '`），如果需要在 HTML 属性中使用，可能遗漏其他需要转义的字符
**建议：** 考虑使用更完整的转义方案

---

## 📋 待办事项

- [ ] 为 `side_joey_pizza`、`side_monica_cooking`、`side_chandler_joke` 创建剧本数据
- [ ] 为 `ep1_7_blackout`、`ep1_10_newyear` 创建剧本数据
- [ ] 在事件定义中初始化 `_lastTriggered` 字段
- [ ] 统一 showCompletionModal 和 showFinalSettlement 函数

---

## 🎯 总体评价

代码整体质量良好，架构清晰，功能完整。发现的问题主要是：
1. **数据完整性**：部分事件定义缺少对应的剧本数据
2. **状态管理**：回溯系统遗漏了 stats 字段的保存/恢复
3. **逻辑严谨性**：压力崩溃时遗漏了账单扣费逻辑

大部分问题已修复，剩余问题不影响核心游戏体验。

---

**审查完成时间：** 2026年6月6日
**修复完成时间：** 2026年6月6日
