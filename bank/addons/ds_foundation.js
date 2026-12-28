/* 数据结构零基础拿分变式题：依据复习 PPT 与《期末复习重点》整理 */
window.EXAM_BANK_ADDONS = window.EXAM_BANK_ADDONS || [];
window.EXAM_BANK_ADDONS.push(
  {
    id: "ADD-DS-F01", subject: "ds", type: "single", point: "单链表基本结构", source: "习题讲解.pptx 第44-45页 题22 / 复习重点.docx 论述(2)", freq: 3, difficulty: 1,
    stem: "单链表的一个结点通常至少由哪两部分组成？",
    options: ["A. 数据域和指针域", "B. 数据域和矩阵域", "C. 根结点和叶结点", "D. 关键路径和权值"],
    answer: "A",
    analysis: "单链表结点包含数据域和指针域，指针域保存后继结点地址。各结点在内存中可以不连续，这是链式存储区别于顺序存储的要点。",
    quick: "链表结点 = 数据域 + 指针域"
  },
  {
    id: "ADD-DS-F02", subject: "ds", type: "single", point: "顺序表插入", source: "习题讲解.pptx 第44-45页 题22 / 复习重点.docx 论述(2)", freq: 3, difficulty: 1,
    stem: "长度为 n 的顺序表在第 1 个位置插入一个新元素，最坏情况下通常要移动多少个原有元素？",
    options: ["A. 0 个", "B. 1 个", "C. n 个", "D. n+1 个"],
    answer: "C",
    analysis: "顺序表的存储单元连续，在表头插入时原有 n 个元素都要向后移动一位，因此最坏移动 n 个元素。顺序表随机访问快，但中间插入和删除通常需要移动元素。",
    quick: "顺序表表头插入：n 个元素整体后移"
  },
  {
    id: "ADD-DS-F03", subject: "ds", type: "single", point: "栈操作", source: "习题讲解.pptx 第46-47页 题23 / 第60-61页 题30", freq: 3, difficulty: 1,
    stem: "对一个非空栈执行一次出栈操作，移出的元素来自（ ）。",
    options: ["A. 栈底", "B. 栈顶", "C. 队头", "D. 表中任意位置"],
    answer: "B",
    analysis: "栈只允许在栈顶进行插入和删除，出栈就是删除栈顶元素。栈的特点是后进先出（LIFO）。",
    quick: "出栈看栈顶，LIFO"
  },
  {
    id: "ADD-DS-F04", subject: "ds", type: "single", point: "队列操作", source: "习题讲解.pptx 第46-47页 题23 / 第60-61页 题30", freq: 3, difficulty: 1,
    stem: "普通队列的入队和出队位置分别是（ ）。",
    options: ["A. 队头入、队头出", "B. 队尾入、队尾出", "C. 队尾入、队头出", "D. 任意位置入、队头出"],
    answer: "C",
    analysis: "队列遵循先进先出（FIFO），新元素从队尾入队，最早进入的元素从队头出队。",
    quick: "队尾入，队头出，FIFO"
  },
  {
    id: "ADD-DS-F05", subject: "ds", type: "single", point: "二叉树基本性质", source: "习题讲解.pptx 第48-49页 题24 / 复习重点.docx 论述(4)", freq: 3, difficulty: 1,
    stem: "二叉树中的任意一个结点最多有多少棵子树？",
    options: ["A. 1 棵", "B. 2 棵", "C. 3 棵", "D. 任意多棵"],
    answer: "B",
    analysis: "二叉树的每个结点最多有两棵子树，并且区分左子树和右子树。没有子树的结点是叶子结点。",
    quick: "二叉树：最多两棵，分左、右"
  },
  {
    id: "ADD-DS-F06", subject: "ds", type: "single", point: "二叉树遍历", source: "习题讲解.pptx 第8-13页 题4-6", freq: 3, difficulty: 1,
    stem: "二叉树先序遍历的访问顺序是（ ）。",
    options: ["A. 根、左、右", "B. 左、根、右", "C. 左、右、根", "D. 根、右、左"],
    answer: "A",
    analysis: "先序遍历的固定顺序是根—左子树—右子树。中序是左—根—右，后序是左—右—根。",
    quick: "先序：根左右；中序：左根右；后序：左右根"
  },
  {
    id: "ADD-DS-F07", subject: "ds", type: "single", point: "二叉排序树查找", source: "习题讲解.pptx 第66-67页 题33 / 复习重点.docx 论述(9)", freq: 3, difficulty: 1,
    stem: "在二叉排序树中查找目标关键字时，若目标值小于当前结点值，下一步应进入（ ）。",
    options: ["A. 左子树", "B. 右子树", "C. 根结点的父结点", "D. 任意叶子结点"],
    answer: "A",
    analysis: "二叉排序树满足左子树关键字小于根、右子树关键字大于根。因此目标小于当前结点就向左走，目标大于当前结点就向右走。",
    quick: "BST：小走左，大走右，相等成功"
  },
  {
    id: "ADD-DS-F08", subject: "ds", type: "single", point: "二叉树层次遍历", source: "习题讲解.pptx 第40-41页 题20 / 复习重点.docx 程序分析(5)", freq: 3, difficulty: 1,
    stem: "二叉树按从上到下、从左到右逐层访问结点时，通常使用哪种辅助结构？",
    options: ["A. 栈", "B. 队列", "C. 哈希表", "D. 递归栈以外的数组排序"],
    answer: "B",
    analysis: "层次遍历需要先处理先进入的一层结点，再处理其孩子，符合先进先出，因此使用队列。程序中通常是左孩子入队、右孩子入队。",
    quick: "层次遍历 = BFS = 队列"
  },
  {
    id: "ADD-DS-F09", subject: "ds", type: "single", point: "邻接表", source: "习题讲解.pptx 第54-55页 题27 / 复习重点.docx 论述(5)", freq: 2, difficulty: 1,
    stem: "使用邻接表表示图时，一个顶点的所有邻接边通常存放在（ ）。",
    options: ["A. 该顶点对应的边表中", "B. 一个 n×n 的连续矩阵中", "C. 栈底的固定位置", "D. 哈夫曼编码表中"],
    answer: "A",
    analysis: "邻接表为每个顶点建立一条边表，表中记录与该顶点相邻的顶点和边的信息。它的空间复杂度为 O(n+e)，适合稀疏图。",
    quick: "邻接表：每个顶点挂一条边表，空间 O(n+e)"
  },
  {
    id: "ADD-DS-F10", subject: "ds", type: "single", point: "时间复杂度", source: "习题讲解.pptx 第2-3页 题1 / 复习重点.docx 算答题(1)", freq: 3, difficulty: 1,
    stem: "程序段 for (i=1; i<=n; i++) x++; 的时间复杂度是（ ）。",
    options: ["A. O(1)", "B. O(log n)", "C. O(n)", "D. O(n²)"],
    answer: "C",
    analysis: "循环体执行 n 次，基本操作次数与 n 成正比，因此时间复杂度为 O(n)。",
    quick: "单层循环跑 n 次 = O(n)"
  },
  {
    id: "ADD-DS-J01", subject: "ds", type: "judge", point: "顺序与链式存储", source: "习题讲解.pptx 第44-45页 题22 / 复习重点.docx 论述(2)", freq: 3, difficulty: 1,
    stem: "顺序存储要求逻辑相邻的元素也存放在物理上相邻的连续单元中。（  ）",
    answer: "对",
    analysis: "顺序存储利用连续存储单元保存线性表，逻辑相邻通常对应物理相邻，因此可以按下标随机访问。",
    quick: "顺序存储：逻辑相邻、物理也相邻"
  },
  {
    id: "ADD-DS-J02", subject: "ds", type: "judge", point: "顺序与链式存储", source: "习题讲解.pptx 第44-45页 题22 / 复习重点.docx 论述(2)", freq: 3, difficulty: 1,
    stem: "链式存储的第 i 个元素可以像数组一样直接用下标在 O(1) 时间内访问。（  ）",
    answer: "错",
    analysis: "链式存储结点地址不一定连续，通常要从头结点沿指针逐个寻找第 i 个结点，按序号访问一般为 O(n)，不能像顺序表一样随机存取。",
    quick: "链表不能按下标随机取，查第 i 个要沿指针走"
  },
  {
    id: "ADD-DS-J03", subject: "ds", type: "judge", point: "栈与队列", source: "习题讲解.pptx 第46-47页 题23 / 第60-61页 题30", freq: 3, difficulty: 1,
    stem: "栈的插入和删除都在栈顶进行。（  ）",
    answer: "对",
    analysis: "栈是运算受限的线性表，只允许在同一端即栈顶进行入栈和出栈。",
    quick: "栈：一端操作，栈顶进出"
  },
  {
    id: "ADD-DS-J04", subject: "ds", type: "judge", point: "二叉树遍历", source: "习题讲解.pptx 第8-13页 题4-6", freq: 3, difficulty: 1,
    stem: "非空二叉树先序遍历的第一个被访问结点一定是根结点。（  ）",
    answer: "对",
    analysis: "先序遍历的定义就是根—左—右，所以非空二叉树先序序列的第一个结点必为根。",
    quick: "先序的第一个就是根"
  },
  {
    id: "ADD-DS-J05", subject: "ds", type: "judge", point: "图遍历", source: "习题讲解.pptx 第54-55页 题27 / 复习重点.docx 论述(6)", freq: 3, difficulty: 1,
    stem: "广度优先搜索（BFS）通常使用队列，深度优先搜索（DFS）通常使用栈或递归。（  ）",
    answer: "对",
    analysis: "BFS 按层逐个扩展，先进先出，使用队列；DFS 一路深入后回退，后进先出，可用栈或递归调用实现。图遍历还应使用 visited 标记。",
    quick: "BFS→队列；DFS→栈/递归"
  },
  {
    id: "ADD-DS-J06", subject: "ds", type: "judge", point: "排序稳定性", source: "习题讲解.pptx 第62-63页 题31 / 复习重点.docx 论述(10)", freq: 2, difficulty: 1,
    stem: "稳定排序要求关键字相等的两个记录排序后仍保持原来的先后次序。（  ）",
    answer: "对",
    analysis: "稳定性只关心相等关键字记录的相对次序是否保持。直接插入、冒泡、归并通常是稳定排序，快速排序通常不稳定。",
    quick: "稳定 = 相等关键字的先后次序不变"
  },
  {
    id: "ADD-DS-C01", subject: "ds", type: "calc", point: "时间复杂度", source: "习题讲解.pptx 第2-3页 题1 / 复习重点.docx 算答题(1)", freq: 3, difficulty: 1,
    stem: "写出基本操作 s++ 的执行次数与时间复杂度。\n```\nfor (i = 1; i <= n; i++)\n    for (j = 1; j <= i; j++)\n        s++;\n```",
    answer: "s++ 执行 n(n+1)/2 次，时间复杂度为 O(n²)。",
    analysis: "内层执行次数为 i，总代价为 1+2+…+n=n(n+1)/2，因此保留最高阶项得到 T(n)=O(n²)。卷面写出求和式即可得主要步骤分。",
    quick: "三角求和 1+…+n = n(n+1)/2 → O(n²)"
  },
  {
    id: "ADD-DS-C02", subject: "ds", type: "calc", point: "时间复杂度", source: "习题讲解.pptx 第2-3页 题1 / 复习重点.docx 算答题(1)", freq: 3, difficulty: 1,
    stem: "分析下列程序段的时间复杂度。\n```\nfor (i = 1; i <= n; i++)\n    for (j = 1; j <= 5; j++)\n        s++;\n```",
    answer: "O(n)",
    analysis: "内层循环固定执行 5 次，外层执行 n 次，基本操作共 5n 次。去掉常数 5 后，时间复杂度为 O(n)。",
    quick: "固定次数 5 视为常数，5n → O(n)"
  },
  {
    id: "ADD-DS-C03", subject: "ds", type: "calc", point: "二叉树遍历", source: "习题讲解.pptx 第8-13页 题4-6 / 复习重点.docx 算答题(2)", freq: 3, difficulty: 1,
    stem: "写出下图的先序、中序和后序遍历序列。\n```\n    A\n   / \\\n  B   C\n   \\\n    D\n```",
    answer: "先序 A B D C。中序 B D A C。后序 D B C A。",
    analysis: "从 A 画分界，左子树里 B 没有左孩子，右孩子是 D。先序和中序在这个左子树里都读 B D，后序读 D B。再把 A 按根—左—右、左—根—右、左—右—根分别放到正确的位置。",
    quick: "根的位置决定先、中、后。每棵子树都重复同一规则。"
  },
  {
    id: "ADD-DS-C04", subject: "ds", type: "calc", point: "哈希表", source: "习题讲解.pptx 第26-31页 题13-15 / 复习重点.docx 算答题(5)", freq: 2, difficulty: 2,
    stem: "哈希函数为 H(key)=key mod 5，表长为 5，采用线性探测。依次插入 12、7、9 到空表。写出下标 0～4 的最终内容，并在各关键字等概率被查找的前提下，计算成功查找的平均查找长度 ASL。",
    answer: "下标0:-，1:-，2:12，3:7，4:9；ASL=(1+2+1)/3=4/3≈1.33",
    analysis: "12 mod 5=2，放入下标2；7 mod 5=2 发生冲突，向后探测到下标3；9 mod 5=4，放入下标4。成功查找比较次数分别为 1、2、1，所以 ASL=4/3≈1.33。",
    quick: "线性探测：冲突就向后找；ASL=成功比较次数总和/记录数"
  },
  {
    id: "ADD-DS-C05", subject: "ds", type: "calc", point: "折半查找", source: "习题讲解.pptx 第34-35页 题17 / 复习重点.docx 程序分析(2)", freq: 3, difficulty: 1,
    stem: "有序表为 [3,7,9,12,15,20]，用折半查找查找 12。按程序中 mid=lo+(hi-lo)/2 的规则写出依次比较的关键字。",
    answer: "9、15、12",
    analysis: "初始 lo=0、hi=5，mid=2 比较 9，目标更大，lo=3；再取 mid=4 比较 15，目标更小，hi=3；最后 mid=3 比较 12，查找成功。",
    quick: "二分每次缩一半：9→15→12"
  },
  {
    id: "ADD-DS-E01", subject: "ds", type: "essay", point: "二叉树遍历", source: "习题讲解.pptx 第8-13页 题4-6 / 复习重点.docx 算答题(2)", freq: 3, difficulty: 1,
    stem: "用最短答案写出二叉树先序、中序、后序三种遍历的访问顺序，并说明二叉排序树用哪种遍历可得到递增序列。",
    answer: "先序：根—左—右；中序：左—根—右；后序：左—右—根。二叉排序树用中序遍历得到递增序列。",
    analysis: "这是遍历题的固定送分模板。看到“先根”就写根—左—右，看到“根在中间”就写左—根—右，看到“根最后”就写左—右—根。BST 的左根右顺序正好对应关键字递增。",
    quick: "先根后：根左右 / 左根右 / 左右根；BST中序递增"
  },
  {
    id: "ADD-DS-E02", subject: "ds", type: "essay", point: "哈夫曼树", source: "习题讲解.pptx 第14-19页 题7-9 / 复习重点.docx 算答题(3)", freq: 2, difficulty: 1,
    stem: "简述哈夫曼树的构造规则，并写出带权路径长度 WPL 的计算式。",
    answer: "每次选当前权值最小的两棵树合并为新树，新树权值为两者之和，重复到只剩一棵树。WPL=Σ(叶子权值×该叶子到根的路径长度)。",
    analysis: "构造时始终合并最小的两个权值，才能使权值大的叶子更靠近根、权值小的叶子路径更长，从而使 WPL 最小。左右分支标 0、1 可得到哈夫曼编码，左右互换时编码可能不同但 WPL 不变。",
    quick: "哈夫曼：每次合并最小两棵；WPL=Σw×路径长"
  },
  {
    id: "ADD-DS-B01", subject: "ds", type: "blank", point: "折半查找", source: "习题讲解.pptx 第34-35页 题17", freq: 3, difficulty: 1,
    stem: "对升序数组做折半查找。若中间值小于目标，补上更新左边界的语句。\n```\nif (a[mid] < target) {\n    ______;\n}\n```",
    answer: "lo = mid + 1",
    analysis: "a[mid] 和它左侧的元素都小于 target，下一轮的区间从 mid 后一个下标开始。把 lo 更新为 mid + 1 可保证区间缩小。",
    quick: "中间值小于目标，向右找，左边界移到 mid + 1。"
  },
  {
    id: "ADD-DS-B02", subject: "ds", type: "blank", point: "单链表逆置", source: "习题讲解.pptx 第36-37页 题18", freq: 3, difficulty: 1,
    stem: "单链表逆置时，prev 指向已逆置部分的第一个结点，now 指向正在处理的结点。已经保存 now 原来的后继，填一行代码，让 now 的 next 指向 prev。\n```\nNode *next = now->next;\n______;\nprev = now;\nnow = next;\n```",
    answer: "now->next = prev",
    analysis: "now->next 是 now 指向下一结点的指针。先用 next 留住后继，再把 now->next 改指向 prev。最后让 prev 和 now 分别更新到新的链头和待处理结点。",
    quick: "先存后继，再反转箭头，最后移指针。"
  },
  {
    id: "ADD-DS-C06", subject: "ds", type: "calc", point: "AOE网与关键路径", source: "习题讲解.pptx 第20-21页 题10 / 第64-65页 题32", freq: 3, difficulty: 1,
    stem: "从 S 开工到 T 完工有两条路径，边权为各活动的天数。S→A 为 2 天、A→T 为 5 天，S→B 为 4 天、B→T 为 1 天。两条路径可同时开工，T 要等两路都完成。求总工期和关键路径。",
    answer: "总工期 7 天，关键路径 S→A→T。",
    analysis: "上路需要 2+5=7 天，下路需要 4+1=5 天。T 在第 max(7,5)=7 天才能发生，最长的 S→A→T 就是关键路径。",
    quick: "先把每条路径的边权相加，再取总长度最大的路径。"
  }
);
