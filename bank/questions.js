/* 题库主入口：先加载 ds.js / linux.js / java.js，再执行本文件聚合，最后 index.html 自动加载 addons */
window.EXAM_BANK = {
  meta: {
    title: "期末冲刺题库 · 数据结构 + Linux 运维 + Java 程序设计",
    updated: "2026-12-30",
    exam: {
      ds: {
        name: "数据结构（C 语言）",
        openBook: true,
        total: 100,
        sections: [
          { type: "single", name: "一、单选题", count: 20, score: 20, note: "每小题1分" },
          { type: "judge", name: "二、判断题", count: 10, score: 10, note: "每小题1分" },
          { type: "calc", name: "三、算答题", count: 5, score: 30, note: "每小题6分，考5类：时间复杂度/二叉树遍历/哈夫曼树/AOE关键路径/哈希表" },
          { type: "blank", name: "四、程序分析题", count: 5, score: 20, note: "5个分析点、每空4分，考6类算法填空" },
          { type: "essay", name: "五、论述题", count: 4, score: 20, note: "每小题5分，4小题从11个模块中抽" }
        ],
        focusList: [
          "算答题：时间复杂度、二叉树遍历、哈夫曼树、AOE网关键路径、哈希表",
          "程序分析：二叉排序树递归查找、折半查找、单链表逆置、顺序查找、二叉树层次遍历、简单选择排序",
          "论述题：时间/空间复杂度与大O、顺序vs链式、栈空栈满与循环队列假溢出、树与二叉树转换、邻接矩阵vs邻接表、DFS与BFS、Prim与Kruskal、哈希表冲突处理、二叉排序树、排序三指标、AOE关键路径"
        ],
        strategy: "开卷。单选和判断共 30 分。先熟悉基础概念，再用《数据结构期末复习习题讲解》练算答、程序分析和论述。算答写推导步骤，程序分析按空号作答，论述按题目要求逐点写。"
      },
      linux: {
        name: "Linux 操作系统与服务器运维",
        openBook: false,
        total: 100,
        duration: "120 分钟",
        sections: [
          { type: "single", name: "一、单选", count: 20, score: 20, note: "概念辨析、命令与参数对应、选项排除" },
          { type: "judge", name: "二、判断", count: 10, score: 10, note: "易混概念与绝对化表述" },
          { type: "essay", name: "三、简答", count: 3, score: 20, note: "概念表述、字段含义、服务三步" },
          { type: "op", name: "四、操作", count: 3, score: 30, note: "按步骤写出完整命令" },
          { type: "op", name: "五、应用", count: 2, score: 20, note: "写 Shell 脚本、crontab 规则" }
        ],
        focusList: [
          "四个必背：Linux 四个特点、系统四部分与 Shell 作用、passwd 七字段、rwx 与 755/644/754",
          "五套固定流程：文件五步、权限三命令、磁盘五步、网络四步、服务三步",
          "五个路径：/etc/passwd、/etc/shadow、/etc/netplan/、/etc/ssh/sshd_config、/etc/samba/smb.conf",
          "脚本骨架、crontab 一行、scp 方向、端口服务对照表"
        ],
        strategy: "闭卷。客观题30分靠辨析，主观题70分是得分主体，阅卷看「写得出」——命令要带完整参数和绝对路径、脚本要写全框架。把《Linux复习资料.pdf》的速记表 + 讲义15道真题背到能默写，尤其服务三步、网络四步、磁盘五步、crontab 一行，这些是送分模板。"
      },
      java: {
        name: "Java 程序设计",
        openBook: false,
        total: 100,
        sections: [
          { type: "single", name: "一、单项选择题", count: 10, score: 1, note: "数据类型与字面量、数组合法性、自增自减、异常类型、访问修饰符、重载重写、多态输出" },
          { type: "judge", name: "二、判断题", count: 10, score: 1, note: "float赋值、数组长度、private继承、构造方法、finally、循环变量作用域" },
          { type: "term", name: "三、名词解释", count: 5, score: 5, note: "从25个名词解释中抽5个：封装、重载、异常、多态、接口、继承、重写、抽象类、访问修饰符、static、this等" },
          { type: "read", name: "四、程序阅读题", count: 5, score: 5, note: "递归求值、多态调用、数组/值传递、String方法、try-catch、集合统计" },
          { type: "design", name: "五、综合设计题", count: 2, score: 15, note: "循环与数位统计编程(13分)、类的定义与继承多态实现(17分)，按要点给分" }
        ],
        focusList: [
          "客观题30分：38道单选+20道判断全覆盖，重点背访问修饰符表、异常类型、Integer缓存-128~127、length/size区别",
          "名词解释25分：把25个名词解释的「定义+要点」背到能默写，尤其封装/继承/多态/重写/抽象类/接口/异常",
          "程序阅读25分：16道原题逐行推结果，记住 a++先用后加、--b先减后用、父引用调重写方法、finally必执行",
          "综合设计30分：背熟14道编程题的核心骨架，尤其冒泡排序、辗转相除gcd、数位统计%10//10、Student类、Shape多态"
        ],
        strategy: "闭卷。以《Java期末复习提纲》为唯一蓝本，把 5 大模块的知识点、25 个名词解释、16 道程序阅读、14 道编程题全部练到能默写。客观题 20 分靠辨析（访问修饰符表、异常对照表、Integer 缓存必背）；名词解释 25 分按「定义+特点+例子」分点写；程序阅读 25 分逐行推输出并写清原因；综合设计 30 分先写类/方法框架再补逻辑，评分按要点给分。"
      }
    }
  },
  questions: []
};

if (window.DS_QUESTIONS) window.EXAM_BANK.questions = window.EXAM_BANK.questions.concat(window.DS_QUESTIONS);
if (window.LX_QUESTIONS) window.EXAM_BANK.questions = window.EXAM_BANK.questions.concat(window.LX_QUESTIONS);
if (window.JAVA_QUESTIONS) window.EXAM_BANK.questions = window.EXAM_BANK.questions.concat(window.JAVA_QUESTIONS);
