/* Linux 题库（闭卷笔试）——依据《Linux操作系统与服务器运维 期末复习资料.pdf》《第九章讲义.html》《复习 2025计科.pdf》 */
window.LX_QUESTIONS = [
  /* ================= 一、单选题 ================= */
  {
    id: "LX-S01", subject: "linux", type: "single", point: "内核与发行版", source: "复习资料.pdf 二(一)1", freq: 3, difficulty: 1,
    stem: "关于 Linux 内核与发行版，下列说法正确的是（  ）",
    options: ["A. 内核自带桌面环境与包管理器，可直接当系统用", "B. 发行版 = 内核 + 系统软件 + 桌面环境 + 包管理器 + 软件源", "C. Ubuntu 属于 RHEL 系，包格式为 rpm", "D. 查看内核版本用 uname -a 之外的 hostname 命令"],
    answer: "B",
    analysis: "内核负责进程调度、内存管理、文件系统、设备驱动、网络协议栈，本身只是程序，需配 Shell、工具和库才能用。发行版 = 内核 + 系统软件 + 桌面环境 + 包管理器 + 软件源。uname -r 查内核版本。Debian 系（Ubuntu、Debian、Kali，deb）与 RHEL 系（RHEL、CentOS、Rocky、Fedora，rpm），Ubuntu 基于 Debian。",
    quick: "发行版=内核+软件+桌面+包管理+源；Ubuntu属Debian系(deb)"
  },
  {
    id: "LX-S02", subject: "linux", type: "single", point: "系统组成", source: "复习资料.pdf 二(一)2", freq: 3, difficulty: 1,
    stem: "Linux 系统由四部分组成，不包括下列哪一项？（  ）",
    options: ["A. 内核", "B. Shell", "C. 文件系统", "D. 编译原理"],
    answer: "D",
    analysis: "Linux 系统四部分：内核、Shell、文件系统、应用程序。Shell 是用户与内核之间的接口，既是命令解释器也是脚本语言，常见的有 bash、sh、zsh。",
    quick: "四部分：内核、Shell、文件系统、应用程序"
  },
  {
    id: "LX-S03", subject: "linux", type: "single", point: "Linux特点", source: "复习资料.pdf 二(一)3", freq: 3, difficulty: 1,
    stem: "下列哪项不是 Linux 的主要特点？（  ）",
    options: ["A. 开放源代码、免费", "B. 多用户、多任务", "C. 一切皆文件、设备独立性", "D. 只能运行在 x86 架构"],
    answer: "D",
    analysis: "Linux 主要特点：开源免费；多用户多任务；稳定安全适合服务器长期运行；可移植性强，支持 x86、ARM、MIPS、Power 等架构；设备独立性（一切皆文件）；网络功能强；内核模块化（lsmod 查看已加载模块）。简答写四点即可得满分。",
    quick: "四特点简答：开源免费/多用户多任务/稳定安全/可移植+一切皆文件"
  },
  {
    id: "LX-S04", subject: "linux", type: "single", point: "虚拟机网络模式", source: "讲义.html 9.1.5 / 复习资料.pdf 二(一)4", freq: 3, difficulty: 1,
    stem: "虚拟机通过宿主机做地址转换来共享上网，外部主机一般无法主动连入，这对应哪种网络模式？（  ）",
    options: ["A. 桥接模式", "B. NAT 模式", "C. 仅主机模式", "D. 自定义模式"],
    answer: "B",
    analysis: "NAT 模式：借宿主机做地址转换上网，最省事，虚拟机可上网、宿主机也能连虚拟机，但外部主机一般访问不到虚拟机。桥接：与宿主机同网段、有独立 IP、局域网其他主机可直接访问。仅主机：只能与宿主机通信，不能访问外网。",
    quick: "NAT=借宿主机转换上网；桥接=同网段可被局域网访问；仅主机=封闭"
  },
  {
    id: "LX-S05", subject: "linux", type: "single", point: "磁盘分区", source: "复习资料.pdf 二(一)5", freq: 2, difficulty: 1,
    stem: "关于 Linux 分区，下列说法错误的是（  ）",
    options: ["A. / 根分区放系统文件，手动安装至少分出 / 与 swap", "B. swap 交换分区充当虚拟内存，一般取物理内存 1~2 倍", "C. /boot 放内核与引导文件，约 512MB~1GB", "D. /home 用于存放内核与引导文件"],
    answer: "D",
    analysis: "/ 放系统文件；swap 充当虚拟内存（1~2 倍内存，内存很大可给 8GB 左右）；/home 放用户数据；/boot 放内核与引导文件（512MB~1GB）；/var 放日志。企业环境常用 LVM 便于扩容。",
    quick: "/boot=内核引导，/home=用户数据，/var=日志，swap=虚拟内存"
  },
  {
    id: "LX-S06", subject: "linux", type: "single", point: "路径与提示符", source: "复习资料.pdf 二(二)1", freq: 2, difficulty: 1,
    stem: "关于路径与提示符，下列说法错误的是（  ）",
    options: ["A. 以 / 开头的是绝对路径", "B. cd - 回到上一次所在目录", "C. root 用户提示符为 #，普通用户为 $", "D. ~ 表示根目录 /"],
    answer: "D",
    analysis: "~ 表示用户主目录（家目录），不是根目录 /。. 当前目录、.. 上一级；pwd 显示当前工作目录绝对路径；root 提示符 #，普通用户 $。",
    quick: "~=主目录，/=根目录，cd -=回上次目录"
  },
  {
    id: "LX-S07", subject: "linux", type: "single", point: "ls与文件类型", source: "复习资料.pdf 二(二)2", freq: 3, difficulty: 2,
    stem: "ls -l 输出首字符为 l 的文件类型是（  ）",
    options: ["A. 普通文件", "B. 目录", "C. 软链接", "D. 块设备"],
    answer: "C",
    analysis: "首字符：- 普通文件、d 目录、l 软链接、b 块设备、c 字符设备、s 套接字、p 管道。ls -l 字段依次为：类型与权限、链接数、属主、属组、大小、修改时间、名称。",
    quick: "-普通 d目录 l软链 b块 c字符 s套接字 p管道"
  },
  {
    id: "LX-S08", subject: "linux", type: "single", point: "查看与写入", source: "复习资料.pdf 二(二)3", freq: 2, difficulty: 1,
    stem: "要实时跟踪日志文件的新增内容，应使用（  ）",
    options: ["A. cat", "B. tail -f", "C. head -n 5", "D. more"],
    answer: "B",
    analysis: "tail -f 跟随（跟踪）文件末尾新增内容，常用于看日志；cat 看全文；tac 倒序；less 分页（/搜索、q 退出），more 只能往下翻；head -n 5 看前 5 行；tee 同时输出到屏幕和文件。",
    quick: "tail -f 跟日志；head看头、less可搜、tee双输出"
  },
  {
    id: "LX-S09", subject: "linux", type: "single", point: "复制移动删除", source: "复习资料.pdf 二(二)4", freq: 3, difficulty: 1,
    stem: "要递归强制删除一个非空目录及其内容，应使用（  ）",
    options: ["A. rmdir 目录", "B. rm -rf 目录", "C. rmdir -rf 目录", "D. mv 目录"],
    answer: "B",
    analysis: "rm -rf 递归强制删除；rm -i 删除前提示；rmdir 只能删空目录。cp -r 复制目录、-a 保留属性并递归、-p 保留时间与权限、-i 提示；mv 移动或重命名，跨分区移动实际是复制后删除。rm -rf 后不要带通配符和空格。",
    quick: "rm -rf 递归强删；rmdir 只删空目录"
  },
  {
    id: "LX-S10", subject: "linux", type: "single", point: "硬链接与软链接", source: "复习资料.pdf 二(二)5", freq: 3, difficulty: 2,
    stem: "关于硬链接与软链接，下列说法正确的是（  ）",
    options: ["A. 硬链接有独立 inode，可跨分区、可链接目录", "B. 软链接与源文件共用同一 inode，链接数加 1", "C. 硬链接与源文件共用同一 inode，不能跨分区、不能链接目录；软链接有独立 inode，可跨分区、可链接目录", "D. 删除源文件后硬链接变成断链"],
    answer: "C",
    analysis: "ln 建硬链接：与源文件共用同一 inode，链接数加 1，删源文件仍可访问，但不能跨分区、不能链接目录。ln -s 建软链接：有独立 inode，可跨分区、可链接目录，源文件删除后变断链。ls -l 看软链接显示「名称 -> 目标」，创建软链接建议用绝对路径。",
    quick: "硬链=同inode/不跨分区/不链目录/删源仍可用；软链反之"
  },
  {
    id: "LX-S11", subject: "linux", type: "single", point: "打包与压缩", source: "复习资料.pdf 二(二)6", freq: 3, difficulty: 2,
    stem: "将目录打包并用 gzip 压缩为 dir.tar.gz，正确的命令是（  ）",
    options: ["A. tar -xzf dir.tar.gz 目录", "B. tar -czf dir.tar.gz 目录", "C. tar -tf dir.tar.gz 目录", "D. gzip -czf dir.tar.gz 目录"],
    answer: "B",
    analysis: "tar -czf 包名.tar.gz 目录（打包并 gzip 压缩）；tar -xzf 解压；tar -tf 只列内容；-C 指定解压到某目录；-f 后紧跟文件名不能拆开。gzip/gunzip 处理单个文件，zip/unzip 处理 zip 格式。",
    quick: "-czf 压缩打包，-xzf 解压，-tf 查看，-C 指定目录"
  },
  {
    id: "LX-S12", subject: "linux", type: "single", point: "查找与统计", source: "复习资料.pdf 二(二)7", freq: 3, difficulty: 1,
    stem: "按文件名查找当前目录下扩展名为 .log 的文件，应使用（  ）",
    options: ["A. grep -name \"*.log\"", "B. find -name \"*.log\"", "C. find -type \"*.log\"", "D. grep -r \"*.log\""],
    answer: "B",
    analysis: "find 按条件找文件：-name 按名、-type f/d 按类型、-size +10M 按大小、-mtime -7 按修改时间、-user 按属主、-exec 接后续命令。grep 按内容找：-r 递归、-n 行号、-i 忽略大小写、-v 反向、-E 扩展正则。wc -l 统计行数；du -sh 看目录占用；df -h 看剩余空间，df -T 显示文件系统类型。",
    quick: "find按名/类型找文件，grep按内容找，wc -l数行"
  },
  {
    id: "LX-S13", subject: "linux", type: "single", point: "重定向与管道", source: "复习资料.pdf 二(二)8", freq: 3, difficulty: 2,
    stem: "要把命令的错误输出也合并进标准输出一起写入文件，应使用（  ）",
    options: ["A. 2>&1", "B. >&2", "C. 1>2", "D. |&"],
    answer: "A",
    analysis: "重定向：> 覆盖、>> 追加、2> 错误输出、&> 全部输出、2>&1 把错误并入标准输出、< 读入文件。管道 | 把前一条命令输出交给后一条；xargs 把输出转成参数。常见写法：命令 >> 日志 2>&1。",
    quick: "2>&1 = 错误并入标准输出；>>追加 >覆盖"
  },
  {
    id: "LX-S14", subject: "linux", type: "single", point: "三个账户文件", source: "复习资料.pdf 二(三)1", freq: 3, difficulty: 1,
    stem: "存放加密密码与密码有效期、只有 root 可读的文件是（  ）",
    options: ["A. /etc/passwd", "B. /etc/shadow", "C. /etc/group", "D. /etc/skel"],
    answer: "B",
    analysis: "/etc/passwd 存用户基本信息，所有用户可读；/etc/shadow 存加密密码与有效期，只有 root 可读；/etc/group 存组信息。新建用户主目录内容从 /etc/skel 复制；默认 UID 范围在 /etc/login.defs 定义。",
    quick: "passwd基本信息(全员可读)、shadow密码(root)、group组、skel模板"
  },
  {
    id: "LX-S15", subject: "linux", type: "single", point: "passwd七字段", source: "复习资料.pdf 二(三)2", freq: 3, difficulty: 2,
    stem: "/etc/passwd 中第三个字段表示（  ）",
    options: ["A. 密码占位符", "B. GID", "C. UID", "D. 登录 Shell"],
    answer: "C",
    analysis: "passwd 七个字段依次为：用户名、密码占位符(x)、UID、GID、用户描述(GECOS)、主目录、登录 Shell。UID 是用户标识号，root 为 0，普通用户一般从 1000 开始；GID 是用户主组编号。",
    quick: "七字段：名、x、UID、GID、描述、主目录、Shell"
  },
  {
    id: "LX-S16", subject: "linux", type: "single", point: "用户管理命令", source: "复习资料.pdf 二(三)3", freq: 3, difficulty: 2,
    stem: "把已有用户 tom 加入附加组 dev（不覆盖原有组），正确命令是（  ）",
    options: ["A. usermod -G dev tom", "B. usermod -aG dev tom", "C. useradd -aG dev tom", "D. groupmod -aG dev tom"],
    answer: "B",
    analysis: "usermod -aG 加附加组，-a 不可省，否则覆盖原有组；-L 锁定、-U 解锁、-s 改 Shell。useradd -m 建用户并建主目录（不加 -m 不建）、-s 指定 Shell、-G 指定附加组；groupadd 建组；passwd 设密码；userdel -r 连主目录一起删；id/groups 查 UID/GID/组。",
    quick: "usermod -aG 的 -a 不可省！useradd -m 才建主目录"
  },
  {
    id: "LX-S17", subject: "linux", type: "single", point: "权限三组九位", source: "复习资料.pdf 二(三)4", freq: 3, difficulty: 2,
    stem: "权限 -rwxr-xr-- 用数字法表示为（  ）",
    options: ["A. 644", "B. 755", "C. 754", "D. 744"],
    answer: "C",
    analysis: "属主 rwx=4+2+1=7，属组 r-x=4+1=5，其他 r--=4，故 754。常考对应：-rwxr-xr--=754，rw-r--r--=644，755=rwxr-xr-x，700=rwx------。目录上 r 能列出内容、w 能建删文件、x 能进入目录。",
    quick: "r=4 w=2 x=1；754=rwxr-xr--，644=rw-r--r--，755=rwxr-xr-x"
  },
  {
    id: "LX-S18", subject: "linux", type: "single", point: "chmod与umask", source: "复习资料.pdf 二(三)5", freq: 3, difficulty: 2,
    stem: "umask 为 022 时，新建文件的默认权限是（  ）",
    options: ["A. 644", "B. 755", "C. 666", "D. 777"],
    answer: "A",
    analysis: "umask 022 时文件默认 644、目录默认 755。chmod 数字法 chmod 755 文件；符号法 chmod u=rwx,go=rx 文件与 755 等价；chmod u+x 追加；-R 递归；a 代表全部用户。",
    quick: "umask 022 → 文件644、目录755"
  },
  {
    id: "LX-S19", subject: "linux", type: "single", point: "属主与属组", source: "复习资料.pdf 二(三)6", freq: 3, difficulty: 2,
    stem: "要同时修改文件的属主和属组，且递归作用于目录，应使用（  ）",
    options: ["A. chmod -R 用户:组 目录", "B. chown -R 用户:组 目录", "C. chgrp -R 用户:组 目录", "D. usermod -R 用户:组 目录"],
    answer: "B",
    analysis: "chown 用户:组 文件同时改属主和属组，chown 用户 文件只改属主，-R 递归；chgrp 组 文件只改属组。只有 root 能把文件交给别人；chmod 只改权限位、改不了属主（选择题常见错误选项）。",
    quick: "chmod改权限位；chown改属主(+属组)；chgrp只改属组"
  },
  {
    id: "LX-S20", subject: "linux", type: "single", point: "认盘", source: "复习资料.pdf 二(四)1", freq: 2, difficulty: 1,
    stem: "要树形列出所有块设备与分区，应使用（  ）",
    options: ["A. df -h", "B. lsblk", "C. mkfs", "D. mount"],
    answer: "B",
    analysis: "lsblk 树形列出所有块设备与分区；fdisk -l 看分区表；blkid 看 UUID 与文件系统；df -h -T 看已挂载容量与类型。设备命名：sda 第一块 SATA 盘、sdb 第二块，分区 sdb1、sdb2；NVMe 盘形如 nvme0n1p1。",
    quick: "lsblk树形看盘；fdisk -l分区表；blkid看UUID；df -h看容量"
  },
  {
    id: "LX-S21", subject: "linux", type: "single", point: "分区与MBR/GPT", source: "复习资料.pdf 二(四)2", freq: 2, difficulty: 2,
    stem: "关于 MBR 与 GPT 分区表，下列说法正确的是（  ）",
    options: ["A. MBR 最多 4 个主分区、单盘上限 2TB", "B. GPT 最多只能 4 个分区", "C. MBR 支持大于 2TB 的硬盘", "D. fdisk 内输入 q 保存退出"],
    answer: "A",
    analysis: "MBR 最多 4 个主分区、单盘上限 2TB；GPT 支持更多分区与大容量，用 gdisk 或 parted 操作。fdisk 交互：m 帮助、n 新建、p 主分区、e 扩展分区、+10G 指定大小、t 改类型、w 写入保存、q 不保存退出。分完区用 partprobe 让内核重读。",
    quick: "MBR=4主分区/2TB上限；GPT=多分区大容量；w保存 q退出"
  },
  {
    id: "LX-S22", subject: "linux", type: "single", point: "创建文件系统", source: "复习资料.pdf 二(四)3", freq: 3, difficulty: 2,
    stem: "将分区 /dev/sdb1 格式化为 ext4 文件系统，正确命令是（  ）",
    options: ["A. mkfs.ext4 /dev/sdb", "B. mkfs.ext4 /dev/sdb1", "C. mount.ext4 /dev/sdb1", "D. fdisk -t ext4 /dev/sdb1"],
    answer: "B",
    analysis: "mkfs -t ext4 /dev/sdb1 或 mkfs.ext4 /dev/sdb1。格式化会清空分区数据，对象必须是分区（sdb1）而不是整块硬盘（sdb）。swap 用 mkswap 创建、swapon 启用、swapoff 关闭，free -h 查看。",
    quick: "mkfs.ext4 接分区号，不能接整盘！"
  },
  {
    id: "LX-S23", subject: "linux", type: "single", point: "挂载与卸载", source: "复习资料.pdf 二(四)4", freq: 3, difficulty: 2,
    stem: "把 /dev/sdb1 挂载到 /mnt/sdb1，正确的命令是（  ）",
    options: ["A. mount /mnt/sdb1 /dev/sdb1", "B. mount /dev/sdb1 /mnt/sdb1", "C. umount /dev/sdb1 /mnt/sdb1", "D. mkfs /dev/sdb1 /mnt/sdb1"],
    answer: "B",
    analysis: "挂载点必须先存在（mkdir -p /mnt/sdb1）；mount 设备在前、挂载点在后：mount /dev/sdb1 /mnt/sdb1。-t ext4 指定类型，-o ro 只读、-o remount 重新挂载；umount /mnt/sdb1 卸载，提示忙时用 lsof 或 fuser 查占用进程。",
    quick: "mount 设备 挂载点（设备在前！），先建挂载点目录"
  },
  {
    id: "LX-S24", subject: "linux", type: "single", point: "fstab", source: "复习资料.pdf 二(四)5", freq: 3, difficulty: 2,
    stem: "/etc/fstab 每行共几个字段？其中最后一个字段表示（  ）",
    options: ["A. 5 个；备份标志", "B. 6 个；fsck 检查顺序", "C. 6 个；挂载选项", "D. 4 个；文件系统类型"],
    answer: "B",
    analysis: "/etc/fstab 每行六个字段：设备名或 UUID、挂载点、文件系统类型、挂载选项（defaults）、dump 备份标志（0）、fsck 检查顺序（0 或 2）。UUID 用 blkid 查，比设备名可靠；改完先 mount -a 验证，写错可能导致开机进入紧急模式，修改前先备份。",
    quick: "fstab 六字段：设备/挂载点/类型/选项/dump/fsck；mount -a 验证"
  },
  {
    id: "LX-S25", subject: "linux", type: "single", point: "查看进程", source: "复习资料.pdf 二(五)1", freq: 3, difficulty: 2,
    stem: "要额外显示父进程 PPID，应使用（  ）",
    options: ["A. ps aux", "B. ps -ef", "C. top", "D. free -h"],
    answer: "B",
    analysis: "ps aux 列出全部进程（USER、PID、%CPU、%MEM、VSZ、RSS、TTY、STAT、START、TIME、COMMAND）；ps -ef 额外显示父进程 PPID；ps aux | grep 关键字过滤；ps -p PID 看指定进程；--sort=-%cpu 按 CPU 降序。",
    quick: "ps aux 看全部；ps -ef 多一个 PPID"
  },
  {
    id: "LX-S26", subject: "linux", type: "single", point: "结束进程与信号", source: "复习资料.pdf 二(五)3", freq: 3, difficulty: 2,
    stem: "要让服务重读配置文件，通常发送哪个信号？（  ）",
    options: ["A. kill -9", "B. kill -1（HUP）", "C. kill -15（TERM）", "D. kill -0"],
    answer: "B",
    analysis: "kill PID 默认发 TERM(15) 让进程自行清理后退出；kill -9 发 KILL 强制结束、进程无法捕获；kill -1 发 HUP 常用于让服务重读配置；pkill -f 按命令名结束，killall 按程序名；kill -l 列出全部信号。原则先 TERM、等几秒不退再 KILL；僵尸进程（STAT 为 Z）由父进程回收。",
    quick: "TERM(15)默认优雅退出，KILL(9)强杀，HUP(1)重读配置"
  },
  {
    id: "LX-S27", subject: "linux", type: "single", point: "服务管理", source: "复习资料.pdf 二(五)4 / 速记表", freq: 3, difficulty: 2,
    stem: "「一步完成启动服务并设置开机自启」的正确命令是（  ）",
    options: ["A. systemctl start 服务名", "B. systemctl enable 服务名", "C. systemctl enable --now 服务名", "D. systemctl restart 服务名"],
    answer: "C",
    analysis: "systemctl start/stop/restart/reload 管当前运行；enable 设开机自启、disable 取消；enable --now 一步启动并自启；status 看状态；is-active 返回 active 才算正常；list-units 列出单元；journalctl -u 服务名 -f 看日志。start 管现在、enable 管开机，这是最易混淆点。",
    quick: "start管现在、enable管开机、enable --now一步到位"
  },
  {
    id: "LX-S28", subject: "linux", type: "single", point: "资源指标", source: "复习资料.pdf 二(五)5", freq: 2, difficulty: 1,
    stem: "要查看系统运行时长与 1、5、15 分钟平均负载，应使用（  ）",
    options: ["A. uptime", "B. free -h", "C. vmstat 1", "D. iostat -x 1"],
    answer: "A",
    analysis: "uptime 看运行时长与 1/5/15 分钟平均负载；free -h 看内存与 swap（关注 available）；vmstat 1 看 CPU/内存/IO；iostat -x 1 看磁盘；sar 看历史数据；pidstat 按进程看资源。负载长期高于 CPU 核数说明压力大。",
    quick: "uptime看负载，free -h看内存，iostat看磁盘"
  },
  {
    id: "LX-S29", subject: "linux", type: "single", point: "apt与dpkg", source: "复习资料.pdf 二(六)1", freq: 3, difficulty: 2,
    stem: "关于 apt 与 dpkg，下列说法正确的是（  ）",
    options: ["A. apt 是底层工具，dpkg 是上层工具", "B. dpkg 直接操作本地 deb、不自动解决依赖；apt 基于 dpkg，自动解决依赖", "C. apt 可以直接安装源码包", "D. 两者功能完全等价"],
    answer: "B",
    analysis: "dpkg 是底层包管理工具，直接操作本地 deb 文件、不自动解决依赖；apt 是基于 dpkg 的上层工具，从软件源下载并自动解决依赖，安装时最终调用 dpkg。两者功能不等价，apt 不能装源码包。",
    quick: "dpkg底层不解依赖，apt上层自动解依赖"
  },
  {
    id: "LX-S30", subject: "linux", type: "single", point: "更新与升级", source: "复习资料.pdf 二(六)2", freq: 3, difficulty: 2,
    stem: "只刷新本地软件源索引、不改变已装软件版本也不安装新包的命令是（  ）",
    options: ["A. apt upgrade", "B. apt dist-upgrade", "C. apt update", "D. apt install"],
    answer: "C",
    analysis: "apt update 只刷新本地索引（/var/lib/apt/lists），不升级不装新包；apt upgrade 升级已装包但不装新包不删包；apt dist-upgrade（full-upgrade）还能处理依赖变化，可能安装新依赖或删除冲突包。",
    quick: "update只刷索引；upgrade升级不增删；dist-upgrade可增删依赖"
  },
  {
    id: "LX-S31", subject: "linux", type: "single", point: "安装与卸载", source: "复习资料.pdf 二(六)3", freq: 3, difficulty: 1,
    stem: "删除软件包但保留其配置文件，应使用（  ）",
    options: ["A. apt purge", "B. apt remove", "C. apt autoremove", "D. apt clean"],
    answer: "B",
    analysis: "apt remove 删包但保留配置文件；apt purge 连配置文件一起删；apt autoremove 清理不再被依赖的无用包；apt clean 清空下载缓存，autoclean 只清过期的。",
    quick: "remove留配置，purge连配置删，autoremove清无用依赖"
  },
  {
    id: "LX-S32", subject: "linux", type: "single", point: "常见故障", source: "复习资料.pdf 二(六)5", freq: 3, difficulty: 2,
    stem: "apt 提示「无法获得锁」，正确的处理方式是（  ）",
    options: ["A. 直接删除 /var/lib/dpkg", "B. ps aux | grep apt 找到占用进程，等它结束再重试", "C. 立刻重装系统", "D. 忽略提示继续安装"],
    answer: "B",
    analysis: "「无法获得锁」说明有升级或自动更新正占用 apt，用 ps aux | grep apt 找到进程，等它结束再重试，绝不能删 /var/lib/dpkg。依赖损坏用 apt --fix-broken install；装到一半中断用 dpkg --configure -a；404/校验失败查 sources.list、换源、apt update；GPG 报错导入公钥。",
    quick: "锁冲突=等占用进程结束，绝不删 /var/lib/dpkg"
  },
  {
    id: "LX-S33", subject: "linux", type: "single", point: "软件源", source: "复习资料.pdf 二(六)6", freq: 2, difficulty: 2,
    stem: "更换软件源后，必须执行哪条命令才生效？（  ）",
    options: ["A. apt update", "B. apt upgrade", "C. systemctl restart apt", "D. source sources.list"],
    answer: "A",
    analysis: "配置文件 /etc/apt/sources.list（新版也可放 /etc/apt/sources.list.d/ 下独立文件），格式 deb http://源地址/ubuntu 发行版代号 main restricted universe multiverse。改前先备份 cp sources.list sources.list.bak，改完必须 apt update 才生效。",
    quick: "改源先备份，改完 apt update"
  },
  {
    id: "LX-S34", subject: "linux", type: "single", point: "脚本执行方式", source: "复习资料.pdf 二(七)1", freq: 3, difficulty: 2,
    stem: "要在当前 Shell 中执行脚本，使脚本中的变量与 cd 保留下来，应使用（  ）",
    options: ["A. ./脚本", "B. bash 脚本", "C. source 脚本（或 . 脚本）", "D. chmod +x 脚本"],
    answer: "C",
    analysis: "./脚本（需 chmod +x）在新子进程执行；bash 脚本指定解释器执行；source 脚本（或 . 脚本）在当前 Shell 执行，变量与 cd 会保留。首行 #!/bin/bash 指定解释器，注释以 # 开头；脚本不要求 .sh 后缀，有执行权限且有 shebang 即可运行。",
    quick: "./与bash开子进程；source/. 在当前Shell(变量与cd保留)"
  },
  {
    id: "LX-S35", subject: "linux", type: "single", point: "特殊变量", source: "复习资料.pdf 二(七)3", freq: 3, difficulty: 2,
    stem: "Shell 中表示「上一条命令退出状态码，0 表示成功」的特殊变量是（  ）",
    options: ["A. $#", "B. $?", "C. $$", "D. $0"],
    answer: "B",
    analysis: "$0 脚本自身名称；$1~$9 位置参数，第 10 个写 ${10}；$# 参数个数；$* 与 $@ 全部参数（前者合并成一个字符串）；$? 上一条命令退出状态码（0 成功）；$$ 当前进程 PID；shift 参数左移。",
    quick: "$?=上条命令状态码(0成功)，$#=参数个数，$$=PID"
  },
  {
    id: "LX-S36", subject: "linux", type: "single", point: "条件测试", source: "复习资料.pdf 二(七)5", freq: 3, difficulty: 2,
    stem: "在 Shell 数值比较中，判断两数相等应使用的运算符是（  ）",
    options: ["A. ==", "B. =", "C. -eq", "D. -e"],
    answer: "C",
    analysis: "文件测试：-f 普通文件、-d 目录、-e 存在、-x 可执行、-r 可读、-w 可写、-s 非空；字符串：-z 空、-n 非空、= 相等、!= 不等；数值：-eq、-ne、-gt、-ge、-lt、-le；逻辑 -a、-o、!。方括号内侧必须留空格；[[ ]] 支持 &&、|| 与通配。脚本里直接写 a>b 会被当重定向，数值比较必须用 -gt。",
    quick: "数值用 -eq/-gt/-lt；字符串用 =/!=；[ ] 内侧留空格"
  },
  {
    id: "LX-S37", subject: "linux", type: "single", point: "循环与函数", source: "复习资料.pdf 二(七)7-8", freq: 2, difficulty: 2,
    stem: "Shell 函数中要返回结果数据（而非状态码），正确做法是（  ）",
    options: ["A. return 100", "B. echo 输出结果", "C. exit 0", "D. break"],
    answer: "B",
    analysis: "函数定义 f() { 命令; }，调用直接写 f 不加括号；return 只能返回 0~255 的状态码，要输出结果用 echo；local 声明局部变量；函数要先定义后调用。break 跳出整个循环、continue 只跳过本次、break 2 跳两层；while 循环体内必须更新变量否则死循环。",
    quick: "return只回0~255状态码；要回数据用echo"
  },
  {
    id: "LX-S38", subject: "linux", type: "single", point: "查看网络", source: "复习资料.pdf 二(八)1 / 讲义 9.2", freq: 3, difficulty: 1,
    stem: "查看 TCP 监听端口应使用（  ）",
    options: ["A. ip addr", "B. ss -tnl", "C. ping -c 4", "D. traceroute"],
    answer: "B",
    analysis: "ip addr 看网卡 IP，ip addr show ens33 看单张，ip link 看链路状态，ip route 看路由表；ping -c 4 IP 发 4 个报文测连通；ss -tnl（ss -tlnp）看 TCP 监听端口，-u 看 UDP；traceroute 看路径；dig、nslookup 查域名；hostname -I 看本机 IP。",
    quick: "ip addr看IP，ip route看路由，ss -tnl看监听端口"
  },
  {
    id: "LX-S39", subject: "linux", type: "single", point: "netplan静态IP", source: "讲义.html 9.3 / 真题04", freq: 3, difficulty: 2,
    stem: "Ubuntu 用 netplan 配置静态 IP，配置文件所在目录及使其立即生效的命令是（  ）",
    options: ["A. /etc/network/interfaces；systemctl restart network", "B. /etc/netplan/；sudo netplan apply", "C. /etc/sysconfig/network-scripts/；nmcli up", "D. /etc/netplan/；systemctl restart network"],
    answer: "B",
    analysis: "netplan 配置文件在 /etc/netplan/（如 01-netcfg.yaml、50-cloud-init.yaml），生效用 sudo netplan apply（只认 apply，写 restart network 不得分）；netplan try 可 60 秒内确认并自动回滚。YAML 只能用空格缩进不能用 Tab，冒号后有值需跟空格。",
    quick: "/etc/netplan/*.yaml + netplan apply（写 restart network 零分）"
  },
  {
    id: "LX-S40", subject: "linux", type: "single", point: "DNS与解析文件", source: "讲义.html 9.1.4", freq: 3, difficulty: 2,
    stem: "ping 110.242.68.3 能通、但 ping www.baidu.com 不通，最可能的故障是（  ）",
    options: ["A. 网卡故障", "B. 网关配置错误", "C. DNS 配置问题（/etc/resolv.conf 无可用 nameserver）", "D. IP 地址冲突"],
    answer: "C",
    analysis: "IP 通而域名不通，说明网络层正常、域名解析出问题：查 /etc/hosts（优先级最高，本机静态对照表）与 /etc/resolv.conf（nameserver 指定的 DNS 服务器）。这一判断方法务必记住。",
    quick: "IP通域名不通→DNS问题；先/etc/hosts再/etc/resolv.conf"
  },
  {
    id: "LX-S41", subject: "linux", type: "single", point: "子网计算", source: "讲义.html 9.1.2 / 课后题2", freq: 3, difficulty: 2,
    stem: "地址 192.168.106.128/24 的网络地址与广播地址分别是（  ）",
    options: ["A. 192.168.106.0 和 192.168.106.255", "B. 192.168.106.128 和 192.168.106.255", "C. 192.168.0.0 和 192.168.255.255", "D. 192.168.106.1 和 192.168.106.254"],
    answer: "A",
    analysis: "/24 = 前三段不动、最后一段主机位清零/置一：网络地址 192.168.106.0，广播地址 192.168.106.255，可用主机 192.168.106.1~254 共 2^8−2=254 个。/16 则前两段不动、后两段清零/置一。",
    quick: "/24前三段不动；网络地址末段0，广播末段255，可用2^主机位−2"
  },
  {
    id: "LX-S42", subject: "linux", type: "single", point: "SSH服务", source: "复习资料.pdf 二(八)4 / 讲义 真题06/08", freq: 3, difficulty: 2,
    stem: "Ubuntu 上 SSH 服务名、默认端口与配置文件分别是（  ）",
    options: ["A. sshd；22；/etc/ssh/ssh.conf", "B. ssh；22；/etc/ssh/sshd_config", "C. ssh；2222；/etc/ssh/sshd_config", "D. openssh；22；/etc/ssh/ssh_config"],
    answer: "B",
    analysis: "Ubuntu 上服务名是 ssh（不是 sshd），默认监听 22 端口，配置文件仍叫 /etc/ssh/sshd_config（服务名与文件名不一致是常见混淆点）。安装 sudo apt install openssh-server，启动并自启 sudo systemctl enable --now ssh，status 显示 active (running) 为正常，ss -tnl 确认端口。",
    quick: "服务名ssh、配置sshd_config、端口22（三者名不同！）"
  },
  {
    id: "LX-S43", subject: "linux", type: "single", point: "SSH免密登录", source: "复习资料.pdf 二(八)5 / 讲义 真题07", freq: 3, difficulty: 2,
    stem: "SSH 免密登录时，客户端生成的公钥最终被追加到服务器的哪个文件？（  ）",
    options: ["A. ~/.ssh/id_rsa", "B. ~/.ssh/known_hosts", "C. ~/.ssh/authorized_keys", "D. /etc/ssh/sshd_config"],
    answer: "C",
    analysis: "流程：ssh-keygen -t rsa -b 4096 生成密钥对 → ssh-copy-id 用户@主机 把公钥追加到服务器 ~/.ssh/authorized_keys → ssh 用户@IP 验证。id_rsa 是私钥不能外传，id_rsa.pub 是公钥；known_hosts 记录已信任服务器指纹；.ssh 权限 700、authorized_keys 权限 600，否则免密失效。",
    quick: "公钥→服务器~/.ssh/authorized_keys；.ssh=700、文件=600"
  },
  {
    id: "LX-S44", subject: "linux", type: "single", point: "scp文件传输", source: "复习资料.pdf 二(八)6 / 速记表", freq: 3, difficulty: 2,
    stem: "要把本地 report.txt 上传到服务器 192.168.1.10 的 /home/user/，正确命令是（  ）",
    options: ["A. scp 192.168.1.10:/home/user/ report.txt", "B. scp report.txt 192.168.1.10:/home/user/", "C. scp -p report.txt 192.168.1.10:/home/user/", "D. scp report.txt 192.168.1.10 /home/user/"],
    answer: "B",
    analysis: "判断方向：本地路径在前是上传，远程地址在前是下载，冒号在哪边哪边就是远程。上传 scp 本地文件 用户@IP:/远程目录；下载 scp 用户@IP:/远程文件 本地目录；-r 传目录，-P 指定端口（大写 -P，小写 -p 是保留时间戳，方向完全不同）。",
    quick: "本地在前=上传，远程在前=下载；端口用大写-P"
  },
  {
    id: "LX-S45", subject: "linux", type: "single", point: "Samba", source: "复习资料.pdf 二(八)7 / 讲义 真题10", freq: 3, difficulty: 2,
    stem: "Samba 服务的主配置文件是（  ）",
    options: ["A. /etc/smb.conf", "B. /etc/samba/smb.conf", "C. /etc/vsftpd.conf", "D. /etc/samba/samba.conf"],
    answer: "B",
    analysis: "Samba 主配置为 /etc/samba/smb.conf（不是 /etc/smb.conf），[global] 段设 workgroup 与 security；共享段参数：path 共享目录、browseable 是否可见、writable 或 read only 是否可写、valid users 允许的用户、create mask 新建文件权限。改完 testparm 检查语法，systemctl restart smbd 生效，smbpasswd -a 设共享密码，Windows 用 \\服务器IP\共享名 访问。",
    quick: "/etc/samba/smb.conf；path指定目录；testparm查语法；smbd服务"
  },
  {
    id: "LX-S46", subject: "linux", type: "single", point: "FTP与vsftpd", source: "复习资料.pdf 二(八)7 / 讲义 9.8", freq: 3, difficulty: 2,
    stem: "vsftpd 的默认控制连接端口与配置文件分别是（  ）",
    options: ["A. 21；/etc/vsftpd.conf", "B. 22；/etc/vsftpd.conf", "C. 20；/etc/samba/smb.conf", "D. 445；/etc/vsftpd.conf"],
    answer: "A",
    analysis: "vsftpd 配置在 /etc/vsftpd.conf，常用项 anonymous_enable、local_enable、write_enable、chroot_local_user；默认 21 端口（控制连接），20 端口数据连接，被动模式另开高位端口；数据传输常用被动模式。若允许本地用户写入又启用 chroot，需加 allow_writeable_chroot=YES。",
    quick: "vsftpd：21控制/20数据，配置 /etc/vsftpd.conf，被动模式放行高端口"
  },
  {
    id: "LX-S47", subject: "linux", type: "single", point: "crontab", source: "复习资料.pdf 二(八)8 / 速记表", freq: 3, difficulty: 2,
    stem: "crontab 一行 30 2 * * * /root/backup.sh 中，各时间字段依次是（  ）",
    options: ["A. 时 分 日 月 周", "B. 分 时 日 月 周", "C. 秒 分 时 日 月", "D. 分 时 月 日 周"],
    answer: "B",
    analysis: "crontab 每行六个字段：分、时、日、月、周、命令。范围用 -（1-5）、列表用逗号（1,3,5）、间隔用 /n（*/5 每 5 分钟）；五个时间字段不能同时为 *；命令中 % 要转义为 \\%；用绝对路径，输出用 >> 追加、2>&1 记录错误；crontab -e 编辑、-l 查看、-r 删除、-u 指定用户；服务名是 cron。",
    quick: "六字段=分 时 日 月 周 命令；绝对路径、>>追加、2>&1"
  },
  {
    id: "LX-S48", subject: "linux", type: "single", point: "常用端口", source: "复习资料.pdf 附录二", freq: 3, difficulty: 1,
    stem: "下列端口与服务对应错误的是（  ）",
    options: ["A. 22 → SSH", "B. 3306 → MySQL", "C. 6379 → Redis", "D. 3389 → Samba"],
    answer: "D",
    analysis: "端口对应：22 SSH、21/20 FTP、445/139 Samba、80/443 HTTP/HTTPS、3306 MySQL、6379 Redis、53 DNS、25/110/143 SMTP/POP3/IMAP、3389 RDP（Windows 远程桌面）。故 3389 不是 Samba。",
    quick: "22SSH 21FTP 445Samba 80HTTP 3306MySQL 6379Redis 53DNS 3389RDP"
  },
  {
    id: "LX-S49", subject: "linux", type: "single", point: "防火墙", source: "讲义.html 9.9 / 课后题9", freq: 3, difficulty: 2,
    stem: "关于 ufw 防火墙启用顺序，正确的是（  ）",
    options: ["A. 先 ufw enable，再放行 SSH 端口", "B. 先放行 SSH 端口，再 ufw enable", "C. 两者顺序无所谓", "D. ufw 无需放行 SSH"],
    answer: "B",
    analysis: "必须先放行 SSH 端口（ufw allow 22/tcp）再 ufw enable，否则远程连接会立刻断开，只能到本地控制台补救。ufw status 查看状态，ufw allow 端口/tcp 放行。",
    quick: "ufw：先放行SSH再enable，否则把自己锁在外面"
  },
  {
    id: "LX-S50", subject: "linux", type: "single", point: "nmcli与网络管理", source: "复习 2025计科.pdf 八(3)", freq: 2, difficulty: 1,
    stem: "NetworkManager 提供哪个命令行工具管理网络？（  ）",
    options: ["A. nmcli", "B. nmtui-text", "C. netstat", "D. ifdown"],
    answer: "A",
    analysis: "NetworkManager 的命令行工具是 nmcli；临时配置 IP 用 ip addr；永久配置 IP 在 Ubuntu 修改 /etc/netplan/ 下配置文件（如 01-network-manager-all.yaml）。",
    quick: "NetworkManager→nmcli"
  },

  /* ================= 二、判断题 ================= */
  {
    id: "LX-J01", subject: "linux", type: "judge", point: "Linux特点", source: "复习资料.pdf 二(一)3", freq: 2, difficulty: 1,
    stem: "Linux 是「一切皆文件」，设备也以文件形式表示。（  ）",
    answer: "对",
    analysis: "对。设备独立性、一切皆文件是 Linux 的重要特点，设备驱动表现为 /dev 下的设备文件。",
    quick: "一切皆文件 ✓"
  },
  {
    id: "LX-J02", subject: "linux", type: "judge", point: "Shell作用", source: "复习资料.pdf 二(一)2", freq: 3, difficulty: 1,
    stem: "Shell 既是命令解释器，也是一门脚本语言。（  ）",
    answer: "对",
    analysis: "对。Shell 是用户与内核之间的接口，接收命令交给内核执行，同时具备脚本语言能力（变量、分支、循环、函数）。常见 bash、sh、zsh。",
    quick: "Shell=命令解释器+脚本语言 ✓"
  },
  {
    id: "LX-J03", subject: "linux", type: "judge", point: "硬链接与软链接", source: "复习资料.pdf 二(二)5", freq: 3, difficulty: 2,
    stem: "硬链接可以跨分区，也可以链接目录。（  ）",
    answer: "错",
    analysis: "错。硬链接与源文件共用 inode，不能跨分区、不能链接目录；软链接（ln -s）有独立 inode，才可跨分区、链目录，源文件删除后变断链。",
    quick: "可跨分区可链目录的是软链接，不是硬链接 ✗"
  },
  {
    id: "LX-J04", subject: "linux", type: "judge", point: "查看与写入", source: "复习资料.pdf 二(二)3", freq: 2, difficulty: 1,
    stem: "echo \"内容\" >> 文件 会把内容追加到文件末尾，不覆盖原内容。（  ）",
    answer: "对",
    analysis: "对。> 覆盖写入，>> 追加写入；tee 同时输出到屏幕和文件。",
    quick: ">覆盖 >>追加 ✓"
  },
  {
    id: "LX-J05", subject: "linux", type: "judge", point: "chmod与umask", source: "复习资料.pdf 二(三)5-6", freq: 3, difficulty: 2,
    stem: "chmod 命令可以修改文件的属主。（  ）",
    answer: "错",
    analysis: "错。chmod 只改权限位，改不了属主；改属主/属组用 chown（chgrp 只改属组），且只有 root 能把文件交给别人。这是选择题常见错误选项。",
    quick: "chmod只改权限，属主归chown ✗"
  },
  {
    id: "LX-J06", subject: "linux", type: "judge", point: "三个账户文件", source: "复习资料.pdf 二(三)1", freq: 3, difficulty: 1,
    stem: "/etc/passwd 文件所有用户都可读，真实加密密码并不存在其中。（  ）",
    answer: "对",
    analysis: "对。passwd 所有用户可读，密码字段统一写 x 占位，真实加密密码与有效期在 /etc/shadow（只有 root 可读）。",
    quick: "passwd全员可读、密码位x；真密码在shadow ✓"
  },
  {
    id: "LX-J07", subject: "linux", type: "judge", point: "用户管理命令", source: "复习资料.pdf 二(三)3", freq: 3, difficulty: 1,
    stem: "useradd tom 不加 -m 也会自动为 tom 创建主目录。（  ）",
    answer: "错",
    analysis: "错。useradd -m 才建主目录，不加 -m 不建；新建用户后还要 passwd 设置密码。",
    quick: "useradd 必须加 -m 才建主目录 ✗"
  },
  {
    id: "LX-J08", subject: "linux", type: "judge", point: "创建文件系统", source: "复习资料.pdf 二(四)3", freq: 3, difficulty: 2,
    stem: "mkfs.ext4 格式为硬盘时，可以直接对整块硬盘 /dev/sdb 格式化而不必分区。（  ）",
    answer: "错",
    analysis: "错。格式化对象必须是分区（如 /dev/sdb1）而不是整块硬盘；且格式化会清空分区数据，操作前须确认。",
    quick: "mkfs对象必须是分区，不能是整盘 ✗"
  },
  {
    id: "LX-J09", subject: "linux", type: "judge", point: "挂载与卸载", source: "复习资料.pdf 二(四)4", freq: 3, difficulty: 1,
    stem: "mount 命令的参数顺序是「挂载点在前、设备在后」。（  ）",
    answer: "错",
    analysis: "错。mount 设备在前、挂载点在后：mount /dev/sdb1 /mnt/sdb1，且挂载点目录必须先存在。",
    quick: "mount 设备在前、挂载点在后 ✗"
  },
  {
    id: "LX-J10", subject: "linux", type: "judge", point: "fstab", source: "复习资料.pdf 二(四)5", freq: 2, difficulty: 2,
    stem: "/etc/fstab 修改后无需验证，写错也不会影响开机。（  ）",
    answer: "错",
    analysis: "错。建议用 UUID（blkid 查）并先 mount -a 验证、修改前备份；写错可能导致开机进入紧急模式。",
    quick: "fstab改完要 mount -a 验证，写错会进紧急模式 ✗"
  },
  {
    id: "LX-J11", subject: "linux", type: "judge", point: "结束进程与信号", source: "复习资料.pdf 二(五)3", freq: 2, difficulty: 1,
    stem: "结束进程时推荐一上来就 kill -9 强杀，不必先发 TERM。（  ）",
    answer: "错",
    analysis: "错。原则是先 TERM（默认）让进程自行清理，等几秒不退再用 KILL(-9) 强杀，避免数据未落盘。僵尸进程（STAT=Z）需由父进程回收，kill -9 也杀不掉。",
    quick: "先TERM后KILL ✗"
  },
  {
    id: "LX-J12", subject: "linux", type: "judge", point: "服务管理", source: "复习资料.pdf 二(五)4 / 速记表", freq: 3, difficulty: 2,
    stem: "systemctl start 服务名 既能立即启动服务，也能设置开机自启。（  ）",
    answer: "错",
    analysis: "错。start 只管当前启动，enable 才管开机自启；要一步完成用 enable --now。只启动未设自启按评分标准扣 1 分。",
    quick: "start管现在、enable管开机 ✗"
  },
  {
    id: "LX-J13", subject: "linux", type: "judge", point: "更新与升级", source: "复习资料.pdf 二(六)2", freq: 3, difficulty: 2,
    stem: "apt update 会把已安装的软件包升级到新版本。（  ）",
    answer: "错",
    analysis: "错。apt update 只刷新本地索引，不升级不装新包；升级用 apt upgrade。",
    quick: "update只刷索引不升级 ✗"
  },
  {
    id: "LX-J14", subject: "linux", type: "judge", point: "变量的定义与引用", source: "复习资料.pdf 二(七)2", freq: 3, difficulty: 2,
    stem: "Shell 变量赋值时等号两边可以有空格，如 name = value。（  ）",
    answer: "错",
    analysis: "错。格式 name=value，等号两边不能有空格；引用用 $name 或 ${name}，赋值时不加 $；双引号内变量会展开、单引号内原样输出。",
    quick: "赋值 name=value 等号两边无空格 ✗"
  },
  {
    id: "LX-J15", subject: "linux", type: "judge", point: "条件测试", source: "复习资料.pdf 二(七)5", freq: 3, difficulty: 1,
    stem: "Shell 中写 [ -f $file ] 时，左方括号后和右方括号前必须留空格。（  ）",
    answer: "对",
    analysis: "对。方括号内侧必须留空格，否则被解析为命令语法错误；[[ ]] 更宽松，支持 &&、|| 与通配。",
    quick: "[ 条件 ] 两侧要空格 ✓"
  },
  {
    id: "LX-J16", subject: "linux", type: "judge", point: "netplan静态IP", source: "讲义.html 9.3 / 真题04", freq: 3, difficulty: 2,
    stem: "netplan 配置文件保存后会自动生效，无需执行任何命令。（  ）",
    answer: "错",
    analysis: "错。文件写入磁盘后必须 sudo netplan apply（或 netplan try）才下发到内核；YAML 不能用 Tab 缩进，否则报 found character that cannot start any token，整份配置不生效。",
    quick: "保存不自动生效，必须 netplan apply ✗"
  },
  {
    id: "LX-J17", subject: "linux", type: "judge", point: "SSH服务", source: "讲义.html 真题06", freq: 3, difficulty: 2,
    stem: "修改 /etc/ssh/sshd_config 的 Port 后无需重启 SSH 服务即可生效。（  ）",
    answer: "错",
    analysis: "错。端口变更属服务端配置，必须 sudo systemctl restart ssh 才生效；且改前先在防火墙放行新端口，避免把自己关在门外。另注意 Ubuntu 22.10+ ssh 由 socket 激活，真正占端口的是 ssh.socket 的 ListenStream=22。",
    quick: "改Port必须重启ssh并先放行端口 ✗"
  },
  {
    id: "LX-J18", subject: "linux", type: "judge", point: "scp文件传输", source: "复习资料.pdf 二(八)6", freq: 3, difficulty: 1,
    stem: "scp 命令中，小写 -p 与大写 -P 作用相同，都用于指定 SSH 端口。（  ）",
    answer: "错",
    analysis: "错。大写 -P 指定端口，小写 -p 是保留文件时间戳，两者完全不同。",
    quick: "scp -P指定端口，-p保留时间戳 ✗"
  },
  {
    id: "LX-J19", subject: "linux", type: "judge", point: "crontab", source: "复习资料.pdf 二(八)8", freq: 3, difficulty: 2,
    stem: "crontab 的五个时间字段可以同时写 *。（  ）",
    answer: "错",
    analysis: "错。五个时间字段不能同时为 *（等于每分钟执行，通常不是预期）；命令中 % 要转义为 \\%，且应写绝对路径、输出用 >> 追加并 2>&1。",
    quick: "五个时间字段不能同时为 * ✗"
  },
  {
    id: "LX-J20", subject: "linux", type: "judge", point: "防火墙", source: "讲义.html 课后题9", freq: 3, difficulty: 1,
    stem: "启用 ufw 防火墙时应先 ufw enable，再放行 SSH 端口，这样更安全。（  ）",
    answer: "错",
    analysis: "错。必须先放行 SSH 再 enable，否则远程连接立刻断开，只能到本地控制台补救。",
    quick: "先放行SSH再enable ✗"
  },

  /* ================= 三、简答题（essay，对应简答20分） ================= */
  {
    id: "LX-E01", subject: "linux", type: "essay", point: "Linux特点", source: "复习资料.pdf 二(一)3 / 速记表", freq: 3, difficulty: 1,
    stem: "简述 Linux 的主要特点（写出四点即可得满分）。",
    answer: "开放源代码、免费；多用户、多任务；稳定性和安全性好（适合长期运行的服务器）；可移植性强（支持 x86/ARM/MIPS/Power 等架构）；设备独立性（一切皆文件）；网络功能强；内核模块化（lsmod 查看已加载模块）。",
    analysis: "评分点：按点给分，写满四点即满分。建议多写一条兜底：①开源免费 ②多用户多任务 ③稳定安全 ④可移植性强 ⑤一切皆文件/设备独立 ⑥网络功能强 ⑦内核模块化。",
    quick: "背四条：开源免费、多用户多任务、稳定安全、可移植+一切皆文件"
  },
  {
    id: "LX-E02", subject: "linux", type: "essay", point: "系统组成与Shell", source: "复习资料.pdf 二(一)2 / 速记表", freq: 3, difficulty: 1,
    stem: "简述 Linux 系统的四个组成部分，并说明 Shell 的作用。",
    answer: "四部分：内核、Shell、文件系统、应用程序。Shell 是用户与内核之间的接口，接收用户命令交给内核执行；它既是命令解释器，也是脚本语言（常见 bash、sh、zsh）。应用程序包括 GNU 工具（ls、cp 等）与桌面环境。",
    analysis: "评分点：四部分各占分（内核、Shell、文件系统、应用程序）；Shell 作用答出「用户与内核的接口/命令解释器」与「脚本语言」两点。",
    quick: "内核+Shell+文件系统+应用；Shell=接口+命令解释器+脚本语言"
  },
  {
    id: "LX-E03", subject: "linux", type: "essay", point: "passwd七字段", source: "复习资料.pdf 二(三)2 / 速记表", freq: 3, difficulty: 2,
    stem: "写出 /etc/passwd 中七个字段的名称及含义（按「名称 3 分、含义 3 分」给分）。",
    answer: "①用户名；②密码占位符（现统一为 x，真实密码在 /etc/shadow）；③UID（用户标识号，root 为 0，普通用户一般从 1000 开始）；④GID（用户主组/基本组编号）；⑤用户描述（GECOS，全名或备注）；⑥主目录（登录后默认目录）；⑦登录 Shell（登录后使用的解释程序）。",
    analysis: "评分点：七个字段名与含义逐条写全。配合 /etc/passwd 全员可读、/etc/shadow 仅 root 可读一起答更稳。",
    quick: "名、密码占位x、UID、GID、描述、主目录、登录Shell"
  },
  {
    id: "LX-E04", subject: "linux", type: "essay", point: "权限三组九位", source: "复习资料.pdf 二(三)4-5 / 速记表", freq: 3, difficulty: 2,
    stem: "说明 Linux 权限「三组九位」的含义，并写出 755、644、754 分别对应的 rwx 形式，以及 umask 为 022 时新建文件/目录的默认权限。",
    answer: "权限分属主 u、属组 g、其他 o 三组，每组 rwx 三位，r=4、w=2、x=1。755=rwxr-xr-x；644=rw-r--r--；754=rwxr-xr--。umask 022 时文件 644、目录 755。目录上 r 能列出内容、w 能建删文件、x 能进入目录。",
    analysis: "评分点：三组（属主/属组/其他）+ 三位（rwx）+ 数值换算 + 三个权限对应 + umask 默认权限。chmod 改权限位、chown/chgrp 改归属。",
    quick: "r4 w2 x1；755/644/754；umask022→文件644目录755"
  },
  {
    id: "LX-E05", subject: "linux", type: "essay", point: "apt与dpkg", source: "复习资料.pdf 二(六)1", freq: 2, difficulty: 2,
    stem: "简述 apt 与 dpkg 的关系与区别。",
    answer: "dpkg 是底层包管理工具，直接操作本地 deb 文件，不自动解决依赖；apt 是基于 dpkg 的上层工具，负责从软件源下载并自动解决依赖。apt 执行安装时最终调用 dpkg，两者功能不等价，apt 也不能安装源码包。",
    analysis: "评分点：dpkg=底层/本地deb/不自动解依赖；apt=上层/软件源/自动解依赖；apt 最终调用 dpkg。",
    quick: "dpkg底层不解依赖，apt上层自动解依赖并调用dpkg"
  },
  {
    id: "LX-E06", subject: "linux", type: "essay", point: "虚拟机网络模式", source: "复习资料.pdf 二(一)4 / 讲义 9.1.5", freq: 2, difficulty: 1,
    stem: "简述 VMware 三种网络模式（桥接、NAT、仅主机）的区别。",
    answer: "桥接：虚拟机与宿主机同网段、有独立 IP，可被局域网其他主机访问，需占用局域网 IP。NAT：虚拟机借宿主机做地址转换上网，最省事，虚拟机可上网、宿主机可连虚拟机，但外部主机一般访问不到虚拟机。仅主机：只能与宿主机通信，不能访问外网，最封闭安全，适合纯实验。另可通过端口转发把宿主机端口映射到虚拟机服务。",
    analysis: "评分点：三种模式各自的 IP/上网/可被访问情况。讲义实验环境用 NAT：VMnet8 192.168.106.1、网关 192.168.106.2、虚拟机 ens33 192.168.106.128。",
    quick: "桥接同网段可互访；NAT借宿主机上网；仅主机封闭"
  },

  /* ================= 四、操作题（op，对应操作30分 + 应用20分） ================= */
  {
    id: "LX-O01", subject: "linux", type: "op", point: "文件五步", source: "复习资料.pdf 三、速记表", freq: 3, difficulty: 1,
    stem: "写出「文件五步」的完整命令：在 /tmp/bak 目录下创建 a.txt 写入 hello，复制为 b.txt，最后删除 bak 目录。要求路径写全、删除用 rm -rf。",
    answer: "mkdir -p /tmp/bak\ncd /tmp/bak\necho hello > a.txt\ncp a.txt b.txt\ncd /\nrm -rf /tmp/bak",
    analysis: "评分点：mkdir -p /tmp/bak → cd /tmp/bak → echo hello > a.txt → cp a.txt b.txt → rm -rf /tmp/bak。路径要写全；注意删除前先退出该目录（cd /），不要站在要删的目录里 rm -rf；rm -rf 后不要带通配符和空格。",
    quick: "背速记表「文件五步」；路径全、rm -rf"
  },
  {
    id: "LX-O02", subject: "linux", type: "op", point: "权限三命令", source: "复习资料.pdf 三、速记表", freq: 3, difficulty: 2,
    stem: "写出权限管理三条命令：把目录 /data 权限设为 755；把文件 /data/a.txt 属主改为 tom、属组改为 dev；把 /data/a.txt 属组改为 staff。",
    answer: "chmod 755 /data\nchown tom:dev /data/a.txt\nchgrp staff /data/a.txt",
    analysis: "评分点：chmod 755 目录；chown 用户:组 文件；chgrp 组 文件。chmod 改权限位、chown 与 chgrp 改归属；需要递归时加 -R。只有 root 能把文件交给别人。",
    quick: "chmod改权限、chown改属主(:组)、chgrp改属组"
  },
  {
    id: "LX-O03", subject: "linux", type: "op", point: "用户管理", source: "复习资料.pdf 二(三)3", freq: 3, difficulty: 2,
    stem: "创建用户 tom 并创建主目录、指定登录 Shell 为 /bin/bash、加入附加组 dev，然后为其设置密码，最后查看其 UID、GID 与所属组。写出完整命令。",
    answer: "sudo useradd -m -s /bin/bash -G dev tom\nsudo passwd tom\nid tom\ngroups tom",
    analysis: "评分点：-m 建主目录（不可省，否则不建）；-s 指定 Shell；-G 指定附加组；passwd 设密码；id 查 UID/GID/组，groups 查全部组。若用户已存在要加附加组用 usermod -aG dev tom（-a 不可省）。",
    quick: "useradd -m -s -G；已存在用 usermod -aG（-a必加）"
  },
  {
    id: "LX-O04", subject: "linux", type: "op", point: "磁盘五步", source: "复习资料.pdf 三、速记表", freq: 3, difficulty: 2,
    stem: "写出「磁盘五步」完整命令：认盘 → 对 /dev/sdb 新建 10G 主分区 → 格式化为 ext4 → 挂载到 /mnt/sdb1 → 验证容量。要求设备在前、挂载点在后，缺 sudo 每步扣 0.5 分。",
    answer: "sudo lsblk\nsudo fdisk /dev/sdb   # 交互输入 n、p、分区号、回车、+10G、w\nsudo mkfs.ext4 /dev/sdb1\nsudo mkdir -p /mnt/sdb1\nsudo mount /dev/sdb1 /mnt/sdb1\ndf -h",
    analysis: "评分点：lsblk 认盘 → fdisk /dev/sdb（n、p、分区号、+10G、w）→ mkfs.ext4 /dev/sdb1（对分区不对整盘）→ mkdir -p /mnt/sdb1 后 mount /dev/sdb1 /mnt/sdb1（设备在前）→ df -h 验证。每步加 sudo，缺 sudo 每步扣 0.5。分完区可用 partprobe 重读。",
    quick: "背速记表「磁盘五步」；设备在前、格式化分区、每步sudo"
  },
  {
    id: "LX-O05", subject: "linux", type: "op", point: "fstab自动挂载", source: "复习资料.pdf 二(四)5 / 附录(2)", freq: 2, difficulty: 2,
    stem: "写出用 UUID 把 /dev/sdb1（ext4）开机自动挂载到 /mnt/sdb1 的 /etc/fstab 配置行，并写出改完后验证的命令。",
    answer: "UUID=xxxx-xxxx /mnt/sdb1 ext4 defaults 0 0\nsudo mount -a",
    analysis: "评分点：六字段 = 设备/UUID、挂载点、文件系统类型、挂载选项 defaults、dump 0、fsck 0 或 2；UUID 用 blkid 查，比设备名可靠；改前先备份，改完 mount -a 验证，写错可能开机进紧急模式。",
    quick: "fstab六字段；UUID用blkid查；mount -a验证"
  },
  {
    id: "LX-O06", subject: "linux", type: "op", point: "服务三步", source: "复习资料.pdf 三、速记表 / 讲义 真题08", freq: 3, difficulty: 1,
    stem: "写出安装 SSH 服务、设置开机自启并查看运行状态的完整命令；再写出安装 Samba、vsftpd 服务的对应三步（含服务名）。",
    answer: "sudo apt install openssh-server\nsudo systemctl enable --now ssh\nsudo systemctl status ssh\n\nsudo apt install samba\nsudo systemctl enable --now smbd\nsudo systemctl status smbd\n\nsudo apt install vsftpd\nsudo systemctl enable --now vsftpd\nsudo systemctl status vsftpd",
    analysis: "评分点：服务三步 = apt install 包名 → systemctl enable --now 服务名 → systemctl status 服务名。只启动未设自启扣 1 分，包名要准确。Ubuntu 上 SSH 服务名是 ssh（不是 sshd），Samba 服务名是 smbd（另有 nmbd 负责名称解析）。也可分写 enable 与 start。",
    quick: "背速记表「服务三步」；ssh/smbd/vsftpd，只start不enable扣分"
  },
  {
    id: "LX-O07", subject: "linux", type: "op", point: "网络四步", source: "讲义.html 真题05 / 复习资料.pdf 三、速记表", freq: 3, difficulty: 3,
    stem: "为网卡 ens33 配置静态地址 192.168.10.20/24，写出「查看现状 → 修改配置 → 使其生效 → 复核结果」四步完整过程（含 netplan 配置内容）。",
    answer: "ip addr\n# 编辑 /etc/netplan/ 下实际配置文件（先 ls /etc/netplan/ 确认文件名），写入：\nnetwork:\n  version: 2\n  ethernets:\n    ens33:\n      dhcp4: no\n      addresses: [192.168.10.20/24]\nsudo netplan apply\nip addr show ens33",
    analysis: "评分点（缺一步扣分）：① ip addr 看网卡名与当前地址；② 编辑 /etc/netplan/ 下实际文件（dhcp4: no、addresses）；③ sudo netplan apply（只认 apply，写 systemctl restart network 不得分）；④ ip addr show ens33 复核。YAML 只能用空格缩进、不能用 Tab，冒号后有值须跟一个空格。卷面若给网关/DNS，再补 routes: 与 nameservers: 两段。",
    quick: "背「网络四步」：ip addr→改/etc/netplan/*.yaml→netplan apply→ip addr show"
  },
  {
    id: "LX-O08", subject: "linux", type: "op", point: "netplan网关与DNS", source: "讲义.html 课后题4", freq: 3, difficulty: 2,
    stem: "写出 netplan 配置中「地址 192.168.106.200/24、网关 192.168.106.2、DNS 223.5.5.5」三部分对应的关键配置行。",
    answer: "addresses: [192.168.106.200/24]\nroutes:\n  - to: default\n    via: 192.168.106.2\nnameservers:\n  addresses: [223.5.5.5]",
    analysis: "评分点：addresses 写地址与掩码；routes 下 - to: default / via: 网关；nameservers 下 addresses 列 DNS。YAML 严格缩进（只用空格、同层左对齐、子项多缩进 2 格、冒号后有值跟空格）。旧写法 gateway4 也可，但新版推荐 routes。",
    quick: "addresses / routes(to default, via) / nameservers(addresses)"
  },
  {
    id: "LX-O09", subject: "linux", type: "op", point: "SSH免密登录", source: "讲义.html 真题07 / 课后题6", freq: 3, difficulty: 2,
    stem: "按顺序写出配置 SSH 密钥免密登录的三条命令，并说明公钥最终写到服务器的哪个文件、相关权限应设为多少。",
    answer: "ssh-keygen -t rsa -b 4096\nssh-copy-id 用户@IP\nssh 用户@IP\n# 公钥写入服务器的 ~/.ssh/authorized_keys；权限：.ssh 目录 700、authorized_keys 文件 600",
    analysis: "评分点：ssh-keygen -t rsa → ssh-copy-id 用户@IP → ssh 用户@IP 验证；公钥落服务器目标用户家目录 ~/.ssh/authorized_keys；id_rsa 私钥不外传；权限 .ssh=700、authorized_keys=600，否则免密失效。用哪个用户执行 copy-id，公钥就落到哪个用户家目录。",
    quick: "keygen→copy-id→ssh；公钥进~/.ssh/authorized_keys；700/600"
  },
  {
    id: "LX-O10", subject: "linux", type: "op", point: "scp文件传输", source: "讲义.html 真题09 / 课后题7", freq: 3, difficulty: 2,
    stem: "用 scp 完成：①把本地 report.txt 上传到 192.168.1.10 的 /home/user/；②把该主机 /home/user/data.txt 下载到本地当前目录；③若对方 SSH 端口改为 2222，上传命令如何调整。",
    answer: "scp report.txt 192.168.1.10:/home/user/\nscp 192.168.1.10:/home/user/data.txt .\nscp -P 2222 report.txt 192.168.1.10:/home/user/",
    analysis: "评分点：上传=本地在前、远端冒号在后（末尾 / 表示目录）；下载=远端在前、本地 . 表示当前目录；改端口用大写 -P（-p 是保留时间戳，写错方向就错）。传目录加 -r。",
    quick: "冒号在哪边哪边远程；本地在前上传、远程在前下载；-P改端口"
  },
  {
    id: "LX-O11", subject: "linux", type: "op", point: "Samba共享", source: "讲义.html 真题10 / 复习资料.pdf 二(八)7", freq: 3, difficulty: 2,
    stem: "写出安装 Samba、设开机自启并查看状态的命令；并写出 /etc/samba/smb.conf 中一个共享段（路径 /srv/share、可见、可写、允许用户 tom,lisi）的关键参数与语法检查命令。",
    answer: "sudo apt install samba\nsudo systemctl enable --now smbd\nsudo systemctl status smbd\n\n[share]\n  path = /srv/share\n  browseable = yes\n  writable = yes\n  valid users = tom, lisi\n\ntestparm",
    analysis: "评分点：三步服务命令（包名 samba、服务名 smbd）；共享段写在 smb.conf 末尾，参数 path 指定目录、browseable 可见、writable/read only 可写性、valid users 允许用户、create mask 新建文件权限；改完 testparm 检查语法、systemctl restart smbd 生效、smbpasswd -a 设共享密码；Windows 用 \\服务器IP\共享名 访问。",
    quick: "/etc/samba/smb.conf；path+browseable+writable+valid users；testparm"
  },
  {
    id: "LX-O12", subject: "linux", type: "op", point: "crontab一行", source: "复习资料.pdf 三、速记表 / 讲义 真题13", freq: 3, difficulty: 2,
    stem: "用 crontab 配置：每天 2:30 执行 /root/backup.sh，输出（含错误）追加到 /var/log/backup.log；并说明六个字段含义。",
    answer: "30 2 * * * /root/backup.sh >> /var/log/backup.log 2>&1\n# 六字段：分、时、日、月、周、命令",
    analysis: "评分点：30 2 * * * 对应分=30、时=2、日=*、月=*、周=*；命令写绝对路径；>> 追加不能写成 >；2>&1 把错误也写进同一日志；写完 crontab -l 确认。编辑用 crontab -e（-l 查看、-r 删除、-u 指定用户），服务名 cron。",
    quick: "背速记表「crontab一行」：30 2 * * * 绝对路径 >> 日志 2>&1"
  },
  {
    id: "LX-O13", subject: "linux", type: "op", point: "进程与awk", source: "复习资料.pdf 二(五)6 / 讲义 真题15", freq: 3, difficulty: 2,
    stem: "写命令/脚本：找出 CPU 占用最高的 5 个进程，输出 PID、CPU 占用率和命令名。",
    answer: "ps -eo pid,%cpu,comm --sort=-%cpu | head -6\n# 或：ps aux --sort=-%cpu | head -6 | awk '{print $2,$3,$11}'",
    analysis: "评分点：ps 选字段 + --sort=-%cpu 按 CPU 降序（负号表降序）+ head -6（去掉表头正好剩 5 条，写 head -5 只剩 4 条）。awk 按空格分列，$2 是 PID、$3 是 %CPU、$11 是命令名、$NF 是最后一列。",
    quick: "--sort=-%cpu 降序，head -6 去表头，awk $2/$3/$11"
  },
  {
    id: "LX-O14", subject: "linux", type: "op", point: "Shell脚本骨架", source: "复习资料.pdf 三、速记表 / 讲义 真题14", freq: 3, difficulty: 2,
    stem: "写 Shell 脚本：读取用户输入的成绩 score，>=80 输出「优秀」，>=60 输出「及格」，否则输出「不及格」；并写出检查 ssh、cron 两个服务状态（运行中/已停止）的脚本。",
    answer: "#!/bin/bash\nread -p \"请输入成绩：\" score\nif [ \"$score\" -ge 80 ]; then\n  echo \"优秀\"\nelif [ \"$score\" -ge 60 ]; then\n  echo \"及格\"\nelse\n  echo \"不及格\"\nfi\n\n#!/bin/bash\nfor svc in ssh cron\ndo\n  if [ \"$(systemctl is-active $svc)\" = \"active\" ]; then\n    echo \"$svc: 运行中\"\n  else\n    echo \"$svc: 已停止\"\n  fi\ndone",
    analysis: "评分点：#!/bin/bash 首行；read -p 提示 变量；if/elif/else 分段判断从大到小顺序写、区间不重叠；then 前必须有分号或换行；[ ] 内侧留空格；数值比较用 -ge 而非 >=；fi 收尾。服务检查用 systemctl is-active 只回一行状态词（active/inactive/failed），比解析 status 稳定。",
    quick: "背「脚本骨架」；区间从大到小、[ ]留空格、数值用-ge、is-active判服务"
  },
  {
    id: "LX-O15", subject: "linux", type: "op", point: "Shell变量与循环", source: "复习资料.pdf 二(七)2-4/7", freq: 2, difficulty: 2,
    stem: "写出脚本：用 for 循环计算 1 到 100 的和并输出（用 $(( )) 做整数运算），同时说明 $0、$#、$? 三个特殊变量的含义。",
    answer: "#!/bin/bash\nsum=0\nfor i in {1..100}\ndo\n  sum=$((sum + i))\ndone\necho \"sum=$sum\"\n# $0 脚本自身名称；$# 位置参数个数；$? 上一条命令退出状态码（0 成功）",
    analysis: "评分点：for i in {1..100}（或 $(seq 1 100)、C 风格 for((i=1;i<=100;i++))）；算术 $(( )) 只支持整数、小数用 bc；自增 i=$((i+1)) 或 ((i++))；脚本里 a>b 会被当重定向，必须用 -gt。特殊变量含义准确。",
    quick: "for {1..100} + $(( ))整数运算；$0脚本名 $#参数个数 $?状态码"
  },
  {
    id: "LX-O16", subject: "linux", type: "op", point: "防火墙", source: "讲义.html 9.9 / 课后题9", freq: 3, difficulty: 1,
    stem: "写出用 ufw 放行 SSH(22) 与 HTTP(80) 端口并启用防火墙、查看状态的正确顺序命令。",
    answer: "sudo ufw allow 22/tcp\nsudo ufw allow 80/tcp\nsudo ufw enable\nsudo ufw status",
    analysis: "评分点：必须先放行 SSH 再 enable，否则远程连接立刻断开、只能到本地控制台补救；再按需放行 HTTP 等服务端口；ufw status 确认规则生效。",
    quick: "先 ufw allow 22/tcp 再 ufw enable"
  },
  {
    id: "LX-O17", subject: "linux", type: "op", point: "SSH安全加固", source: "讲义.html 9.5.3", freq: 2, difficulty: 3,
    stem: "写出 SSH 安全加固的四个必做动作（配置文件 /etc/ssh/sshd_config 中的关键项与改完后的操作）。",
    answer: "修改 /etc/ssh/sshd_config：Port 2222（改端口，改前先防火墙放行）、PermitRootLogin no（禁止 root 登录）、PasswordAuthentication no（关闭密码登录，改用密钥）、AllowUsers tom（限定用户）；改完 sshd -t 检查语法并 sudo systemctl restart ssh 生效。",
    analysis: "评分点：四个动作 = 改端口、禁 root、禁密码、限定用户；改前先放行新端口防把自己关门外；改完 sshd -t 校验语法 + restart ssh。权限 .ssh=700、authorized_keys=600。",
    quick: "Port / PermitRootLogin / PasswordAuthentication / AllowUsers；sshd -t + restart"
  },
  {
    id: "LX-O18", subject: "linux", type: "op", point: "子网计算", source: "讲义.html 9.1.2 / 课后题2", freq: 3, difficulty: 2,
    stem: "已知地址 192.168.106.128/24，写出它的网络地址、广播地址、可用主机范围与可用主机数。",
    answer: "网络地址 192.168.106.0；广播地址 192.168.106.255；可用主机 192.168.106.1 ～ 192.168.106.254（共 254 个）",
    analysis: "评分点：/24 表示前 24 位网络位、后 8 位主机位。网络地址=主机位全 0 → 192.168.106.0；广播地址=主机位全 1 → 192.168.106.255；可用主机数 2^8 − 2 = 254（扣网络地址与广播地址）。同法：190.233.28.10/16 → 190.233.0.0 / 190.233.255.255 / 65534。",
    quick: "/24前三段不动；网络0、广播255、可用2^主机位−2"
  },
  {
    id: "LX-O19", subject: "linux", type: "op", point: "故障排查", source: "讲义.html 9.12", freq: 2, difficulty: 2,
    stem: "服务器 ping 网关通、ping 外网 IP 通、但 ping www.baidu.com 不通，按「由近及远」写出排查思路与关键命令；并说明 netplan 报 found character that cannot start any token、SSH 报 Host key verification failed 各自的原因与处理。",
    answer: "排查：ip addr 看地址 → ip route 看默认网关 → ping -c 4 网关 → ping -c 4 外网IP → nslookup www.baidu.com / cat /etc/resolv.conf / cat /etc/hosts 查 DNS。IP通域名不通基本可断定 DNS 故障（resolv.conf 无可用 nameserver）。\nnetplan 报错：YAML 里用了 Tab，全部改空格、逐级缩进 2 格后 netplan apply。\nHost key verification failed：服务器重装指纹变了，删掉 known_hosts 里对应行后重连。",
    analysis: "评分点：由近及远顺序（本机→网关→外网→域名）；DNS 判断法；两个常见报错的原因与处理。排错总原则：先看日志 journalctl -u 服务名 -n 20，再看 systemctl status，最后才改配置，不要盲改。",
    quick: "近→远：ip addr/ip route/ping网关/ping外网/nslookup；Tab报错改空格；指纹变删known_hosts对应行"
  },
  {
    id: "LX-O20", subject: "linux", type: "op", point: "综合上线流程", source: "讲义.html 9.11", freq: 2, difficulty: 3,
    stem: "写出一台新 Ubuntu 服务器上线的完整流程（配静态 IP → 装并加固 SSH → 放行防火墙 → 部署 Web 服务 → 设定时任务），每步给出核心命令与验收方式。",
    answer: "①配静态IP：ip addr → 改 /etc/netplan/*.yaml（dhcp4: no、addresses）→ sudo netplan apply → ip addr show 复核\n②装SSH：sudo apt install openssh-server → sudo systemctl enable --now ssh → ss -tlnp | grep :22；密钥登录 ssh-keygen / ssh-copy-id，改 sshd_config 加固后 restart ssh\n③防火墙：sudo ufw allow 22/tcp → sudo ufw allow 80/tcp → sudo ufw enable → sudo ufw status\n④Web服务：sudo apt install nginx → sudo systemctl enable --now nginx → systemctl status nginx，浏览器访问 IP 验证\n⑤定时任务：crontab -e 写 30 2 * * * /root/backup.sh >> /var/log/backup.log 2>&1 → crontab -l 确认",
    analysis: "评分点：四件事「配通网络 → 远程登录 → 传/共享文件 → 日常巡检」按顺序写全命令，每步给出验收（ip addr show / ss -tlnp / ufw status / systemctl status / crontab -l）。常踩五个坑：YAML用Tab、netplan写restart network、只start不enable、忘记放行SSH先enable ufw、scp方向写反。",
    quick: "配网(netplan apply)→SSH(enable --now)→ufw先放行→装nginx→crontab -e；每步有验收"
  }
];
