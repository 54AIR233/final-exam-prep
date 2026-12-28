/* Read-only analytics over the existing exam-prep localStorage schema. */
(function () {
  "use strict";
  var KEY = "exam-prep-state-v1";
  var $ = function (id) { return document.getElementById(id); };
  var subjects = { ds: "数据结构", linux: "Linux 运维" };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" })[c]; }); };
  var read = function () { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (_) { return {}; } };
  var bank = function () {
    var a = window.EXAM_BANK && Array.isArray(window.EXAM_BANK.questions) ? window.EXAM_BANK.questions : [];
    var b = Array.isArray(window.EXAM_BANK_ADDONS) ? window.EXAM_BANK_ADDONS : [];
    var seen = {};
    return a.concat(b).filter(function (q) { if (!q || !q.id || seen[q.id]) return false; seen[q.id] = true; return true; });
  };
  var percent = function (n, d) { return d ? Math.round(n * 100 / d) : 0; };
  var meter = function (n) { return '<div class="assessment-meter"><span style="width:' + Math.max(0, Math.min(100, n)) + '%"></span></div>'; };
  function stats() {
    var store = read(), qs = bank(), answers = store.answers || {}, rows = [], groups = {};
    qs.forEach(function (q) {
      var a = answers[q.id];
      if (a && typeof a.correct === "boolean") rows.push({ q: q, a: a });
    });
    rows.forEach(function (r) {
      var key = r.q.subject + "||" + r.q.point;
      if (!groups[key]) groups[key] = { subject:r.q.subject, point:r.q.point, total:0, correct:0, freq:1 };
      groups[key].total++;
      if (r.a.correct) groups[key].correct++;
      groups[key].freq = Math.max(groups[key].freq, Number(r.q.freq) || 1);
    });
    var topics = Object.keys(groups).map(function (k) {
      var g = groups[k]; g.rate = percent(g.correct, g.total); g.weak = g.total >= 3 && g.rate < 70; return g;
    }).sort(function (a,b) { return a.rate-b.rate || b.freq-a.freq || b.total-a.total; });
    var ids = {}; qs.forEach(function (q) { ids[q.id] = true; });
    return {
      qs:qs, rows:rows, topics:topics,
      wrong:(store.wrong || []).filter(function (id) { return ids[id]; }),
      mastered:(store.mastered || []).filter(function (id) { return ids[id]; }),
      exams:Array.isArray(store.exams) ? store.exams : []
    };
  }
  function openPractice(subject, point) {
    var buttons = $("fSubject") && $("fSubject").querySelectorAll("button[data-v]");
    if (buttons) Array.prototype.forEach.call(buttons, function (b) { if (b.dataset.v === subject) b.click(); });
    var select = $("fPoint");
    if (select) { select.value = point; select.dispatchEvent(new Event("change", { bubbles:true })); }
    var shuffle = $("fShuffle");
    if (shuffle) { shuffle.checked = true; shuffle.dispatchEvent(new Event("change", { bubbles:true })); }
    var nav = document.querySelector('#nav button[data-view="practice"]');
    if (nav) nav.click();
  }
  function render() {
    var root = $("assessmentContent");
    if (!root) return;
    var s = stats(), total = s.rows.length, correct = s.rows.filter(function (r) { return r.a.correct; }).length;
    var weak = s.topics.filter(function (t) { return t.weak; });
    var topics = s.topics.length ? s.topics.map(function (t) {
      return '<div class="assessment-topic"><div class="assessment-topic-head"><b>' + esc(subjects[t.subject]) + ' · ' + esc(t.point) + '</b><span>' + t.correct + '/' + t.total + ' · ' + t.rate + '%</span></div>' +
        meter(t.rate) + '<small>' + (t.total < 3 ? '样本不足，暂不判定强弱' : (t.weak ? '建议优先补强' : '当前表现尚可')) + ' · 高频等级 ' + "★".repeat(t.freq) + '</small>' +
        '<button class="btn small assessment-practice" data-subject="' + esc(t.subject) + '" data-point="' + esc(t.point) + '">专项练习</button></div>';
    }).join("") : '<div class="empty">还没有答题记录。先去刷题或完成一套模拟考，系统才有依据分析薄弱项。</div>';
    var weakList = weak.length ? weak.slice(0,5).map(function (t) {
      return '<li><b>' + esc(subjects[t.subject]) + ' · ' + esc(t.point) + '</b>：' + t.rate + '%（' + t.correct + '/' + t.total + '）</li>';
    }).join("") : '<li>目前没有达到诊断样本量的明显弱项。每个考点至少累计 3 道已作答题后再判断，避免一次失误误判。</li>';
    var exams = s.exams.slice(0,5).map(function (e) {
      return '<li>' + esc(subjects[e.subject] || e.subject) + '：' + e.total + '/' + e.full + ' 分 <small>' + (e.ts ? new Date(e.ts).toLocaleString() : '') + '</small></li>';
    }).join("");
    root.innerHTML =
      '<div class="assessment-summary"><div class="pstat"><div class="n">' + s.qs.length + '</div><div class="l">题库总量</div></div>' +
      '<div class="pstat"><div class="n">' + total + '</div><div class="l">已作答题目</div></div><div class="pstat"><div class="n">' + percent(correct,total) + '%</div><div class="l">已作答题正确率</div></div>' +
      '<div class="pstat"><div class="n">' + s.wrong.length + '</div><div class="l">当前错题</div></div></div>' +
      '<div class="grid-2 assessment-grid"><div class="panel"><h2>薄弱项诊断</h2><p class="muted">按考点汇总每道题最近一次记录；至少 3 道已作答题且正确率低于 70% 才标为薄弱。</p><ul class="steps">' + weakList + '</ul>' +
      '<div class="quick-jump"><button class="btn small primary" id="assessmentWeakBtn" ' + (weak.length ? '' : 'disabled') + '>抽取薄弱项强化题</button></div></div>' +
      '<div class="panel"><h2>练习结构</h2><p>已标记掌握：' + s.mastered.length + ' 题</p><p>模拟考记录：' + s.exams.length + ' 次</p><p class="muted">主观题结果来自自评，不等于教师实际给分。旧版本只保存每题最近一次结果，因此不虚构历史答题次数。</p></div></div>' +
      '<div class="panel assessment-panel"><h2>各考点表现</h2>' + topics + '</div>' +
      '<div class="grid-2 assessment-grid"><div class="panel"><h2>最近模拟考</h2>' + (exams ? '<ul class="steps">' + exams + '</ul>' : '<p class="muted">尚无模拟考记录。</p>') + '</div>' +
      '<div class="panel"><h2>诊断口径</h2><ul class="steps"><li>以题目 ID 去重，统计每题最近一次已记录结果。</li><li>低于 3 道题的考点只显示样本，不直接判弱。</li><li>正确率低且频率高的考点优先复习。</li><li>进度保存在当前浏览器 localStorage，清理浏览器数据会丢失。</li></ul></div></div>';
    var weakButton = $("assessmentWeakBtn");
    if (weakButton) weakButton.addEventListener("click", function () { if (weak[0]) openPractice(weak[0].subject, weak[0].point); });
    Array.prototype.forEach.call(root.querySelectorAll("[data-subject][data-point]"), function (b) {
      b.addEventListener("click", function () { openPractice(b.dataset.subject, b.dataset.point); });
    });
  }
  function init() {
    var nav = $("nav");
    if (!nav || $("view-assessment")) return;
    var button = document.createElement("button");
    button.dataset.view = "assessment"; button.textContent = "评测分析"; nav.appendChild(button);
    var section = document.createElement("section");
    section.id = "view-assessment"; section.className = "view";
    section.innerHTML = '<div class="section-head"><div><h2>学习评测与强弱项分析</h2><p class="muted">根据本机练习记录，找出优先补强的考点，并一键生成专项练习。</p></div><button class="btn small" id="assessmentRefresh">刷新分析</button></div><div id="assessmentContent"></div>';
    $("view-manage").parentNode.appendChild(section);
    button.addEventListener("click", function () {
      Array.prototype.forEach.call(document.querySelectorAll(".view"), function (v) { v.classList.toggle("active", v === section); });
      Array.prototype.forEach.call(nav.querySelectorAll("button[data-view]"), function (b) { b.classList.toggle("active", b === button); });
      render();
    });
    $("assessmentRefresh").addEventListener("click", render);
    window.addEventListener("storage", function (e) { if (e.key === KEY && section.classList.contains("active")) render(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();