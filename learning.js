/* Contextual study expansions shown after answering a question. */
(function () {
  "use strict";
  const guides = [
    { keys:["ls与文件类型","文件与目录","查看与写入"], title:"文件查看：别死背参数，按任务选命令", body:"ls 负责列目录；cat 适合短文件；less 适合长文件并可搜索；head/tail 看首尾；tail -f 跟踪持续写入的日志。ls -lh 的 h 只是把字节转换成 K/M/G 等易读单位，不代表隐藏文件。", example:"ls -lah\nless /var/log/syslog\n tail -n 50 -f app.log", traps:["-a 显示隐藏项，-A 不显示 . 和 ..","-d 看目录本身；-R 递归进入子目录","tail -f 适合持续追踪日志，Ctrl+C 结束"] },
    { keys:["复制移动删除"], title:"文件操作：先判断对象是文件还是目录", body:"cp 复制、mv 移动/改名、rm 删除。目录复制通常加 -r；需要尽量保留权限、时间等属性时用 cp -a。mv 不需要 -r。删除命令不会自动进入回收站。", example:"cp -r source/ backup/\ncp -a project/ project.bak/\nmv old.txt new.txt", traps:["cp -p 保留权限和时间；cp -a 更完整地保留属性","rm -r 递归删除；rm -f 不提示强制删除","重要目录先 pwd、ls 确认位置，不要盲目 rm -rf"] },
    { keys:["查找与统计"], title:"find 和 grep：按文件属性找 vs 按内容找", body:"find 从目录树中按名称、类型、大小、时间等属性筛文件；grep 在文件内容中搜索文本。二者常组合：find 找到文件，再交给 grep 或其他命令处理。", example:"find /var/log -type f -name '*.log'\ngrep -Rni 'error' /var/log\nfind . -type f -name '*.conf' -exec grep -n 'Port' {} \\;", traps:["grep -r 递归目录；-n 显示行号；-i 忽略大小写","find -type f 是普通文件，-type d 是目录","管道传递标准输出；需要处理文件名列表时可用 -exec"] },
    { keys:["重定向与管道"], title:"标准输入、输出、错误：理解编号就不容易混", body:"进程默认有三个流：0 标准输入、1 标准输出、2 标准错误。> 覆盖文件，>> 追加；2> 单独重定向错误；2>&1 将错误流指向当前标准输出目标。管道 | 把前一命令的标准输出交给后一命令。", example:"echo hello > a.txt\necho again >> a.txt\ncommand >out.log 2>&1\nps aux | grep nginx", traps:["重定向顺序有意义：>file 2>&1 与 2>&1 >file 不等价","管道默认不自动传递前一条命令的 stderr","tee 可一边显示一边写入文件"] },
    { keys:["用户管理命令","三个账户文件"], title:"用户与组：把账户、主组、附加组分开", body:"/etc/passwd 是用户基本信息；/etc/shadow 是密码哈希及期限；/etc/group 是组信息。useradd 创建用户，passwd 设置密码，usermod 修改用户，id/groups 验证所属组。", example:"sudo useradd -m -s /bin/bash alice\nsudo passwd alice\nsudo usermod -aG sudo alice\nid alice", traps:["-aG 是追加附加组；只写 -G 会替换附加组列表","useradd -m 才明确创建主目录","修改组后，用户已有登录会话可能需要重新登录才体现新组"] },
    { keys:["权限三组九位","chmod与umask","属主与属组"], title:"权限：数字法、符号法和目录权限", body:"r=4、w=2、x=1，分别对属主/属组/其他三组求和。普通文件的 x 表示可执行；目录的 x 表示可进入/遍历，目录的 w 通常要配合 x 才能创建或删除其中条目。", example:"chmod 754 script.sh\nchmod u+x script.sh\nchown alice:dev file.txt\numask 022", traps:["754 = rwx r-x r--；755 = rwx r-x r-x","umask 022 常见新文件 644、目录 755（按默认基准权限屏蔽）","chmod 改权限，chown 改属主/属组"] },
    { keys:["认盘","创建文件系统","挂载与卸载","fstab"], title:"磁盘题按流水线写：识别→分区→格式化→挂载→持久化", body:"先 lsblk 认清设备，再按题目要求分区；mkfs 创建文件系统会破坏目标分区原有数据；mount 将文件系统接入目录树；/etc/fstab 用于开机自动挂载。实操前先确认设备名和备份。", example:"lsblk -f\nsudo mkfs.ext4 /dev/sdb1\nsudo mkdir -p /mnt/data\nsudo mount /dev/sdb1 /mnt/data\nsudo blkid /dev/sdb1", traps:["mount 设备在前、挂载点在后","df -h 看已挂载空间；lsblk 看块设备结构","fstab 修改后用 mount -a 验证，先备份"] },
    { keys:["服务管理"], title:"systemd 服务：运行状态和开机自启是两件事", body:"start/stop/restart/reload 控制当前运行状态；enable/disable 控制开机是否自动启动。status 查看详情，is-active 可用于脚本判断当前是否运行。", example:"sudo systemctl start nginx\nsudo systemctl enable nginx\nsudo systemctl enable --now nginx\nsystemctl status nginx\njournalctl -u nginx -f", traps:["enable 不保证当前已经启动；start 不保证重启后自动启动","enable --now 同时设置自启并立即启动","reload 需要服务支持重新加载配置；不支持时考虑 restart"] },
    { keys:["apt与dpkg"], title:"APT：索引更新不等于软件升级", body:"apt 是高层包管理器，能从软件源获取包并处理依赖；dpkg 是底层工具，常用于安装本地 deb 包。update 刷新软件包索引，upgrade 才升级已安装的软件。", example:"sudo apt update\napt list --upgradable\nsudo apt upgrade\nsudo apt install nginx\ndpkg -l | grep nginx", traps:["apt update 不会直接升级已安装软件","remove 通常保留配置；purge 连配置一起删除","dpkg -i 安装本地包时可能需要 apt 处理依赖"] },
    { keys:["网络基础","SSH服务","scp文件传输","DNS与解析文件"], title:"网络排障：从地址到路由，再到端口和服务", body:"ip addr 看接口地址，ip route 看路由，ping 粗测连通性，ss 看监听端口，dig/nslookup 查 DNS。SSH 服务端常用 openssh-server，默认 TCP 22；scp 按“源→目标”传文件。", example:"ip addr\nip route\nping -c 4 1.1.1.1\nss -tlnp\nsudo systemctl status ssh", traps:["能 ping 通 IP 不代表 DNS 正常；能解析域名也不代表服务端口开放","scp 上传：本地路径在前；下载：远程路径在前","ss -tlnp 看 TCP 监听，-u 可看 UDP"] },
    { keys:["crontab"], title:"crontab：五个时间字段先背顺序", body:"用户 crontab 常见格式：分、时、日、月、周、命令。* 表示任意值；*/n 表示每隔 n 个单位。注意系统级 /etc/crontab 通常多一个运行用户字段。", example:"crontab -e\n30 2 * * * /home/alice/backup.sh\ncrontab -l", traps:["30 2 * * * 表示每天 02:30","定时任务尽量写命令绝对路径并处理输出日志","cron 环境变量比交互 Shell 少，不要依赖别名和当前目录"] },
    { keys:["Shell脚本骨架","条件测试"], title:"Shell 脚本：记结构比记整段代码有效", body:"常见脚本骨架是 shebang、变量、条件/循环、退出码。$? 是上一条命令退出状态，0 通常表示成功；[ ] 内侧必须留空格；整数比较用 -eq/-gt 等。", example:"#!/bin/bash\nif [ -f /etc/passwd ]; then\n  echo exists\nelse\n  echo missing\nfi", traps:["#!/bin/bash 指定解释器，不代表以 root 运行","变量赋值等号两边不能有空格；引用变量用 $name","source 在当前 Shell 执行；./script 在子进程执行"] },
    { keys:["线性表基本概念","顺序表插入","链表基本操作"], title:"线性表：逻辑关系相同，存储方式不同", body:"线性表是 n 个元素构成的有限序列，是逻辑结构；顺序表用连续存储空间，支持按下标 O(1) 访问，但中间插入/删除常需移动元素；链表通过指针链接结点，已知位置时插入删除方便，但按位查找需遍历 O(n)。", example:"顺序表：表头插入需移动原有 n 个元素\n单链表：已知前驱 p，插入 s：s->next=p->next; p->next=s;", traps:["线性表不等于顺序表","链表插入 O(1) 的前提是已拿到插入位置的前驱指针","顺序表随机访问 O(1)，链表按位访问 O(n)"] },
    { keys:["栈与队列","循环队列与假溢出"], title:"栈和队列：先看出入规则，再模拟过程", body:"栈 LIFO（后进先出），队列 FIFO（先进先出）。循环队列常通过牺牲一个数组单元区分队空和队满：队空 front==rear，队满 (rear+1)%MaxSize==front，最大存储 MaxSize-1 个元素。", example:"栈：push A, push B, pop → B\n循环队列容量 M，牺牲一格后可存 M-1 个元素", traps:["BFS 用队列；DFS 常用栈或递归","循环队列的 front/rear 具体定义依教材实现，做题先看约定","不要把数组长度和实际可存元素数混为一谈"] },
    { keys:["二叉树基本性质","二叉树遍历","树的性质"], title:"树与二叉树：公式要配合层数定义", body:"深度为 h 的满二叉树最多 2^h-1 个结点（根为第 1 层）；n 个结点的树有 n-1 条边。三种遍历：先序根左右、中序左根右、后序左右根。", example:"先序：根→左→右\n中序：左→根→右\n后序：左→右→根", traps:["若根所在层计为第 0 层，公式表达会变化，先确认题目定义","由先序+中序或后序+中序通常可唯一确定二叉树（结点值需唯一）","完全二叉树与满二叉树不是同一个概念"] },
    { keys:["邻接矩阵与邻接表","DFS与BFS"], title:"图：存储结构和遍历算法一起记", body:"邻接矩阵空间 O(n²)，查两顶点是否相邻方便；邻接表空间 O(n+e)，更适合稀疏图。BFS 借助队列按层访问；DFS 借助递归或栈向深处探索。", example:"稀疏图优先考虑邻接表\nBFS：入队起点→出队访问→未访问邻接点入队", traps:["无向图每条边通常在邻接表中出现两次","遍历顺序可能受邻接点排列顺序影响","BFS 在无权图中可求从起点出发的最短边数路径"] },
    { keys:["排序稳定性","排序算法"], title:"排序：复杂度、稳定性、适用场景分开记", body:"稳定性关注相同关键字记录的相对顺序是否保持。快速排序平均 O(n log n)、最坏 O(n²)；归并排序 O(n log n) 且稳定；堆排序 O(n log n) 通常不稳定；简单插入/冒泡/选择通常 O(n²)，但插入和冒泡的稳定性通常为稳定。", example:"稳定：冒泡、直接插入、归并\n通常不稳定：快速、堆、简单选择", traps:["稳定性不代表速度快慢","快速排序最坏情况 O(n²)，不要只背平均复杂度","选择排序即使关键字相同，也可能因交换改变相对次序"] }
  ];
  function pick(q) {
    const p = String(q.point || "");
    return guides.find(g => g.keys.some(k => p.includes(k) || k.includes(p))) ||
      (q.subject === "linux" ? guides[0] : guides[11]);
  }
  window.StudyExtras = {
    render: function (q, visible) {
      if (!visible) return "";
      const g = pick(q);
      const related = (window.EXAM_BANK && window.EXAM_BANK.questions || []).concat(window.EXAM_BANK_ADDONS || [])
        .filter(x => x.id !== q.id && x.subject === q.subject && (x.point === q.point || x.point.toLowerCase().includes(q.point.toLowerCase()) || q.point.toLowerCase().includes(x.point.toLowerCase())));
      return '<div class="study-extra"><div class="extra-head"><span>知识拓展 · 不止记住这一题</span><span class="chip">'+(related.length ? related.length+" 道相关题" : "知识框架")+'</span></div><h4>'+g.title+'</h4><p>'+g.body+'</p><pre>'+g.example+'</pre><ul>'+g.traps.map(x=>"<li>"+x+"</li>").join("")+'</ul><div class="extra-actions"><button class="btn small" data-related-point="'+q.subject+'|'+encodeURIComponent(q.point)+'">练同考点题（'+related.length+'）</button><button class="btn small ghost" data-related-search="'+encodeURIComponent(q.point)+'">查看考点速记</button></div></div>';
    },
    bind: function (area) {
      area.querySelectorAll("[data-related-point]").forEach(b => b.addEventListener("click", function () {
        const parts = b.dataset.relatedPoint.split("|");
        window.dispatchEvent(new CustomEvent("study-related-practice", { detail: { subject: parts[0], point: decodeURIComponent(parts.slice(1).join("|")) } }));
      }));
      area.querySelectorAll("[data-related-search]").forEach(b => b.addEventListener("click", function () {
        window.dispatchEvent(new CustomEvent("study-related-cheat", { detail: { query: decodeURIComponent(b.dataset.relatedSearch) } }));
      }));
    }
  };
})();