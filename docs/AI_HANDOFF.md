# AI 交接说明：继续完善出题 / 给应试分析

> **合并版说明（2026-12-30 更新）**：本仓库 `54AIR233/final-exam-prep-full` = 原 main 全部功能 + 抄书押题/教材划重点/勾画教材/进度迁移/课件资料 + **Java 第三科**。题库 **372 题**（数据结构 133 + Linux 126 + Java 113，含扩展题库），`docs/sources/` 含 15 份原始资料（含教材官方样章 + 8 章电子课件 + Java期末复习提纲.docx）。在线 Pages：https://54AIR233.github.io/final-exam-prep-full/ 。原仓库 `54AIR233/final-exam-prep` 的 `main` 是另一个 AI 的版本，勿互相覆盖。下方「172 题」等旧数据仅指主题库历史，以实际 `python tools/validate_bank.py` 输出为准。
> **Java 科目（闭卷）**：`bank/java.js` 113 题（单选38/判断20/名词解释25/程序阅读16/综合设计14），策略见 `docs/Java复习策略.md`；题型 term/read/design 走草稿板+自评，判分为 single/judge 自动、其余自评。新增科目需同步改 `bank/questions.js`(meta+聚合)、`tools/validate_bank.py`(FILES/SUBJECTS/TYPES)、`app.js`(SUBJ_NAME/SUBJ_KEYS/TYPE_NAME/PAPER)、`index.html`(科目按钮+script)、`styles.css`(chip配色)。
> 我方独有策略文档：`docs/抄书押题策略.md`、`docs/教材划重点_梁海英李倩第三版.md`、`docs/教材勾画清单.md`；数据文件 `bank/copy-plan.js`、`bank/textbook-map.js`、`bank/highlight-map.js`。换电脑/换 AI 接手先读这些。
> 已知口径冲突：教材课件 8.6 表把「直接选择排序」标为稳定，复习资料 PPT 题25/31 口径为不稳定，考试按复习资料答「不稳定」；`bank/highlight-map.js` 已标注。

**给下一位 AI：** 这个项目是李超（成都文理学院 25 级计科）的期末冲刺复习网站。目标只有一个：**最少时间、最简单、最省精力，笔试拿最高分**。用户 Linux 有部分基础，数据结构是 C 语言且开卷，两科都是笔试。

## 一、先读这些（按顺序）

1. `bank/schema.md` — 题库字段规范、题型与答案格式、出题原则。**必读。**
2. `bank/questions.js` — `meta.exam` 里有两科真实试卷结构与得分策略。
3. `docs/sources/` — 5 份原始资料副本，出题/核对的唯一依据：
   - `数据结构期末复习习题讲解.pptx`（67页，33道讲解题，含全部标准答案与推导）
   - `期末复习重点.docx`（试卷结构 + 算答题/程序分析/论述题考点清单）
   - `Linux操作系统与服务器运维 期末复习资料.pdf`（闭卷，知识点 + 速记表 + 附录）
   - `第九章_Linux网络基础与服务器运维基础_讲义 (1).html`（15道真题对接 + 9道课后题 + 故障排查）
   - `复习 2025计科.pdf`（Linux 复习大纲）

## 二、当前题库（172 题）

| 科目 | 单选 | 判断 | 程序分析 | 算答题 | 论述/简答 | 操作/应用 | 合计 |
|---|---|---|---|---|---|---|---|
| 数据结构（开卷） | 30 | 13 | 6 | 15 | 12 | — | 76 |
| Linux（闭卷） | 50 | 20 | — | — | 6 | 20 | 96 |

PPT 33 道讲解题已全部转成题目；讲义 15 道真题 + 9 道课后题已覆盖；复习资料速记表全部转成题目。

## 三、两种继续方式

### A. 继续出题（追加题目）

在 `bank/addons/` 新建 `你的名字.js`：

```js
window.EXAM_BANK_ADDONS = window.EXAM_BANK_ADDONS || [];
window.EXAM_BANK_ADDONS.push({
  id: "ADD-001",
  subject: "ds",              // 或 "linux"
  type: "single",             // single/judge/blank/calc/essay/op
  point: "时间复杂度",
  source: "习题讲解.pptx 第X页",
  freq: 3,                    // 3=必考
  difficulty: 2,
  stem: "题干，代码用 ``` 包裹",
  options: ["A. ...","B. ...","C. ...","D. ..."], // 仅 single
  answer: "A",
  analysis: "解析 / 推导 / 评分点",
  quick: "一句速记 / 开卷定位"
});
```

再把 `"你的名字.js"` 加进 `bank/addons/manifest.js` 的 `window.EXAM_ADDON_FILES` 数组。跑 `python tools/validate_bank.py` 校验。

**出题铁律：**
- 答案必须能在 `docs/sources/` 里找到依据，`source` 标到具体页/节，不编超纲题。
- 数据结构开卷：`analysis` 给能直接默写的完整推导/算法模板，`quick` 给「开卷翻 PPT 第 X 页」定位。
- Linux 闭卷：命令要带**完整参数与绝对路径**，脚本要写全框架，`analysis` 列出**评分点**（如"只启动未设自启扣1分""缺 sudo 每步扣0.5"）。

### B. 给分析 / 押题 / 答题策略

不要改题目数据，直接产出结论：
- 把分析写成 Markdown 放到 `docs/` 下（如 `docs/押题分析.md`），并在回复里点明文件名与核心结论。
- 若用户要把分析展示在网站里，在 `index.html` 的「作战地图」面板追加一个区块，或在 `bank/questions.js` 的 `meta.exam.*.strategy` 里补充。
- 分析要落到「哪些题必背、哪些步骤给分、开卷翻哪页、Linux 哪些命令写错扣分」，拒绝空泛。

## 四、直接可用的接手提示词（复制给用户下一段对话）

> 继续完善 `F:/WorkBuddy_Project/2026-12-28-21-37-16/exam-prep` 这个期末复习项目。先读 `docs/AI_HANDOFF.md` 和 `bank/schema.md`，再按需读 `docs/sources/` 里的原始资料。任务：【填「根据 XX 资料再出 N 道高频题」或「分析押题 / 给出最省精力的得分方案」】。出题就往 `bank/addons/` 新建 JS 并更新 `manifest.js`，最后跑 `python tools/validate_bank.py` 校验；做分析就把结论写成 `docs/` 下的 md 并给我核心结论。

## 五、网站功能（已实现，无需后端）

双击 `index.html` 即可运行，进度存浏览器 localStorage：
- 作战地图（题型分值 + 得分策略 + 进度）
- 刷题（按科目/题型/频率/考点/关键词筛选、乱序、只练未掌握、键盘 1-4 选答案、←→ 切题）
- 错题本（自动收集、专攻重刷、答对自动移出、导出 JSON）
- 模拟考（按真实题型分值抽题、120 分钟计时、客观题自动判分、主观题自评、逐题解析）
- 速记卡（按考点汇总速记口径与开卷定位）
- 题库管理（统计、临时导入 JSON、AI 扩展说明）
