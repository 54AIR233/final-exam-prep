(function(){
"use strict";
function check(task,code){
 const normalized=String(code||"").replace(/\s+/g," ").trim();
 const missing=(task.required||[]).filter(token=>!normalized.includes(token.replace(/\s+/g," ").trim()));
 if(!normalized)return {ok:false,message:"代码区还是空的。先根据题目补上关键语句。"};
 if(missing.length)return {ok:false,message:"还缺少或写错了这些关键结构："+missing.join("、")+"。\n提示："+(task.hints||[]).slice(0,2).join(" ")};
 return {ok:true,message:"关键语句检查通过。建议再对照解析，确认语句顺序、边界条件和指针含义。"};
}
window.CPractice={check};
})();