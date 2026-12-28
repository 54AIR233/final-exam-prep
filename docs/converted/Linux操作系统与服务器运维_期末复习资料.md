# Linux操作系统与服务器运维 期末复习资料.pdf

> 原始文件：docs/sources/Linux操作系统与服务器运维 期末复习资料.pdf

## PDF 第 1 页

《Linux 操作系统与服务器运维》期末复习资料
            2025 级计算机科学与技术专业（本科）                     2026-2027 学年度第一学期           闭卷笔试

一、考试形式与题型分值

     闭卷笔试，120 分钟，满分                   100 分，共      5 个大题、38 个小题，答案一律写在答题卷
上。客观题         30 分，主观题         70 分，主观题是得分主体，复习重点不是“认得出”，而是“写
得出”——命令要带完整参数和路径，脚本要写全框架。
    大题         题型         题量        分值         占比                          考查点
    一          单选          20        20        20%     概念辨析、命令与参数对应、选项排除
    二          判断          10        10        10%     易混概念与绝对化表述
    三          简答          3         20        20%     概念表述、字段含义、服务三步
    四          操作          3         30        30%     按步骤写出完整命令
    五          应用          2         20        20%     写  Shell 脚本、crontab 规则
    合计          —          38       100       100%     ——

二、知识点总结

（一）基本概念与安装
     1. 内核与发行版。内核负责进程调度、内存管理、文件系统、设备驱动、网络协议
栈，本身只是一个程序，要配Shell、工具和库才能当系统用。发行版＝内核＋系统软件
＋桌面环境＋包管理器＋软件源。内核版本号为主.次.修订，uname -r 可查；发行版分两
大分支：Debian 系（Ubuntu、Debian、Kali，包格式                          deb）与     RHEL 系（RHEL、CentOS、
Rocky、Fedora，包格式            rpm），Ubuntu 基于          Debian。
     2. 系统组成。内核、Shell、文件系统、应用程序四部分。Shell 是用户与内核之间的
接口，接收命令交给内核执行，常见的有                              bash、sh、zsh；Shell 既是命令解释器，也是脚
本语言。应用程序包括                 GNU 工具（ls、cp 等）与桌面环境。
     3. 主要特点。开放源代码、免费；多用户、多任务；稳定性和安全性好，适合长期
运行的服务器；可移植性强，支持                          x86、ARM、MIPS、Power 等架构；设备独立性，一
切皆文件；网络功能强；内核模块化，可用                                 lsmod 查看已加载模块。简答写四点即可得
满分。
     4. 虚拟机网络模式。桥接：虚拟机与宿主机同网段，有独立                                           IP，可被局域网其他主
机访问；NAT：虚拟机借宿主机做地址转换上网，不用配公网地址，最省事；仅主机：
只能与宿主机通信，不能访问外网；自定义：可指定虚拟网络。另可通过端口转发把宿
主机端口映射到虚拟机服务。
     5. 安装与分区。根分区/放系统文件；swap 交换分区充当虚拟内存，大小一般取物理
内存的     1 至   2 倍，内存很大时可给                8GB 左右；/home 放用户数据；/boot 放内核与引导文
件，约     512MB 至     1GB；/var 放日志。企业环境常用                      LVM 便于后期扩容；手动安装至少
要分出/与swap。

## PDF 第 2 页

（二）文件与目录管理
    1. 路径与提示符。以/开头的是绝对路径，其余为相对路径；.表示当前目录、..表示
上一级、~表示主目录；cd - 回到上一次目录。pwd 显示当前工作目录的绝对路径；root
用户提示符为#，普通用户为$。
    2. ls 与文件类型。ls -l 长格式，字段依次为类型与权限、链接数、属主、属组、大小、
修改时间、名称；-a 显示含隐藏文件（以.开头），-A 不含.与..，-h 带单位，-t 按时间、-
S 按大小排序，-R 递归，-d 只看目录本身。首字符：-普通文件、d 目录、l 软链接、b 块
设备、c 字符设备、s 套接字、p 管道。
    3. 查看与写入。cat 看全文，tac 倒序，less 分页（/搜索、q 退出），more 只能往下
翻；head -n 5 看前    5 行，tail -f 跟日志；echo "内容" > 文件写入（>覆盖，>>追加）；tee
同时输出到屏幕和文件；printf 按格式输出。
    4. 复制、移动与删除。cp 复制文件，-r 复制目录，-a 保留属性并递归，-p 保留时间
与权限，-i 覆盖前提示；mv 移动或重命名，跨分区移动实际是复制后删除；rm -rf 递归
强制删除，rm -i 删除前提示，rmdir 只能删空目录。删除前先确认所在目录，rm -rf 后面
不要带通配符和空格。
    5. 硬链接与软链接。ln 建硬链接：与源文件共用同一个                            inode，链接数加       1，删源文
件仍可通过硬链接访问，但不能跨分区、不能链接目录。ln -s 建软链接（符号链接）：
有独立    inode，可跨分区、可链接目录，源文件删除后变成断链。ls -l 看软链接会显示“名
称-> 目标”，创建软链接建议用绝对路径。
    6. 打包与压缩。tar -czf 包名.tar.gz 目录打包并             gzip 压缩；tar -xzf 解压；tar -tf 只列内
容；-C 指定解压到某目录；gzip、gunzip 处理单个文件；zip、unzip 处理                            zip 格式。-f 后
面紧跟文件名，不能拆开；压缩率与速度成反比，日志类文件用                                   gzip 足够。
    7. 查找与统计。find 按条件找文件：-name 按名、-type f/d 按类型、-size +10M 按大
小、-mtime -7 按修改时间、-user 按属主，-exec 接后续命令；grep 按内容找：-r 递归、-n
显示行号、-i 忽略大小写、-v 反向匹配、-E 用扩展正则；wc -l 统计行数；du -sh 看目录
占用；df -h 看剩余空间，df -T 还能显示文件系统类型。
    8. 通配符、重定向与管道。通配符：*匹配任意多个字符、?匹配一个、[abc]匹配其
中之一、[a-z]匹配范围。重定向：>覆盖、>>追加、2>错误输出、&>全部输出、2>&1 把
错误并入标准输出、<读入文件。管道|把前一条命令的输出交给后一条；xargs 把输出转
成参数；命令组合是应用题的常见写法。

（三）用户与权限管理
    1. 三个账户文件。/etc/passwd 存用户基本信息，所有用户可读；/etc/shadow 存加密
密码与有效期，只有            root 可读；/etc/group 存组信息。新建用户的主目录内容从/etc/skel
复制；默认      UID 范围在/etc/login.defs 中定义。
    2. passwd 的七个字段。依次为用户名、密码占位符、UID 、GID 、用户描述
（GECOS）、主目录、登录               Shell。密码占位符现统一写              x，真实密码在/etc/shadow；
UID 是用户标识号，root 为          0，普通用户一般从           1000 开始；GID 是用户主组（基本组）

## PDF 第 3 页

的编号；用户描述记全名或备注；主目录是登录后的默认目录；登录                              Shell 是登录后使用
的解释程序。简答按“名称           3 分、含义    3 分”给分。
    3. 用户管理命令。useradd -m 建用户并建主目录（不加-m 不建），-s 指定                     Shell，-G
指定附加组；groupadd 组名建组；passwd 设置或修改密码；usermod -aG 加附加组（-a 不
可省，否则覆盖原有组），-L 锁定、-U 解锁，-s 改                 Shell；userdel -r 连主目录一起删；id
查UID、GID 与所属组；groups 查用户所属的全部组；who、w 看在线用户，last 看登录
记录。
    4. 权限的三组九位。权限分属主            u、属组    g、其他   o 三组，每组     rwx 三位，r=4、w=2、
x=1。-rwxr-xr--的数字表示是      754；rw-r--r--是644；755 是   rwxr-xr-x；700 是rwx------。
目录上的权限含义不同：r 能列出内容、w 能在目录内建删文件、x 能进入目录。
    5. chmod 的两种写法。数字法：chmod 755 文件；符号法：chmod u=rwx,go=rx 文件，
与755 等价；chmod u+x 为追加；-R 递归；a 代表全部用户。新建文件的默认权限由
umask 决定，umask 为   022 时文件是    644、目录是     755。
    6. 属主与属组。chown 用户:组         文件同时改属主和属组，chown 用户               文件只改属
主，-R 递归；chgrp 组     文件只改属组。只有          root 能把文件交给别人，普通用户改不了属
主；chmod 只改权限位，改不了属主，这是选择题的常见错误选项。
（四）磁盘与存储管理
    1. 认盘。lsblk 树形列出所有块设备与分区，fdisk -l 看分区表，blkid 看                UUID 与文件
系统，df -h -T 看已挂载的容量与类型。设备命名：sda 为第一块                    SATA 盘、sdb 为第二块，
分区名   sdb1、sdb2；NVMe 盘形如      nvme0n1p1。
    2. 分区。fdisk /dev/sdb 进入交互：m 看帮助、n 新建、p 主分区、e 扩展分区、输入
分区号、回车取默认起始扇区、+10G 指定大小、t 改分区类型、w 写入保存、q 不保存退
出。MBR 分区表最多         4 个主分区、单盘上限          2TB；GPT 支持更多分区与大容量，用
gdisk 或parted 操作。分完区可用       partprobe 让内核重新读取。
    3. 创建文件系统。mkfs -t ext4 /dev/sdb1，或简写      mkfs.ext4 /dev/sdb1；其他常用   xfs、
vfat。格式化会清空分区数据，对象必须是分区而不是整块硬盘。swap 分区用                             mkswap 创
建、swapon 启用、swapoff 关闭，free -h 查看使用情况。
    4. 挂载  与卸载    。挂载    点必   须先存    在：   mkdir -p /mnt/sdb1 ；再mount /dev/sdb1
/mnt/sdb1，参数顺序是“设备在前、挂载点在后”。mount -t ext4 可指定类型，-o ro 只
读、-o remount 重新挂载；umount /mnt/sdb1 卸载，提示忙时用           lsof 或fuser 查占用进程。
    5. 开机自动挂载。/etc/fstab 每行六个字段：设备名或              UUID、挂载点、文件系统类型、
挂载选项（defaults）、dump 备份标志（0）、fsck 检查顺序（0 或                2）。UUID 用    blkid 查，
比设备名可靠；改完先          mount -a 验证，写错可能导致开机进入紧急模式，修改前先备份。

（五）进程与资源监控
    1. 查看进程。ps aux 列出全部进程，字段有              USER、PID、%CPU、%MEM、VSZ、
RSS、TTY、STAT、START、TIME、COMMAND；ps -ef 额外显示父进程                    PPID；ps aux
| grep 关键字过滤；ps -p PID 看指定进程；--sort=-%cpu 按       CPU 降序。

## PDF 第 4 页

2. 实时监控。top 动态刷新，顶部是负载与                     CPU、内存汇总，下面是进程列表；运
行中按    P 按  CPU 排序、按      M 按内存排序、按          k 结束进程、按        q 退出；top -b -n 1 输出一
次快照，适合写脚本；-d 2 指定刷新间隔。
    3. 结束进程与信号。kill PID 默认发             TERM（15）让进程自行清理后退出；kill -9 发
KILL 强制结束，进程无法捕获；kill -1 发               HUP 常用于让服务重读配置；pkill -f 按命令名
结束，killall 按程序名；kill -l 列出全部信号。原则是先                    TERM、等几秒不退再           KILL；僵
尸进程（STAT 为       Z）要由父进程回收。
    4. 服务管理。systemctl start/stop/restart/reload 服务名；enable 设开机自启、disable 取
消、enable --now 一步启动并自启；status 看状态，is-active 返回                    active 才算正常；list-
units 列出全部单元；journalctl -u 服务名         -f 看日志，--since today 限定时间。
    5. 资源指标。uptime 看运行时长与              1、5、15 分钟平均负载；free -h 看内存与               swap，
关注   available；vmstat 1 看CPU、内存、IO；iostat -x 1 看磁盘；sar 看历史数据；pidstat
按进程看资源。负载长期高于                CPU 核数说明压力大。
    6. 取  CPU 占用前五。ps aux --sort=-%cpu | head -6 | awk '{print $2,$3,$11}'：按       CPU
降序排列，head -6 是去掉表头一行，awk 默认按空格分列，$2 是                           PID、$3 是%CPU、$11
是命令名，$NF 是最后一列。也可用                  top -b -n 1 | head -12 截取。

（六）APT 软件包管理
    1. apt 与dpkg 的关系。dpkg 是底层包管理工具，直接操作本地                          deb 文件，不自动解
决依赖；apt 是基于        dpkg 的上层工具，负责从软件源下载并自动解决依赖。apt 执行安装
时最终调用的是         dpkg，两者功能不等价，apt 也不能装源码包。
    2. 更新与升级。apt update 只刷新本地索引（/var/lib/apt/lists），不改变已装软件的版
本，也不装新包；apt upgrade 把已装包升级到新版本，但不装新包、不删包；apt dist-
upgrade（同full-upgrade）还能处理依赖变化，可能安装新依赖或删除冲突包。
    3. 安装与卸载。apt install 包名安装，可一次装多个（空格分隔），-y 跳过确认、--
reinstall 重装；apt remove 删包但保留配置文件；apt purge 连配置文件一起删；apt
autoremove 清理不再被依赖的无用包；apt clean 清空下载缓存，autoclean 只清过期的。
    4. 查询类命令。apt search 关键字（匹配名称与描述）；apt show 看版本、依赖、描
述；apt list --installed 列已装，--upgradable 列可升级；apt policy 看各源版本优先级；dpkg
-l 同样列已装（ii 表示已装正常），dpkg -L 看某包装了哪些文件，dpkg -S 查文件属于哪
个包，dpkg -i 装本地       deb，-r 卸载、-P 连配置卸载。
    5. 常见故障。依赖损坏：apt --fix-broken install；装到一半中断：dpkg --configure -
a；提示“无法获得锁”：说明有升级或自动更新正占用                            apt，ps aux | grep apt 找到进程，等
它结束再重试，不能删/var/lib/dpkg；报              404 或校验失败：查          sources.list 写法、换源、apt
update，GPG 报错需导入对应公钥。
    6. 更换软件源。配置文件为/etc/apt/sources.list（新版也可放/etc/apt/sources.list.d/下的
独立文件），一行格式为：deb http://源地址/ubuntu 发行版代号                          main restricted universe
multiverse。改前先备份       cp sources.list sources.list.bak，改完必须  apt update 才生效。

## PDF 第 5 页

（七）Shell 自动化脚本
     1. 脚本结构与执行方式。首行#!/bin/bash 指定解释器，注释以#开头。chmod +x 后./
脚本    在新子进程中执行；bash 脚本                    指定解释器执行；source 脚本（或. 脚本）在当前
Shell 执行，脚本里的变量与                cd 会保留。脚本不要求.sh 后缀，有执行权限且有                              shebang 即
可运行。
     2. 变量的定义与引用。格式为                   name=value，等号两边不能有空格；变量名由字母、
数字、下划线组成，不能以数字开头；引用用$name 或${name}，赋值时不加$；双引号
内变量会展开，单引号内原样输出；export 把变量变成环境变量供子进程使用；unset 删
除变量；变量默认都是字符串。
     3. 特殊变量。$0 是脚本自身名称；$1 至$9 是第                           1 至第   9 个位置参数，第            10 个要写
${10}；$#是位置参数个数；$*与$@是全部参数（前者合并成一个字符串）；$?是上一
条命令的退出状态码，0 表示成功；$$是当前进程                                PID；shift 把参数列表左移一位，常用
于遍历参数。
     4. 命令替换与算术。$(命令)或反引号取命令执行结果，可嵌在字符串里；算术用
$((a+b))，只支持整数；expr 也能算；需要小数用                          bc；自增写        i=$((i+1))或((i++))；脚本里
直接写     a>b 会被当成重定向，必须用-gt。
     5. 条件测试。文件测试：-f 普通文件、-d 目录、-e 存在、-x 可执行、-r 可读、-w 可
写、-s 非空；字符串：-z 为空、-n 非空、=相等、!=不等；数值：-eq、-ne、-gt、-ge、-
lt、-le；逻辑用-a（与）、-o（或）、!（非）。方括号内侧必须留空格，[[ ]]支持&&、||
与通配，更宽松。
     6. 分支。if [ 条件        ]; then … elif [ 条件    ]; then … else … fi；then 前必须有分号或换
行；分段判断要从大到小或从小到大顺序写，避免区间重叠。
     7. 循环。for i in {1..5}遍历       1 到   5；for i in $(seq 1 5)同理；for ((i=1;i<=5;i++))为        C 语
言风格；while [ $i -le 5 ]; do …; i=$((i+1)); done，循环体内必须更新变量，否则死循环；
until 条件为假时循环；break 跳出整个循环、continue 只跳过本次，break 2 跳两层。
     8. 函数。定义        f() { 命令; }，调用直接写             f，不加括号；函数内$1 是函数自己的第一
个参数；return 只能返回             0 至  255 的状态码，要输出结果用                    echo；local 声明局部变量，
避免污染全局；函数要先定义后调用。
     9. 输入输出与调试。read -p "提示" 变量                   从键盘读一行，-n 3 限制字符数、-t 5 限时；
echo -n 不换行、-e 解析转义字符；printf 按%s、%d 格式输出；exit 0 表示正常结束。调
试用   bash -x 看执行过程，set -e 遇错即停，set -x 打开跟踪，写完先在小数据上跑一遍。

（八）网络与服务器运维
     1. 查看网络。ip addr 看所有网卡                  IP，ip addr show ens33 看单张，ip link 看链路状
态，ip route 看路由表；ping -c 4 IP 发              4 个报文测连通；ss -tnl 看             TCP 监听端口，-u 看
UDP；traceroute 看路径；dig、nslookup 查域名；hostname -I 查看本机                          IP。
     2. netplan 静态    IP。配置文件在/etc/netplan/目录下，如                      01-netcfg.yaml，权限一般
600 。    层   级   为   network→version:      2→ethernets→     网   卡   名   →dhcp4:     no→addresses:

## PDF 第 6 页

[192.168.10.20/24]，另可写                         gateway4（网关）与                        nameservers（DNS）。YAML 严格缩进，
只能用空格、不能用Tab，冒号后要留一个空格。
        3. 生效与验证。改完执行                                      sudo netplan apply 立即生效，不要用                                          systemctl restart
network；netplan try 可在                      60 秒内确认并自动回滚；验证用                                           ip addr show 网卡名和                       ping 网
关。四步固定：查网卡→改配置→apply→再查。配置不生效时看                                                                                   systemctl status systemd-
networkd 与文件缩进。
        4. SSH 服务的安装与自启。sudo apt install openssh-server 安装；sudo systemctl enable
--now ssh 启动并设开机自启；systemctl status ssh 显示                                                      active (running)为正常；默认监听
22 端口，可用                     ss -tnl 确认。配置文件为/etc/ssh/sshd_config，常用项                                                            Port 改端口、
PermitRootLogin 禁止                    root 登录、PasswordAuthentication 关闭密码登录、AllowUsers 限定
用户，改完重启                      ssh 服务。
        5. SSH 免密登录。客户端                              ssh-keygen -t rsa -b 4096 生成密钥对；ssh-copy-id 用户@主
机把公钥追加到服务器的~/.ssh/authorized_keys；id_rsa 是私钥不能外传，id_rsa.pub 是公
钥；known_hosts 记录已信任服务器的指纹；目录与文件权限要收紧（.ssh 为                                                                                                     700、
authorized_keys 为               600），否则免密会失效。
        6. 远程传文件。scp 上传：scp 本地文件                                                用户@IP:/远程目录；下载：scp 用户@IP:/
远程文件             本地目录；-r 传目录，-P 指定端口。判断方法：本地路径在前是上传，远程地
址在前是下载，写反就传错方向。sftp 可交互式上传下载。
        7. Samba 与           FTP。Samba 主配置为/etc/samba/smb.conf（不是/etc/smb.conf），[global]
段设       workgroup 与            security，共享段参数：path 共享目录、browseable 是否可见、writable
或    read only 是否可写、valid users 允许的用户、create mask 新建文件权限；改完                                                                                  testparm
检查语法，systemctl restart smbd 生效，smbpasswd -a 设共享密码，Windows 用\\服务器
IP\共享名访问。vsftpd 配置为/etc/vsftpd.conf，常用                                                         anonymous_enable、local_enable、
write_enable、chroot_local_user，默认                                 21 端口，数据传输用被动模式。
        8. crontab 计划任务。crontab -e 编辑当前用户的任务（root 编辑即系统任务），-l 查
看，-r 删除，-u 指定用户。每行六个字段：分、时、日、月、周、命令；范围用-（1-5）、
列表用逗号（1,3,5）、间隔用/n（*/5 每                                              5 分钟）；五个时间字段不能同时为*；命令中%
要转义为\%；用绝对路径，输出用>>追加、2>&1 记录错误；系统级任务也可写
/etc/crontab，但要多一个用户字段；服务名是                                                    cron，systemctl status cron 确认在运行。

三、速记表
          类别                                               必背内容                                                            答题口径
       四个概念              Linux 的四个特点；系统四部分组成与                               Shell 的作用；passwd               简答按点给分，宁可多写一条
                         的七个字段及含义；rwx 与                      755、644、754 的对应
       文件五步              mkdir -p /tmp/bak →        cd /tmp/bak →     echo hello > a.txt →      cp         路径要写全，删除用                  rm -rf
                         a.txt b.txt →   rm -rf bak
     权限三命令               chmod 755 目录；chown 用户:组                    文件；chgrp 组          文件                 chmod 改权限位，chown 与                  chgrp
                                                                                                           改归属
       磁盘五步              lsblk →    fdisk /dev/sdb（n、p、+10G、w）→                    mkfs.ext4               设备在前、挂载点在后；缺                        sudo
                         /dev/sdb1 →      mkdir 后    mount →     df -h 验证                                  每步扣      0.5

## PDF 第 7 页

类别                                   必背内容                                            答题口径
     网络四步          ip addr →改/etc/netplan/*.yaml（dhcp4: no、addresses）→          只认   netplan apply，写  restart
                   netplan apply →ip addr show                                  network 不得分
     服务三步          apt install 包名→  systemctl enable --now 服务名   →  systemctl   只启动未设自启扣           1 分，包名要
                   status 服务名                                                   准确
    crontab 一行     30 2 * * * /root/backup.sh >> /var/log/backup.log            六字段为分时日月周命令；用绝
                                                                                对路径，>>不能写成>
     scp 方向        上传：scp 本地文件         用户@IP:/目录；下载：scp 用户@IP:/文                本地路径在前是上传，写反就错
                   件本地目录
     五个路径          /etc/passwd、/etc/shadow、/etc/netplan/、                       目录层级与文件名都不能错
                   /etc/ssh/sshd_config、/etc/samba/smb.conf
     脚本骨架          #!/bin/bash →read -p 提示  变量    →if/elif/else 分段判断→     fi    区间不重叠，条件按大小顺序写

      上表最后一行“脚本骨架”的完整写法（应用题通用，求和、服务检查都在这个框架
上改）：

    #!/bin/bash
    read -p "请输入成绩：" score
    if [ "$score" -ge 80 ]; then               echo "优秀"
    elif [ "$score" -ge 60 ]; then echo "及格"
    else                                       echo "不及格"
    fi

附录一常用配置示例
      （1）netplan 静态           IP 配置（/etc/netplan/01-netcfg.yaml）：
    network:
       version: 2
       ethernets:
         ens33:
            dhcp4: no
            addresses: [192.168.10.20/24]
            gateway4: 192.168.10.1
            nameservers:
               addresses: [8.8.8.8, 114.114.114.114]

      （2）fstab 开机自动挂载（每行六字段，设备建议用                                          UUID）：
    UUID=xxxx-xxxx        /mnt/sdb1      ext4    defaults      0   0

      （3）Samba 共享段（写在                    smb.conf 末尾）：
    [share]
         path = /srv/share
         browseable = yes
         writable = yes
         valid users = tom, lisi

      （4）crontab 配置行与字段：
    30 2 * * * /root/backup.sh >> /var/log/backup.log
    分=30     时=2     日=*     月=*     周=*     命令=/root/backup.sh

## PDF 第 8 页

附录二常用端口与服务
           端口                               服务                                                             用途
            22                              SSH                      远程登录与传文件，改端口在sshd_config
          21 / 20                    FTP（vsftpd）                     21 控制连接，20 数据连接，被动模式另开高位端口
        445 / 139                          Samba                     Windows 文件共享，配置文件                       smb.conf
         80 / 443                    HTTP / HTTPS                    Web 服务，Nginx、Apache 默认端口
           3306                           MySQL                      数据库
           6379                            Redis                     缓存数据库
            53                              DNS                      域名解析
     25 / 110 / 143              SMTP / POP3 / IMAP                  邮件收发
           3389                             RDP                      Windows 远程桌面

附录三高频命令速查
          用途                                       命令                                                               提示
        看目录             pwd / ls -la / cd -                                            ls -la 为含隐藏文件的长格式，cd - 回上次目录
          建删            mkdir -p / touch / rm -rf / rmdir                              rm -rf 递归强制删除，rmdir 只能删空目录
        写内容             echo "内容" > 文件           / >> 文件                               >覆盖、>>追加
          链接            ln / ln -s                                                     不加-s 是硬链接，不能跨分区；软链接才能链目
                                                                                       录
        看内容             cat / less / head / tail -f / grep                             grep -n 显示行号、-v 反向、-r 递归
          权限            chmod 755 / chown 用户:组              / chgrp 组                  chmod 改权限位，chown 改属主，chgrp 改属组
          用户            useradd -m / usermod -aG / userdel -r                          usermod 的-a 不可省；新建后要                     passwd
          磁盘            fdisk / mount / umount / df -h                                 fdisk 内   n、p、分区号、+大小、w；mount 设备
                                                                                       在前
          进程            ps aux / top / kill -9 / pkill -f                              top 内按     P 按   CPU 排序；先           TERM 后       KILL
        软件包             apt update / install / purge / search                          update 只刷索引；purge 连配置删
        本地包             dpkg -i / -l / -L                                              dpkg 不自动解决依赖
          网络            ip addr / ip route / ping -c 4 / ss -tnl                       ip addr 看地址，ss 看监听端口
          配  IP         /etc/netplan/*.yaml / netplan apply                            改完必须         apply，YAML 只能用空格缩进
          远程            ssh 用户@IP / scp / ssh-copy-id / ssh-keygen                     scp 本地在前为上传；公钥进                       authorized_keys
          服务            systemctl start|enable --now|status|restart 服务名                enable --now 一步完成启动与自启
       计划任务             crontab -e / -l / -r                                           六字段：分时日月周命令；日志用>>追加
     压缩与统计              tar -czf / -xzf / wc -l / awk / head                           -f 后紧跟文件名；awk 按空格分列，$NF 为最后
                                                                                       一列
        附录只作考前速查，复习重心仍在第二部分。
