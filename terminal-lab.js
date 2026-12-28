/* Safe in-browser Linux shell trainer. No real shell, network, or host filesystem access. */
(function () {
  "use strict";
  const root = {
    "/": { type:"dir" }, "/home":{type:"dir"}, "/home/student":{type:"dir"},
    "/home/student/readme.txt":{type:"file",data:"Welcome to the simulated Linux lab.\nPractice safely; this is not your real device."},
    "/etc":{type:"dir"}, "/etc/passwd":{type:"file",data:"root:x:0:0:root:/root:/bin/bash\nstudent:x:1000:1000:Student:/home/student:/bin/bash"},
    "/var":{type:"dir"}, "/var/log":{type:"dir"}, "/var/log/syslog":{type:"file",data:"INFO boot complete\nWARN disk usage 72%\nERROR demo service failed\n"},
    "/tmp":{type:"dir"}, "/mnt":{type:"dir"}, "/opt":{type:"dir"}, "/opt/app":{type:"dir"}, "/opt/app/app.conf":{type:"file",data:"port=8080\nmode=demo\n"}
  };
  let fs = clone(root), cwd="/home/student", history=[], taskIndex=0, completedTasks={};
  const tasks = [
    {title:"任务 1：找出日志中的错误",desc:"在 /var/log/syslog 中搜索 error，忽略大小写并显示行号。",check:()=>history.some(x=>/^\s*(sudo\s+)?grep\s+.*-i.*error.*\/var\/log\/syslog/i.test(x.cmd)),hint:"试试 grep -in 'error' /var/log/syslog"},
    {title:"任务 2：创建备份目录并复制配置",desc:"创建 /tmp/backup，然后把 /opt/app/app.conf 复制进去。",check:()=>history.some(x=>/^\s*(sudo\s+)?mkdir\s+(-p\s+)?\/tmp\/backup/.test(x.cmd))&&history.some(x=>/^\s*(sudo\s+)?cp\s+.*\/opt\/app\/app\.conf\s+\/tmp\/backup/.test(x.cmd)),hint:"mkdir -p /tmp/backup；cp 源文件 目标目录"},
    {title:"任务 3：查看磁盘和挂载信息",desc:"先用 lsblk 查看块设备，再查看已挂载文件系统容量。",check:()=>history.some(x=>/^\s*(sudo\s+)?lsblk\s*$/.test(x.cmd))&&history.some(x=>/^\s*(sudo\s+)?df\s+-h/.test(x.cmd)),hint:"分别执行 lsblk 和 df -h"},
    {title:"任务 4：查看服务状态",desc:"检查 nginx 服务状态，并查看 syslog 最后 3 行。",check:()=>history.some(x=>/^\s*(sudo\s+)?systemctl\s+status\s+nginx/.test(x.cmd))&&history.some(x=>/^\s*(sudo\s+)?tail\s+-n\s*3\s+\/var\/log\/syslog/.test(x.cmd)),hint:"systemctl status nginx；tail -n 3 /var/log/syslog"}
  ];
  const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function clone(o){return JSON.parse(JSON.stringify(o));}
  function norm(p){const bits=(p.startsWith("/")?p:cwd+"/"+p).split("/"),out=[];bits.forEach(x=>{if(!x||x===".")return;if(x==="..")out.pop();else out.push(x);});return "/"+out.join("/");}
  function exists(p){return fs[p];}
  function children(p){const prefix=p==="/"?"/":p+"/";return Object.keys(fs).filter(k=>k.startsWith(prefix)&&k!==p&&!k.slice(prefix.length).includes("/")).sort();}
  function out(s){return s===""?"":s;}
  function execute(raw){
    const cmd=raw.trim(); if(!cmd)return "";
    if(cmd==="clear"){ $("terminalOutput").innerHTML=""; return ""; }
    if(cmd==="help")return "支持命令：pwd, ls [-lah], cd, cat, head, tail, mkdir, touch, cp, mv, rm, grep, find, echo, whoami, id, uname, df, free, lsblk, ip, ping, ss, ps, systemctl, apt, chmod, history, clear, help\n提示：这是受限模拟器，不会执行真实系统命令。";
    let parts=cmd.match(/"[^"]*"|'[^']*'|\S+/g)||[];if(parts[0]==="sudo")parts=parts.slice(1);const args=parts.slice(1).map(x=>x.replace(/^['"]|['"]$/g,"")), name=parts[0];
    const pathArg=x=>norm(x||".");
    switch(name){
      case "pwd":return cwd;
      case "whoami":return "student";
      case "id":return "uid=1000(student) gid=1000(student) groups=1000(student),27(sudo)";
      case "uname":return args.includes("-a")?"Linux study-lab 6.8.0 x86_64 GNU/Linux":"Linux";
      case "ls":{
        const opts=args.filter(x=>x.startsWith("-")).join("");
        const target=args.find(x=>!x.startsWith("-"));
        const p=pathArg(target);
        if(!exists(p))return "ls: cannot access '"+p+"': No such file or directory";
        if(exists(p).type!=="dir")return p.split("/").pop();
        let items=children(p).filter(x=>opts.includes("a")||!x.split("/").pop().startsWith("."));
        if(opts.includes("l")){
          return items.map(x=>{
            const n=x.split("/").pop(),isDir=fs[x].type==="dir";
            const size=isDir?4096:(fs[x].data||"").length;
            const shown=opts.includes("h")?(size>=1024?(size/1024).toFixed(1)+"K":size+"B"):String(size);
            return (isDir?"drwxr-xr-x":"-rw-r--r--")+" 1 student student "+shown+" Jan 01 00:00 "+n+(isDir?"/":"");
          }).join("\n")||"total 0";
        }
        return items.map(x=>x.split("/").pop()+(fs[x].type==="dir"?"/":"")).join("  ")||"(empty)";
      }
      case "cd":{const p=pathArg(args[0]||"/home/student");if(!exists(p)||exists(p).type!=="dir")return "bash: cd: "+(args[0]||"~")+": No such directory";cwd=p;return "";}
      case "cat":case "head":case "tail":{
        const p=pathArg(args.find(x=>!x.startsWith("-")&&!/^\d+$/.test(x)));
        if(!exists(p)||exists(p).type!=="file")return name+": "+p+": No such file";
        let lines=fs[p].data.replace(/\n$/,"").split("\n");
        const ni=args.indexOf("-n"),n=ni>=0?Math.max(0,Number(args[ni+1])||10):5;
        if(name==="head")lines=lines.slice(0,n);
        if(name==="tail")lines=lines.slice(-n);
        return lines.join("\n");
      }
      case "mkdir":{
        const recursive=args.includes("-p");
        const p=pathArg(args.filter(x=>!x.startsWith("-")).pop());
        if(exists(p))return recursive?"":"mkdir: cannot create directory: File exists";
        const bits=p.split("/").filter(Boolean);let cur="";
        for(let i=0;i<bits.length;i++){
          cur+="/"+bits[i];
          if(!exists(cur)){
            if(i<bits.length-1&&!recursive)return "mkdir: parent directory does not exist (try -p)";
            fs[cur]={type:"dir"};
          }else if(fs[cur].type!=="dir")return "mkdir: "+cur+": Not a directory";
        }
        return "";
      }
      case "touch":{const p=pathArg(args[0]);if(!exists(p))fs[p]={type:"file",data:""};return "";}
      case "cp":case "mv":{
        const vals=args.filter(x=>!x.startsWith("-"));
        const src=pathArg(vals[0]),dst=pathArg(vals[1]);
        if(!exists(src))return name+": cannot stat '"+src+"': No such file";
        const recursive=args.some(x=>x.includes("r")||x.includes("a"));
        if(fs[src].type==="dir"&&!recursive)return name+": omitting directory '"+src+"'";
        const target=exists(dst)?.type==="dir"?dst+"/"+src.split("/").pop():dst;
        const entries=Object.keys(fs).filter(k=>k===src||k.startsWith(src+"/"));
        if(fs[src].type==="dir"){
          entries.forEach(k=>{const suffix=k.slice(src.length);fs[target+suffix]=clone(fs[k]);});
        }else fs[target]=clone(fs[src]);
        if(name==="mv")entries.forEach(k=>delete fs[k]);
        return "";
      }
      case "rm":{const p=pathArg(args[args.length-1]);if(!exists(p))return "rm: cannot remove '"+p+"': No such file";if(fs[p].type==="dir"&&children(p).length&&!args.some(x=>x.includes("r")))return "rm: cannot remove '"+p+"': Is a directory";Object.keys(fs).filter(k=>k===p||k.startsWith(p+"/")).forEach(k=>delete fs[k]);return "";}
      case "grep":{
        const flags=args.filter(x=>x.startsWith("-")).join("");
        const vals=args.filter(x=>!x.startsWith("-"));
        const file=vals[vals.length-1],pattern=vals.slice(0,-1).join(" ");
        const p=pathArg(file);
        if(!exists(p)||exists(p).type!=="file")return "grep: "+p+": No such file or directory";
        let re;try{re=new RegExp(pattern,flags.includes("i")?"i":"");}catch(e){return "grep: invalid regular expression";}
        return fs[p].data.split("\n").map((line,i)=>({line,n:i+1,match:re.test(line)}))
          .filter(x=>flags.includes("v")?!x.match:x.match)
          .map(x=>(flags.includes("n")?x.n+":":"")+x.line).join("\n");
      }
      case "find":{
        const base=pathArg(args.find(x=>!x.startsWith("-"))||".");
        if(!exists(base))return "find: '"+base+"': No such file or directory";
        let results=Object.keys(fs).filter(p=>p===base||p.startsWith(base==="/" ? "/" : base+"/"));
        const ni=args.indexOf("-name"),ti=args.indexOf("-type");
        if(ni>=0){const pattern=(args[ni+1]||"").replace(/^['"]|['"]$/g,"").replace(/\./g,"\\.").replace(/\*/g,".*");const re=new RegExp("^"+pattern+"$");results=results.filter(p=>re.test(p.split("/").pop()));}
        if(ti>=0)results=results.filter(p=>fs[p].type===(args[ti+1]==="d"?"dir":"file"));
        return results.sort().join("\n");
      }
      case "echo":{const text=args.join(" ");const m=cmd.match(/^(?:echo)\s+(.+?)\s*(>>|>)\s*(.+)$/);if(m){const p=pathArg(m[3]),v=m[1].replace(/^['"]|['"]$/g,"");if(!exists(p))fs[p]={type:"file",data:""};fs[p].data=m[2]===">>"?fs[p].data+v+"\n":v+"\n";return "";}return text;}
      case "df":return "Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        40G   18G   22G  45% /\n/dev/sdb1       100G   12G   88G  12% /mnt/data";
      case "free":return "              total   used   free  available\nMem:           8Gi   2.1Gi  4.8Gi    5.4Gi\nSwap:          2Gi      0B    2Gi";
      case "lsblk":return "NAME   SIZE TYPE MOUNTPOINTS\nsda     40G disk\n└─sda1  40G part /\nsdb    100G disk\n└─sdb1 100G part /mnt/data";
      case "ip":return args[0]==="route"?"default via 192.168.1.1 dev eth0":"2: eth0: <UP,LOWER_UP> mtu 1500\n    inet 192.168.1.20/24";
      case "ping":return "PING demo: simulated replies; 4 packets transmitted, 4 received, 0% packet loss";
      case "ss":return "State  Recv-Q Send-Q Local Address:Port\nLISTEN 0      128    0.0.0.0:22\nLISTEN 0      511    0.0.0.0:80";
      case "ps":return "PID USER  %CPU COMMAND\n1   root  0.0  systemd\n820 root  0.1  nginx";
      case "systemctl":{
        const action=args[0],service=(args[1]||"").replace(/\.service$/,"");
        if(action==="status")return "● "+service+".service - simulated service\n   Active: active (running)\n   Loaded: loaded (/lib/systemd/system/"+service+".service)";
        if(["start","stop","restart","enable","disable","enable --now"].includes(action))return "模拟 systemd：已记录 "+args.join(" ")+"（不会改变真实系统服务）";
        return "systemctl: unsupported action in simulator";
      }
      case "apt":return "模拟包管理器：命令格式已接收（不会联网或安装真实软件）。";
      case "chmod":case "chown":case "usermod":case "useradd":case "groupadd":case "passwd":case "mount":case "umount":case "crontab":return "模拟操作已记录："+name+" "+args.join(" ");
      case "tar":return args.includes("-t")?"nginx/\\nnginx/nginx.conf":"模拟 tar 操作已接收："+args.join(" ");
      case "history":return history.map((x,i)=>(i+1)+"  "+x.cmd).join("\n");
      default:return "bash: "+name+": command not found in this training simulator. 输入 help 查看支持命令。";
    }
  }
  function runCommand(raw){
    const cmd=String(raw||"").trim();
    if(!cmd)return "";
    const result=execute(cmd);
    history.push({cmd});
    return result;
  }
  function getPrompt(){return "student@study-lab:"+cwd+"$";}
  function render(){
    const t=tasks[taskIndex];
    $("terminalLab").innerHTML='<div class="lab-grid"><div class="panel lab-task"><div class="chip">当前训练任务</div><h3>'+t.title+'</h3><p>'+t.desc+'</p><p class="muted">完成任务后会显示通过状态。遇到困难可以点提示。</p><button class="btn small ghost" id="labHint">给我提示</button><p id="labHintText" class="muted"></p><button class="btn small" id="labNext">下一任务</button><button class="btn small ghost" id="labReset">重置环境</button></div><div class="terminal-window"><div class="terminal-title">student@study-lab: '+esc(cwd)+' <span>SIMULATED SHELL</span></div><div id="terminalOutput" class="terminal-output" aria-live="polite"><div>Study Linux by doing. Type <b>help</b> to begin.</div></div><form id="terminalForm" class="terminal-form"><span>student@lab:$</span><input id="terminalInput" autocomplete="off" spellcheck="false" placeholder="输入命令，例如 ls -lah"><button class="btn small primary">执行</button></form></div></div>';
    $("labHint").onclick=()=>$("labHintText").textContent=t.hint;
    $("labNext").onclick=()=>{taskIndex=(taskIndex+1)%tasks.length;render();};
    $("labReset").onclick=()=>{fs=clone(root);cwd="/home/student";history=[];completedTasks={};render();};
    $("terminalForm").onsubmit=e=>{e.preventDefault();const input=$("terminalInput"),cmd=input.value;const result=execute(cmd);history.push({cmd});const line=document.createElement("div");line.className="terminal-line";line.innerHTML='<span class="terminal-prompt">$ '+esc(cmd)+'</span><pre>'+esc(out(result))+'</pre>';$("terminalOutput").appendChild(line);input.value="";$("terminalOutput").scrollTop=$("terminalOutput").scrollHeight;if(t.check(cmd)&&!completedTasks[taskIndex]){completedTasks[taskIndex]=true;const ok=document.createElement("div");ok.className="lab-success";ok.textContent="✓ 任务达成！你可以进入下一任务。";$("terminalOutput").appendChild(ok);}};
  }
  let initialized=false;
  function ensure(){if(!initialized){initialized=true;render();}}
  document.addEventListener("DOMContentLoaded",ensure);
  window.TerminalLab={render:render,ensure:ensure,runCommand:runCommand,getPrompt:getPrompt};
})();