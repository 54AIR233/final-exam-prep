/* 开卷抄书清单（结构化，供网站「抄书押题」页渲染；其他 AI 可继续增补条目）
   分层：tier1=程序分析6段 / tier2=算答题5类模板 / tier3=论述11模块得分点 */
window.COPY_PLAN = {
  intro: "不押题，只做「封闭考点 100% 覆盖 + 答案模板化」。全抄约 12000 字，本清单约 3000 字覆盖 70 分主观题全部得分骨架；30 分客观题一个字别抄。",
  tiers: [
    {
      tier: 1, name: "第一层 · 程序分析题（20 分｜ROI 之王，6 段全抄）",
      note: "重点列 6 个算法、试卷抽 5 空，不知抽哪 5 个 → 6 个全抄。必须「带空代码 + 空号→答案」对照抄，别只抄表达式，否则空号对不上。6 段答案合计仅 218 字。",
      items: [
        {
          id: "CP-B1", title: "二叉排序树递归查找", ppt: "题16｜PPT P32-33", priority: 3,
          content: "```c\nint BST_Find(BiTree tree, int target) {\n    if ( ①________ ) return 0;          // ① 空树失败\n    if (tree->value == target) ②______; // ② 成功\n    else if (target < tree->value) ③______; // ③ 左子树\n    else return BST_Find(tree->rchild, target);\n}\n```\n① `tree==NULL`　② `return 1`　③ `return BST_Find(tree->lchild, target)`"
        },
        {
          id: "CP-B2", title: "折半查找", ppt: "题17｜PPT P34-35", priority: 3,
          content: "```c\nint BinFind(int arr[], int len, int goal) {\n    int lo = 0, hi = len - 1;\n    while (④________) {          // ④ 循环条件\n        int mid = ⑤________;     // ⑤ 中点\n        if (arr[mid] == goal) return mid;\n        else if (arr[mid] > goal) hi = mid - 1;\n        else lo = mid + 1;\n    }\n    return -1;\n}\n```\n④ `lo<=hi`　⑤ `lo+(hi-lo)/2`"
        },
        {
          id: "CP-B3", title: "单链表就地逆置（不带头结点）", ppt: "题18｜PPT P36-37", priority: 3,
          content: "```c\nLinkList Invert(LinkList head) {\n    Node *prev = NULL, *now = head, *tmp;\n    while (now != NULL) {\n        ①________;                  // ① 暂存后继\n        now->next = prev; ②________; // ② prev前移\n        ③________;                  // ③ now前移\n    }\n    return prev;\n}\n```\n① `tmp=now->next`　② `prev=now`　③ `now=tmp`"
        },
        {
          id: "CP-B4", title: "顺序查找", ppt: "题19｜PPT P38-39", priority: 3,
          content: "```c\nint SeqFind(int data[], int size, int target) {\n    int pos = 0;\n    while (④________) {          // ④ 循环条件\n        if (data[pos] == target) return pos;\n        ⑤________;               // ⑤ 下标自增\n    }\n    return -1;\n}\n```\n④ `pos<size`　⑤ `pos++`"
        },
        {
          id: "CP-B5", title: "二叉树层次遍历", ppt: "题20｜PPT P40-41", priority: 3,
          content: "```c\nvoid BFS_Level(BiTree root) {\n    BiTree Q[MaxNode];\n    int f = -1, r = -1;\n    if (root == NULL) return;\n    Q[++r] = root;\n    while (f != r) {\n        BiTree node = ①________; visit(node); // ① 出队\n        if (node->lchild) ②________;          // ② 左孩子入队\n        if (node->rchild) ③________;          // ③ 右孩子入队\n    }\n}\n```\n① `Q[++f]`　② `Q[++r]=node->lchild`　③ `Q[++r]=node->rchild`"
        },
        {
          id: "CP-B6", title: "简单选择排序", ppt: "题21｜PPT P42-43", priority: 3,
          content: "```c\nvoid SelSort(int v[], int m) {\n    for (int i = 0; i < m - 1; i++) {\n        int minIdx = i;\n        for (int j = i + 1; j < m; j++)\n            if (v[j] < v[minIdx]) ④________;   // ④ 记最小下标\n        if (minIdx != i) {\n            int tmp = v[i]; v[i] = v[minIdx]; ⑤________; // ⑤ 交换\n        }\n    }\n}\n```\n④ `minIdx=j`　⑤ `v[minIdx]=tmp`"
        }
      ]
    },
    {
      tier: 2, name: "第二层 · 算答题（30 分｜5 个考点↔5 道题，抄模板抗变体）",
      note: "按现场出错风险排序：AOE > 哈希 > 时间复杂度 > 哈夫曼 > 遍历。抄「步骤模板」在上（换数照用），「样例答案」在下（核对格式）。★★★ 三类一字不差抄全，遍历只抄口诀。",
      items: [
        {
          id: "CP-C1", title: "★ AOE 网关键路径（最高价值）", ppt: "题10-12｜PPT P20-25", priority: 3,
          content: "**模板（逐行默写）**：\n1. 正拓扑序求最早：`ve(V1)=0，ve(v)=max{ve(u)+w}`（多前驱取最大）\n2. 总工期 = `ve(汇点)`\n3. 逆拓扑序求最迟：`vl(汇点)=ve(汇点)，vl(v)=min{vl(w)−w}`（多后继取最小）\n4. 关键活动：`ve[u]+w == vl[v]` 的边\n5. 关键活动连成源→汇路径即关键路径；延误先压关键活动\n**样例（题10）**：ve=0,2,3,2,7,6,11,15，总工期15；关键活动 V1→V3,V3→V5,V3→V6,V5→V7,V6→V7,V7→V8；关键路径 V1→V3→V5→V7→V8 与 V1→V3→V6→V7→V8"
        },
        {
          id: "CP-C2", title: "★ 哈希表与 ASL（高价值）", ppt: "题13-15｜PPT P26-31", priority: 3,
          content: "**模板**：\n- 线性探测：`H(key)=key mod p` 冲突则 `(H+1),(H+2)…` 找下一个空位；每关键字比较次数 = 从 H 到落点的探测步数\n- 链地址法：同余数挂同一链表，桶内按插入先后链接；比较次数 = 桶内位置序号\n- `ASL = Σ比较次数 / 关键字个数`\n**样例**：题13(mod13线性) 次数 1,2,3,1,1,1,3,1,1，ASL=14/9≈1.56；题14(mod7链地址) 1,2,1,1,1,2,3,1,2,1，ASL=15/10=1.50；题15(mod11线性,表长13) 1,2,1,2,4,1,1,1,1,8,10，ASL=32/11≈2.91"
        },
        {
          id: "CP-C3", title: "★ 时间复杂度（高价值，含公式图推导）", ppt: "题1-3｜PPT P2-7", priority: 3,
          content: "**三种必抄推导**：\n- 题1 `for i≤n / for j≤n, j=j*3`：内层 `⌊log₃n⌋+1` 次=O(log₃n)，乘法法则 `T(n)=n·O(log₃n)=O(n log₃n)`\n- 题2 `for i≤n / for j*j≤2i`：内层 `j≤√(2i)` 约 √i 次，总≈`√1+√2+…+√n`，量级 `n×√n = n^(3/2)`，常数2不影响 → `O(n^{3/2})`\n- 题3 三层 `i≤n / j≤i+1 / k≤j`：`T(n)=Σ(i=1..n) (i+1)(i+2)/2 ≈ n³/6` → `O(n³)`\n**口诀**：循环乘除变对数(j=j*k)、求和看最高次、乘法法则相乘。"
        },
        {
          id: "CP-C4", title: "哈夫曼树与 WPL（中价值，抄公式）", ppt: "题7-9｜PPT P14-19", priority: 2,
          content: "**模板**：每次选权值最小的两棵子树合并，新权=两者之和，重复至只剩一棵；左0右1编码；`WPL = Σ(权值 × 编码长度)`；编码不唯一，WPL 唯一。\n**样例校验**：题7 WPL=213；题8 WPL=255；题9 WPL=301。"
        },
        {
          id: "CP-C5", title: "二叉树遍历（轻抄口诀即可）", ppt: "题4-6｜PPT P8-13", priority: 1,
          content: "**只抄这两句**：\n- 先序=根左右、中序=左根右、后序=左右根；层序=逐层从左到右\n- 先序+中序（或后序+中序）可唯一确定一棵二叉树；先序+后序不能\n**样例格式**（题4）：先序 A B D G I E C F H；中序 I G D B E A C F H；后序 I G D E B H F C A。（树形会变，考场直接翻 PPT 第8/10/12页原图）"
        }
      ]
    },
    {
      tier: 3, name: "第三层 · 论述题（20 分｜11 模块抽 4，抄得分点不抄散文）",
      note: "按点给分，一点一行，阅卷扫关键词；11 个模块全覆盖约 900 字，抽到哪 4 道都能按点默写。",
      items: [
        { id: "CP-E1", title: "1 时间/空间复杂度与大O", ppt: "题26｜PPT P52-53", priority: 3,
          content: "时间/空间复杂度=随规模 n 增长的渐近趋势；统计基本操作次数(或空间)关于 n 的函数；取增长最快项、用大O表示、忽略常数与低阶项；精确次数依赖机器/语言/编译器难以统一，大O与平台无关便于横向比较；例 3n²+5n+100=O(n²) 优于 0.5n³=O(n³)。" },
        { id: "CP-E2", title: "2 顺序与链式存储", ppt: "题22｜PPT P44-45", priority: 3,
          content: "顺序：连续单元、逻辑相邻即物理相邻、随机存取O(1)、增删移元素O(n)、须预分配、适合存取频繁表长稳定；链式：结点含数据域+指针域、物理可不连续、增删只改指针O(1)(已知前驱)、按需分配、不能随机存取、适合增删频繁表长变化大；依据=存取与增删频次、规模是否预知。" },
        { id: "CP-E3", title: "3 栈空栈满与循环队列假溢出", ppt: "题30｜PPT P60-61", priority: 3,
          content: "栈LIFO/队列FIFO，都是运算受限线性表；top指栈顶下一位置时：栈空 top==base、栈满 top-base==stacksize；假溢出=rear到末端但前部已空却无法再用，成因=两指针只向高端单向移动不能回绕；改循环队列：入队 rear=(rear+1)%MaxSize、出队 front=(front+1)%MaxSize；牺牲一格：队空 front==rear、队满 (rear+1)%MaxSize==front、元素数 (rear-front+MaxSize)%MaxSize、最多存MaxSize-1。" },
        { id: "CP-E4", title: "4 树与二叉树差异、转换、孩子兄弟", ppt: "题24｜PPT P48-49", priority: 3,
          content: "二叉树结点最多2孩且分左右(有序树)；普通树孩子任意且不分左右；孩子次序确定时普通树可唯一转二叉树，任意二叉树可唯一转树或森林；孩子—兄弟表示法：两指针分别指向第一个孩子、下一个兄弟；转换三步：①相邻兄弟加连线 ②每结点只留与第一个孩子的连线 ③以根为轴顺时针旋转。" },
        { id: "CP-E5", title: "5 邻接矩阵与邻接表", ppt: "题27(1)｜PPT P54-55", priority: 3,
          content: "邻接矩阵判边O(1)、实现简单、空间O(n²)、适合稠密图；邻接表空间O(n+e)省空间、判边需扫该顶点边表最坏O(该顶点度)、适合稀疏图；用户多好友少属稀疏图用邻接表。" },
        { id: "CP-E6", title: "6 DFS 与 BFS", ppt: "题27(2)｜PPT P54-55", priority: 3,
          content: "一路深入走不通回退=DFS，类比树先序，用栈(或递归)；一层层向外扩散=BFS，类比树层序，用队列；图可能有环、多条路径到同一顶点，需 visited 标记避免重复；不连通需从每个未访问顶点重启遍历；树无环连通，一次访问全部。" },
        { id: "CP-E7", title: "7 Prim 与 Kruskal", ppt: "题29｜PPT P58-59", priority: 3,
          content: "Prim从顶点出发：初始集合U，每次选连接U与V−U的最小权边并入，重复n-1次；Kruskal从边出发：所有边按权排序，依次选两端不属同一连通分量(不成环)的边，选够n-1条；都依据最小生成树性质，总权值相同、树形态可不唯一；Prim邻接矩阵O(n²)与边数无关适合稠密图，Kruskal O(e log e)适合稀疏图。" },
        { id: "CP-E8", title: "8 哈希表、冲突处理、负载因子", ppt: "题28｜PPT P56-57", priority: 3,
          content: "除留余数法 H(key)=key mod p，p取不大于表长且尽量接近表长的素数；另有平方取中法、数字分析法；开放定址法(线性/二次探测)在表内另找空位，链地址法把同义词挂成链表；负载因子α=填入记录数/表长，α越大表越满、冲突越多、查找长度ASL越长。" },
        { id: "CP-E9", title: "9 二叉排序树", ppt: "题33｜PPT P66-67", priority: 3,
          content: "或为空树，或满足左子树所有关键字<根<右子树所有关键字，且左右子树本身也是BST；中序序列递增；查找从根比较，相等成功、小走左大走右直到空指针失败；比较次数≤树深；接近满二叉树深度约log₂n+1→O(log₂n)，退化单枝树深度n→O(n)；按序插入会退化为单枝树，应控制左右子树高度接近、树高O(log₂n)。" },
        { id: "CP-E10", title: "10 排序三指标", ppt: "题25、31｜PPT P50-51、62-63", priority: 3,
          content: "指标=时间复杂度(最好/平均/最坏)、空间复杂度、稳定性(相等关键字相对次序是否保持)；稳定：直接插入、冒泡、归并；不稳定：简单选择、快速、希尔、堆；直接插入平均最坏O(n²)最好O(n)，冒泡同，带无交换优化最好O(n)；快排平均最好O(n log n)最坏O(n²)、空间平均O(log n)最坏O(n)、不稳定；归并恒O(n log n)、O(n)辅助空间、稳定；要稳定且内存充足选归并。" },
        { id: "CP-E11", title: "11 AOE 网与关键路径", ppt: "题32｜PPT P64-65", priority: 3,
          content: "AOE网：顶点表示事件、有向边表示活动、边权表示持续时间，带权有向无环图，源点开工汇点完工；关键路径=源点到汇点最长路径，长度=工程最短总工期，其上活动为关键活动；拓扑序求ve(V1)=0, ve(v)=max{ve(u)+w}；逆拓扑序求vl(汇点)=ve(汇点), vl(v)=min{vl(w)−w}；满足ve(u)+w=vl(v)为关键活动；工期延误优先压缩关键路径上的关键活动。" }
      ]
    }
  ],
  dontCopy: [
    "单选题、判断题答案（考点发散，抄不过来，靠理解+速记卡）",
    "PPT 题干原文（开卷可翻、且数值/树形会变）",
    "例题的完整长篇解析散文（只抄得分模板与关键词）",
    "只抄程序填空的答案表达式、不抄代码和空号（考场空号对不上）"
  ],
  examOrder: [
    "发卷先扫主观题，确认每类落点 → 翻到对应抄写块",
    "① 程序分析 20 分（抄得最准最快，先白捡）",
    "② 算答题 30 分（套模板、逐步写推导，步骤分不能省）",
    "③ 论述 20 分（按得分点分条默写，宁多写一条）",
    "④ 最后做客观题 30 分（1分/题，别耗前面时间）",
    "开卷可翻 PPT 原图核对数据（遍历/哈夫曼/AOE），抄写块负责快速定位与防推导错"
  ]
};
