#!/usr/bin/env python3
"""校验 exam-prep 题库：ID 唯一、字段齐全、题型/答案合法。加完题后跑一次。
用 Node 真实执行题库 JS（与浏览器一致），避免手写解析器误差。"""
import json, os, subprocess, sys
from collections import Counter

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BANK = os.path.join(BASE, "bank")
FILES = ["ds.js", "linux.js", "java.js"]
ADDONS = os.path.join(BANK, "addons")
if os.path.isdir(ADDONS):
    for fn in sorted(os.listdir(ADDONS)):
        if fn.endswith(".js") and fn != "manifest.js":
            FILES.append("addons/" + fn)

loader = """
global.window = global;
%s
const all = [].concat(window.DS_QUESTIONS || [], window.LX_QUESTIONS || [], window.JAVA_QUESTIONS || [], window.EXAM_BANK_ADDONS || []);
process.stdout.write(JSON.stringify(all));
""" % "\n".join('require(%s);' % json.dumps(os.path.join(BANK, f).replace("\\", "/")) for f in FILES)

try:
    out = subprocess.check_output(["node", "-e", loader], stderr=subprocess.STDOUT, text=True, encoding="utf-8")
except Exception as e:
    print("Node 执行题库失败：", e)
    sys.exit(1)

try:
    questions = json.loads(out)
except Exception as e:
    print("题库输出非合法 JSON：", e, "\n", out[:500])
    sys.exit(1)

REQUIRED = ["id", "subject", "type", "point", "source", "freq", "difficulty", "stem", "answer", "analysis"]
TYPES = {"single", "judge", "blank", "calc", "essay", "op", "code", "term", "read", "design"}
SUBJECTS = {"ds", "linux", "java"}

errors = []
seen = set()
for q in questions:
    qid = str(q.get("id", "<无ID>"))
    if qid in seen:
        errors.append("重复 ID: " + qid)
    seen.add(qid)
    for k in REQUIRED:
        if k not in q or (isinstance(q[k], str) and not q[k].strip()):
            errors.append(f"{qid}: 缺少必填字段 {k}")
    if q.get("subject") not in SUBJECTS:
        errors.append(f"{qid}: subject 非法 {q.get('subject')}")
    if q.get("type") not in TYPES:
        errors.append(f"{qid}: type 非法 {q.get('type')}")
    if q.get("type") == "single":
        opts = q.get("options")
        if not isinstance(opts, list) or len(opts) != 4:
            errors.append(f"{qid}: 单选题需 4 个 options")
        if str(q.get("answer", "")).strip() not in ("A", "B", "C", "D"):
            errors.append(f"{qid}: 单选答案须为 A/B/C/D，实际 {q.get('answer')}")
    if q.get("type") == "judge" and q.get("answer") not in ("对", "错"):
        errors.append(f"{qid}: 判断答案须为 对/错，实际 {q.get('answer')}")
    if q.get("type") == "code":
        task = q.get("codeTask")
        if not isinstance(task, dict) or not isinstance(task.get("starter"), str) or not isinstance(task.get("required"), list) or not task.get("required"):
            errors.append(f"{qid}: C代码题需提供 codeTask.starter 和非空 codeTask.required")

print(f"共校验 {len(questions)} 道题（{len(FILES)} 个文件）")
print("按科目:", dict(Counter(q.get("subject") for q in questions)))
for (s, t), c in sorted(Counter((q.get("subject"), q.get("type")) for q in questions).items()):
    print(f"  {s} / {t}: {c}")
if errors:
    print(f"\n发现 {len(errors)} 个错误:")
    for e in errors:
        print("  -", e)
    sys.exit(1)
else:
    print("\n全部通过 ✓")
