# 期末冲刺 · 答题与解析（合并完整版）

数据结构（C语言，开卷）+ Linux 操作系统与服务器运维（闭卷）+ Java 程序设计（闭卷）的交互式刷题网站。纯静态，双击 `index.html` 即可运行，也可部署到 GitHub Pages。

本版本 = **三科全功能 + 抄书押题/教材划重点/勾画教材/进度迁移/课件资料**，题库 **372 题**（数据结构 133 + Linux 126 + Java 113，含扩展题库），全部来自复习资料，每题带解析、来源定位、速记口径。

## 功能一览

| 视图 | 说明 |
|---|---|
| 作战地图 | 三科题型分值、得分策略、学习进度 |
| 刷题 | 科目/范围/题型/频率/考点/关键词筛选、基础练习、专注模式、乱序、只练未掌握、键盘 1-4 选答案 |
| 错题本 | 自动收集、专攻重刷、答对移出、导出 JSON |
| 模拟考 | 真实题型分值抽题、120 分钟计时、客观题自动判分、主观题自评、逐题解析 |
| 速记卡 | 按考点汇总口诀与开卷定位 |
| 评测分析 | 按考点诊断薄弱项、抽取强化题 |
| 命令行实验室 | 内置 Linux 命令练习 + WebVM 真实环境入口 |
| **抄书押题** | 22 项可勾选抄写清单、打印抄写卡、别抄清单、考场执行顺序（`#copyplan`） |
| **教材划重点** | 教材 8 章必看/可跳页码 + 电子课件定位、勾选折角、打印（`#textbook`） |
| **勾画教材** | 41 条逐考点「教材页 + 课件页 + 要画哪几句原文」清单，可勾选、打印（`#highlight`） |
| 题库 / AI 扩展 | 统计、临时导入 JSON、学习进度导出/导入、AI 接手说明 |

## 本地运行

双击 `index.html`。无需服务器、依赖或构建。进度存浏览器 localStorage。

## 界面与体验

- **深浅主题一键切换**：右上角月亮/太阳按钮，配色对比均达 WCAG 可读标准，选择持久化；首次按系统偏好。
- **手机端手势**：刷题/错题专攻页左右滑动切上一题/下一题；底部悬浮切题条；导航自动滚到当前项；安全区适配。
- **桌面端**：键盘 1-4 选答案、←→ 切题；卡片 hover 抬升、按钮按压反馈。
- 打印抄写卡/勾画清单时自动隐藏交互控件、切纯黑字白底。

## 换电脑 / 换 AI 接手（资料不丢）

完整项目含 `docs/sources/` 下 15 份原始资料（5 份复习资料 + 教材官方样章 + 8 章电子课件 + Java 期末复习提纲）。新电脑上的 AI 先读 `docs/AI_HANDOFF.md` 和 `bank/schema.md` 即可接手。

localStorage 按域名隔离：换设备/换域名前在「题库 / AI 扩展 → 导出进度」，新站点「导入进度」即可恢复。

## GitHub 与 Pages

- **独立仓库（本合并版专属）**：`https://github.com/54AIR233/final-exam-prep-full`
- **在线 Pages**：https://54AIR233.github.io/final-exam-prep-full/ （`Deploy to GitHub Pages` 工作流自动部署）
- 该仓库同样保留了一份合并版在 `workbuddy/full-exam-prep` 分支；原仓库 `54AIR233/final-exam-prep` 的 `main` 是另一个 AI 的版本，未改动、勿互相覆盖。
- 换电脑 clone 本合并版：
  ```bash
  git clone https://github.com/54AIR233/final-exam-prep-full.git
  ```
- 注意：本仓库含 14 份版权资料且为 Public，介意请改私有或移除 `docs/sources/`。

## 让其他 AI 继续完善

交接见 `docs/AI_HANDOFF.md`，字段规范见 `bank/schema.md`。新题放 `bank/addons/*.js` 并更新 `bank/addons/manifest.js`，跑 `python tools/validate_bank.py` 校验，不碰主代码。

## 目录结构

```
index.html / styles.css / app.js     主页面、样式、交互
assessment.js / assessment.css       评测分析
learning.js / c-lab.js               学习引导、C 语言实验
terminal-lab.js                      命令行实验室
bank/
  questions.js                       考试元信息与题库聚合
  ds.js / linux.js / java.js         三科主题库
  addons/*.js + manifest.js          扩展题库（74 题）
  copy-plan.js / textbook-map.js     抄书清单、教材课件索引
  schema.md                          题库字段规范
tools/validate_bank.py / convert_sources.py
docs/
  AI_HANDOFF.md / SOURCE_CONVERSION.md
  抄书押题策略.md / 教材划重点_梁海英李倩第三版.md / 教材勾画清单.md / Java复习策略.md
  converted/                         资料转换产物
  sources/                           原始资料（15 份）
.github/workflows/                   Pages 部署、题库校验、资料转换
```
