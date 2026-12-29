# 期末冲刺 · 答题与解析

数据结构（C语言，开卷）+ Linux 操作系统与服务器运维（闭卷）的交互式刷题网站。纯静态，双击 `index.html` 即可运行，也可一键部署到 GitHub Pages。

## 功能

- **作战地图**：两科题型分值、得分策略、本机进度
- **刷题**：按科目 / 题型 / 频率 / 考点 / 关键词筛选，乱序、只练未掌握、键盘 1-4 选答案、←→ 切题
- **错题本**：自动收集、专攻重刷、答对自动移出、导出 JSON
- **模拟考**：按真实题型分值抽题、120 分钟计时、客观题自动判分、主观题自评、逐题解析
- **速记卡**：按考点汇总口诀与开卷定位
- **抄书押题**：22 项可勾选抄写清单、打印抄写卡、别抄清单、考场执行顺序（`#copyplan`）
- **教材划重点**：教材 8 章必看/可跳页码索引 + 课件定位、勾选折角、打印（`#textbook`）
- **题库 / AI 扩展**：统计、临时导入 JSON、学习进度导出/导入、AI 接手说明

题库共 **185 题**（数据结构 89 + Linux 96），全部来自复习资料，每题带解析、来源定位、速记口径。

## 本地运行

直接双击 `index.html`。无需服务器、无需安装依赖、无需构建。进度保存在浏览器 localStorage。

## 换电脑 / 换 AI 接手（资料不丢）

项目同级目录的 `期末冲刺项目_完整包.zip` 含代码 + 185 题 + 策略文档 + **全部 14 份原始资料**（`docs/sources/`：5 份复习资料、教材样章、8 章电子课件）。拷走这个 zip 或整个 `exam-prep/` 文件夹，资料一件不缺。新电脑上的 AI 先读 `docs/AI_HANDOFF.md` 即可接手。

## 当前已部署

- **在线刷题站**：https://final-exam-prep-76809.app.workbuddy.host/?sharecode=MDEURMQD7V （纯网站，不含版权资料）
- **GitHub**：https://github.com/54AIR233/final-exam-prep 的 **`workbuddy/full-exam-prep` 分支**（含全部 14 份资料；`main` 是另一套版本，勿动）。换电脑后：
  ```bash
  git clone https://github.com/54AIR233/final-exam-prep.git
  cd final-exam-prep && git checkout workbuddy/full-exam-prep
  ```
  要把本分支发布为 Pages：Settings → Pages → Source 选 `workbuddy/full-exam-prep`（注意含版权资料，仓库为 Public）。

## 云改 + 云部署（GitHub Pages）

本项目是纯静态站点，最适合 GitHub Pages：改完题库 push 即自动上线。

### 一键推送（含全部资料，最省事）

1. 在 GitHub 网页**新建一个空仓库**（不要勾选 Initialize with README），建议私有以免版权资料公开。
2. 双击 `deploy-to-github.bat`，输入仓库地址，回车。
3. 脚本自动把**含 `docs/sources/` 全部资料**的完整项目推到 `main`，`.github/workflows/deploy.yml` 在 push 后自动部署 Pages。
4. 首次推送需 GitHub 账号 + Personal Access Token（`https://github.com/settings/tokens` 生成，勾选 `repo` 权限；密码框填 token 而非登录密码）。

### 首次部署（选一条路）

**方式 A：GitHub 网页端（零命令行）**
1. 新建仓库（建议 Public，或 Private + GitHub Pro 才能开 Pages），名字如 `final-exam-prep`。
2. 把本目录**除 `docs/sources/` 外**的所有文件上传（网页端拖拽上传，或 `git` 推送）。
3. 仓库 Settings → Pages → Build and deployment → Source 选 `main` / `root` → Save。
4. 1~2 分钟后访问 `https://<用户名>.github.io/<仓库名>/`。

**方式 B：命令行推送**
```bash
cd exam-prep
git init
git add .                 # .gitignore 已自动排除 docs/sources/
git commit -m "init exam-prep"
git branch -M main
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main
```
再在仓库 Settings → Pages 开启即可。也可直接用 GitHub Actions（`.github/workflows/deploy.yml` 已配好，push 后自动部署）。

### 迁移学习进度

localStorage 按域名隔离：本地 `file://` 的刷题记录、错题、抄书勾选、教材折角不会自动带到 `github.io`。在旧站点「题库 / AI 扩展 → 导出进度」，到新站点「导入进度」即可无缝恢复。

### 「云改」怎么用

- **改题库**：在 GitHub 网页直接编辑 `bank/ds.js` / `bank/linux.js`，或让其他 AI 在 `bank/addons/` 新建 JS 并把文件名加进 `bank/addons/manifest.js`；提交后 Pages 自动更新。
- **改抄书清单 / 教材索引**：编辑 `bank/copy-plan.js` / `bank/textbook-map.js`。
- **本地先校验再推送**：`python tools/validate_bank.py`（用 Node 真实加载题库，检查 ID 唯一、字段齐全、答案合法）。
- **在线 IDE 改**：用 GitHub Codespaces 或 gitpod，打开即改即推，全在云端完成。

## 重要：版权提醒

`docs/sources/` 含复习资料、教材样章和 8 章电子课件，均为版权材料，**已通过 `.gitignore` 排除，不会上传公开仓库**。网站运行完全不依赖这些文件（题库和索引已内联为 JS）。如确需在云端保存原始资料，请用**私有仓库**，且不要开公开 Pages。

## 让其他 AI 继续完善

完整交接见 `docs/AI_HANDOFF.md`，题库字段规范见 `bank/schema.md`。核心：新增题目放 `bank/addons/*.js` 并更新 `manifest.js`，跑 `python tools/validate_bank.py` 校验，不碰主代码。

## 目录结构

```
index.html                 主页面
styles.css / app.js        样式与交互
bank/
  questions.js             考试元信息与题库聚合
  ds.js / linux.js         两科题库
  copy-plan.js             抄书押题清单
  textbook-map.js          教材/课件索引
  addons/manifest.js       扩展题库加载清单
  schema.md                题库字段规范
tools/validate_bank.py     题库校验
docs/
  AI_HANDOFF.md            AI 交接说明
  抄书押题策略.md           开卷抄书论证
  教材划重点_梁海英李倩第三版.md  教材页码映射
  sources/                 原始资料（本地专用，不上传）
```
