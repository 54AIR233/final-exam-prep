# AI 交接说明：继续完善出题 / 给应试分析

**给下一位 AI：** 这个项目是李超（成都文理学院 25 级计科）的期末冲刺复习网站。目标只有一个：**最少时间、最简单、最省精力，笔试拿最高分**。用户 Linux 有部分基础，数据结构是 C 语言且开卷，两科都是笔试。

## 0. 换电脑 / 换 AI 接手 SOP（资料不丢）

完整项目已打包为 `期末冲刺项目_完整包.zip`（与 `exam-prep/` 同级），含代码 + 185 题题库 + 策略文档 + **全部 14 份原始资料**（`docs/sources/`：5 份复习资料、教材官方样章、8 章电子课件）。换电脑时把这个 zip 或整个 `exam-prep/` 文件夹拷过去即可，资料一件不缺。

接手第一步（按顺序读）：
1. 本文件 `docs/AI_HANDOFF.md`
2. `bank/schema.md`（题库字段规范）
3. `docs/抄书押题策略.md`、`docs/教材划重点_梁海英李倩第三版.md`（已定型的得分策略）
4. 需要核对题目时读 `docs/sources/` 里的原始资料

**部署状态（2026-12-29 更新）**：
- 在线刷题站已发布：`https://final-exam-prep-76809.app.workbuddy.host/?sharecode=MDEURMQD7V`（纯净站点，不含版权资料）。
- GitHub 仓库：`https://github.com/54AIR233/final-exam-prep`。**本项目在独立分支 `workbuddy/full-exam-prep`**（32 文件，含全部 14 份原始资料），已推送完成。
- **重要：`main` 分支是另一个 AI（GPT）做的不同版本，不是本项目，不要动它、不要合并。** 要继续完善本套题目/策略/教材课件，请基于 `workbuddy/full-exam-prep` 分支操作：
  ```bash
  git clone https://github.com/54AIR233/final-exam-prep.git
  cd final-exam-prep
  git checkout workbuddy/full-exam-prep
  ```
- GitHub Pages 若要部署本分支，去 Settings → Pages → Source 选 `workbuddy/full-exam-prep`。注意该分支含版权资料，且仓库为 Public，如介意资料公开请先把资料移到私有仓库或改私有。
- 版权资料由 `.gitignore` 默认排除，但本分支已用 `git add -f docs/sources` 强制纳入，确保换电脑资料不丢。

## 一、先读这些（按顺序）

1. `bank/schema.md` — 题库字段规范、题型与答案格式、出题原则。**必读。**
2. `bank/questions.js` — `meta.exam` 里有两科真实试卷结构与得分策略。
3. `docs/sources/` — 原始资料副本，出题/核对的唯一依据（含官方样章 PDF `教材官方样章_104294-01.pdf`，即梁海英·李倩·刘大为《数据结构(C语言版)(第三版)(微课版)》清华社 2024.10 的完整目录 + 第2章全文及习题）：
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

## 四·五、开卷抄书策略（已产出）

- `docs/抄书押题策略.md`：严谨分析——不押题，靠「封闭考点 100% 覆盖 + 答案模板化」，用试卷结构、考点清单与字符统计量化抄写 ROI。
- `bank/copy-plan.js`：结构化抄书清单（程序分析 6 段 / 算答题 5 类模板 / 论述 11 模块得分点，共 22 项），网站「抄书押题」页可勾选、可打印，约 3000 字覆盖 70 分主观题骨架。
- 其他 AI 若继续完善抄书策略，改 `bank/copy-plan.js` 追加条目即可（不碰网页代码）。
- `docs/教材划重点_梁海英李倩第三版.md` + `bank/textbook-map.js`：教材 8 章→考点页码精确映射、逐章必看/可跳清单、合法获取课件习题答案方式。网站「教材划重点」页可勾选折角、打印，`#textbook` 直达。教材无合法公开全书电子版，只有官方样章（目录+第2章），不要找盗版。

## 五、网站功能（已实现，无需后端）

双击 `index.html` 即可运行，进度存浏览器 localStorage：
- 作战地图（题型分值 + 得分策略 + 进度）
- 刷题（按科目/题型/频率/考点/关键词筛选、乱序、只练未掌握、键盘 1-4 选答案、←→ 切题）
- 错题本（自动收集、专攻重刷、答对自动移出、导出 JSON）
- 模拟考（按真实题型分值抽题、120 分钟计时、客观题自动判分、主观题自评、逐题解析）
- 速记卡（按考点汇总速记口径与开卷定位）
- 抄书押题（22 项可勾选抄写清单、打印抄写卡、别抄清单、考场执行顺序；URL `#copyplan` 直达）
- 教材划重点（8 章必看/可跳页码索引、考点→教材页码映射、勾选折角、打印；URL `#textbook` 直达）
- 题库管理（统计、临时导入 JSON、AI 扩展说明）
