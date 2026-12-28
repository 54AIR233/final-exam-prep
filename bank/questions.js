/* 题库主入口：先加载 ds.js / linux.js，再执行本文件聚合，最后 index.html 自动加载 addons */
window.EXAM_BANK = {
  meta: {
    title: "期末冲刺题库 · 数据结构 + Linux 运维",
    updated: "2026-12-28",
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
        strategy: "开卷。30分客观题靠稳，70分主观题全在《数据结构期末复习习题讲解.pptx》33道题里，考前把 calc / blank / essay 三类题的标准答案各抄一遍、记住开卷定位页码，考场直接翻 PPT 对应页默写。算答题按步骤写推导，程序分析看清空号，论述题按点分条写满。"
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
      }
    }
  },
  questions: []
};

if (window.DS_QUESTIONS) window.EXAM_BANK.questions = window.EXAM_BANK.questions.concat(window.DS_QUESTIONS);
if (window.LX_QUESTIONS) window.EXAM_BANK.questions = window.EXAM_BANK.questions.concat(window.LX_QUESTIONS);
