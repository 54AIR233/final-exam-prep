/* 数据结构题库（C 语言，开卷笔试）——依据《数据结构期末复习习题讲解.pptx》与《期末复习重点.docx》 */
window.DS_QUESTIONS = [
  /* ================= 一、单选题 ================= */
  {
    id: "DS-S01", subject: "ds", type: "single", point: "时间复杂度", source: "习题讲解.pptx 题26 / 复习重点.docx 论述(1)", freq: 3, difficulty: 1,
    stem: "评价算法效率普遍采用大 O 记号，而不是精确的语句执行次数，主要原因是（  ）",
    options: ["A. 精确次数无法计算", "B. 大 O 反映规模增长趋势，与平台与常数因子无关，便于横向比较", "C. 大 O 能给出精确运行时间（秒）", "D. 精确次数只和算法本身有关，与机器无关"],
    answer: "B",
    analysis: "精确次数依赖机器、语言、编译器与输入细节，难以统一；大 O 只反映规模 n 增大时的量级趋势，忽略常数系数与低阶项，与平台和常数因子无关，便于比较。如 3n²+5n+100 与 0.5n³ 分别为 O(n²)、O(n³)，n 增大后甲更优。",
    quick: "大O = 增长趋势，去常数、去低阶"
  },
  {
    id: "DS-S02", subject: "ds", type: "single", point: "顺序与链式存储", source: "习题讲解.pptx 题22 / 复习重点.docx 论述(2)", freq: 3, difficulty: 1,
    stem: "关于顺序存储结构，下列说法正确的是（  ）",
    options: ["A. 插入删除无需移动元素", "B. 可随机存取，时间复杂度 O(1)", "C. 存储空间必须连续且大小随表长动态变化无需预分配", "D. 不能按序号直接访问"],
    answer: "B",
    analysis: "顺序存储用连续单元、逻辑相邻即物理相邻，可随机存取 O(1)；插入删除需移动元素 O(n)；须预分配空间，适合存取频繁、表长稳定的场景。",
    quick: "顺序：连续、随机存取O(1)、增删O(n)"
  },
  {
    id: "DS-S03", subject: "ds", type: "single", point: "顺序与链式存储", source: "习题讲解.pptx 题22", freq: 2, difficulty: 1,
    stem: "链式存储结构适合的应用场景是（  ）",
    options: ["A. 表长固定、以按序号随机查询为主", "B. 频繁在任意位置插入和删除记录", "C. 要求 O(1) 随机存取任意元素", "D. 必须占用连续内存"],
    answer: "B",
    analysis: "链式存储结点含数据域与指针域，物理可不连续；插入删除只改指针 O(1)（已知前驱），空间按需分配，不能随机存取，适合增删频繁、表长变化大的场景。",
    quick: "链式：改指针O(1)、按需分配、不能随机取"
  },
  {
    id: "DS-S04", subject: "ds", type: "single", point: "栈与队列", source: "习题讲解.pptx 题23 / 复习重点.docx 论述(3)", freq: 3, difficulty: 1,
    stem: "表达式括号匹配（最近压入的左括号最先被匹配）应采用的数据结构是（  ）",
    options: ["A. 栈（LIFO）", "B. 队列（FIFO）", "C. 无序链表", "D. 邻接表"],
    answer: "A",
    analysis: "栈是后进先出（LIFO），只能在栈顶插入删除；括号匹配要求最近压入的先匹配，正符合后进先出。打印服务「先提交先打印」则用队列（FIFO）。",
    quick: "括号匹配→栈；先来先服务→队列"
  },
  {
    id: "DS-S05", subject: "ds", type: "single", point: "栈与队列", source: "习题讲解.pptx 题23 / 题30", freq: 3, difficulty: 1,
    stem: "栈和队列共同的结构特点是（  ）",
    options: ["A. 都是先进先出", "B. 都是运算受限的线性表", "C. 都只能在表的一端操作", "D. 都是非线性结构"],
    answer: "B",
    analysis: "栈（LIFO，栈顶插入删除）与队列（FIFO，队尾入队头出）都是运算受限的线性表。A 只属队列，C 只属栈。",
    quick: "栈=限制端点的线性表，队列同理"
  },
  {
    id: "DS-S06", subject: "ds", type: "single", point: "栈空栈满", source: "习题讲解.pptx 题30 / 复习重点.docx 论述(3)", freq: 3, difficulty: 2,
    stem: "顺序栈用数组 base 为底，栈顶指针 top 指向栈顶元素的下一个位置，则栈空条件是（  ）",
    options: ["A. top == base", "B. top == base + stacksize", "C. top - base == stacksize", "D. top == NULL"],
    answer: "A",
    analysis: "top 指向栈顶元素的下一个位置：栈空 top==base；栈满 top-base==stacksize。注意题干「指向下一个位置」决定了栈空是相等而非差 1。",
    quick: "top 指下一位置：空 top==base，满 top-base==stacksize"
  },
  {
    id: "DS-S07", subject: "ds", type: "single", point: "循环队列与假溢出", source: "习题讲解.pptx 题30 / 复习重点.docx 论述(3)", freq: 3, difficulty: 2,
    stem: "循环队列采用牺牲一个存储单元的约定（数组容量 MaxSize），其队满判定条件是（  ）",
    options: ["A. front == rear", "B. (rear + 1) % MaxSize == front", "C. rear == MaxSize - 1", "D. (rear - front + MaxSize) % MaxSize == MaxSize"],
    answer: "B",
    analysis: "牺牲一个单元区分队空队满：队空 front==rear；队满 (rear+1)%MaxSize==front；元素个数 (rear-front+MaxSize)%MaxSize，最多存 MaxSize-1 个。",
    quick: "循环队列：空 front==rear，满 (rear+1)%M==front"
  },
  {
    id: "DS-S08", subject: "ds", type: "single", point: "循环队列与假溢出", source: "习题讲解.pptx 题30", freq: 3, difficulty: 2,
    stem: "顺序队列中，队尾指针 rear 已到数组末端，但数组前部因出队已空出可用单元却无法再利用，这种现象称为（  ）",
    options: ["A. 真溢出", "B. 假溢出", "C. 死锁", "D. 栈溢出"],
    answer: "B",
    analysis: "假溢出。根源是入队 rear++、出队 front++ 都向数组高端单向移动、不能回绕。解决办法是改用循环队列（取模实现回绕）。",
    quick: "rear到头但前面有空位 = 假溢出 → 循环队列"
  },
  {
    id: "DS-S09", subject: "ds", type: "single", point: "树的性质", source: "数据结构基础知识点（补充）", freq: 2, difficulty: 2,
    stem: "在一棵非空二叉树中，若叶子结点数为 n0、度为 2 的结点数为 n2，则必有（  ）",
    options: ["A. n0 = n2", "B. n0 = n2 + 1", "C. n0 = n2 - 1", "D. n0 = 2n2"],
    answer: "B",
    analysis: "设总结点 n = n0 + n1 + n2，边数 = n - 1 = n1 + 2·n2，两式相减得 n0 = n2 + 1。这是二叉树最常用的性质，开卷可直接由「边数=结点数-1」推。",
    quick: "二叉树 n0 = n2 + 1"
  },
  {
    id: "DS-S10", subject: "ds", type: "single", point: "树与二叉树", source: "习题讲解.pptx 题24 / 复习重点.docx 论述(4)", freq: 3, difficulty: 2,
    stem: "关于普通树与二叉树的差别，下列说法正确的是（  ）",
    options: ["A. 二叉树每个结点可有任意多个孩子", "B. 普通树区分左右子树，二叉树不区分", "C. 二叉树每个结点最多两棵子树且区分左右，普通树孩子数任意且不区分左右", "D. 普通树一定不能转换为二叉树"],
    answer: "C",
    analysis: "二叉树是每个结点最多两棵子树且区分左右的有序树；普通树结点可有任意多个孩子且不区分左右。当各结点孩子次序确定时，普通树可唯一转换为一棵二叉树；任何二叉树可唯一转换为树或森林。",
    quick: "二叉树：最多2孩、分左右；普通树：不分左右"
  },
  {
    id: "DS-S11", subject: "ds", type: "single", point: "孩子兄弟表示法", source: "习题讲解.pptx 题24 / 复习重点.docx 论述(4)", freq: 3, difficulty: 2,
    stem: "用孩子—兄弟表示法（二叉链表）存储普通树时，结点的两个指针分别指向（  ）",
    options: ["A. 左孩子和右孩子", "B. 第一个孩子和下一个兄弟", "C. 父结点和第一个孩子", "D. 长子和次子"],
    answer: "B",
    analysis: "孩子—兄弟表示法每个结点除数据域外设两个指针：一个指向第一个孩子，另一个指向下一个兄弟。转换步骤：相邻兄弟加连线；每个结点只保留与第一个孩子的连线；以根为轴顺时针旋转一定角度。",
    quick: "孩子兄弟法：左指针=第一个孩子，右指针=下一个兄弟"
  },
  {
    id: "DS-S12", subject: "ds", type: "single", point: "哈夫曼树", source: "习题讲解.pptx 题7-9 / 复习重点.docx 算答题(3)", freq: 3, difficulty: 2,
    stem: "关于哈夫曼树（最优二叉树），下列说法错误的是（  ）",
    options: ["A. 权值越大的叶子结点离根越近", "B. 哈夫曼树中没有度为 1 的结点", "C. 哈夫曼树的带权路径长度 WPL 最小", "D. 哈夫曼编码一定是等长编码"],
    answer: "D",
    analysis: "哈夫曼编码是不等长的前缀编码：权值大的字符码长短、权值小的码长长，因此不是等长编码。构造法：每次选权值最小的两棵子树合并，直到只剩一棵，WPL = Σ(权值 × 路径长度)。",
    quick: "哈夫曼：小权先合并，大权离根近，WPL最小，不等长前缀码"
  },
  {
    id: "DS-S13", subject: "ds", type: "single", point: "邻接矩阵与邻接表", source: "习题讲解.pptx 题27 / 复习重点.docx 论述(5)", freq: 3, difficulty: 2,
    stem: "某社交网络用户数很多、每人平均好友只有几十个（稀疏图），存储好友关系宜采用（  ）",
    options: ["A. 邻接矩阵，判边 O(1)", "B. 邻接表，空间 O(n+e) 省空间", "C. 顺序栈", "D. 哈夫曼树"],
    answer: "B",
    analysis: "邻接矩阵判边 O(1)、实现简单，但空间 O(n²)，适合稠密图；邻接表空间 O(n+e)、省空间，判边需扫描该顶点的边表最坏 O(该顶点度)，适合稀疏图。用户多好友少属稀疏图，选邻接表。",
    quick: "稠密图→邻接矩阵；稀疏图→邻接表"
  },
  {
    id: "DS-S14", subject: "ds", type: "single", point: "DFS与BFS", source: "习题讲解.pptx 题27 / 复习重点.docx 论述(6)", freq: 3, difficulty: 2,
    stem: "图遍历中，「一路深入、走不通再回退」和「一层一层向外扩散」分别对应（  ）",
    options: ["A. BFS、DFS", "B. DFS、BFS", "C. Prim、Kruskal", "D. 折半查找、顺序查找"],
    answer: "B",
    analysis: "一路深入、走不通回退 = 深度优先搜索 DFS，类比树的先序遍历；一层层向外扩散 = 广度优先搜索 BFS，类比树的层序遍历。图可能有环、多条路径到同一顶点，需 visited 标记避免重复访问；不连通时需从每个未访问顶点重新启动。",
    quick: "DFS≈先序(一路深入)；BFS≈层序(逐层)，图要 visited"
  },
  {
    id: "DS-S15", subject: "ds", type: "single", point: "Prim与Kruskal", source: "习题讲解.pptx 题29 / 复习重点.docx 论述(7)", freq: 3, difficulty: 2,
    stem: "当无向带权图的边非常密集（稠密图）时，求最小生成树更适合采用（  ）",
    options: ["A. Prim 算法（邻接矩阵实现 O(n²)，与边数无关）", "B. Kruskal 算法（主要开销 O(e log e)）", "C. 快速排序", "D. 折半查找"],
    answer: "A",
    analysis: "Prim 从顶点出发，邻接矩阵实现复杂度 O(n²) 与边数无关，适合稠密图；Kruskal 从边出发、按权值排序，复杂度 O(e log e)，边少越快，适合稀疏图。两者所得最小生成树总权值相同，但树形态可能不唯一。",
    quick: "Prim→稠密图O(n²)；Kruskal→稀疏图O(e log e)"
  },
  {
    id: "DS-S16", subject: "ds", type: "single", point: "哈希表", source: "习题讲解.pptx 题28 / 复习重点.docx 论述(8)", freq: 3, difficulty: 2,
    stem: "用除留余数法构造哈希函数 H(key)=key mod p 时，对模数 p 的要求是（  ）",
    options: ["A. p 必须等于表长", "B. p 取不大于表长且尽量接近表长的素数", "C. p 必须是 2 的幂", "D. p 任意取值均可"],
    answer: "B",
    analysis: "除留余数法 H(key)=key mod p，p 取不大于表长且尽量接近表长的素数，可减少冲突。其他构造方法还有平方取中法、数字分析法等。",
    quick: "除留余数：p≤表长、尽量接近表长的素数"
  },
  {
    id: "DS-S17", subject: "ds", type: "single", point: "哈希表", source: "习题讲解.pptx 题28 / 复习重点.docx 论述(8)", freq: 3, difficulty: 2,
    stem: "关于哈希冲突处理方法，下列说法正确的是（  ）",
    options: ["A. 开放定址法把同义词挂成链表", "B. 链地址法在表内另找空位", "C. 开放定址法（线性探测、二次探测）在表内另找空位，链地址法把同义词挂成链表", "D. 哈希函数构造得足够好就不会有冲突"],
    answer: "C",
    analysis: "开放定址法（线性探测、二次探测）冲突时在哈希表内按探测序列另找空位；链地址法把同关键字地址的元素挂成一条链表。冲突不可避免，只能尽量减少并妥善处理。",
    quick: "开放定址=表内找空位；链地址=挂链表"
  },
  {
    id: "DS-S18", subject: "ds", type: "single", point: "哈希表", source: "习题讲解.pptx 题28 / 复习重点.docx 论述(8)", freq: 3, difficulty: 2,
    stem: "哈希表的负载因子 α = 填入记录数 / 表长，关于 α 对查找效率的影响，正确的是（  ）",
    options: ["A. α 越大表越空、冲突越少、查找越快", "B. α 越大表越满、冲突越多、查找长度越长", "C. α 与查找效率完全无关", "D. α 必须恒等于 1"],
    answer: "B",
    analysis: "α 越大表中记录越满、冲突越多、查找长度（ASL）越长。因此装填到一定程度常需扩容并重新散列。",
    quick: "α越大→越满→冲突越多→ASL越长"
  },
  {
    id: "DS-S19", subject: "ds", type: "single", point: "二叉排序树", source: "习题讲解.pptx 题33 / 复习重点.docx 论述(9)", freq: 3, difficulty: 2,
    stem: "对一棵二叉排序树做（  ）遍历，得到的序列一定是有序递增的",
    options: ["A. 先序", "B. 中序", "C. 后序", "D. 层次"],
    answer: "B",
    analysis: "二叉排序树：左子树所有结点关键字 < 根 < 右子树所有结点关键字，且左右子树本身也是二叉排序树。中序（左-根-右）遍历自然得到递增序列。",
    quick: "BST 中序遍历 = 递增序列"
  },
  {
    id: "DS-S20", subject: "ds", type: "single", point: "二叉排序树", source: "习题讲解.pptx 题33", freq: 3, difficulty: 2,
    stem: "若关键字按有序（如字母顺序）依次插入一棵二叉排序树，树会退化成单枝树，此时查找时间复杂度为（  ）",
    options: ["A. O(1)", "B. O(log₂n)", "C. O(n)", "D. O(n log n)"],
    answer: "C",
    analysis: "按序插入使 BST 退化为单枝树、深度为 n，查找长度 O(n)（等同顺序查找）。接近满二叉树时深度约 log₂n+1、查找 O(log₂n)（等同折半查找）。为保证效率应使左右子树高度接近、树高控制在 O(log₂n)。",
    quick: "BST 平衡→O(log₂n)；退化单枝→O(n)"
  },
  {
    id: "DS-S21", subject: "ds", type: "single", point: "排序三指标", source: "习题讲解.pptx 题25 / 复习重点.docx 论述(10)", freq: 3, difficulty: 2,
    stem: "排序算法的「稳定性」是指（  ）",
    options: ["A. 算法在任何输入下时间相同", "B. 相等关键字元素的相对先后顺序在排序后保持不变", "C. 排序结果始终唯一", "D. 占用空间不随 n 变化"],
    answer: "B",
    analysis: "稳定性指相等关键字的相对次序是否保持。稳定排序：直接插入、冒泡、归并；不稳定：简单选择、快速、希尔、堆排序。评价排序看时间复杂度（最好/平均/最坏）、空间复杂度、稳定性三项指标。",
    quick: "稳定：插冒归；不稳定：选快希堆"
  },
  {
    id: "DS-S22", subject: "ds", type: "single", point: "排序三指标", source: "习题讲解.pptx 题25 / 题31", freq: 3, difficulty: 2,
    stem: "关于快速排序与归并排序，下列说法正确的是（  ）",
    options: ["A. 两者都稳定", "B. 快排稳定、归并不稳定", "C. 快排平均 O(n log n) 但不稳定、最坏 O(n²)；归并稳定、恒 O(n log n) 但需 O(n) 辅助空间", "D. 归并排序最坏 O(n²)"],
    answer: "C",
    analysis: "快速排序平均/最好 O(n log n)、最坏 O(n²)，辅助空间平均 O(log n)、最坏 O(n)（递归栈），不稳定；归并排序稳定，时间恒 O(n log n)，需 O(n) 辅助空间。内存充足且要求相等元素保持原序时应选归并。",
    quick: "快排：快但不稳、最坏n²；归并：稳、恒nlogn、费O(n)空间"
  },
  {
    id: "DS-S23", subject: "ds", type: "single", point: "排序三指标", source: "习题讲解.pptx 题31", freq: 2, difficulty: 2,
    stem: "若要求总分相同的学生保持原有先后顺序，下列排序算法中不能满足的是（  ）",
    options: ["A. 直接插入排序", "B. 冒泡排序", "C. 归并排序", "D. 快速排序"],
    answer: "D",
    analysis: "直接插入、冒泡、归并都是稳定排序，能保持相等元素原有先后次序；快速排序不稳定，不能满足。",
    quick: "要稳定→避开快排/选择/希尔/堆"
  },
  {
    id: "DS-S24", subject: "ds", type: "single", point: "排序三指标", source: "习题讲解.pptx 题31", freq: 2, difficulty: 2,
    stem: "直接插入排序在初始序列已经有序（最好情况）时的时间复杂度为（  ）",
    options: ["A. O(1)", "B. O(n)", "C. O(n log n)", "D. O(n²)"],
    answer: "B",
    analysis: "直接插入排序平均和最坏 O(n²)，最好 O(n)（初始已有序，每趟只需比较一次不移动）。冒泡排序带「本趟无交换即结束」优化时最好也是 O(n)。",
    quick: "插入/冒泡：最好O(n)，平均最坏O(n²)"
  },
  {
    id: "DS-S25", subject: "ds", type: "single", point: "AOE网与关键路径", source: "习题讲解.pptx 题32 / 复习重点.docx 论述(11)", freq: 3, difficulty: 2,
    stem: "AOE 网中从源点到汇点的最长路径称为（  ），其长度等于（  ）",
    options: ["A. 关键路径；工程最短总工期", "B. 最短路径；工程最长总工期", "C. 关键路径；工程最长总工期", "D. 最小生成树；总造价"],
    answer: "A",
    analysis: "AOE 网以顶点表示事件、有向边表示活动、边权表示活动持续时间，是带权有向无环图。从源点到汇点的最长路径为关键路径，长度等于工程最短总工期，路径上的活动为关键活动。",
    quick: "AOE关键路径=最长路径=最短总工期"
  },
  {
    id: "DS-S26", subject: "ds", type: "single", point: "AOE网与关键路径", source: "习题讲解.pptx 题32", freq: 3, difficulty: 2,
    stem: "项目经理发现工期要延误，应优先压缩（  ）",
    options: ["A. 任意活动", "B. 关键路径上的关键活动", "C. 权值最小的活动", "D. 不在关键路径上的活动"],
    answer: "B",
    analysis: "关键活动延误必拖累总工期，故应优先压缩关键路径上的关键活动来缩短工期；压缩非关键活动对总工期无影响。",
    quick: "赶工期只压关键活动"
  },
  {
    id: "DS-S27", subject: "ds", type: "single", point: "查找算法", source: "习题讲解.pptx 题17", freq: 2, difficulty: 1,
    stem: "折半查找（二分查找）能够正确进行的前提条件是（  ）",
    options: ["A. 采用链式存储", "B. 表中元素按关键字有序且采用顺序存储", "C. 元素个数必须是偶数", "D. 关键字互不相同且为字符"],
    answer: "B",
    analysis: "折半查找要求顺序存储（可随机存取中间元素）且按关键字有序。循环条件 lo<=hi，中点 mid=lo+(hi-lo)/2（防溢出），相等返回 mid，arr[mid]>goal 则 hi=mid-1，否则 lo=mid+1。",
    quick: "二分 = 有序 + 顺序存储；mid=lo+(hi-lo)/2"
  },
  {
    id: "DS-S28", subject: "ds", type: "single", point: "程序分析", source: "习题讲解.pptx 题18", freq: 2, difficulty: 2,
    stem: "不带头结点的单链表就地逆置时，遍历过程中用 tmp 暂存后继的目的是（  ）",
    options: ["A. 防止修改 now->next 后丢失原后继结点", "B. 释放结点空间", "C. 统计链表长度", "D. 交换数据域"],
    answer: "A",
    analysis: "逆置核心三步：① tmp=now->next（暂存后继）；② now->next=prev，prev=now（前移 prev）；③ now=tmp（前移 now）。若不先存后继，改 now->next 后原链表后半段就断了。",
    quick: "逆置三步：存后继、反转指针、双指针前移"
  },
  {
    id: "DS-S29", subject: "ds", type: "single", point: "时间复杂度", source: "习题讲解.pptx 题1", freq: 2, difficulty: 2,
    stem: "程序段 for(i=1;i<=n;i++) for(j=1;j<=n;j=j*3) s++; 的时间复杂度是（  ）",
    options: ["A. O(n)", "B. O(n log₃n)", "C. O(n²)", "D. O(log₃n)"],
    answer: "B",
    analysis: "外层 i 执行 n 次；内层 j 每次乘 3，执行 ⌊log₃n⌋+1 次即 O(log₃n)；乘法法则 T(n)=n·O(log₃n)=O(n log₃n)。",
    quick: "j=j*3 → O(log₃n)，乘外层 n"
  },
  {
    id: "DS-S30", subject: "ds", type: "single", point: "时间复杂度", source: "习题讲解.pptx 题3", freq: 2, difficulty: 3,
    stem: "程序段 for(i=1;i<=n;i++) for(j=1;j<=i+1;j++) for(k=1;k<=j;k++) x++; 的时间复杂度是（  ）",
    options: ["A. O(n²)", "B. O(n³)", "C. O(n log n)", "D. O(n^2.5)"],
    answer: "B",
    analysis: "T(n)=Σ(i=1..n)Σ(j=1..i+1) j = Σ(i=1..n) (i+1)(i+2)/2 ≈ n³/6，故 T(n)=O(n³)。",
    quick: "三层受约束循环 → O(n³)"
  },
  /* ---- 以下依据教材电子课件补充的高频概念客观题（课件与复习题同源） ---- */
  {
    id: "DS-S31", subject: "ds", type: "single", point: "算法五特征", source: "电子课件 第1章 P23", freq: 3, difficulty: 1,
    stem: "下列不属于算法五个特征的是（  ）",
    options: ["A. 有穷性", "B. 确定性", "C. 可无限循环", "D. 有零个或多个输入"],
    answer: "C",
    analysis: "算法五个特征：有穷性、确定性、可行性、有输入（零个或多个）、有输出（一个或多个）。算法必须在有穷步后结束，不能无限循环。",
    quick: "五特征：有穷/确定/可行/输入/输出"
  },
  {
    id: "DS-S32", subject: "ds", type: "single", point: "逻辑结构与存储结构", source: "电子课件 第1章", freq: 3, difficulty: 1,
    stem: "关于算法与数据结构的关系，下列说法正确的是（  ）",
    options: ["A. 算法设计依赖存储结构，实现依赖逻辑结构", "B. 算法的设计取决于数据的逻辑结构，算法的实现依赖于采用的存储结构", "C. 算法与逻辑结构、存储结构都无关", "D. 逻辑结构决定存储结构，二者一一对应"],
    answer: "B",
    analysis: "算法设计取决于数据的逻辑结构，算法实现依赖于数据采用的存储结构；同一逻辑结构可采用不同存储结构，运算在逻辑结构上定义、在物理结构上实现。",
    quick: "设计看逻辑，实现看存储"
  },
  {
    id: "DS-S33", subject: "ds", type: "single", point: "带头结点链表", source: "电子课件 第2章 P30-32", freq: 3, difficulty: 2,
    stem: "带头结点的单链表 L 为空表的判定条件是（  ）",
    options: ["A. L == NULL", "B. L->next == NULL", "C. L->data == 0", "D. L->next == L"],
    answer: "B",
    analysis: "带头结点时头指针 L 始终指向头结点（不为 NULL），空表即头结点的指针域为空：L->next==NULL。不带头结点时空表才是 L==NULL。这是选择题高频陷阱。",
    quick: "带头结点空表 L->next==NULL；不带头 L==NULL"
  },
  {
    id: "DS-S34", subject: "ds", type: "single", point: "循环链表", source: "电子课件 第2章 P51", freq: 2, difficulty: 2,
    stem: "用尾指针 R 标识的单向循环链表，将另一个用尾指针 R2 标识的循环链表接在其后，时间复杂度为（  ）",
    options: ["A. O(1)", "B. O(n)", "C. O(n²)", "D. O(log n)"],
    answer: "A",
    analysis: "尾指针 R 指向尾结点，R->next 即头结点，能直接定位首尾，无需遍历，连接操作 O(1)。若只有头指针，需先遍历找尾结点 O(n)。",
    quick: "循环链表用尾指针标识，首尾都能 O(1) 取到"
  },
  {
    id: "DS-S35", subject: "ds", type: "single", point: "顺序与链式存储", source: "电子课件 第2章", freq: 2, difficulty: 2,
    stem: "关于顺序表与链表的存储密度，下列说法正确的是（  ）",
    options: ["A. 顺序表存储密度低于链表", "B. 顺序表存储密度高于链表", "C. 两者存储密度相同", "D. 存储密度与存储结构无关"],
    answer: "B",
    analysis: "存储密度 = 数据元素所占存储量 / 结点总存储量。顺序表只存数据不存指针，存储密度为 1；链表结点还要存指针域，存储密度小于 1。故顺序表存储密度更高。",
    quick: "顺序表无指针域→密度=1，链表有指针域→密度<1"
  },
  {
    id: "DS-S36", subject: "ds", type: "single", point: "顺序与链式存储", source: "电子课件 第2章", freq: 2, difficulty: 2,
    stem: "在含 n 个元素的顺序表中，插入一个新元素平均需要移动的元素个数约为（  ）",
    options: ["A. n", "B. n/2", "C. n²", "D. 1"],
    answer: "B",
    analysis: "在第 i 个位置（1≤i≤n+1）插入需移动 n−i+1 个元素，等概率平均移动 (n+(n−1)+…+0)/(n+1) = n/2 个；删除平均移动 (n−1)/2 个。插入、删除时间复杂度均为 O(n)。",
    quick: "顺序表插入平均移 n/2，删除平均移 (n−1)/2"
  },
  {
    id: "DS-S37", subject: "ds", type: "single", point: "双向链表", source: "电子课件 第2章 P53", freq: 2, difficulty: 1,
    stem: "在双向链表中，已知某结点 p，查找其直接前驱结点的时间复杂度为（  ）",
    options: ["A. O(1)", "B. O(n)", "C. O(log n)", "D. O(n²)"],
    answer: "A",
    analysis: "双向链表结点有前驱指针域，p->prior 直接得到前驱 O(1)；单链表找前驱需从头遍历 O(n)。代价是每个结点多一个指针域。",
    quick: "双向链表找前驱 O(1)，单链表 O(n)"
  },
  {
    id: "DS-S38", subject: "ds", type: "single", point: "树的性质", source: "电子课件 第5章", freq: 3, difficulty: 2,
    stem: "一棵深度为 k 的二叉树最多有（  ）个结点；第 i 层（i≥1）最多有（  ）个结点",
    options: ["A. 2^k − 1；2^(i−1)", "B. 2^k；2^i", "C. 2^(k−1)；2^(i−1)", "D. 2^k − 1；2^i"],
    answer: "A",
    analysis: "二叉树性质1：第 i 层最多 2^(i−1) 个结点（i≥1）；性质2：深度为 k 的二叉树最多 2^k − 1 个结点（满二叉树时取到）。另有性质3：叶子数 n0 = 度为2的结点数 n2 + 1。",
    quick: "第i层≤2^(i−1)，深k总共≤2^k−1，n0=n2+1"
  },
  {
    id: "DS-S39", subject: "ds", type: "single", point: "邻接矩阵与邻接表", source: "电子课件 第6章 P8/附录", freq: 2, difficulty: 1,
    stem: "一个有 n 个顶点、e 条边的无向图，采用邻接表存储时，所有边表结点总数为（  ）",
    options: ["A. e", "B. 2e", "C. n", "D. n+e"],
    answer: "B",
    analysis: "无向图每条边 (u,v) 同时出现在 u 和 v 的两个边表中，故边表结点总数为 2e；有向图为 e（每条弧只出一个顶点）。邻接表空间 O(n+e) 即由此而来。",
    quick: "无向图邻接表边结点=2e，有向图=e"
  },

  /* ================= 二、判断题 ================= */
  {
    id: "DS-J01", subject: "ds", type: "judge", point: "时间复杂度", source: "习题讲解.pptx 题26", freq: 3, difficulty: 1,
    stem: "算法的时间复杂度就是该算法在特定机器上精确执行语句的次数。（  ）",
    answer: "错",
    analysis: "错。时间复杂度是执行时间随规模 n 增长的渐近趋势，用大 O 忽略常数系数与低阶项，与机器/编译器无关；精确次数依赖平台与输入，不用于横向比较。",
    quick: "时间复杂度≠精确次数"
  },
  {
    id: "DS-J02", subject: "ds", type: "judge", point: "栈与队列", source: "习题讲解.pptx 题30", freq: 2, difficulty: 1,
    stem: "栈和队列都是运算受限的线性表。（  ）",
    answer: "对",
    analysis: "对。二者元素间都是线性关系，只是插入删除操作被限制：栈限栈顶（LIFO），队列限队尾入队头出（FIFO）。",
    quick: "栈/队列=受限线性表 ✓"
  },
  {
    id: "DS-J03", subject: "ds", type: "judge", point: "循环队列与假溢出", source: "习题讲解.pptx 题30", freq: 3, difficulty: 2,
    stem: "循环队列牺牲一个数组单元，是为了区分队空与队满。（  ）",
    answer: "对",
    analysis: "对。牺牲一个单元后：队空 front==rear，队满 (rear+1)%MaxSize==front，二者判定条件不冲突，最多存放 MaxSize-1 个元素。",
    quick: "牺牲一格 = 区分空/满 ✓"
  },
  {
    id: "DS-J04", subject: "ds", type: "judge", point: "树与二叉树", source: "习题讲解.pptx 题24", freq: 3, difficulty: 2,
    stem: "任意一棵普通树（孩子次序确定时）都能唯一转换为一棵二叉树，反之任意一棵二叉树也可唯一转换为树或森林。（  ）",
    answer: "对",
    analysis: "对。这是树与二叉树之间的转换定理，借助孩子—兄弟表示法实现。",
    quick: "树⇄二叉树 可唯一互转 ✓"
  },
  {
    id: "DS-J05", subject: "ds", type: "judge", point: "哈夫曼树", source: "习题讲解.pptx 题7-9", freq: 2, difficulty: 1,
    stem: "哈夫曼树中，权值越大的叶子结点离根越远。（  ）",
    answer: "错",
    analysis: "错。每次合并权值最小的两棵子树，权值越大越晚被合并，因此离根越近，从而带权路径长度 WPL 最小。",
    quick: "大权离根近 ✗(题说远)"
  },
  {
    id: "DS-J06", subject: "ds", type: "judge", point: "邻接矩阵与邻接表", source: "习题讲解.pptx 题27", freq: 2, difficulty: 1,
    stem: "用邻接矩阵存储图时，判断任意两个顶点之间是否有边的时间复杂度为 O(1)。（  ）",
    answer: "对",
    analysis: "对。邻接矩阵是二维数组，直接查 matrix[u][v] 即可 O(1) 判边，代价是空间 O(n²)。",
    quick: "矩阵判边O(1) ✓"
  },
  {
    id: "DS-J07", subject: "ds", type: "judge", point: "DFS与BFS", source: "习题讲解.pptx 题27", freq: 2, difficulty: 1,
    stem: "图的广度优先搜索（BFS）类比于树的先序遍历。（  ）",
    answer: "错",
    analysis: "错。BFS 类比树的层序遍历（用队列），DFS 才类比树的先序遍历（用栈/递归）。",
    quick: "DFS≈先序，BFS≈层序"
  },
  {
    id: "DS-J08", subject: "ds", type: "judge", point: "DFS与BFS", source: "习题讲解.pptx 题27", freq: 3, difficulty: 1,
    stem: "图遍历时通常需要 visited 数组标记已访问顶点，以防有环或有多条路径到达同一顶点时重复访问。（  ）",
    answer: "对",
    analysis: "对。树无环且连通，遍历天然不重复；图可能有环、可能不连通，故需 visited 标记，并从每个未访问顶点重新启动遍历。",
    quick: "图有环→必须 visited ✓"
  },
  {
    id: "DS-J09", subject: "ds", type: "judge", point: "排序三指标", source: "习题讲解.pptx 题25 / 题31", freq: 3, difficulty: 1,
    stem: "快速排序是一种稳定的排序算法。（  ）",
    answer: "错",
    analysis: "错。快速排序不稳定（划分时可能交换相等元素的相对位置）；直接插入、冒泡、归并才是稳定的。",
    quick: "快排不稳定 ✗"
  },
  {
    id: "DS-J10", subject: "ds", type: "judge", point: "Prim与Kruskal", source: "习题讲解.pptx 题29", freq: 2, difficulty: 2,
    stem: "对同一个无向连通带权图，Prim 算法与 Kruskal 算法得到的最小生成树总权值一定相同，但树的具体形态可能不同。（  ）",
    answer: "对",
    analysis: "对。二者都依据最小生成树性质，所得总权值相同（最小且唯一），但当存在多棵最小生成树时形态可能不同。",
    quick: "总权值相同，形态可不同 ✓"
  },
  {
    id: "DS-J11", subject: "ds", type: "judge", point: "哈希表", source: "习题讲解.pptx 题28", freq: 2, difficulty: 1,
    stem: "只要哈希函数设计得足够好，就可以完全避免哈希冲突。（  ）",
    answer: "错",
    analysis: "错。关键字集合通常远大于哈希表地址空间，冲突不可避免，只能通过良好哈希函数减少、并通过开放定址或链地址处理。",
    quick: "冲突不可避免，只能减少与处理 ✗"
  },
  {
    id: "DS-J12", subject: "ds", type: "judge", point: "顺序与链式存储", source: "习题讲解.pptx 题22", freq: 2, difficulty: 1,
    stem: "顺序存储结构在任意位置插入或删除元素时不需要移动其他元素。（  ）",
    answer: "错",
    analysis: "错。顺序存储插入删除需移动元素，平均 O(n)；只有链式存储改指针即可 O(1)（已知前驱）。",
    quick: "顺序增删要移元素 ✗"
  },
  {
    id: "DS-J13", subject: "ds", type: "judge", point: "AOE网与关键路径", source: "习题讲解.pptx 题32", freq: 3, difficulty: 1,
    stem: "AOE 网中关键路径的长度等于完成该工程所需的最短总工期。（  ）",
    answer: "对",
    analysis: "对。关键路径是源点到汇点的最长路径，其长度正是工程的最短总工期；关键路径上任一关键活动延误都会拖延总工期。",
    quick: "最长路径=最短工期 ✓"
  },
  /* ---- 以下依据教材电子课件补充的高频概念判断题 ---- */
  {
    id: "DS-J14", subject: "ds", type: "judge", point: "算法五特征", source: "电子课件 第1章 P23", freq: 2, difficulty: 1,
    stem: "算法可以没有输入，但必须至少有一个输出。（  ）",
    answer: "对",
    analysis: "对。算法有零个或多个输入，但一定要有一个或多个输出（结果）；同时须满足有穷性、确定性、可行性。",
    quick: "输入可0个，输出≥1个 ✓"
  },
  {
    id: "DS-J15", subject: "ds", type: "judge", point: "带头结点链表", source: "电子课件 第2章 P31", freq: 3, difficulty: 2,
    stem: "带头结点的单链表和不带头结点的单链表，空表判定条件相同。（  ）",
    answer: "错",
    analysis: "错。带头结点：L->next==NULL；不带头结点：L==NULL。二者判定条件不同，头结点的引入正是为了统一空表与非空表的操作。",
    quick: "带头L->next==NULL，不带头L==NULL ✗"
  },
  {
    id: "DS-J16", subject: "ds", type: "judge", point: "循环链表", source: "电子课件 第2章 P49", freq: 2, difficulty: 2,
    stem: "循环链表中判断到达表尾的条件是结点的指针域为 NULL。（  ）",
    answer: "错",
    analysis: "错。循环链表尾结点的指针域指向头结点（不为 NULL），判断表尾的条件是 p->next==头指针（或 p==尾指针），而不是 NULL。",
    quick: "循环链表尾指针指回头结点，不是NULL ✗"
  },
  {
    id: "DS-J17", subject: "ds", type: "judge", point: "树的性质", source: "电子课件 第5章", freq: 2, difficulty: 2,
    stem: "完全二叉树中，度为 1 的结点最多只有一个。（  ）",
    answer: "对",
    analysis: "对。完全二叉树按从上到下、从左到右编号，叶子只可能出现在最下层和次下层，故度为 1 的结点最多一个（且必是最后一个非叶结点）。",
    quick: "完全二叉树度为1的结点 ≤1 ✓"
  },

  /* ================= 三、算答题（对应 PPT 题1-15） ================= */
  {
    id: "DS-C01", subject: "ds", type: "calc", point: "时间复杂度", source: "习题讲解.pptx 第2-3页 题1", freq: 3, difficulty: 2,
    stem: "分析下列程序段的时间复杂度，要求写出推导过程：\n```c\ns = 0;\nfor (i = 1; i <= n; i++)\n    for (j = 1; j <= n; j = j * 3)\n        s++;\n```",
    answer: "T(n) = O(n log₃n)",
    analysis: "推导（可直接默写）：\n1. 外层 i 从 1 到 n，执行 n 次。\n2. 内层 j 初值 1、每次乘 3，满足 j≤n 的执行次数为 ⌊log₃n⌋+1，即 O(log₃n)。\n3. 由乘法法则 T(n) = n · O(log₃n) = O(n log₃n)。",
    quick: "开卷翻 PPT 第3页；j=j*3 → log₃n，再乘 n"
  },
  {
    id: "DS-C02", subject: "ds", type: "calc", point: "时间复杂度", source: "习题讲解.pptx 第4-5页 题2", freq: 3, difficulty: 3,
    stem: "分析下列程序段的时间复杂度，要求写出推导过程：\n```c\nfor (i = 1; i <= n; i++)\n    for (j = 1; j * j <= 2 * i; j++)\n        x++;\n```",
    answer: "T(n) = O(n^(3/2))（即 O(n√n)）",
    analysis: "推导：\n1. 外层 i 执行 n 次。\n2. 内层条件 j² ≤ 2i，即 j ≤ √(2i)，约 √i 量级，第 i 次外层执行约 √(2i) ≈ √2·√i 次。\n3. 总次数 ≈ √1 + √2 + … + √n，共 n 项，越往后越接近 √n，整体量级 n × √n = n^(3/2)。\n4. 常数 2 不影响数量级，故 T(n) = O(n^(3/2))。",
    quick: "开卷翻 PPT 第5页公式图；j²≤2i → √i，求和 → n^(3/2)"
  },
  {
    id: "DS-C03", subject: "ds", type: "calc", point: "时间复杂度", source: "习题讲解.pptx 第6-7页 题3", freq: 3, difficulty: 3,
    stem: "分析下列程序段的时间复杂度，要求写出推导过程：\n```c\nfor (i = 1; i <= n; i++)\n    for (j = 1; j <= i + 1; j++)\n        for (k = 1; k <= j; k++)\n            x++;\n```",
    answer: "T(n) = O(n³)",
    analysis: "推导：\n1. 外层 i 共 n 次；中层 j 受 i 约束，第 i 次执行 i+1 次；内层 k 受 j 约束，执行 j 次。\n2. T(n) = Σ(i=1..n) Σ(j=1..i+1) Σ(k=1..j) 1 = Σ(i=1..n) Σ(j=1..i+1) j = Σ(i=1..n) (i+1)(i+2)/2 ≈ n³/6。\n3. 故 T(n) = O(n³)。",
    quick: "开卷翻 PPT 第7页公式图；三层受约束 → n³/6 → O(n³)"
  },
  {
    id: "DS-C04", subject: "ds", type: "calc", point: "二叉树遍历", source: "习题讲解.pptx 第8-9页 题4", freq: 3, difficulty: 2,
    stem: "已知一棵二叉树的先序序列为 A B D G I E C F H，中序序列为 I G D B E A C F H。请写出它的后序序列。\n（开卷提示：该树形见《习题讲解.pptx》第8页）",
    answer: "后序：I G D E B H F C A",
    analysis: "先序定根、中序分左右，递归即可还原整棵树，再按「左-右-根」写后序：\n先序 A B D G I E C F H；中序 I G D B E A C F H；后序 I G D E B H F C A。\n技巧：由先序+中序可唯一确定二叉树；由后序+中序也可；但先序+后序不能唯一确定。",
    quick: "开卷直接翻 PPT 第9页抄；先序定根、中序分左右"
  },
  {
    id: "DS-C05", subject: "ds", type: "calc", point: "二叉树遍历", source: "习题讲解.pptx 第10-11页 题5", freq: 3, difficulty: 2,
    stem: "已知一棵二叉树的先序序列为 A B D G C E F H，中序序列为 D G B A E C F H。请写出它的后序序列。\n（开卷提示：该树形见《习题讲解.pptx》第10页）",
    answer: "后序：G D B E H F C A",
    analysis: "由先序+中序还原树：\n先序 A B D G C E F H；中序 D G B A E C F H；后序 G D B E H F C A。\n（对应三序：先序 A B D G C E F H；中序 D G B A E C F H；后序 G D B E H F C A）",
    quick: "开卷直接翻 PPT 第11页抄"
  },
  {
    id: "DS-C06", subject: "ds", type: "calc", point: "二叉树遍历", source: "习题讲解.pptx 第12-13页 题6", freq: 3, difficulty: 3,
    stem: "已知一棵二叉树的先序序列为 A B D H I E C F G J，中序序列为 H D I B E A F C J G。请写出它的后序序列。\n（开卷提示：该树形见《习题讲解.pptx》第12页）",
    answer: "后序：H I D E B F J G C A",
    analysis: "先序 A B D H I E C F G J；中序 H D I B E A F C J G；后序 H I D E B F J G C A。\n遍历口诀：先序=根左右、中序=左根右、后序=左右根。递归划分左/右子树即可。",
    quick: "开卷直接翻 PPT 第13页抄"
  },
  {
    id: "DS-C07", subject: "ds", type: "calc", point: "哈夫曼树", source: "习题讲解.pptx 第14-15页 题7", freq: 3, difficulty: 2,
    stem: "设字符集及其权值为 a:3，b:5，c:6，d:7，e:9，f:12，g:15，h:18。请构造哈夫曼树，写出各字符的哈夫曼编码（左0右1），并计算 WPL。",
    answer: "编码（左0右1）：a:0100，b:0101，c:1110，d:1111，e:011，f:110，g:00，h:10；WPL = 213（答案不唯一）",
    analysis: "构造步骤：每次从权值集合中选最小的两棵子树合并，新结点权值为二者之和，重复至只剩一棵。\n合并顺序：3+5=8，6+7=13，8+9=17，12+13=25，15+17=32，18+25=43，32+43=75。\nWPL = Σ(权值 × 编码长度) = 3×4+5×4+6×4+7×4+9×3+12×3+15×2+18×2 = 213。\n注：左右子树约定不同，编码会不同，但 WPL 唯一。",
    quick: "开卷翻 PPT 第15页；WPL=213，编码不唯一但WPL唯一"
  },
  {
    id: "DS-C08", subject: "ds", type: "calc", point: "哈夫曼树", source: "习题讲解.pptx 第16-17页 题8", freq: 3, difficulty: 2,
    stem: "设字符集及其权值为 a:2，b:3，c:5，d:7，e:9，f:11，g:13，h:17，i:20。请构造哈夫曼树，写出各字符的哈夫曼编码（左0右1），并计算 WPL。",
    answer: "编码（左0右1）：a:10010，b:10011，c:1000，d:1110，e:1111，f:101，g:110，h:00，i:01；WPL = 255（答案不唯一）",
    analysis: "每次选最小两棵合并：2+3=5，5+5=10，7+9=16，10+11=21，13+16=29，17+20=37，21+29=50，37+50=87。\nWPL = Σ(权值×码长) = 255。编码依左右约定可能不同，WPL 唯一。",
    quick: "开卷翻 PPT 第17页；WPL=255"
  },
  {
    id: "DS-C09", subject: "ds", type: "calc", point: "哈夫曼树", source: "习题讲解.pptx 第18-19页 题9", freq: 3, difficulty: 3,
    stem: "设字符集及其权值为 a:1，b:3，c:4，d:6，e:8，f:10，g:12，h:15，i:18，j:22。请构造哈夫曼树，写出各字符的哈夫曼编码（左0右1），并计算 WPL。",
    answer: "编码（左0右1）：a:00010，b:00011，c:0000，d:1010，e:1011，f:001，g:100，h:110，i:111，j:01；WPL = 301（答案不唯一）",
    analysis: "每次选最小两棵合并，直到只剩一棵；按左0右1自根向叶子读出编码。\nWPL = Σ(权值×码长) = 301。编码不唯一，WPL 唯一。",
    quick: "开卷翻 PPT 第19页；WPL=301"
  },
  {
    id: "DS-C10", subject: "ds", type: "calc", point: "AOE网与关键路径", source: "习题讲解.pptx 第20-21页 题10", freq: 3, difficulty: 3,
    stem: "某工程 AOE 网边数据如下（顶点表示事件，边权为工期/天）：\nV1→V2(2)，V1→V3(3)，V1→V4(2)，V2→V5(3)，V3→V5(4)，V3→V6(3)，V4→V6(2)，V5→V7(4)，V6→V7(5)，V5→V8(3)，V7→V8(4)。\n求工程总工期、关键活动与关键路径。",
    answer: "总工期 15 天；关键活动：V1→V3、V3→V5、V3→V6、V5→V7、V6→V7、V7→V8；关键路径两条：V1→V3→V5→V7→V8、V1→V3→V6→V7→V8（均长15）",
    analysis: "正拓扑序求 ve：ve(V1)=0，ve(V2)=2，ve(V3)=3，ve(V4)=2，ve(V5)=max(2+3,3+4)=7，ve(V6)=max(3+3,2+2)=6，ve(V7)=max(7+4,6+5)=11，ve(V8)=max(7+3,11+4)=15，总工期 15 天。\n逆拓扑序求 vl：vl(V8)=15，vl(V7)=15−4=11，vl(V6)=11−5=6，vl(V5)=min(11−4,15−3)=7，vl(V4)=6−2=4，vl(V3)=min(7−4,6−3)=3，vl(V2)=7−3=4，vl(V1)=min(4−2,3−3,4−2)=0。\n满足 ve[u]+w=vl[v] 的为关键活动：V1→V3，V3→V5，V3→V6，V5→V7，V6→V7，V7→V8。\n关键路径两条：V1→V3→V5→V7→V8、V1→V3→V6→V7→V8，均长 15。",
    quick: "开卷翻 PPT 第21页；ve取max、vl取min、ve[u]+w=vl[v]即关键活动"
  },
  {
    id: "DS-C11", subject: "ds", type: "calc", point: "AOE网与关键路径", source: "习题讲解.pptx 第22-23页 题11", freq: 3, difficulty: 3,
    stem: "AOE 网边数据：V1→V2(4)，V1→V3(3)，V1→V4(5)，V2→V5(4)，V3→V5(6)，V3→V6(3)，V4→V6(4)，V5→V7(5)，V6→V7(4)，V6→V8(6)，V5→V8(3)，V7→V9(4)，V8→V9(5)。求各事件 ve 与 vl、总工期、关键活动与关键路径。",
    answer: "总工期 20 天；关键活动：V1→V4、V4→V6、V6→V8、V8→V9；关键路径：V1→V4→V6→V8→V9（长20）",
    analysis: "ve: V1=0, V2=4, V3=3, V4=5, V5=max(4+4,3+6)=9, V6=max(3+3,5+4)=9, V7=max(9+5,9+4)=14, V8=max(9+3,9+6)=15, V9=max(14+4,15+5)=20。\nvl: V9=20, V7=16, V8=15, V5=min(16−5,15−3)=11, V6=min(16−4,15−6)=9, V2=7, V3=min(11−6,9−3)=5, V4=9−4=5, V1=min(7−4,5−3,5−5)=0。\n关键活动（ve[u]+w=vl[v]）：V1→V4，V4→V6，V6→V8，V8→V9。\n关键路径：V1→V4→V6→V8→V9，长 20。",
    quick: "开卷翻 PPT 第23页"
  },
  {
    id: "DS-C12", subject: "ds", type: "calc", point: "AOE网与关键路径", source: "习题讲解.pptx 第24-25页 题12", freq: 3, difficulty: 3,
    stem: "AOE 网边数据：V1→V2(3)，V1→V3(4)，V1→V4(2)，V2→V5(5)，V3→V5(3)，V3→V6(6)，V4→V6(4)，V5→V7(4)，V6→V7(5)，V6→V8(3)，V5→V8(6)，V7→V9(4)，V8→V9(5)，V7→V10(3)，V9→V10(4)。求总工期、关键活动与关键路径。",
    answer: "总工期 23 天；关键活动：V1→V2，V1→V3，V2→V5，V3→V6，V5→V8，V6→V7，V7→V9，V8→V9，V9→V10；关键路径两条：V1→V2→V5→V8→V9→V10、V1→V3→V6→V7→V9→V10（均长23）",
    analysis: "ve: V1=0,V2=3,V3=4,V4=2,V5=max(3+5,4+3)=8,V6=max(4+6,2+4)=10,V7=max(8+4,10+5)=15,V8=max(8+6,10+3)=14,V9=max(15+4,14+5)=19,V10=max(15+3,19+4)=23。\nvl: V10=23,V9=19,V8=14,V7=min(19−4,23−3)=15,V6=min(15−5,14−3)=10,V5=min(15−4,14−6)=8,V4=6,V3=min(8−3,10−6)=4,V2=8−5=3,V1=min(3−3,4−4,6−2)=0。\n关键活动：V1→V2，V1→V3，V2→V5，V3→V6，V5→V8，V6→V7，V7→V9，V8→V9，V9→V10。\n关键路径两条：V1→V2→V5→V8→V9→V10、V1→V3→V6→V7→V9→V10，均长 23。",
    quick: "开卷翻 PPT 第25页"
  },
  {
    id: "DS-C13", subject: "ds", type: "calc", point: "哈希表", source: "习题讲解.pptx 第26-27页 题13", freq: 3, difficulty: 3,
    stem: "设哈希函数 H(key)=key mod 13，采用线性探测再散列处理冲突。将关键字序列 25, 38, 51, 17, 46, 9, 52, 31, 60 依次装入初始为空的哈希表（表长 13）。画出最终哈希表，并计算成功查找的平均查找长度 ASL。",
    answer: "各关键字比较次数依次为 1,2,3,1,1,1,3,1,1；ASL = 14/9 ≈ 1.56",
    analysis: "线性探测：H(key)=key mod 13，冲突则 (H+1),(H+2)… 依次找空位。\n25→12(1次)；38→12冲突→0(2次)；51→12冲突→0冲突→1(3次)；17→4(1次)；46→7(1次)；9→9(1次)；52→0冲突→1冲突→2(3次)；31→5(1次)；60→8(1次)。\n比较次数 1,2,3,1,1,1,3,1,1，总和 14，ASL = 14/9 ≈ 1.56。",
    quick: "开卷翻 PPT 第27页；ASL=14/9≈1.56"
  },
  {
    id: "DS-C14", subject: "ds", type: "calc", point: "哈希表", source: "习题讲解.pptx 第28-29页 题14", freq: 3, difficulty: 2,
    stem: "设哈希函数 H(key)=key mod 7，采用链地址法处理冲突。将关键字序列 18, 25, 33, 40, 11, 29, 36, 44, 52, 27 依次插入初始为空的哈希表（表长 7），同一桶内按插入先后从头到尾链接。画出各桶链表，并计算成功查找的 ASL。",
    answer: "比较次数依次为 1,2,1,1,1,2,3,1,2,1；ASL = 15/10 = 1.50",
    analysis: "链地址法：同余数挂同一链表，桶内从头到尾插入。\n比较次数依次为 1,2,1,1,1,2,3,1,2,1，总和 15，ASL = 15/10 = 1.50。",
    quick: "开卷翻 PPT 第29页；ASL=1.50"
  },
  {
    id: "DS-C15", subject: "ds", type: "calc", point: "哈希表", source: "习题讲解.pptx 第30-31页 题15", freq: 3, difficulty: 3,
    stem: "设哈希函数 H(key)=key mod 11，采用线性探测再散列处理冲突。将关键字序列 47, 25, 38, 16, 59, 30, 43, 12, 57, 68, 79 依次装入初始为空的哈希表（表长 13）。画出最终哈希表，并计算成功查找的 ASL。",
    answer: "比较次数依次为 1,2,1,2,4,1,1,1,1,8,10；ASL = 32/11 ≈ 2.91",
    analysis: "线性探测：H(key)=key mod 11，冲突顺序探测下一空位（表长13）。\n各关键字比较次数 1,2,1,2,4,1,1,1,1,8,10，总和 32，ASL = 32/11 ≈ 2.91。\n体现了聚集（一次聚集）会使后面关键字探测次数急剧增大。",
    quick: "开卷翻 PPT 第31页；ASL=32/11≈2.91"
  },

  /* ================= 四、程序分析题（对应 PPT 题16-21） ================= */
  {
    id: "DS-B01", subject: "ds", type: "blank", point: "二叉排序树递归查找", source: "习题讲解.pptx 第32-33页 题16 / 复习重点.docx 程序分析(1)", freq: 3, difficulty: 2,
    stem: "分析下列二叉排序树递归查找程序，在空白处填入恰当的语句：\n```c\nint BST_Find(BiTree tree, int target) {\n    if ( ①________ ) return 0;            // ① 空树，查找失败\n    if (tree->value == target) ②________; // ② 查找成功，返回 1\n    else if (target < tree->value) ③________; // ③ 转向左子树\n    else return BST_Find(tree->rchild, target);\n}\n```",
    answer: "① tree==NULL；② return 1；③ return BST_Find(tree->lchild, target)",
    analysis: "① 递归终止条件：空树查找失败返回 0，填 tree==NULL（或 !tree）。\n② 相等则查找成功返回 1。\n③ target 小于根值转向左子树递归：return BST_Find(tree->lchild, target)。\n注意函数返回 int，每个分支都要 return。",
    quick: "开卷翻 PPT 第33页；空返回0、等返回1、小走lchild、大走rchild"
  },
  {
    id: "DS-B02", subject: "ds", type: "blank", point: "折半查找", source: "习题讲解.pptx 第34-35页 题17 / 复习重点.docx 程序分析(2)", freq: 3, difficulty: 2,
    stem: "分析下列折半查找程序，在空白处填入恰当的语句：\n```c\nint BinFind(int arr[], int len, int goal) {\n    int lo = 0, hi = len - 1;\n    while (④________) {              // ④ 循环条件\n        int mid = ⑤________;         // ⑤ 中点下标\n        if (arr[mid] == goal) return mid;\n        else if (arr[mid] > goal) hi = mid - 1;\n        else lo = mid + 1;\n    }\n    return -1;\n}\n```",
    answer: "④ lo<=hi；⑤ lo+(hi-lo)/2",
    analysis: "④ 只要有效区间未空就继续：lo<=hi（注意带等号，否则漏查 lo==hi 的元素）。\n⑤ 中点 mid = lo+(hi-lo)/2（等价于 (lo+hi)/2，但可避免 lo+hi 整数溢出）。",
    quick: "开卷翻 PPT 第35页；④ lo<=hi ⑤ lo+(hi-lo)/2"
  },
  {
    id: "DS-B03", subject: "ds", type: "blank", point: "单链表逆置", source: "习题讲解.pptx 第36-37页 题18 / 复习重点.docx 程序分析(3)", freq: 3, difficulty: 2,
    stem: "分析下列不带头节点的单链表就地逆置程序，在空白处填入恰当的语句：\n```c\nLinkList Invert(LinkList head) {\n    Node *prev = NULL, *now = head, *tmp;\n    while (now != NULL) {\n        ①________;                  // ① 暂存后继\n        now->next = prev; ②________; // ② prev 前移\n        ③________;                  // ③ now 前移\n    }\n    return prev;\n}\n```",
    answer: "① tmp=now->next；② prev=now；③ now=tmp",
    analysis: "三指针就地逆置：\n① tmp=now->next 先保存后继，防止改指针后断链；\n② now->next=prev 反转当前结点指针，prev=now 让 prev 前移；\n③ now=tmp 让 now 前移。\n循环结束时 prev 指向新表头，故 return prev。",
    quick: "开卷翻 PPT 第37页；存后继→反转→prev与now前移"
  },
  {
    id: "DS-B04", subject: "ds", type: "blank", point: "顺序查找", source: "习题讲解.pptx 第38-39页 题19 / 复习重点.docx 程序分析(4)", freq: 3, difficulty: 1,
    stem: "分析下列顺序查找程序，在空白处填入恰当的语句：\n```c\nint SeqFind(int data[], int size, int target) {\n    int pos = 0;\n    while (④________) {         // ④ 循环条件\n        if (data[pos] == target) return pos;\n        ⑤________;              // ⑤ 下标自增\n    }\n    return -1;\n}\n```",
    answer: "④ pos<size；⑤ pos++",
    analysis: "④ 下标未越界继续：pos<size（数组下标 0..size-1）。\n⑤ 每次下标自增：pos++。找到返回下标，未找到返回 -1。",
    quick: "开卷翻 PPT 第39页；④ pos<size ⑤ pos++"
  },
  {
    id: "DS-B05", subject: "ds", type: "blank", point: "二叉树层次遍历", source: "习题讲解.pptx 第40-41页 题20 / 复习重点.docx 程序分析(5)", freq: 3, difficulty: 2,
    stem: "分析下列二叉树层次遍历程序，在空白处填入恰当的语句：\n```c\nvoid BFS_Level(BiTree root) {\n    BiTree Q[MaxNode];\n    int f = -1, r = -1;\n    if (root == NULL) return;\n    Q[++r] = root;\n    while (f != r) {\n        BiTree node = ①________; visit(node); // ① 出队队头\n        if (node->lchild) ②________;          // ② 左孩子入队\n        if (node->rchild) ③________;          // ③ 右孩子入队\n    }\n}\n```",
    answer: "① Q[++f]；② Q[++r]=node->lchild；③ Q[++r]=node->rchild",
    analysis: "队列辅助的层序遍历，f 为队头指针、r 为队尾指针：\n① 出队队头：Q[++f]（先移动 f 再取元素，因初始 f=-1）。\n② 左孩子入队：Q[++r]=node->lchild。\n③ 右孩子入队：Q[++r]=node->rchild。\n循环条件 f!=r 表示队列非空（先入队根，故 f 始终落后 r）。",
    quick: "开卷翻 PPT 第41页；出队 ++f，入队 ++r"
  },
  {
    id: "DS-B06", subject: "ds", type: "blank", point: "简单选择排序", source: "习题讲解.pptx 第42-43页 题21 / 复习重点.docx 程序分析(6)", freq: 3, difficulty: 2,
    stem: "分析下列简单选择排序程序，在空白处填入恰当的语句：\n```c\nvoid SelSort(int v[], int m) {\n    for (int i = 0; i < m - 1; i++) {\n        int minIdx = i;\n        for (int j = i + 1; j < m; j++)\n            if (v[j] < v[minIdx]) ④________;   // ④ 记录最小下标\n        if (minIdx != i) {\n            int tmp = v[i]; v[i] = v[minIdx]; ⑤________; // ⑤ 交换\n        }\n    }\n}\n```",
    answer: "④ minIdx=j；⑤ v[minIdx]=tmp",
    analysis: "每趟在未排序区间 [i..m-1] 找最小元素下标：\n④ 发现更小值则更新下标 minIdx=j。\n⑤ 用 tmp 作中转完成交换：先 tmp=v[i]、v[i]=v[minIdx]，再 v[minIdx]=tmp。\n简单选择排序不稳定，时间恒 O(n²)，辅助空间 O(1)。",
    quick: "开卷翻 PPT 第43页；④ minIdx=j ⑤ v[minIdx]=tmp"
  },

  /* ================= 五、论述题（对应 PPT 题22-33，覆盖复习重点11模块） ================= */
  {
    id: "DS-E01", subject: "ds", type: "essay", point: "顺序与链式存储", source: "习题讲解.pptx 第44-45页 题22 / 复习重点.docx 论述(2)", freq: 3, difficulty: 2,
    stem: "某成绩管理系统以按序号直接查询为主、记录总数基本固定极少增删；另一个待办事项系统需要频繁在任意位置插入和删除记录。两个系统各应采用哪种存储结构？请从存取方式、插入删除效率、空间利用三方面说明理由。",
    answer: "成绩管理系统用顺序存储，待办事项系统用链式存储。",
    analysis: "答题模板（按三点分条写）：\n1. 顺序存储：用连续单元、逻辑相邻即物理相邻，可随机存取 O(1)；插入删除需移动元素 O(n)；须预分配空间。适合存取频繁、表长稳定 → 成绩管理系统。\n2. 链式存储：结点含数据域与指针域，物理可不连续，插入删除只改指针 O(1)（已知前驱）；空间按需分配；不能随机存取。适合增删频繁、表长变化大 → 待办事项系统。\n3. 选择依据：存取与增删的相对频次、规模是否预知。",
    quick: "开卷翻 PPT 第45页；三段对照：存取/增删/空间"
  },
  {
    id: "DS-E02", subject: "ds", type: "essay", point: "栈与队列", source: "习题讲解.pptx 第46-47页 题23 / 复习重点.docx 论述(3)", freq: 3, difficulty: 2,
    stem: "（1）括号匹配「最近压入的左括号最先被匹配」与打印服务「先提交的作业先打印」各适合用栈还是队列？说明各自结构特点。\n（2）把先序遍历的递归算法改成非递归算法时，为什么需要栈辅助？逐层访问又为什么需要队列？",
    answer: "（1）括号匹配用栈（LIFO），打印服务用队列（FIFO）。（2）先序非递归用栈保存尚未处理的结点，层序用队列按到达次序扩展孩子。",
    analysis: "答题模板：\n（1）栈是后进先出（LIFO），只能在栈顶插入删除；队列是先进先出（FIFO），队尾入队、队头出队。括号匹配需最近压入先匹配 → 栈；打印服务需先提交先处理 → 队列。\n（2）递归先序先深入子树，最内层调用最先返回，返回次序与进入次序相反，符合后进先出 → 用栈保存尚未处理的结点。层序遍历按层从左到右访问，先遇到的结点先出队并扩展其孩子，先进先出保证按到达次序处理 → 用队列。",
    quick: "开卷翻 PPT 第47页；LIFO↔栈、FIFO↔队列"
  },
  {
    id: "DS-E03", subject: "ds", type: "essay", point: "树与二叉树", source: "习题讲解.pptx 第48-49页 题24 / 复习重点.docx 论述(4)", freq: 3, difficulty: 2,
    stem: "某文件系统目录结构是一棵普通树（一个目录下可有任意多个子目录），底层要用二叉链表统一存储，每个结点只留两个指针域。请回答：\n（1）普通树与二叉树在孩子个数、是否区分左右两方面的差别？任意普通树都能转换成对应二叉树吗？反过来是否成立？\n（2）用二叉链表表示时，两个指针分别指向谁？说明转换的基本步骤。",
    answer: "（1）二叉树每个结点最多两棵子树且区分左右；普通树孩子数任意且不区分左右。孩子次序确定时普通树可唯一转二叉树；任意二叉树可唯一转为树或森林。（2）两指针分别指向第一个孩子、下一个兄弟（孩子—兄弟表示法）。",
    analysis: "答题模板：\n（1）二叉树是每个结点最多两棵子树且区分左右的有序树；普通树结点可有任意多个孩子且不区分左右。当各结点孩子次序确定时，普通树可唯一转换为一棵二叉树；任何一棵二叉树可唯一转换为一棵树或多棵树构成的森林。\n（2）孩子—兄弟表示法：两个指针一个指向第一个孩子，另一个指向下一个兄弟。转换步骤：① 在相邻兄弟之间加连线；② 每个结点只保留与第一个孩子的连线，删去与其他孩子的连线；③ 以根为轴把整棵树顺时针转一定角度。",
    quick: "开卷翻 PPT 第49页；加兄弟线→留长子线→顺时针旋转"
  },
  {
    id: "DS-E04", subject: "ds", type: "essay", point: "排序三指标", source: "习题讲解.pptx 第50-51页 题25 / 复习重点.docx 论述(10)", freq: 3, difficulty: 2,
    stem: "某电商系统要对订单按金额排序，候选方案一为快速排序、方案二为归并排序。请回答：\n（1）评价排序算法优劣通常看哪几个指标？稳定性指什么？\n（2）从平均与最坏时间复杂度、辅助空间、稳定性三方面比较两者；内存充足且要求金额相同的订单保持原有先后顺序时应优先选哪个方案，为什么？",
    answer: "（1）时间复杂度（最好/平均/最坏）、空间复杂度、稳定性（相等关键字的相对次序是否保持）。（2）选归并排序（稳定）。",
    analysis: "答题模板：\n（1）指标：时间复杂度（最好/平均/最坏）、空间复杂度、稳定性（相等关键字相对次序是否保持）。\n（2）快速排序：选枢轴划分、递归处理子区间，平均 O(n log n)、最坏 O(n²)，空间平均 O(log n)、最坏 O(n)（递归栈），不稳定，适合内存大规模随机数据、无稳定性要求。归并排序：合并两个有序段，稳定，时间恒 O(n log n)，需 O(n) 辅助空间，适合稳定性要求高或外部排序。\n内存充足且要求相同金额订单保持原顺序 → 选归并排序（稳定且时间恒定）。",
    quick: "开卷翻 PPT 第51页；要稳定且内存足 → 归并"
  },
  {
    id: "DS-E05", subject: "ds", type: "essay", point: "时间复杂度", source: "习题讲解.pptx 第52-53页 题26 / 复习重点.docx 论述(1)", freq: 3, difficulty: 2,
    stem: "两名程序员解决同一问题：同样规模 n 下，甲执行 3n²+5n+100 条语句，乙执行 0.5n³ 条语句。请回答：\n（1）什么是时间复杂度和空间复杂度？度量时通常取什么？\n（2）为什么评价算法效率普遍用大 O 记号而不用精确语句次数？结合两算法说明。",
    answer: "（1）时间/空间复杂度是执行时间/辅助空间随 n 增长的渐近趋势；度量统计基本操作次数关于 n 的函数，取增长最快项用大 O 表示，忽略常数系数与低阶项。（2）大 O 与平台无关、反映规模增大时的优劣趋势，便于横向比较；甲 O(n²)、乙 O(n³)，n 增大后甲更优。",
    analysis: "答题模板：\n（1）时间复杂度是算法执行时间随规模 n 增长的渐近趋势；空间复杂度是所需辅助空间随 n 增长的趋势。度量时统计基本操作次数或空间占用关于 n 的函数，取增长最快的项并用大 O 表示，忽略常数系数与低阶项。\n（2）精确次数依赖机器、语言、编译器与输入细节，难以统一；大 O 只反映规模增大时的优劣趋势，与平台和常数因子无关，便于横向比较。甲乙分别为 O(n²) 与 O(n³)，n 增大后甲量级更低、更优（尽管 n 很小时甲未必更快）。",
    quick: "开卷翻 PPT 第53页；大O去常数去低阶、看量级趋势"
  },
  {
    id: "DS-E06", subject: "ds", type: "essay", point: "邻接矩阵与邻接表 / DFS与BFS", source: "习题讲解.pptx 第54-55页 题27 / 复习重点.docx 论述(5)(6)", freq: 3, difficulty: 2,
    stem: "某社交平台存储用户好友关系：用户数很多、每人平均好友几十个；需快速判断两用户是否直接好友，并从某用户做扩散推荐。请回答：\n（1）宜采用邻接矩阵还是邻接表？说明两者在空间占用、判边、适用图类型上的差异。\n（2）「一路深入、走不通再回退」与「一层一层向外扩散」分别对应哪种遍历？与树的先序、层序遍历有何联系？图遍历比树遍历还要额外处理什么问题？",
    answer: "（1）邻接表（稀疏图）。（2）一路深入=DFS（类比先序），一层层=BFS（类比层序）；图遍历需 visited 标记、不连通需从各未访问顶点重启。",
    analysis: "答题模板：\n（1）邻接矩阵判边 O(1)、实现简单，空间 O(n²)，适合稠密图；邻接表空间 O(n+e) 省空间，判边需沿该顶点的边表查找最坏 O(该顶点度)，适合稀疏图。本题用户多好友少属稀疏图，宜用邻接表。\n（2）一路深入、走不通回退 = DFS，类比树的先序遍历；一层层向外扩散 = BFS，类比树的层序遍历。图可能有环、也可能多条路径到同一顶点，遍历需 visited 标记避免重复访问；若图不连通，还需从每个未访问顶点重新启动遍历。树无环且连通，一次即可访问全部结点。",
    quick: "开卷翻 PPT 第55页；稀疏→邻接表，DFS≈先序、BFS≈层序+visited"
  },
  {
    id: "DS-E07", subject: "ds", type: "essay", point: "哈希表", source: "习题讲解.pptx 第56-57页 题28 / 复习重点.docx 论述(8)", freq: 3, difficulty: 2,
    stem: "某图书馆要建按书号快速检索的索引表，表长已定。请回答：\n（1）把书号映射到表地址的常用哈希函数构造方法有哪些？除留余数法对模数 p 有何要求？\n（2）两本书算出同一地址时如何处理？分别说明开放定址法和链地址法。\n（3）表中记录数占表长的比例逐渐上升，对查找效率有什么影响？为什么？",
    answer: "（1）除留余数法 H(key)=key mod p（p≤表长且尽量接近表长的素数），另有平方取中法、数字分析法等。（2）开放定址法在表内另找空位，链地址法把同义词挂成链表。（3）负载因子 α 越大，冲突越多、查找长度越长。",
    analysis: "答题模板：\n（1）常用除留余数法 H(key)=key mod p，p 取不大于表长且尽量接近表长的素数；另有平方取中法、数字分析法等。\n（2）开放定址法（线性探测、二次探测）在表内另找空位；链地址法把同义词挂成一条链表。\n（3）负载因子 α=填入记录数/表长。α 越大表中记录越满、冲突越多、查找长度（ASL）越长，效率下降。",
    quick: "开卷翻 PPT 第57页；p取近表长素数，α↑则ASL↑"
  },
  {
    id: "DS-E08", subject: "ds", type: "essay", point: "Prim与Kruskal", source: "习题讲解.pptx 第58-59页 题29 / 复习重点.docx 论述(7)", freq: 3, difficulty: 2,
    stem: "要在 n 个城市间铺光缆使所有城市连通且总造价最低（无向连通带权图）。方案甲每次把造价最低的「已连通城市」与「未连通城市」之间的链路接入；方案乙把所有候选链路按造价从低到高考察，能接入且不形成环就选入。请回答：\n（1）甲、乙各对应哪种最小生成树算法？阐述基本思想。\n（2）两方案得到的生成树总造价是否相同？为什么？\n（3）可选链路非常密集时哪种更合适？为什么？",
    answer: "（1）甲=Prim，乙=Kruskal。（2）总造价相同（最小生成树性质），树形态可能不唯一。（3）链路密集选 Prim（O(n²) 与边数无关）。",
    analysis: "答题模板：\n（1）甲为 Prim：从顶点出发，任取一顶点构成初始集合 U；每次在连接 U 与 V−U 的边中选权值最小的一条，把该边及所连顶点并入 U，重复 n−1 次。乙为 Kruskal：从边出发，所有边按权值排序后依次考察，两端点属不同连通分量（不成环）则选入，选够 n−1 条边为止。\n（2）都依据最小生成树性质（U 与 V−U 之间权值最小的边必在某棵最小生成树中），所得总权值相同，但最小生成树可能不唯一。\n（3）链路密集选 Prim：邻接矩阵实现 O(n²)，与边数无关；Kruskal 主要开销在边排序 O(e log e)，边越少越快，适合稀疏图。",
    quick: "开卷翻 PPT 第59页；Prim稠密、Kruskal稀疏，总权值相同"
  },
  {
    id: "DS-E09", subject: "ds", type: "essay", point: "栈空栈满 / 循环队列与假溢出", source: "习题讲解.pptx 第60-61页 题30 / 复习重点.docx 论述(3)", freq: 3, difficulty: 3,
    stem: "某软件用数组实现两个结构：撤销操作（最近一步最先撤销）与任务排队（先到先处理）。请回答：\n（1）这两个结构各是什么？分别说明结构特点。\n（2）撤销用顺序栈实现，数组底为 base、栈顶指针 top 指向栈顶元素的下一个位置，写出栈空与栈满判定条件。\n（3）排队用顺序队列实现，随入队出队队尾指针到达数组末端，数组前部已空却无法再用，这种现象叫什么？根源是什么？给出解决办法，并写出改造后队空、队满判定条件。",
    answer: "（1）撤销=栈（LIFO），排队=队列（FIFO），都是运算受限线性表。（2）栈空 top==base，栈满 top-base==stacksize。（3）假溢出；根源是顺序存储下前后指针只向高端单向移动不能回绕；改用循环队列，队空 front==rear，队满 (rear+1)%MaxSize==front（牺牲一个单元，最多存 MaxSize-1 个）。",
    analysis: "答题模板：\n（1）撤销用栈，后进先出（LIFO），只能在栈顶插入删除；排队用队列，先进先出（FIFO），队尾入队头出；二者都是运算受限的线性表。\n（2）顺序栈 top 指向栈顶元素下一个位置时：栈空 top==base；栈满 top-base==stacksize。\n（3）这种现象叫假溢出。成因：入队 rear++、出队 front++ 都向数组高端移动，rear 到末端时队列并未存满，低端却留下无法再利用的空闲单元；根源是顺序存储下两指针只向高端单向移动、不能回绕。解决办法：改用循环队列，初始 front=rear=0，入队 rear=(rear+1)%MaxSize、出队 front=(front+1)%MaxSize；牺牲一个数组单元，队满 (rear+1)%MaxSize==front，最多存 MaxSize-1 个，队空 front==rear，元素个数 (rear-front+MaxSize)%MaxSize。",
    quick: "开卷翻 PPT 第61页；本题几乎必出，把三段判定条件背熟"
  },
  {
    id: "DS-E10", subject: "ds", type: "essay", point: "排序三指标", source: "习题讲解.pptx 第62-63页 题31 / 复习重点.docx 论述(10)", freq: 3, difficulty: 2,
    stem: "学生成绩表按总分排序，三种实现：甲逐个把新记录插入已排好序的部分；乙反复比较相邻记录、逆序就交换，每趟把最大的冒到末尾；丙选一个基准分成大小两组后递归处理。请回答：\n（1）甲、乙、丙各对应哪种排序算法？说明基本思想。\n（2）三者时间复杂度各是多少？平均情况下哪种最快？\n（3）要求总分相同的学生保持原有先后顺序，哪些方案能满足？",
    answer: "（1）甲=直接插入排序，乙=冒泡排序，丙=快速排序。（2）插入平均/最坏O(n²)最好O(n)；冒泡平均/最坏O(n²)、优化后最好O(n)；快排平均/最好O(n log n)、最坏O(n²)；平均最快=快排。（3）插入与冒泡（稳定），快排不稳定不能满足。",
    analysis: "答题模板：\n（1）甲为直接插入排序：划分有序区与无序区，每次从无序区取元素插入有序区合适位置。乙为冒泡排序：相邻元素两两比较交换逆序对，每趟把最大（或最小）冒到一端。丙为快速排序：选基准把序列分成两部分后递归排序。\n（2）直接插入排序平均和最坏 O(n²)、最好 O(n)（初始已有序）；冒泡排序平均和最坏 O(n²)，带「本趟无交换即结束」优化时最好 O(n)；快速排序平均和最好 O(n log n)、最坏 O(n²)。平均最快为快速排序。\n（3）要求相同总分保持原序应选直接插入或冒泡（稳定）；快速排序不稳定，不能满足。",
    quick: "开卷翻 PPT 第63页；插入/冒泡稳、快排平均最快但不稳"
  },
  {
    id: "DS-E11", subject: "ds", type: "essay", point: "AOE网与关键路径", source: "习题讲解.pptx 第64-65页 题32 / 复习重点.docx 论述(11)", freq: 3, difficulty: 2,
    stem: "某软件开发项目建模各阶段任务先后关系：顶点表示阶段完成时刻，有向边表示具体任务，边权为所需天数，图中无回路。请回答：\n（1）这种网络称为什么？从起点到终点的最长路径叫什么？长度代表什么？\n（2）概述求这条最长路径的步骤：如何求各事件最早与最迟发生时刻，如何找出关键任务？\n（3）工期要延误，应优先压缩哪类任务？说明理由。",
    answer: "（1）AOE 网；最长路径=关键路径，长度等于工程最短总工期，其上活动为关键活动。（2）拓扑序求 ve(V1)=0，ve(v)=max{ve(u)+w}；逆拓扑序求 vl(汇点)=ve(汇点)，vl(v)=min{vl(w)-w}；满足 ve(u)+w=vl(v) 的活动为关键活动。（3）优先压缩关键路径上的关键活动。",
    analysis: "答题模板：\n（1）这种网络为 AOE 网（顶点表示事件、有向边表示活动、边权表示活动持续时间，带权有向无环图，源点开工、汇点完工）。从源点到汇点的最长路径为关键路径，长度等于工程最短总工期，路径上的活动为关键活动。\n（2）按拓扑序求最早发生时刻 ve(V1)=0，ve(v)=max{ve(u)+w}；按逆拓扑序求最迟发生时刻 vl(汇点)=ve(汇点)，vl(v)=min{vl(w)−w}；满足 ve(u)+w=vl(v) 的活动为关键活动，关键活动连成的源点到汇点路径为关键路径。\n（3）关键活动延误必拖累总工期，应优先压缩关键路径上的关键活动，据此调配资源缩短工期。",
    quick: "开卷翻 PPT 第65页；ve取max、vl取min、相等即关键"
  },
  {
    id: "DS-E12", subject: "ds", type: "essay", point: "二叉排序树", source: "习题讲解.pptx 第66-67页 题33 / 复习重点.docx 论述(9)", freq: 3, difficulty: 2,
    stem: "某词典程序用一棵二叉排序树存储单词，每个结点存一个单词及释义。请回答：\n（1）什么样的树才算二叉排序树？写出必须满足的条件。\n（2）查某个单词时如何一步步查找？比较次数与树的什么量有关？\n（3）若单词按字母顺序依次插入，树会变成什么样？查找效率如何？应把树控制成什么形态，为什么？",
    answer: "（1）或为空树，或左子树所有关键字<根<右子树所有关键字，且左右子树本身也是 BST。（2）从根比较，相等成功，小走左大走右至成功或空指针失败；比较次数不超过树深（ depths≈log₂n 时 O(log₂n)，单枝树 O(n)）。（3）退化为单枝树、效率 O(n)；应控制成接近满二叉树、树高 O(log₂n)。",
    analysis: "答题模板：\n（1）二叉排序树或为空树，或满足：左子树所有结点关键字小于根、右子树所有结点关键字大于根，且左右子树本身也是二叉排序树。\n（2）查找从根开始比较，相等则成功，小于根走左子树、大于走右子树，直到成功或走到空指针失败。比较次数不超过树的深度：接近满二叉树时深度约 log₂n+1，查找 O(log₂n)（与折半查找同阶）；退化为单枝树时深度 n，查找 O(n)（与顺序查找同阶）。\n（3）按字母顺序依次插入会退化为单枝树，查找效率降为 O(n)。BST 形态由关键字输入次序决定，为保证效率应使每个结点左右子树高度尽量接近、整棵树接近满二叉树，把树高控制在 O(log₂n) 量级。",
    quick: "开卷翻 PPT 第67页；中序递增、比较次数≤树深"
  }
];
