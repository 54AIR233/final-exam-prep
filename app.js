/* 期末冲刺 · 答题与解析 主逻辑（纯原生，无外部依赖，双击 index.html 即可运行） */
(function () {
  "use strict";

  const KEY = "exam-prep-state-v1";
  const TYPE_NAME = { single: "单选题", judge: "判断题", blank: "程序分析", calc: "算答题", essay: "论述/简答", op: "操作/应用", code: "C代码实战", term: "名词解释", read: "程序阅读", design: "综合设计" };
  const SUBJ_NAME = { ds: "数据结构", linux: "Linux 运维", java: "Java 程序设计" };
  const SUBJ_KEYS = ["ds", "linux", "java"];

  // ---------- 状态 ----------
  let STORE = loadStore();
  let ALL = [];
  let BY_ID = {};
  let practiceList = [];   // 当前刷题列表（id 数组）
  let practiceIdx = 0;
  let wrongList = [];
  let wrongIdx = 0;
  let wrongMode = false;   // 错题本是否进入专攻模式
  let wrongSnapshot = [];  // 专攻开始时的题目快照，答对后仍留在本页看解析
  let exam = null;         // 模拟考状态
  let cheatSubject = "all";
  const foundationIds = new Set();

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      return Object.assign({ answers: {}, wrong: [], mastered: [], starred: [], exams: [], cpChecked: [], tbChecked: [], hlChecked: [] }, s);
    } catch (e) {
      return { answers: {}, wrong: [], mastered: [], starred: [], exams: [], cpChecked: [], tbChecked: [], hlChecked: [] };
    }
  }
  function saveStore() {
    try { localStorage.setItem(KEY, JSON.stringify(STORE)); } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  // 轻量渲染：```代码块```、**加粗**、\n 换行
  function fmt(s) {
    if (s == null) return "";
    const parts = String(s).split(/```/);
    return parts.map((p, i) => {
      if (i % 2 === 1) return "<pre><code>" + esc(p.replace(/^\n/, "").replace(/\n$/, "")) + "</code></pre>";
      return esc(p).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
    }).join("");
  }
  function $(id) { return document.getElementById(id); }

  // ---------- 题库加载 ----------
  function loadBank() {
    const base = (window.EXAM_BANK && window.EXAM_BANK.questions) ? window.EXAM_BANK.questions.slice() : [];
    const addons = window.EXAM_BANK_ADDONS || [];
    addons.filter(q => q.subject === "ds" && q.id.startsWith("ADD-DS-")).forEach(q => foundationIds.add(q.id));
    ALL = base.concat(addons);
    BY_ID = {};
    ALL.forEach(q => { BY_ID[q.id] = q; });
  }

  // ---------- 导航 ----------
  function switchView(v) {
    document.querySelectorAll(".view").forEach(el => el.classList.remove("active"));
    const el = $("view-" + v);
    if (el) el.classList.add("active");
    document.querySelectorAll("#nav button").forEach(b => {
      b.classList.toggle("active", b.dataset.view === v);
      if (b.dataset.view === v) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    document.body.classList.toggle("focus-active", v === "practice" && $("fFocus").checked);
    if (v === "home") renderHome();
    if (v === "practice") { refreshPracticeList(); renderPractice(); }
    if (v === "wrong") renderWrong();
    if (v === "exam") renderExamSetup();
    if (v === "cheat") renderCheat();
    if (v === "manage") renderManage();
    if (v === "copyplan") renderCopyPlan();
    if (v === "textbook") renderTextbook();
    if (v === "highlight") renderHighlight();
    if (v === "terminal" && window.TerminalLab) window.TerminalLab.ensure();
    updateBadges();
    scrollActiveNavIntoView();
    document.dispatchEvent(new Event("exam-prep:viewchanged"));
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function updateBadges() {
    // 错题本只统计题库中仍存在的题
    STORE.wrong = STORE.wrong.filter(id => BY_ID[id]);
    $("wrongBadge").textContent = STORE.wrong.length;
    const done = Object.keys(STORE.answers).filter(id => BY_ID[id] && hasAnswer(id)).length;
    $("topStat").textContent = `已练 ${done} / ${ALL.length} 题 · 掌握 ${STORE.mastered.length} · 错题 ${STORE.wrong.length}`;
    renderStudyProgress();
  }

  function hasAnswer(id) {
    return typeof STORE.answers[id]?.correct === "boolean";
  }

  function renderStudyProgress() {
    const box = $("studyProgress");
    if (!box || !ALL.length) return;
    const answered = ALL.filter(q => hasAnswer(q.id)).length;
    const mastered = ALL.filter(q => STORE.mastered.includes(q.id)).length;
    const percent = Math.round(answered / ALL.length * 100);
    box.innerHTML = `<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-label="总题库学习进度"><span class="progress-fill" style="width:${percent}%"></span></div><span>总进度 ${percent}% · 已练 ${answered}/${ALL.length} · 掌握 ${mastered}</span>`;
  }

  function updatePracticeProgress() {
    const fill = $("practiceProgressFill");
    const label = $("practiceProgressLabel");
    if (!fill || !label) return;
    const total = practiceList.length;
    const completed = practiceList.filter(hasAnswer).length;
    const percent = total ? Math.round(completed / total * 100) : 0;
    fill.style.width = percent + "%";
    fill.parentElement.setAttribute("role", "progressbar");
    fill.parentElement.setAttribute("aria-label", "当前练习完成进度");
    fill.parentElement.setAttribute("aria-valuemin", "0");
    fill.parentElement.setAttribute("aria-valuemax", "100");
    fill.parentElement.setAttribute("aria-valuenow", String(percent));
    label.textContent = `本组已完成 ${completed} / ${total} · ${percent}%`;
  }

  // ---------- 作战地图 ----------
  function renderHome() {
    $("totalCount").textContent = ALL.length;
    const meta = window.EXAM_BANK.meta.exam;
    $("examCards").innerHTML = SUBJ_KEYS.map(k => {
      const e = meta[k];
      const rows = e.sections.map(s => `<tr><td>${esc(s.name)}</td><td>${s.count}</td><td>${s.score}分</td></tr>`).join("");
      const tag = e.openBook ? '<span class="tag-open">开卷</span>' : '<span class="tag-close">闭卷 · ' + esc(e.duration || "") + '</span>';
      return `<div class="exam-card">
        <h3>${esc(e.name)}<span class="${e.openBook ? "tag-open" : "tag-close"}">${e.openBook ? "开卷" : "闭卷 · " + esc(e.duration || "")}</span></h3>
        <table class="sec-table"><thead><tr><th>大题</th><th>题量</th><th>分值</th></tr></thead><tbody>${rows}</tbody></table>
        <div class="strategy-note">${fmt(e.strategy)}</div>
      </div>`;
    }).join("");

    $("strategySteps").innerHTML = [
      "<b>数据结构刚起步</b>，先做基础练习的前 10 道，熟悉线性表、栈、队列和树。答错后看解析，再回错题本重做。",
      "<b>开始练主观题</b>时，把小题的计算步骤和代码空先写在纸上，再对照解析。用资料页码找到同类例题，记住从哪一步开始。",
      "<b>Linux 闭卷 = 写全命令</b>：70 分主观题看「写得出」，背熟文件五步、权限三命令、磁盘五步、网络四步、服务三步、crontab 一行、脚本骨架。",
      "<b>Java 闭卷 = 背定义 + 推程序</b>：名词解释 25 分背「定义+要点」，程序阅读 25 分逐行推输出，综合设计 30 分背熟 14 道编程题骨架；客观题重点背访问修饰符表、异常对照表、Integer 缓存 -128~127。",
      "<b>按真实分值模拟考</b>：用「模拟考」限时练一遍，客观题自动判分、主观题对照答案自评，暴露薄弱考点。",
      "<b>考前 10 分钟扫速记卡</b>：只看「速记卡」里的口诀和开卷定位，不再刷新题。"
    ].map(x => "<li>" + x + "</li>").join("");

    const answered = Object.keys(STORE.answers).filter(id => BY_ID[id] && hasAnswer(id)).length;
    const correct = Object.keys(STORE.answers).filter(id => BY_ID[id] && STORE.answers[id].correct).length;
    const rate = answered ? Math.round(correct / answered * 100) : 0;
    $("progressSummary").innerHTML = `
      <div class="pstat"><div class="n">${answered}</div><div class="l">已练题数</div></div>
      <div class="pstat"><div class="n">${rate}%</div><div class="l">正确 / 自评通过率</div></div>
      <div class="pstat"><div class="n">${STORE.mastered.length}</div><div class="l">已标记掌握</div></div>
      <div class="pstat"><div class="n">${STORE.wrong.length}</div><div class="l">待攻错题</div></div>`;
  }

  // ---------- 通用筛选 ----------
  function fillSelectOptions() {
    const typeSel = $("fType");
    const curT = typeSel.value;
    typeSel.innerHTML = '<option value="all">全部题型</option>' + Object.keys(TYPE_NAME).map(t => `<option value="${t}">${TYPE_NAME[t]}</option>`).join("");
    typeSel.value = curT;
    const pointSel = $("fPoint");
    const curP = pointSel.value;
    const subject = $("fSubject").querySelector(".active").dataset.v;
    const foundationOnly = $("fSet").value === "foundation";
    const points = Array.from(new Set(ALL.filter(q =>
      (subject === "all" || q.subject === subject) && (!foundationOnly || foundationIds.has(q.id))
    ).map(q => q.point))).sort();
    pointSel.innerHTML = '<option value="all">全部考点</option>' + points.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join("");
    pointSel.value = points.includes(curP) ? curP : "all";
  }

  function getFiltered() {
    const subj = $("fSubject").querySelector(".active").dataset.v;
    const foundationOnly = $("fSet").value === "foundation";
    const type = $("fType").value;
    const freq = $("fFreq").value;
    const point = $("fPoint").value;
    const kw = $("fSearch").value.trim().toLowerCase();
    const onlyUn = $("fOnlyUnmastered").checked;
    const shuffle = $("fShuffle").checked;
    let list = ALL.filter(q => {
      if (foundationOnly && !foundationIds.has(q.id)) return false;
      if (subj !== "all" && q.subject !== subj) return false;
      if (type !== "all" && q.type !== type) return false;
      if (freq === "3" && q.freq < 3) return false;
      if (freq === "2" && q.freq < 2) return false;
      if (point !== "all" && q.point !== point) return false;
      if (onlyUn && STORE.mastered.includes(q.id)) return false;
      if (kw) {
        const hay = (q.stem + " " + q.answer + " " + q.analysis + " " + (q.quick || "") + " " + q.point).toLowerCase();
        if (hay.indexOf(kw) === -1) return false;
      }
      return true;
    });
    if (shuffle) list = shuffleArr(list);
    return list.map(q => q.id);
  }
  function shuffleArr(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  }
  function refreshPracticeList() {
    fillSelectOptions();
    practiceList = getFiltered();
    if (practiceIdx >= practiceList.length) practiceIdx = 0;
  }

  // ---------- 题目渲染（刷题 / 错题 / 模拟考共用） ----------
  function chipHtml(q) {
    const stars = "★".repeat(q.freq || 1);
    return `<div class="qmeta">
      <span class="chip subj-${q.subject}">${SUBJ_NAME[q.subject]}</span>
      <span class="chip">${TYPE_NAME[q.type]}</span>
      <span class="chip point">${esc(q.point)}</span>
      <span class="chip freq3">${stars}</span>
      <span class="chip">来源：${esc(q.source)}</span>
      <span class="qid">${esc(q.id)}</span>
    </div>`;
  }

  function renderQuestion(q, opt) {
    // opt: { mode, idx, total, saved, onAnswer, onNav, onToggleStar, onToggleMaster, showFooter }
    const saved = opt.saved || {};
    const revealed = !!saved.revealed;
    let body = "";

    if (q.type === "single") {
      const chosen = saved.choice;
      body = '<div class="options">' + q.options.map((o, i) => {
        const letter = "ABCD"[i];
        let cls = "opt";
        if (chosen != null) {
          if (letter === q.answer) cls += " correct";
          else if (letter === chosen) cls += " wrong";
        }
        return `<button class="${cls}" data-choice="${letter}" ${chosen != null ? "disabled" : ""}>${esc(o)}</button>`;
      }).join("") + "</div>";
    } else if (q.type === "judge") {
      const chosen = saved.choice;
      body = '<div class="judge-btns">' + ["对", "错"].map(v => {
        let cls = "btn";
        if (chosen != null) {
          if (v === q.answer) cls += " green";
          else if (v === chosen) cls += " red";
        }
        return `<button class="${cls}" data-choice="${v}" ${chosen != null ? "disabled" : ""}>${v}</button>`;
      }).join("") + "</div>";
    } else if (q.type === "code") {
      const code = saved.code || q.codeTask.starter || "";
      const result = saved.codeResult || "";
      body = `<div class="c-practice"><div class="c-practice-head"><b>⌨ C 代码练习区</b><span>编辑代码后点击运行检查</span></div>
        <p>${fmt(q.codeTask.instruction)}</p><textarea class="c-editor" data-c-editor spellcheck="false" autocapitalize="off">${esc(code)}</textarea>
        <div class="c-actions"><button class="btn primary" data-c-run>运行检查</button><button class="btn ghost" data-c-reset>恢复初始代码</button></div>
        <div class="c-actions"><a class="btn small" href="https://geekychris.github.io/lab/playground/c-basics/" target="_blank" rel="noopener noreferrer">打开浏览器 C 编译器 ↗</a><span class="c-disclaimer">把代码复制到编译器，可真实编译运行；首次加载工具链可能需要下载。</span></div>
        <div class="c-result" data-c-result aria-live="polite">${result ? fmt(result) : "等待运行。可先读题目，再补全代码。"}</div>
        <p class="c-disclaimer">这是教学用的受限代码结构检查器，不是完整 C 编译器；不会执行你输入的任意 C 程序。</p></div>`;
    } else {
      const draft = saved.draft || "";
      const isLinuxOp = q.subject === "linux" && q.type === "op";
      body = `<div class="draft-board">
        <div class="draft-head"><b>${isLinuxOp ? "命令与配置草稿板" : "解题草稿板"}</b><span>自动保存到本机 · 不计入正式答案</span></div>
        <textarea class="draft-editor" data-draft placeholder="${isLinuxOp ? "先按步骤写命令、配置文件内容和验证方法……" : "在这里列步骤、画逻辑、写伪代码或计算过程……"}">${esc(draft)}</textarea>
        <div class="draft-foot"><span data-draft-status>草稿已自动保存</span><button class="btn small ghost" data-draft-clear>清空草稿</button></div>
      </div>`;
      if (isLinuxOp) body += `<div class="linux-lab-inline">
        <div class="inline-terminal">
        <div class="draft-head"><b>题目内命令行（基础模拟）</b><span data-linux-prompt>student@study-lab:/home/student$</span></div>
        <div class="inline-terminal-output" data-linux-output aria-live="polite">输入命令后回车。此终端与下方真实 Linux 环境分开。</div>
        <form class="inline-terminal-form" data-linux-command-form><input data-linux-command autocomplete="off" spellcheck="false" placeholder="例如：ls -lah /var/log"><button class="btn small primary">执行</button></form>
        <p class="c-disclaimer">此处复用站内虚拟文件系统，适合练命令顺序；它不是 Bash，未实现的参数和系统行为可能与发行版不同。需要严谨验证请使用真实 Linux 环境。</p>
      </div>
      <div class="draft-head"><b>真实 Linux 环境</b><span>独立浏览器标签页</span></div>
        <p>本题可以在真实 Linux 用户态环境中操作。打开后按题目要求执行命令，再回到本页整理最终答案。该环境与本题评分暂不自动联动。</p>
        <a class="btn small primary" href="https://webvm.io/" target="_blank" rel="noopener noreferrer">打开 WebVM Linux 实验环境 ↗</a>
        <p class="c-disclaimer">WebVM 在浏览器内运行隔离的 Linux 环境；首次加载可能较慢。不要在其中输入个人密码或处理真实敏感数据。</p>
      </div>`;
      body += `<div class="subj-actions">
        <button class="btn primary" data-reveal="1">${revealed ? "已显示答案" : "显示答案与解析"}</button>
        <span class="muted" style="align-self:center">先独立写出步骤，再对照答案自评</span>
      </div>`;
      if (revealed) {
        body += `<div class="subj-actions">
          <button class="btn green" data-grade="1">✓ 我答对了</button>
          <button class="btn red" data-grade="0">✗ 没答对</button>
        </div>`;
      }
    }

    if (saved.verdict != null) {
      body = `<div class="verdict ${saved.verdict ? "ok" : "no"}">${saved.verdict ? "✓ 正确 / 已掌握" : "✗ 错误 / 已加入错题本"}</div>` + body;
    }
    if (revealed || (saved.choice != null)) {
      body += `<div class="answer-box"><div class="lbl">标准答案</div><div class="answer-content">${fmt(q.answer)}</div></div>`;
      body += `<div class="answer-box analysis-box"><div class="lbl">解析 / 答题要点</div><div class="answer-content">${fmt(q.analysis)}</div></div>`;
      if (q.quick) body += `<div class="answer-box quick-box"><div class="lbl">速记 / 开卷定位</div><div class="answer-content">${fmt(q.quick)}</div></div>`;
      if (window.StudyExtras) body += window.StudyExtras.render(q, true);
    }

    const starred = STORE.starred.includes(q.id);
    const mastered = STORE.mastered.includes(q.id);
    let footer = "";
    if (opt.showFooter !== false) {
      footer = `<div class="qfooter">
        <button class="mark-btn ${starred ? "on" : ""}" data-act="star">${starred ? "★ 已收藏" : "☆ 收藏"}</button>
        <button class="mark-btn master ${mastered ? "on" : ""}" data-act="master">${mastered ? "✓ 已掌握" : "标记掌握"}</button>
        <button class="mark-btn" data-act="prev" ${opt.idx <= 0 ? "disabled" : ""}>← 上一题</button>
        <button class="mark-btn" data-act="next" ${opt.idx >= opt.total - 1 ? "disabled" : ""}>下一题 →</button>
        <span class="pos">${opt.idx + 1} / ${opt.total}</span>
      </div>`;
    }

    const cardClass = opt.mode === "practice" && $("fFocus").checked ? "qcard focus-mode" : "qcard";
    return `<div class="${cardClass}" data-qid="${esc(q.id)}">${chipHtml(q)}<div class="qstem">${fmt(q.stem)}</div>${body}${footer}</div>`;
  }

  function handleAnswer(q, correct, choice, area) {
    const prev = STORE.answers[q.id] || {};
    STORE.answers[q.id] = Object.assign({}, prev, { correct: !!correct, choice: choice, revealed: true, verdict: !!correct, ts: Date.now() });
    if (correct) {
      STORE.wrong = STORE.wrong.filter(id => id !== q.id);
      STORE.answers[q.id].okCount = (prev.okCount || 0) + 1;
    } else {
      if (!STORE.wrong.includes(q.id)) STORE.wrong.push(q.id);
      STORE.answers[q.id].okCount = 0;
    }
    saveStore();
    updateBadges();
  }

  function bindCardEvents(area, q, handlers) {
    if (window.StudyExtras) window.StudyExtras.bind(area);
    area.querySelectorAll("[data-choice]").forEach(b => b.addEventListener("click", () => {
      const letter = b.dataset.choice;
      const correct = letter === q.answer;
      if (handlers.onAnswer) handlers.onAnswer(correct, letter);
    }));
    const cRun = area.querySelector("[data-c-run]");
    if (cRun) cRun.addEventListener("click", () => {
      const editor = area.querySelector("[data-c-editor]");
      const resultBox = area.querySelector("[data-c-result]");
      const code = editor.value;
      const result = window.CPractice.check(q.codeTask, code);
      STORE.answers[q.id] = Object.assign({}, STORE.answers[q.id], { code, codeResult: result.message });
      if (result.ok) { handleAnswer(q, true, "代码通过", area); saveStore(); handlers.rerender(); return; }
      else { resultBox.innerHTML = '<b class="c-fail">还没通过</b><br>' + fmt(result.message); }
      saveStore();
    });
    const cReset = area.querySelector("[data-c-reset]");
    if (cReset) cReset.addEventListener("click", () => { area.querySelector("[data-c-editor]").value = q.codeTask.starter || ""; area.querySelector("[data-c-result]").textContent = "已恢复初始代码，继续补全后运行。"; });
    const linuxForm = area.querySelector("[data-linux-command-form]");
    if (linuxForm) linuxForm.addEventListener("submit", e => {
      e.preventDefault();
      const input = linuxForm.querySelector("[data-linux-command]");
      const output = area.querySelector("[data-linux-output]");
      const prompt = area.querySelector("[data-linux-prompt]");
      const command = input.value.trim();
      if (!command) return;
      const result = window.TerminalLab ? window.TerminalLab.runCommand(command) : "模拟终端尚未加载";
      const row = document.createElement("div");
      row.className = "inline-terminal-row";
      const cmd = document.createElement("b");
      cmd.textContent = (window.TerminalLab ? window.TerminalLab.getPrompt() : "$") + " " + command;
      const res = document.createElement("pre");
      res.textContent = result || "";
      row.appendChild(cmd); row.appendChild(res); output.appendChild(row);
      input.value = "";
      if (prompt && window.TerminalLab) prompt.textContent = window.TerminalLab.getPrompt();
      output.scrollTop = output.scrollHeight;
    });
    const draftEditor = area.querySelector("[data-draft]");

    if (draftEditor) {
      draftEditor.addEventListener("input", () => {
        STORE.answers[q.id] = Object.assign({}, STORE.answers[q.id], { draft: draftEditor.value });
        const status = area.querySelector("[data-draft-status]");
        if (status) status.textContent = "已保存 · " + new Date().toLocaleTimeString();
        saveStore();
      });
    }
    const draftClear = area.querySelector("[data-draft-clear]");
    if (draftClear) draftClear.addEventListener("click", () => {
      if (!confirm("确定清空这道题的草稿？")) return;
      STORE.answers[q.id] = Object.assign({}, STORE.answers[q.id], { draft: "" });
      saveStore();
      const editor = area.querySelector("[data-draft]");
      if (editor) editor.value = "";
    });
    const rev = area.querySelector("[data-reveal]");
    if (rev) rev.addEventListener("click", () => {
      STORE.answers[q.id] = Object.assign({}, STORE.answers[q.id], { revealed: true });
      saveStore();
      handlers.rerender();
    });
    area.querySelectorAll("[data-grade]").forEach(b => b.addEventListener("click", () => {
      const ok = b.dataset.grade === "1";
      if (handlers.onAnswer) handlers.onAnswer(ok, "自评");
    }));
    area.querySelectorAll("[data-act]").forEach(b => b.addEventListener("click", () => {
      const act = b.dataset.act;
      if (act === "prev") { handlers.prev(); return; }
      if (act === "next") { handlers.next(); return; }
      if (act === "star") {
        if (STORE.starred.includes(q.id)) STORE.starred = STORE.starred.filter(x => x !== q.id);
        else STORE.starred.push(q.id);
      } else if (act === "master") {
        if (STORE.mastered.includes(q.id)) STORE.mastered = STORE.mastered.filter(x => x !== q.id);
        else STORE.mastered.push(q.id);
      }
      saveStore();
      updateBadges();
      handlers.rerender();
    }));
  }

  // ---------- 刷题视图 ----------
  function renderPractice() {
    const area = $("practiceArea");
    $("practiceCount").textContent = `共 ${practiceList.length} 题` + (practiceList.length ? ` · 当前第 ${practiceIdx + 1} 题` : "");
    updatePracticeProgress();
    if (!practiceList.length) {
      area.innerHTML = '<div class="empty">没有符合条件的题目，放宽筛选条件试试。</div>';
      return;
    }
    const q = BY_ID[practiceList[practiceIdx]];
    if (!q) { practiceIdx = 0; return renderPractice(); }
    area.innerHTML = renderQuestion(q, { mode: "practice", idx: practiceIdx, total: practiceList.length, saved: STORE.answers[q.id] || {} });
    bindCardEvents(area, q, {
      onAnswer: (ok, choice) => { handleAnswer(q, ok, choice, area); renderPractice(); },
      rerender: renderPractice,
      prev: () => stepPractice(-1),
      next: () => stepPractice(1)
    });
  }

  function stepPractice(step) {
    const target = practiceIdx + step;
    if (target < 0 || target >= practiceList.length) return;
    practiceIdx = target;
    renderPractice();
    $("practiceArea").querySelector(".qcard").scrollIntoView({ block: "start" });
  }

  // ---------- 错题本 ----------
  function renderWrong() {
    const area = $("wrongArea");
    wrongList = STORE.wrong.filter(id => BY_ID[id]);
    if (!wrongMode) {
      $("practiceWrongBtn").disabled = wrongList.length === 0;
      $("practiceWrongBtn").textContent = "专攻错题";
    }
    if (!wrongList.length && !wrongMode) {
      area.innerHTML = '<div class="empty">错题本为空。答错或主观题自评「没答对」的题会自动收进这里。</div>';
      return;
    }
    if (!wrongMode) {
      area.innerHTML = `<div class="panel">共 <b>${wrongList.length}</b> 道错题。点「专攻错题」逐题重刷，答对后自动移出错题本（本页仍能看完解析）；或直接浏览下面列表。</div><div class="cheat-list" style="margin-top:14px">` +
        wrongList.map(id => {
          const q = BY_ID[id];
          return `<div class="cheat-item"><div class="cp">${SUBJ_NAME[q.subject]} · ${TYPE_NAME[q.type]} · ${esc(q.point)} · <span class="dim">${esc(q.id)}</span></div>
            <div class="cq">${esc(q.stem.slice(0, 110))}${q.stem.length > 110 ? "…" : ""}</div>
            <div class="cquick">${esc(q.quick || q.answer.slice(0, 90))}</div></div>`;
        }).join("") + "</div>";
      return;
    }
    if (wrongIdx >= wrongSnapshot.length) {
      wrongMode = false;
      $("practiceWrongBtn").textContent = "专攻错题";
      renderWrong();
      return;
    }
    const q = BY_ID[wrongSnapshot[wrongIdx]];
    area.innerHTML = renderQuestion(q, { mode: "wrong", idx: wrongIdx, total: wrongSnapshot.length, saved: STORE.answers[q.id] || {} });
    bindCardEvents(area, q, {
      onAnswer: (ok, choice) => { handleAnswer(q, ok, choice, area); renderWrong(); },
      rerender: renderWrong,
      prev: () => { if (wrongIdx > 0) { wrongIdx--; renderWrong(); } },
      next: () => { if (wrongIdx < wrongSnapshot.length - 1) { wrongIdx++; renderWrong(); } else { wrongMode = false; $("practiceWrongBtn").textContent = "专攻错题"; renderWrong(); } }
    });
  }

  // ---------- 模拟考 ----------
  const PAPER = {
    ds: [
      { type: "single", count: 20, score: 1 }, { type: "judge", count: 10, score: 1 },
      { type: "calc", count: 5, score: 6 }, { type: "blank", count: 5, score: 4 }, { type: "essay", count: 4, score: 5 }
    ],
    linux: [
      { type: "single", count: 20, score: 1 }, { type: "judge", count: 10, score: 1 },
      { type: "essay", count: 3, score: 7 }, { type: "op", count: 5, score: 6 }
    ],
    java: [
      { type: "single", count: 10, score: 1 }, { type: "judge", count: 10, score: 1 },
      { type: "term", count: 5, score: 5 }, { type: "read", count: 5, score: 5 }, { type: "design", count: 2, score: 15 }
    ]
  };
  function renderExamSetup() {
    if (exam) { renderExamRunning(); return; }
    $("examArea").innerHTML = "";
    $("examSetup").innerHTML = SUBJ_KEYS.map(subj => {
      const pool = ALL.filter(q => q.subject === subj);
      const rows = PAPER[subj].map(s => {
        const avail = pool.filter(q => q.type === s.type).length;
        return `<tr><td>${TYPE_NAME[s.type]}</td><td>${s.count} 题</td><td>${s.score} 分/题</td><td>题库 ${avail} 题</td></tr>`;
      }).join("");
      return `<div class="setup-card"><h3>${SUBJ_NAME[subj]} <span class="dim">${window.EXAM_BANK.meta.exam[subj].openBook ? "开卷" : "闭卷 120 分钟"}</span></h3>
        <table class="sec-table"><thead><tr><th>题型</th><th>抽题</th><th>分值</th><th>可抽</th></tr></thead><tbody>${rows}</tbody></table>
        <button class="btn primary small" data-start="${subj}">开始模拟考</button></div>`;
    }).join("");
    $("examSetup").querySelectorAll("[data-start]").forEach(b => b.addEventListener("click", () => startExam(b.dataset.start)));
  }
  function startExam(subj) {
    const pool = ALL.filter(q => q.subject === subj);
    const items = [];
    PAPER[subj].forEach(s => {
      const cand = shuffleArr(pool.filter(q => q.type === s.type)).slice(0, s.count);
      cand.forEach(q => items.push({ id: q.id, score: s.score, answered: null, revealed: false, grade: null }));
    });
    exam = { subject: subj, items: items, idx: 0, submitted: false, seconds: 120 * 60, totalScore: items.reduce((a, b) => a + b.score, 0) };
    renderExamSetup();
    if (!exam.timer) exam.timer = setInterval(() => {
      if (!exam || exam.submitted) return;
      exam.seconds--;
      const el = $("examClock");
      if (el) el.textContent = fmtClock(exam.seconds);
      if (exam.seconds <= 0) submitExam();
    }, 1000);
  }
  function fmtClock(sec) {
    const m = Math.floor(Math.max(0, sec) / 60), s = Math.max(0, sec) % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  function renderExamRunning() {
    $("examSetup").innerHTML = "";
    const area = $("examArea");
    const items = exam.items;
    if (exam.submitted) { renderExamResult(); return; }
    const cur = items[exam.idx];
    const q = BY_ID[cur.id];
    const nav = items.map((it, i) => `<button class="${i === exam.idx ? "cur" : ""} ${it.answered != null || it.revealed ? "done" : ""}" data-jump="${i}">${i + 1}</button>`).join("");
    const saved = { choice: cur.answered, revealed: cur.revealed, verdict: cur.grade, draft: cur.draft || STORE.answers[q.id]?.draft || "" };
    area.innerHTML = `<div class="exam-timer"><span>模拟考 · ${SUBJ_NAME[exam.subject]}</span><span class="clock" id="examClock">${fmtClock(exam.seconds)}</span>
      <span class="muted">共 ${items.length} 题 / ${exam.totalScore} 分</span><span class="spacer"></span>
      <button class="btn small primary" id="submitExamBtn">交卷并看解析</button><button class="btn small ghost" id="quitExamBtn">退出</button></div>
      <div class="exam-nav">${nav}</div>
      ${renderQuestion(q, { mode: "exam", idx: exam.idx, total: items.length, saved: saved, showFooter: false })}
      <div class="qfooter"><button class="mark-btn" data-act="prev" ${exam.idx <= 0 ? "disabled" : ""}>← 上一题</button>
      <button class="mark-btn" data-act="next" ${exam.idx >= items.length - 1 ? "disabled" : ""}>下一题 →</button>
      <span class="pos">第 ${exam.idx + 1} / ${items.length} 题 · 本题 ${cur.score} 分</span></div>`;

    const card = area.querySelector(".qcard");
    card.querySelectorAll("[data-choice]").forEach(b => b.addEventListener("click", () => {
      const letter = b.dataset.choice;
      cur.answered = letter;
      cur.grade = letter === q.answer;
      cur.revealed = true;
      STORE.answers[q.id] = Object.assign({}, STORE.answers[q.id], { correct: cur.grade, choice: letter, revealed: true, verdict: cur.grade, ts: Date.now() });
      if (!cur.grade && !STORE.wrong.includes(q.id)) STORE.wrong.push(q.id);
      if (cur.grade) STORE.wrong = STORE.wrong.filter(x => x !== q.id);
      saveStore(); updateBadges(); renderExamRunning();
    }));
    const examDraft = card.querySelector("[data-draft]");
    if (examDraft) examDraft.addEventListener("input", () => {
      cur.draft = examDraft.value;
      STORE.answers[q.id] = Object.assign({}, STORE.answers[q.id], { draft: examDraft.value });
      const status = card.querySelector("[data-draft-status]");
      if (status) status.textContent = "已保存 · " + new Date().toLocaleTimeString();
      saveStore();
    });
    const examDraftClear = card.querySelector("[data-draft-clear]");
    if (examDraftClear) examDraftClear.addEventListener("click", () => {
      if (!confirm("确定清空这道题的草稿？")) return;
      cur.draft = "";
      STORE.answers[q.id] = Object.assign({}, STORE.answers[q.id], { draft: "" });
      saveStore();
      const editor = card.querySelector("[data-draft]");
      if (editor) editor.value = "";
    });
    const rev = card.querySelector("[data-reveal]");
    if (rev) rev.addEventListener("click", () => { cur.revealed = true; renderExamRunning(); });
    card.querySelectorAll("[data-grade]").forEach(b => b.addEventListener("click", () => {
      const ok = b.dataset.grade === "1";
      cur.grade = ok; cur.revealed = true;
      STORE.answers[q.id] = Object.assign({}, STORE.answers[q.id], { correct: ok, revealed: true, verdict: ok, ts: Date.now() });
      if (!ok && !STORE.wrong.includes(q.id)) STORE.wrong.push(q.id);
      if (ok) STORE.wrong = STORE.wrong.filter(x => x !== q.id);
      saveStore(); updateBadges(); renderExamRunning();
    }));
    area.querySelectorAll("[data-jump]").forEach(b => b.addEventListener("click", () => { exam.idx = +b.dataset.jump; renderExamRunning(); }));
    area.querySelectorAll("[data-act]").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.act === "prev" && exam.idx > 0) exam.idx--;
      if (b.dataset.act === "next" && exam.idx < items.length - 1) exam.idx++;
      renderExamRunning();
    }));
    $("submitExamBtn").addEventListener("click", submitExam);
    $("quitExamBtn").addEventListener("click", () => { clearInterval(exam.timer); exam = null; renderExamSetup(); });
  }
  function submitExam() {
    if (!exam || exam.submitted) return;
    clearInterval(exam.timer);
    exam.submitted = true;
    const objScore = exam.items.reduce((a, it) => {
      const q = BY_ID[it.id];
      if (q.type === "single" || q.type === "judge") return a + (it.grade === true ? it.score : 0);
      return a;
    }, 0);
    const subjItems = exam.items.filter(it => !["single", "judge"].includes(BY_ID[it.id].type));
    const subjFull = subjItems.reduce((a, it) => a + it.score, 0);
    const subjGot = subjItems.reduce((a, it) => a + (it.grade === true ? it.score : 0), 0);
    const objFull = exam.totalScore - subjFull;
    exam.result = { objScore, objFull, subjGot, subjFull, selfGraded: subjItems.filter(it => it.grade == null).length };
    STORE.exams.unshift({ subject: exam.subject, total: Math.round(objScore + subjGot + (subjFull - subjGot) * 0.6), full: exam.totalScore, ts: Date.now() });
    STORE.exams = STORE.exams.slice(0, 20);
    saveStore(); updateBadges();
    renderExamResult();
  }
  function renderExamResult() {
    const r = exam.result;
    const estimated = Math.round(r.objScore + r.subjGot + (r.subjFull - r.subjGot) * 0.6);
    const rows = exam.items.map((it, i) => {
      const q = BY_ID[it.id];
      const ok = it.grade === true;
      return `<div class="answer-box" style="border-left-color:${ok ? "var(--green)" : "var(--red)"};margin-bottom:10px">
        <div class="lbl" style="color:${ok ? "var(--green)" : "var(--red)"}">第 ${i + 1} 题 · ${TYPE_NAME[q.type]} · ${it.score}分 · ${ok ? "✓ 正确" : (it.grade === false ? "✗ 错误" : "未自评")}</div>
        <div class="answer-content"><b>题干：</b>${fmt(q.stem)}</div>
        <div class="answer-content" style="margin-top:6px"><b>答案：</b>${fmt(q.answer)}</div>
        <div class="answer-content" style="margin-top:4px;color:var(--muted)"><b>解析：</b>${fmt(q.analysis)}</div>
        ${q.quick ? `<div class="answer-content" style="margin-top:4px;color:#ffd98a"><b>速记：</b>${fmt(q.quick)}</div>` : ""}
      </div>`;
    }).join("");
    $("examArea").innerHTML = `<div class="result-box">
      <h2>交卷结果 · ${SUBJ_NAME[exam.subject]}</h2>
      <div class="result-score">${estimated} <span style="font-size:16px;color:var(--muted)">/ ${exam.totalScore} 分（预估）</span></div>
      <p class="muted">客观题自动判分 ${r.objScore}/${r.objFull}；主观题按你的自评计 ${r.subjGot}/${r.subjFull}（未自评的按 60% 折算）。下面逐题对照答案与解析，把错题收进错题本。</p>
      <div class="result-detail">
        <div class="pstat"><div class="n">${r.objScore}/${r.objFull}</div><div class="l">客观题实得</div></div>
        <div class="pstat"><div class="n">${r.subjGot}/${r.subjFull}</div><div class="l">主观题自评</div></div>
        <div class="pstat"><div class="n">${r.selfGraded}</div><div class="l">主观题未自评</div></div>
      </div>
      <div class="row-actions"><button class="btn small primary" id="againExamBtn">再考一套</button><button class="btn small" id="backHomeBtn">返回作战地图</button></div>
    </div>${rows}`;
    $("againExamBtn").addEventListener("click", () => { exam = null; renderExamSetup(); });
    $("backHomeBtn").addEventListener("click", () => { exam = null; switchView("home"); });
  }

  // ---------- 速记卡 ----------
  function renderCheat() {
    cheatSubject = $("cheatSubject").querySelector(".active").dataset.v;
    const kw = $("cheatSearch").value.trim().toLowerCase();
    const list = ALL.filter(q => {
      if (cheatSubject !== "all" && q.subject !== cheatSubject) return false;
      if (kw && ((q.point + " " + (q.quick || "") + " " + q.answer + " " + q.stem).toLowerCase().indexOf(kw) === -1)) return false;
      return true;
    });
    $("cheatList").innerHTML = list.length ? list.map(q => `<div class="cheat-item">
      <div class="cp">${SUBJ_NAME[q.subject]} · ${esc(q.point)} <span class="dim">${esc(q.id)}</span></div>
      <div class="cq">${esc(q.stem.replace(/```[\s\S]*?```/g, "[代码]").slice(0, 90))}${q.stem.length > 90 ? "…" : ""}</div>
      <div class="cquick">${esc(q.quick || q.answer.slice(0, 120))}</div>
      <div class="csrc">${esc(q.source)}</div>
    </div>`).join("") : '<div class="empty">没有匹配的速记卡</div>';
  }

  // ---------- 抄书押题清单 ----------
  function renderCopyPlan() {
    const plan = window.COPY_PLAN;
    if (!plan) return;
    STORE.cpChecked = STORE.cpChecked || [];
    $("cpIntro").textContent = plan.intro;
    const allItems = plan.tiers.reduce((a, t) => a.concat(t.items), []);
    const done = allItems.filter(it => STORE.cpChecked.includes(it.id)).length;
    $("cpProgress").textContent = `已抄 ${done} / ${allItems.length} 项`;
    $("cpSummary").innerHTML = `
      <div class="pstat"><div class="n">6 段</div><div class="l">程序分析 → 20 分</div></div>
      <div class="pstat"><div class="n">5 类</div><div class="l">算答题模板 → 30 分</div></div>
      <div class="pstat"><div class="n">11 个</div><div class="l">论述得分点 → 20 分</div></div>
      <div class="pstat"><div class="n">~3000 字</div><div class="l">全抄 1/4，覆盖 70 分</div></div>`;
    $("cpTiers").innerHTML = plan.tiers.map(t => `<div class="cp-tier">
      <h2>${esc(t.name)}</h2>
      <div class="cp-note">${fmt(t.note)}</div>
      ${t.items.map(it => `<div class="cp-item ${STORE.cpChecked.includes(it.id) ? "done" : ""}" data-cpid="${esc(it.id)}">
        <div class="cp-head">
          <input type="checkbox" class="cp-check" data-cp="${esc(it.id)}" ${STORE.cpChecked.includes(it.id) ? "checked" : ""}>
          <span class="cp-title">${esc(it.title)}</span>
          <span class="cp-ppt">${esc(it.ppt)}</span>
        </div>
        <div class="cp-body">${fmt(it.content)}</div>
      </div>`).join("")}
    </div>`).join("");
    $("cpTiers").querySelectorAll("[data-cp]").forEach(cb => cb.addEventListener("change", () => {
      const id = cb.dataset.cp;
      if (cb.checked) { if (!STORE.cpChecked.includes(id)) STORE.cpChecked.push(id); }
      else STORE.cpChecked = STORE.cpChecked.filter(x => x !== id);
      saveStore(); renderCopyPlan();
    }));
    $("cpDont").innerHTML = plan.dontCopy.map(x => "<li>" + esc(x) + "</li>").join("");
    $("cpOrder").innerHTML = plan.examOrder.map(x => "<li>" + esc(x) + "</li>").join("");
  }

  // ---------- 教材划重点 ----------
  function renderTextbook() {
    const m = window.TEXTBOOK_MAP;
    if (!m) return;
    STORE.tbChecked = STORE.tbChecked || [];
    $("tbBook").textContent = m.book;
    $("tbIntro").textContent = m.intro + (m.slidesNote ? " " + m.slidesNote : "");
    const done = m.chapters.filter(c => STORE.tbChecked.includes(c.id)).length;
    $("tbProgress").textContent = `已折角 ${done} / ${m.chapters.length} 章`;
    $("tbSummary").innerHTML = m.summary.map(s => `<div class="pstat"><div class="n">${esc(s.n)}</div><div class="l">${esc(s.l)}</div></div>`).join("");
    $("tbChapters").innerHTML = m.chapters.map(c => {
      const checked = STORE.tbChecked.includes(c.id);
      const skip = c.level.indexOf("跳过") !== -1;
      return `<div class="cp-item ${checked ? "done" : ""}" data-tbid="${esc(c.id)}">
        <div class="cp-head">
          <input type="checkbox" class="cp-check" data-tb="${esc(c.id)}" ${checked ? "checked" : ""}>
          <span class="cp-title">${esc(c.ch)} <span class="chip ${skip ? "" : "freq3"}" style="margin-left:6px">${esc(c.level)}</span></span>
          <span class="cp-ppt">${esc(c.pages)}</span>
        </div>
        <div class="cp-body">
          <div><b style="color:var(--green)">必看：</b>${fmt(c.must)}</div>
          ${c.slides ? `<div style="margin-top:5px;color:#ffd98a"><b>课件定位：</b>${fmt(c.slides)}</div>` : ""}
          <div style="margin-top:5px;color:var(--muted)"><b>可跳/补充：</b>${fmt(c.skip)}</div>
          <div style="margin-top:5px;color:#a8d3ff"><b>对应考点：</b>${fmt(c.map)}</div>
        </div>
      </div>`;
    }).join("");
    $("tbChapters").querySelectorAll("[data-tb]").forEach(cb => cb.addEventListener("change", () => {
      const id = cb.dataset.tb;
      if (cb.checked) { if (!STORE.tbChecked.includes(id)) STORE.tbChecked.push(id); }
      else STORE.tbChecked = STORE.tbChecked.filter(x => x !== id);
      saveStore(); renderTextbook();
    }));
    $("tbBonus").innerHTML = m.bonus.map(x => "<li>" + fmt(x) + "</li>").join("");
    $("tbGet").textContent = m.getAnswer;
  }

  // ---------- 勾画教材 ----------
  function renderHighlight() {
    const m = window.HIGHLIGHT_MAP;
    if (!m) return;
    STORE.hlChecked = STORE.hlChecked || [];
    $("hlBook").textContent = m.book;
    $("hlIntro").textContent = m.intro;
    const all = m.chapters.reduce((a, c) => a.concat(c.items), []);
    const must = all.filter(x => x.star === 3);
    const done = all.filter(x => STORE.hlChecked.includes(x.id)).length;
    $("hlProgress").textContent = `已画 ${done} / ${all.length} 条`;
    $("hlSummary").innerHTML = `
      <div class="pstat"><div class="n">${all.length} 条</div><div class="l">逐考点勾画项</div></div>
      <div class="pstat"><div class="n">${must.length} 条</div><div class="l">★ 必画（主观题）</div></div>
      <div class="pstat"><div class="n">8 章</div><div class="l">第4章整章跳过</div></div>
      <div class="pstat"><div class="n">100%</div><div class="l">原文核对自课件</div></div>`;
    $("hlChapters").innerHTML = m.chapters.map(c => `<div class="cp-tier">
      <h2>${esc(c.ch)} <span class="chip ${c.level.indexOf("跳过") !== -1 ? "" : "freq3"}" style="margin-left:8px">${esc(c.level)}</span> <span class="dim" style="font-weight:400">${esc(c.pages)}</span></h2>
      ${c.items.map(it => {
        const checked = STORE.hlChecked.includes(it.id);
        const star = it.star === 3 ? "★" : (it.star === 2 ? "☆" : "—");
        return `<div class="cp-item ${checked ? "done" : ""}" data-hlid="${esc(it.id)}">
          <div class="cp-head">
            <input type="checkbox" class="cp-check" data-hl="${esc(it.id)}" ${checked ? "checked" : ""}>
            <span class="cp-title">${star} ${esc(it.point)}</span>
            <span class="cp-ppt">教材 ${esc(it.book)} ｜ ${esc(it.slide)} ｜ ${esc(it.exam)}</span>
          </div>
          <div class="cp-body"><b style="color:#ffd98a">画：</b>${fmt(it.mark)}</div>
          ${it.conflict ? `<div class="cp-note" style="margin:8px 0 0;border-left-color:var(--red)">${fmt(it.conflict)}</div>` : ""}
        </div>`;
      }).join("")}
    </div>`).join("");
    $("hlChapters").querySelectorAll("[data-hl]").forEach(cb => cb.addEventListener("change", () => {
      const id = cb.dataset.hl;
      if (cb.checked) { if (!STORE.hlChecked.includes(id)) STORE.hlChecked.push(id); }
      else STORE.hlChecked = STORE.hlChecked.filter(x => x !== id);
      saveStore(); renderHighlight();
    }));
  }

  // ---------- 题库管理 ----------
  function renderManage() {
    const by = {};
    ALL.forEach(q => { const k = q.subject + "|" + q.type; by[k] = (by[k] || 0) + 1; });
    $("bankStats").innerHTML = Object.keys(by).sort().map(k => {
      const [s, t] = k.split("|");
      return `<div class="pstat"><div class="n">${by[k]}</div><div class="l">${SUBJ_NAME[s]} · ${TYPE_NAME[t]}</div></div>`;
    }).join("") + `<div class="pstat" style="grid-column:1/-1"><div class="n">${ALL.length}</div><div class="l">题库总题数（主题库 ${window.EXAM_BANK.questions.length} + 扩展 ${(window.EXAM_BANK_ADDONS || []).length}）</div></div>`;
  }

  // ---------- 扩展题库动态加载 ----------
  function loadAddonScripts() {
    const files = window.EXAM_ADDON_FILES || [];
    if (!files.length) return Promise.resolve();
    return Promise.all(files.map(f => new Promise(resolve => {
      const s = document.createElement("script");
      s.src = "bank/" + f;
      s.onload = resolve;
      s.onerror = () => { console.warn("扩展题库加载失败:", f); resolve(); };
      document.head.appendChild(s);
    })));
  }

  // ---------- 事件绑定 ----------
  // ---------- 主题切换（深色/浅色，持久化） ----------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("themeBtn").textContent = theme === "light" ? "☀️" : "🌙";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f7fc" : "#0c111b");
    try { localStorage.setItem("exam-prep-theme", theme); } catch (e) {}
  }
  function initTheme() {
    let t = document.documentElement.getAttribute("data-theme");
    if (!t) { try { t = localStorage.getItem("exam-prep-theme"); } catch (e) {} }
    if (!t) t = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    applyTheme(t);
    $("themeBtn").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "light" ? "dark" : "light");
    });
  }

  // ---------- 手机端手势切题 + 底部悬浮条 ----------
  function currentStepper() {
    const view = document.querySelector(".view.active").id;
    if (view === "view-practice" && practiceList.length) {
      return { area: $("practiceArea"), idx: practiceIdx, total: practiceList.length,
        step: d => stepPractice(d) };
    }
    if (view === "view-wrong" && wrongMode && wrongSnapshot.length) {
      return { area: $("wrongArea"), idx: wrongIdx, total: wrongSnapshot.length,
        step: d => {
          if (d < 0 && wrongIdx > 0) { wrongIdx--; renderWrong(); }
          else if (d > 0 && wrongIdx < wrongSnapshot.length - 1) { wrongIdx++; renderWrong(); }
          else if (d > 0) { wrongMode = false; $("practiceWrongBtn").textContent = "专攻错题"; renderWrong(); }
        } };
    }
    return null;
  }
  function syncMobileNav() {
    const bar = $("mobileNav");
    const st = currentStepper();
    if (!st || window.innerWidth > 720) { bar.style.display = "none"; return; }
    bar.style.display = "";
    $("mnPrev").disabled = st.idx <= 0;
    $("mnNext").disabled = st.idx >= st.total - 1;
    $("mnNext").textContent = st.idx >= st.total - 1 ? "已是最后一题" : "下一题 →";
  }
  function initGestures() {
    const bar = $("mobileNav");
    $("mnPrev").addEventListener("click", () => { const s = currentStepper(); if (s) s.step(-1); });
    $("mnNext").addEventListener("click", () => { const s = currentStepper(); if (s) s.step(1); });

    // 触摸手势：在答题卡上左右滑动切题
    let sx = 0, sy = 0, st = null, card = null, active = false, locked = false;
    document.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) return;
      st = currentStepper();
      if (!st || window.innerWidth > 720) { st = null; return; }
      card = st.area.querySelector(".qcard");
      if (!card) { st = null; return; }
      const t = e.touches[0];
      // 代码/表格内可横向滚动，交给原生处理
      if (e.target.closest("pre,table,textarea,input")) { st = null; return; }
      sx = t.clientX; sy = t.clientY; active = true; locked = false;
    }, { passive: true });

    document.addEventListener("touchmove", e => {
      if (!active || !st || !card || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - sx, dy = t.clientY - sy;
      if (!locked) {
        if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) locked = true; // 判定为水平滑动
        else if (Math.abs(dy) > 14) { active = false; return; } // 纵向滚动，放弃手势
      }
      if (locked) {
        card.classList.toggle("swipe-left", dx < -24);
        card.classList.toggle("swipe-right", dx > 24);
      }
    }, { passive: true });

    document.addEventListener("touchend", e => {
      if (!active || !st || !card) { active = false; st = null; return; }
      const t = e.changedTouches[0];
      const dx = t.clientX - sx, dy = t.clientY - sy;
      card.classList.remove("swipe-left", "swipe-right");
      const isSwipe = locked && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4;
      const stepper = st;
      active = false; st = null; card = null; locked = false;
      if (isSwipe) stepper.step(dx < 0 ? 1 : -1);
    }, { passive: true });

    // 视图切换/窗口变化时同步底部条；导航激活项自动滚入视口
    window.addEventListener("resize", syncMobileNav);
    document.addEventListener("exam-prep:viewchanged", syncMobileNav);
    const nav = $("nav");
    if (nav) nav.addEventListener("scroll", () => {}, { passive: true });
    setInterval(syncMobileNav, 400);
  }

  function scrollActiveNavIntoView() {
    const nav = $("nav");
    const a = nav && nav.querySelector("button.active");
    if (a && nav.scrollWidth > nav.clientWidth) {
      a.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
  }

  function bindGlobal() {
    window.addEventListener("study-related-practice", e => {
      resetPracticeFilters(); choosePracticeSubject(e.detail.subject); $("fPoint").value = e.detail.point;
      practiceIdx = 0; switchView("practice");
    });
    window.addEventListener("study-related-cheat", e => {
      $("cheatSearch").value = e.detail.query; switchView("cheat");
    });
    $("nav").addEventListener("click", e => {
      const b = e.target.closest("button[data-view]");
      if (b) switchView(b.dataset.view);
    });
    document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => switchView(b.dataset.go)));
    ["fSet", "fType", "fFreq", "fPoint", "fSearch", "fOnlyUnmastered", "fShuffle"].forEach(id => {
      const el = $(id);
      el.addEventListener(id === "fSearch" ? "input" : "change", () => {
        if (id === "fSet" && el.value === "foundation") choosePracticeSubject("ds");
        practiceIdx = 0;
        refreshPracticeList();
        renderPractice();
      });
    });
    $("fFocus").addEventListener("change", () => {
      document.body.classList.toggle("focus-active", $("fFocus").checked);
      renderPractice();
    });
    $("clearFiltersBtn").addEventListener("click", () => {
      resetPracticeFilters();
      refreshPracticeList();
      renderPractice();
    });
    $("startFoundationBtn").addEventListener("click", () => {
      resetPracticeFilters();
      choosePracticeSubject("ds");
      $("fSet").value = "foundation";
      const next = [...foundationIds].findIndex(id => !hasAnswer(id));
      practiceIdx = Math.max(0, next);
      switchView("practice");
    });
    $("browseAllBtn").addEventListener("click", () => {
      resetPracticeFilters();
      switchView("practice");
    });
    // 分段按钮特殊处理
    $("fSubject").addEventListener("click", e => {
      const b = e.target.closest("button[data-v]");
      if (!b) return;
      choosePracticeSubject(b.dataset.v);
      if (b.dataset.v !== "ds" && b.dataset.v !== "all") $("fSet").value = "all";
      practiceIdx = 0; refreshPracticeList(); renderPractice();
    });
    $("cheatSubject").addEventListener("click", e => {
      const b = e.target.closest("button[data-v]");
      if (!b) return;
      $("cheatSubject").querySelectorAll("button").forEach(x => x.classList.toggle("active", x === b));
      renderCheat();
    });
    $("cheatSearch").addEventListener("input", renderCheat);
    $("shuffleNowBtn").addEventListener("click", () => {
      practiceList = shuffleArr(getFiltered());
      practiceIdx = 0;
      renderPractice();
    });
    $("practiceWrongBtn").addEventListener("click", () => {
      if (wrongMode) {
        wrongMode = false;
        $("practiceWrongBtn").textContent = "专攻错题";
        renderWrong();
        return;
      }
      wrongSnapshot = STORE.wrong.filter(id => BY_ID[id]);
      if (!wrongSnapshot.length) return;
      wrongMode = true; wrongIdx = 0;
      $("practiceWrongBtn").textContent = "退出专攻";
      renderWrong();
    });
    $("clearWrongBtn").addEventListener("click", () => {
      if (!confirm("确定清空错题本？此操作不影响已掌握标记。")) return;
      STORE.wrong = []; saveStore(); wrongMode = false; renderWrong(); updateBadges();
    });
    $("resetProgressBtn").addEventListener("click", () => {
      if (!confirm("确定清空全部答题记录、错题与掌握标记？（抄书勾选与教材折角不受影响）")) return;
      const cp = STORE.cpChecked || [], tb = STORE.tbChecked || [], hl = STORE.hlChecked || [];
      STORE = { answers: {}, wrong: [], mastered: [], starred: [], exams: [], cpChecked: cp, tbChecked: tb, hlChecked: hl };
      saveStore(); renderHome(); updateBadges();
    });
    $("importBtn").addEventListener("click", () => {
      const msg = $("importMsg");
      try {
        const arr = JSON.parse($("importText").value);
        if (!Array.isArray(arr)) throw new Error("需要 JSON 数组");
        const req = ["id", "subject", "type", "point", "source", "stem", "answer", "analysis"];
        arr.forEach((q, i) => {
          req.forEach(k => { if (!q[k]) throw new Error(`第 ${i + 1} 题缺少 ${k}`); });
          if (!BY_ID[q.id]) { ALL.push(q); BY_ID[q.id] = q; (window.EXAM_BANK_ADDONS = window.EXAM_BANK_ADDONS || []).push(q); }
        });
        fillSelectOptions(); renderManage(); updateBadges();
        msg.textContent = `成功导入 ${arr.length} 题（当前共 ${ALL.length} 题）。刷新页面后临时导入会消失，长期新增请写入 bank/addons/。`;
        msg.style.color = "var(--green)";
        $("importText").value = "";
      } catch (e) {
        msg.textContent = "导入失败：" + e.message;
        msg.style.color = "var(--red)";
      }
    });
    $("exportWrongBtn").addEventListener("click", () => {
      const data = STORE.wrong.filter(id => BY_ID[id]).map(id => BY_ID[id]);
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "错题本.json";
      a.click();
      URL.revokeObjectURL(a.href);
    });
    $("exportProgressBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(STORE, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "期末冲刺-学习进度.json";
      a.click();
      URL.revokeObjectURL(a.href);
    });
    $("importProgressBtn").addEventListener("click", () => $("importProgressFile").click());
    $("importProgressFile").addEventListener("change", e => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!data || typeof data !== "object" || !data.answers) throw new Error("不是有效的进度文件");
          STORE = Object.assign({ answers: {}, wrong: [], mastered: [], starred: [], exams: [], cpChecked: [], tbChecked: [], hlChecked: [] }, data);
          saveStore(); updateBadges();
          $("importMsg").textContent = "进度导入成功，已恢复到本机。";
          $("importMsg").style.color = "var(--green)";
        } catch (err) {
          $("importMsg").textContent = "进度导入失败：" + err.message;
          $("importMsg").style.color = "var(--red)";
        }
      };
      reader.readAsText(f);
      e.target.value = "";
    });
    $("cpPrintBtn").addEventListener("click", () => window.print());
    $("tbPrintBtn").addEventListener("click", () => window.print());
    $("hlPrintBtn").addEventListener("click", () => window.print());
    // 键盘快捷键
    document.addEventListener("keydown", e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      const view = document.querySelector(".view.active").id;
      if (view === "view-practice") {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          stepPractice(e.key === "ArrowLeft" ? -1 : 1);
        }
        if (["1", "2", "3", "4"].includes(e.key)) {
          const q = BY_ID[practiceList[practiceIdx]];
          if (q && q.type === "single" && !hasAnswer(q.id)) {
            const letter = "ABCD"[+e.key - 1];
            handleAnswer(q, letter === q.answer, letter);
            renderPractice();
          }
        }
      }
    });
    initTheme();
    initGestures();
  }

  function choosePracticeSubject(subject) {
    $("fSubject").querySelectorAll("button").forEach(button => {
      const selected = button.dataset.v === subject;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function resetPracticeFilters() {
    choosePracticeSubject("all");
    ["fSet", "fType", "fFreq", "fPoint"].forEach(id => { $(id).value = "all"; });
    $("fSearch").value = "";
    $("fOnlyUnmastered").checked = false;
    $("fShuffle").checked = false;
    practiceIdx = 0;
  }

  function init() {
    loadAddonScripts().then(() => {
      loadBank();
      choosePracticeSubject("all");
      fillSelectOptions();
      bindGlobal();
      const hash = (location.hash || "").replace("#", "");
      switchView(["home", "practice", "wrong", "exam", "cheat", "manage", "assessment", "terminal", "copyplan", "textbook", "highlight"].includes(hash) ? hash : "home");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
