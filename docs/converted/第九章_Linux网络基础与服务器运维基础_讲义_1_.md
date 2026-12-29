# 第九章_Linux网络基础与服务器运维基础_讲义 (1).html

> 原始文件：docs/sources/第九章_Linux网络基础与服务器运维基础_讲义 (1).html

## 文档内容

📑 章节目录

课前导读

9.1 网络四要素

9.1.1 IP地址与网段

9.1.2 子网掩码与网络地址

9.1.3 网关与路由

9.1.4 DNS与两个解析文件

9.1.5 虚拟机网络模式

9.2 查看与测试命令

案例1 摸清网络现状

9.3 静态IP配置

案例2 netplan 配置与排错

9.4 服务管理 systemctl

案例3 安装并管理 SSH

9.5 SSH 远程登录

案例4 首次密码登录

案例5 密钥免密登录

案例6 SSH 安全加固

9.6 scp 文件传输

案例7 两端互传文件

9.7 Samba 文件共享

案例8 配置部门共享盘

案例9 Windows 访问

9.8 FTP 与 vsftpd

案例10 搭建文件服务器

9.9 防火墙与端口

9.10 日常巡检与定时任务

案例11 巡检脚本与 crontab

9.11 综合实训

9.12 故障排查速查

本章小结

网络与运维真题对接

课后练习

第九章 Linux网络基础与服务器运维基础

课前导读：运维工程师真正的“主战场”

前面几章，我们都在本机上敲命令：切目录、改权限、看磁盘。但工作里的服务器并不在你桌上——它在机房的机柜里，或者在云上，离你可能有上千公里。

问题来了：
既然摸不到那台机器，怎么给它配网络、装软件、改配置、传文件？

问题来了：
既然摸不到那台机器，怎么给它配网络、装软件、改配置、传文件？

答案就是本章的四件事：
配通网络 → 远程登录 → 传文件/共享文件 → 日常巡检
。这四件事做顺了，你才算真的“会管服务器”，而不是“会用自己的电脑”。

本章学习地图

| 模块 | 你要掌握的核心命令 | 对应的工作场景 |
| 网络基础 | ip addr 、 ip route 、 ping 、 nslookup | 新服务器上架，先搞清楚它现在在哪个网段、能不能出网 |
| 静态IP配置 | netplan apply + YAML 配置 | 服务器必须固定地址，别人才能稳定找到它 |
| 服务管理 | systemctl start/enable/status | 装完软件要启服务、设开机自启、查是否正常 |
| 远程登录 | ssh 、 ssh-keygen 、 ssh-copy-id | 坐在工位上管理机房服务器，且要安全 |
| 文件传输 | scp 、Samba、vsftpd | 传配置文件、给 Windows 同事开共享盘 |
| 日常运维 | ss 、 ufw 、 crontab | 看端口、放行端口、定时备份与巡检 |

实验环境

本章所有案例都在下面的环境里完成：一台 VMware 虚拟机上装 Ubuntu 作
服务器
，宿主机 Windows 作
管理终端
。虚拟机的网卡走 VMware 的 NAT 模式（VMnet8），宿主机上这块 VMnet8 网卡的地址是
192.168.106.1/24
，虚拟机
ens33
拿到的地址是
192.168.106.128/24
，两者在同一网段，所以 Windows 直接就能连上虚拟机。
服务器是被连接的一方，管理终端是发起连接的一方
，这个角色别搞反。

🔎 先记住这三个数字：
服务器地址
192.168.106.128
，网关
192.168.106.2
，SSH 端口
22
（案例 6 会把“改端口”的坑讲清楚，实操仍用 22）。本章案例一路沿用这套地址，你照着敲不会对不上。

9.1 网络四要素：IP、掩码、网关、DNS

配网络这件事，说到底就是把四个值填对。四个值错一个，网络就不通，而且症状各不相同——所以先弄懂它们各管什么。

9.1.1 IP地址与网段
重点

IP 地址是设备在网络中的“门牌号”，格式是四段数字：
192.168.106.128
，每段 0～255。地址分两类：

私有地址（内网）
：
192.168.x.x
、
10.x.x.x
、
172.16～31.x.x
。局域网内部使用，本章实验就在这个范围。

公网地址
：全球唯一，能直接被互联网访问。

同一网段内的机器可以直接通信；跨网段就必须经过网关。判断“是不是同一网段”，靠的就是下一小节的子网掩码。

9.1.2 子网掩码与网络地址
重点

IP 地址 =
网络位
（哪个网段）+
主机位
（网段里的第几台）。子网掩码就是一把“尺子”，用来量出前多少位是网络位。

常见的写法有两个，说的是同一件事：
192.168.106.128/24
等价于掩码
255.255.255.0
。这里的
/24
表示前 24 位是网络位，也就是“前三段固定，最后一段是主机号”。

会算这三个值，考试和干活都够用

网络地址
：主机位全部置 0 → 代表整个网段

广播地址
：主机位全部置 1 → 网段内群发用，不能分配给机器

可用主机数
：2
主机位数
− 2（扣掉网络地址和广播地址）

| 给定地址 | 网络地址 | 广播地址 | 可用主机范围 | 可用主机数 |
| 192.168.106.128/24 | 192.168.106.0 | 192.168.106.255 | 192.168.106.1 ～ 192.168.106.254 | 254 |
| 190.233.28.10/16 | 190.233.0.0 | 190.233.255.255 | 190.233.0.1 ～ 190.233.255.254 | 65534 |
| 192.168.10.20/24 | 192.168.10.0 | 192.168.10.255 | 192.168.10.1 ～ 192.168.10.254 | 254 |

算法就一句话：/24 就是“前三段不动，最后一段清零”；/16 就是“前两段不动，后两段清零”。

🔔 顺手判断两个地址是否同网段：
192.168.106.128
与
192.168.106.200
前 24 位相同 → 同网段，可直接通信；
192.168.106.128
与
192.168.2.100
第三段就不同了 → 跨网段，必须走网关。

9.1.3 网关与路由
重点

网关（Gateway）是本网段的“出口”，通常是路由器的地址，比如
192.168.106.2
。要去别的网段（包括上互联网），数据必须先交给网关转发。

本机怎么知道该把包发给谁？靠
路由表
。表里有一行
default via 192.168.106.2
，意思是“凡是不知道怎么走的目的地，统统交给 192.168.106.2”。所以：

网关填错 → 能 ping 通同网段的同事，但上不了网

网关不填 → 只有本机网段能用，等于“局域网孤岛”

9.1.4 DNS 与两个解析文件
重点

DNS（域名系统）负责把
www.baidu.com
这样的域名翻译成 IP。没有它，你只能记 IP 上网。

Linux 上要认识两个文件，它们决定了“域名怎么被翻译”：

| 文件 | 作用 | 怎么理解 |
| /etc/hosts | 本机静态的“主机名 ↔ IP”对照表，逐行写着映射关系 | 相当于你随手记的小本子，优先级 最高 ，先查它 |
| /etc/resolv.conf | 指定用哪台 DNS 服务器（ nameserver 那几行） | 相当于“114 查号台”的电话号码 |

所以一次域名访问的顺序是：
先查 /etc/hosts → 没找到再问 /etc/resolv.conf 里的 DNS 服务器
。

📌 排错价值：
如果
ping 110.242.68.3
通、但
ping www.baidu.com
不通，几乎可以断定
DNS 配置出了问题
（resolv.conf 里没有可用的 nameserver）。这个判断方法请务必记住。

9.1.5 虚拟机的三种网络模式
了解

做实验绕不开 VMware 的网络模式，认不清模式，就会出现“虚拟机明明配了 IP，宿主机却连不上”的怪事。

| 模式 | 数据怎么走 | 特点与适用 |
| 桥接模式 | 虚拟机直接接入宿主机所在的局域网，像是局域网里的另一台机器 | 与宿主机 同网段 ，可与局域网其他主机直接通信；需要占用一个局域网 IP |
| NAT 模式 | 借助宿主机做地址转换后共享上网 | 虚拟机可上网，宿主机也能连虚拟机；但外部主机一般访问不到虚拟机 |
| 仅主机模式 | 只与宿主机内部通信 | 最封闭、最安全，适合纯实验，不能上外网 |

本章实验用
NAT 模式
：宿主机上装出来的 VMnet8 网卡是
192.168.106.1
，NAT 网关是
192.168.106.2
，虚拟机
ens33
得到
192.168.106.128
，三者同处
192.168.106.0/24
。

9.2 网络查看与连通性测试
重点

接手一台服务器，第一件事不是改配置，而是
先看清楚现状
：有几块网卡、地址是多少、网关指向哪、能不能出网。这一节五个命令，就是你的“听诊器”。

9.2.1 ip addr：看网卡和地址

ip addr
# 列出所有网卡及其地址
ip addr show ens33
# 只看某一块网卡

输出里只要盯住三样东西：网卡名、
inet
后面那串 IPv4 地址、地址末尾的
/24
。

9.2.2 ip route：看路由表与默认网关

ip route

default via 192.168.106.2
这一行就是默认网关；再看
192.168.106.0/24 ... src 192.168.106.128
，说明本机属于这个网段。

9.2.3 ping：测通不通

ping -c 4 192.168.106.2
# 只发 4 个包就停（不加 -c 会一直 ping，按 Ctrl+C 停）

通：看到
64 bytes from ...
和
time=xx ms
；不通：
Destination Host Unreachable
或
Request timeout
。
time 数值越小越快。

9.2.4 nslookup：测域名解析

nslookup www.baidu.com

输出里的
Server
是你实际使用的 DNS 服务器，
Address
是解析出来的 IP。能解析 → DNS 正常。

9.2.5 ss：看谁在监听端口
重点

ss -tlnp
# t=TCP l=监听 n=端口用数字显示 p=显示进程
ss -tlnp | grep :22
# 只看 22 端口有没有被监听

“服务装好了、启动了”，最终都体现在
有没有进程在监听某个端口
上。这条命令在排错时比翻配置文件快得多（旧资料里的
netstat -tlnp
作用相同）。

场景

同事交接给你一台 Ubuntu 服务器，只说了句“能用”。你要在动手改配置之前，先确认它现在的网络状态，避免改错方向。

任务

确认网卡名与当前 IP 地址、网段

确认默认网关指向哪里

确认能否通网关、能否上外网、DNS 是否正常

确认本机主机名与 IP 的对应关系是否正确

第 1 步：看网卡与地址、看路由

ip addr
ip route

读输出：
lo
是回环网卡（固定 127.0.0.1，自己找自己用）；
ens33
才是真正的网卡。
192.168.106.128/24
说明它属于 192.168.106.0 网段；
dynamic
表示这是 DHCP 自动分配的地址，
重启可能变
——这正是后面要改成静态 IP 的原因。

第 2 步：测连通性（由近及远）

ping -c 4 192.168.106.2
# 先 ping 网关
ping -c 4 www.baidu.com
# 再 ping 域名（同时验证 DNS）
nslookup www.baidu.com
# 单独确认域名解析

结论：
网关通（说明本机到出口没问题）、域名能 ping 通（说明外网与 DNS 都正常）。如果这里 ping 域名失败，就要按“先 IP 后域名”的顺序继续查下去（方法见 9.12）。

第 3 步：核对 hosts 文件、DNS 配置与监听端口

cat /etc/hosts
cat /etc/resolv.conf

读输出：

127.0.1.1 ubuntu
：安装时自动写入的“本机名 → 本地地址”映射，用主机名访问本机就走它

需要“按 IP 反查主机名”时，可以自己再追加一行
192.168.106.128 ubuntu
（本机默认没有这一行）。
/etc/hosts
的优先级
高于
DNS，内网几台机器互访时最省事

nameserver 127.0.0.53
：这不是把 DNS 写死在 53 端口，而是
systemd-resolved
在本机开的存根转发器；真正的上游 DNS 要用
resolvectl status
才看得到

端口监听另外用
ss -tlnp
查（命令见 9.2.5）：装好 SSH 之后看到
0.0.0.0:22
且进程是
sshd
，就说明远程登录通道开着（对应案例 3）

📌 这套“四看”流程请背下来：
看地址（ip addr）→ 看网关（ip route）→ 测三层连通（ping 网关/外网）→ 测域名与端口（nslookup、ss）。任何一台新服务器，都先走这一遍。

9.3 配置静态IP
重点

服务器必须有一个
固定不变
的地址。原因很实际：同事的连写脚本、监控系统、防火墙规则里写的都是这个 IP，一旦重启换了地址，所有调用全部失效。所以服务器一律配静态 IP。

| 方式 | 地址来源 | 特点 |
| DHCP（动态） | 由网关/路由器自动分配 | 省事，但地址会变，适合个人电脑、临时实验 |
| 静态（手动） | 自己写死 | 永久不变，适合服务器 |

9.3.1 图形界面配置
了解

桌面版 Ubuntu 可以点几下就配好，适合快速验证；服务器版没有桌面，只能改配置文件，所以真正要掌握的是下一小节的 netplan。

右上角网络图标 → “有线设置” → 齿轮图标

进入 “IPv4” 标签，把“自动(DHCP)”改为“手动”

填写地址
192.168.106.128
、掩码
255.255.255.0
（或 /24）、网关
192.168.106.2
、DNS
223.5.5.5

点“应用”，关闭再打开网络开关使其生效，用
ip addr
复核

9.3.2 netplan：Ubuntu 的网络配置入口
重点

Ubuntu 从 18.04 起用
netplan
管理网络：配置文件都放在
/etc/netplan/
目录下，格式是 YAML。文件名没有强制规定，常见的三种：
00-installer-config.yaml
（手动安装的系统）、
01-network-manager-all.yaml
（桌面版）、
50-cloud-init.yaml
（cloud 镜像 / VMware 导入的镜像，本章实验机就是它）。所以
动手前一律先
ls /etc/netplan/
把真实文件名看清
，别照着别人的资料硬套。

📌 记住这个路径：
配置文件在
/etc/netplan/
，不是
/etc/network/interfaces
（那是 Ubuntu 17.10 之前的老写法），也不是
/etc/sysconfig/network-scripts/
（那是 RHEL/CentOS 系的路径）。这三条路径经常被拿来出选择题。

YAML 的三条硬规则（错一条就报错）

只能用空格缩进，不能用 Tab
（这是最高频的错误）

同一层级左对齐，子项比父项多缩进 2 个空格

冒号后面如果有值，必须跟一个空格；列表项以
-
（减号+空格）开头

network:
  version: 2
  ethernets:
    ens33:
      dhcp4: no
      addresses:
        - 192.168.106.128/24
      routes:
        - to: default
          via: 192.168.106.2
      nameservers:
        addresses: [223.5.5.5, 8.8.8.8]

| 配置项 | 含义 |
| version: 2 | netplan 配置版本，固定写 2 |
| ethernets: → ens33: | 要配置的网卡名， 必须和 ip addr 里看到的一致 |
| dhcp4: no | 关闭 IPv4 的自动获取，改为手动配置 |
| addresses: - 192.168.106.128/24 | 静态地址 + 掩码位数 |
| routes: - to: default, via: 192.168.106.2 | 默认路由，即网关地址 |
| nameservers: addresses | DNS 服务器列表，可写多个，逗号分隔 |

9.3.3 配置四步法

查看并确认网卡名：
ip addr

备份原文件：
sudo cp 原文件 原文件.bak
（养习惯，改坏了能立刻还原）

编辑配置：
sudo vim /etc/netplan/<上一步看到的文件名>.yaml

应用并验证：
sudo netplan try
（确认后生效，或
sudo netplan apply
）→
ip addr
→
ping -c 4 网关

🔔 断网自救的两种办法：

1）应用前先用
sudo netplan try
：它会先试运行，120 秒内你不按回车确认就
自动回滚
，非常适合远程改网络。

2）如果已经
apply
完彻底断网：回到 VMware 控制台（本机窗口）登录，用
sudo netplan apply
改回原配置，或直接从
.bak
还原后重新 apply。所以第 2 步的备份一定不能省。

场景

这台机器现在用 DHCP，地址是
192.168.106.128
但重启后可能变。要求改成
永久固定
：地址
192.168.106.128/24
、网关
192.168.106.2
、DNS
223.5.5.5
和
8.8.8.8
。

第 1 步：先看清文件名、备份，再看原内容

ls -l /etc/netplan/
# 先看清真实文件名
sudo cp /etc/netplan/50-cloud-init.yaml /tmp/netplan-good.yaml
sudo cat /etc/netplan/50-cloud-init.yaml

为什么要先 ls：
netplan 的文件名不固定——手动安装的系统是
00-installer-config.yaml
，桌面版是
01-network-manager-all.yaml
，cloud 镜像（本章这台）是
50-cloud-init.yaml
。照抄资料里的名字，
cp
和
cat
都会报“没有那个文件或目录”，
命令没错，错的是文件名
。

原文件里只有一行有效配置：
这份文件里写的是
dhcp4: true
，也就是“地址自动获取”。要固定地址就得把它改成
dhcp4: no
，再补上
addresses
、
routes
、
nameservers
三块；
addresses
和
routes
下面都是列表，列表项必须用
-
开头并再缩进一级。

cloud-init 的注释要会读：
文件头写着“改动在实例重建后会丢失”。实验机上照常改也能生效；正式云主机应先写一个
/etc/cloud/cloud.cfg.d/99-disable-network-config.cfg
（内容
network: {config: disabled}
）让 cloud-init 不再接管网络，再自建 netplan 文件。

第 2 步：改配置 → apply → 复核

sudo nano /etc/netplan/50-cloud-init.yaml
# dhcp4 改成 false，补 addresses/routes/nameservers
sudo netplan try
# 120 秒内按回车确认；不确认就自动回滚
ip addr show ens33
# 复核：dynamic 应当消失
ping -c 4 www.baidu.com

两个容易忽略的点：
① YAML
只能用空格缩进
，手滑敲了 Tab 会报
found character that cannot start any token
，整份配置不生效；②
netplan try
与
apply
都几乎不打印任何东西，
没有输出不等于改成功
，判断只有一个依据——
ip addr
里那条
inet
后面还有没有
dynamic
，有就说明地址仍是 DHCP 租来的。

成功的标志全在这一张图里：
inet 192.168.106.128/24 ... scope global ens33
后面
不再有
dynamic
，
valid_lft
从“还剩多少秒”变成
forever
——地址已经由配置文件写死，重启也不会变。再
ping
通域名，说明网关与 DNS 一并生效（图中解析到
183.240.99.224
，是百度当前的 CDN 节点地址，换个网络就会变，属正常）。

那 DNS 换成了 223.5.5.5 吗？
/etc/resolv.conf
里仍然只有
127.0.0.53
的存根（见 9.1.4），别在这里找答案；用
resolvectl status
看
DNS Servers
那几行，才会显示 netplan 里写的地址。

⚠️ 三个把网络改“死”的典型错误：

网卡名写错
（例如写了 eth0，实际是 ens33）→ apply 不报错但配置不生效

IP 与网关不在同一网段
（地址 192.168.106.128 却写网关 192.168.10.1）→ 网关不可达

地址被别的机器占用
→ 时通时不通、频繁掉线。配之前先
ping
一下目标地址，没人应答再用

9.4 服务管理：systemctl
重点

服务器上装的服务（SSH、Samba、vsftpd、Apache……）都有一个共同点：它们是
在后台长期运行的进程
，术语叫“守护进程”。Ubuntu 用
systemd
统一管理它们，操作入口就是
systemctl
。

为什么要统一管理？因为运维真正要回答的只有三个问题：
它现在开着吗？它开机自己起吗？它刚才是不是重启过？

9.4.1 六个必须会的动作

| 命令 | 作用 | 什么时候用 |
| sudo systemctl start 服务名 | 立刻启动 | 装完软件、要它马上跑起来 |
| sudo systemctl stop 服务名 | 立刻停止 | 临时维护、排查冲突 |
| sudo systemctl restart 服务名 | 重启（先停再起） | 改完配置文件后让新配置生效 |
| systemctl status 服务名 | 查看状态、最近日志 | 服务“不通”时第一个要看的东西 |
| sudo systemctl enable 服务名 | 设置开机自启 | 服务器重启后服务要自动起来 |
| sudo systemctl disable 服务名 | 取消开机自启 | 不用的服务别占资源 |

start 和 enable 的区别（最容易混淆）

start
是
现在
启动这个服务，重启机器后不一定还开；
enable
是把这个服务登记为
开机自动启动
，但不会立刻启动它。

打个比方：
start
是“现在把灯打开”，
enable
是“设置每天晚上 6 点自动开灯”。服务器上线的标准做法是
两个都做
：
enable
保证重启后能自愈，
start
（或
restart
）保证现在就在跑。

状态输出怎么读

systemctl status
的输出只要看两行：

Loaded: ... enabled
：是否开机自启（enabled / disabled）

Active: active (running)
：当前是否在运行（running 正常；inactive 表示停着；failed 表示启动失败）

脚本里判断状态，用更“干净”的两个命令：
systemctl is-active 服务名
（输出 active/inactive）、
systemctl is-enabled 服务名
（输出 enabled/disabled）。

📌 服务名的小坑：
服务名通常是软件名，但不总是。SSH 是
ssh
，Samba 是
smbd
，FTP 是
vsftpd
，Apache 是
apache2
。不确定就用
systemctl list-units --type=service | grep 关键字
找一下。

场景

刚装好的 Ubuntu 在安装时没有勾选 OpenSSH 服务，现在需要远程管理，必须把服务端补上。

操作

# 1. 安装服务端（客户端 openssh-client 桌面版默认已有）
sudo apt install -y openssh-server
# 2. 查看状态
sudo systemctl status ssh
# 3. 设置开机自启
sudo systemctl enable ssh
# 4. 确认端口真的在监听
sudo ss -tlnp | grep :22

读输出

Loaded: loaded (...; disabled; preset: enabled)
：包已经装好、软件自带的“推荐值”是启用，但
当前是
disabled
——也就是还没设开机自启，必须再执行
sudo systemctl enable ssh
。这一行最容易看错，别把 preset 当成已启用

Active: active (running) since ...
：现在正在运行，后面是启动时间

下面日志两行
Server listening on 0.0.0.0 port 22.
与
on :: port 22.
：同时监听 IPv4 与 IPv6 的
所有网卡
；只监听 127.0.0.1 的话就只有本机能连

Accepted password for fht from 192.168.106.1 ...
：一条真实的登录成功记录。客户端显示成 192.168.106.1，是因为 VMware NAT 模式下
Windows 宿主就是这台虚拟机的网关

ss -tlnp
两行
0.0.0.0:22
、
[::]:22
，进程是
sshd
（pid 7310）：与日志相互印证，端口确实在监听、远程通道是通的

📌 三条命令直接背下来（简答题的原题结构）：
安装
sudo apt install openssh-server
→ 开机自启
sudo systemctl enable ssh
→ 查看状态
sudo systemctl status ssh
。换成 Samba、vsftpd 只是把服务名换掉。

9.5 SSH 远程登录
重点

SSH（Secure Shell）是
加密的远程登录协议
，默认端口
22
。登录上去以后，你在自己键盘上敲的每条命令，都在服务器上执行，就像坐在它面前一样。

为什么不用老式的 Telnet？因为 Telnet 是
明文传输
：你输入的账号密码、执行的命令，在网络上都是“裸奔”的，同一网段的人抓包就能看到。SSH 全程加密，抓到也只是一串乱码。所以现在远程管理一律用 SSH。

9.5.1 客户端与基本用法

Windows 10 以后自带 OpenSSH 客户端，打开 PowerShell 就能直接
ssh
，不必额外装软件。图形化工具如 PuTTY、MobaXterm、Xshell 只是把同样的连接做成了窗口
了解
。

ssh 用户名@服务器IP
# 默认 22 端口
ssh -p 2222 用户名@服务器IP
# 服务器改过端口时，用 -p 指定
ssh 用户名@服务器IP "命令"
# 不登录，只远程执行一条命令

场景

服务器地址
192.168.106.128
，账号
fht
，密码已经设置好。你在 Windows 上第一次连它。

操作

# 在 Windows 的 PowerShell 中执行
ssh fht@192.168.106.128

三个关键点

第一次的“指纹确认”
：SSH 会问你
Are you sure you want to continue connecting (yes/no)?
，输入
yes
（不能只打 y）。之后服务器的指纹会存进本机的
~/.ssh/known_hosts
。

为什么要存指纹
：下次再连时对比指纹是否变化——如果变了，说明对方可能被替换了（中间人攻击），SSH 会直接报警拒绝连接。所以
服务器重装系统后连不上
是正常现象，删掉 known_hosts 里那一行即可。

登录后提示符变了
：从本机的
PS C:\WINDOWS\System32>
变成了
fht@ubuntu:~$
，说明你现在敲的命令已经在服务器上执行。
hostname
、
whoami
可以验证自己到底在哪台机器上——
这一点很实用，别在错误的机器上敲
rm
。

退出连接用
exit
，会显示
Connection to 192.168.106.128 closed.

9.5.2 密钥登录：比密码更安全、更省事
重点

密码登录有两个毛病：
会被暴力猜解
（公网服务器一天能被撞几千次），
每次都要输入
（脚本自动化时没法交互）。密钥登录把这两件事一起解决了。

原理是
一对钥匙
：

公钥
（
id_rsa.pub
）：相当于“锁”，可以公开，放到服务器上

私钥
（
id_rsa
）：相当于“钥匙”，只在自己手里，
绝不外传

登录时服务器用公钥出一道只有对应私钥能解的题，解开了就放行。这样密码就不需要出现在网络上了。

🔔 三个文件名别搞混（选择题常考）：

~/.ssh/authorized_keys
（
服务器
上）：存放允许登录的公钥，
客户端的公钥要放到这里
。
~/.ssh/id_rsa
（
客户端
上）：自己的私钥。
~/.ssh/known_hosts
（客户端上）：记录连过的
服务器
指纹，防冒充。

第 1 步：在客户端生成密钥对

ssh-keygen -t rsa
# 连按 3 次回车：存哪、空密码短语、再确认
Get-ChildItem $env:USERPROFILE\.ssh
# 看生成的两个文件

看权限：
Linux/macOS 上用
ls -l ~/.ssh
能看到私钥
-rw-------
（600，只有自己可读写）、公钥
-rw-r--r--
（644，可公开）。SSH 对私钥权限非常敏感，如果私钥变成 644，客户端会报
UNPROTECTED PRIVATE KEY FILE
并拒绝使用。

第 2 步：把公钥装到服务器上

# Windows 没有 ssh-copy-id，用这条等价写法：打印公钥 → 管道追加到服务器
type $env:USERPROFILE\.ssh\id_rsa.pub | ssh fht@192.168.106.128 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
# 装好后再登录：这次不该再有 password 提示
ssh fht@192.168.106.128

它到底做了什么：
Linux/macOS 上这活由专门的小工具
ssh-copy-id fht@192.168.106.128
一次做完；Windows 没有这个命令，就用上面那行“打印 + 管道追加”替代，效果完全一样。本质都是把本机
id_rsa.pub
的内容
追加
到服务器的
~/.ssh/authorized_keys
。

登录前后各看一眼：追加完
cat ~/.ssh/authorized_keys
能读到那一长串公钥，再登录就不再出现
password
提示；图中
Last login ... from 192.168.106.1
说明这次是从 Windows 宿主免密进来的。

⚠️ 免密登录失败的 90% 原因：权限太宽

SSH 的规则是“目录和文件只要别人能写，我就不认”。所以如果
.ssh
是 777、
authorized_keys
是 666，即使公钥写对了也会登录失败。修复：

chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys

另一个原因是公钥
装错用户
：
ssh-copy-id root@IP
装到了 root 名下，却用
ssh fht@IP
登录，自然不生效。

9.5.3 安全加固：把“门”改成只有钥匙能开
重点

能登录只是第一步，生产服务器还要防止被撞库。配置文件是
/etc/ssh/sshd_config
，改完必须重启服务才生效。四个关键项：

| 配置项 | 推荐值 | 作用 |
| Port | 2222（可选） | 改默认端口能减少扫描和脚本暴破；注意 socket 激活的坑，见案例 6 |
| PermitRootLogin | no | 禁止 root 直接登录，必须先登录普通用户再 sudo |
| PasswordAuthentication | no | 禁用密码登录，只认密钥 |
| PubkeyAuthentication | yes | 确保密钥登录是开着的（否则会把自己锁在门外） |

操作

sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak
# 先备份，改坏了能还原
sudo vim /etc/ssh/sshd_config
# 改 PermitRootLogin no / PasswordAuthentication no（Port 可选）
sudo sshd -t
# 语法检查，通过才往下走
sudo systemctl restart ssh
sudo ss -tlnp | grep :22
# 复核监听
grep -n "^Port\|^PasswordAuthentication\|^PermitRootLogin" /etc/ssh/sshd_config

📌 这张图里最值得记住的一个问题：端口改了却没变

Ubuntu 22.10 之后，SSH 默认用
socket 激活
方式启动：真正占着端口的是
ssh.socket
（执行
systemctl cat ssh.socket
能看到
ListenStream=22
），
sshd_config
里的
Port
只是 sshd 自己的参数，管不到这个“门卫”。所以图里
grep
明明写着
Port 2222
，
ss
却还是 22。

真要换端口，得让 ssh 回到经典服务模式：
sudo systemctl disable --now ssh.socket
→
sudo systemctl restart ssh
，再
sudo ufw allow 2222/tcp
放行，最后用
ssh -p 2222 用户@IP
实测。改完
ss
才会只剩
0.0.0.0:2222
。

课堂取舍：
端口这一项留在默认 22 即可，只做“禁 root 直接登录”和“禁密码登录”两项。改端口会连带影响防火墙、scp 的
-P
、已有脚本和监控配置，实操收益低——把原理和这个坑讲清楚就够了。

四个必须做的动作

先备份再改
：
sshd_config.bak
是最后的救命文件

改完先
sshd -t
：只做语法检查、不改运行状态。写错了会直接告诉你哪一行有问题，
不要跳过这一步

重启后立刻用
-p 新端口
再登录一次
（改过端口才需要这一步）：确认新端口真的能用。确认成功之前，
千万别退出当前这个还连着的会话
——它是你的退路

防火墙同步放行新端口
：
sudo ufw allow 2222/tcp
，否则端口改了但外部仍连不上（端口保持 22 时，放行的就是
22/tcp
）

如果确实改了端口，连接方式变成
ssh -p 2222 fht@192.168.106.128
；scp 用
大写
-P 2222
（小写 p 是保留权限参数，别写错）。本机实操保持 22，所以仍然是
ssh fht@192.168.106.128
。

🔔 万一真锁死了怎么办：
不要重装。打开 VMware 虚拟机的控制台窗口（相当于“坐在服务器面前”），本地登录后用
sudo cp sshd_config.bak sshd_config
还原并
systemctl restart ssh
，即可恢复。这也是为什么服务器永远要保留一个“本地控制台”入口。

9.6 scp 文件传输
重点

SSH 解决了“人怎么进去”，
scp
（secure copy）解决“东西怎么送进去”。它基于 SSH 通道加密传输，用法和本机的
cp
几乎一样，只是路径前面多了一段
用户@IP:
。

三种基本用法

# 本地 → 远程（上传）
scp 本地文件 用户@IP:远程目录/
# 远程 → 本地（下载）
scp 用户@IP:远程文件 本地目录/
# 传整个目录：加 -r；指定端口：加大写 -P
scp -r 本地目录 用户@IP:远程目录/
scp -P 2222 本地文件 用户@IP:远程目录/

📌 怎么记方向：
冒号
:
在哪边，哪边就是远程
。
IP:/路径
写在后面 = 往远程送；写在前面 = 从远程取。最后的
.
表示“当前目录”。

场景

服务器保持默认 22 端口、只允许密钥登录（案例 6 里没有动端口）。你需要：上传
report.txt
、取回
result.log
、再上传整个
webroot
目录。

操作（在 Windows PowerShell 中）

# 0. 准备文件：显式写成 UTF-8，避免 Linux 上 cat 出乱码
Set-Content -Encoding UTF8 $env:USERPROFILE\report.txt "这是 scp 测试文件"
cd $env:USERPROFILE\Desktop
# 1. 上传单个文件
scp $env:USERPROFILE\report.txt fht@192.168.106.128:/home/fht/
# 2. 服务器上核对一下（ls 看大小，cat 看内容）
ssh fht@192.168.106.128 "ls -l ~/report.txt; cat ~/report.txt"
# 3. 下载：目标路径必须写清楚
scp fht@192.168.106.128:/home/fht/result.log "$env:USERPROFILE\Desktop\result.log"
# 4. 传整个目录（必须加 -r）
scp -r "$env:USERPROFILE\Desktop\webroot" fht@192.168.106.128:/home/fht/

📌 跨系统传文件，第一个坑是编码

Windows PowerShell 5.1 的
>
重定向默认写
UTF-16LE
，同样的文件传到 Linux 用
cat
打开就是一片
????
。上传前用
Set-Content -Encoding UTF8
明确指定编码（或用 VS Code 另存为 UTF-8），中文才正常。反过来 Linux 的 UTF-8 文本在 Windows 记事本里一般没问题。

反过来读也会乱码：
Linux 写出来的
result.log
是 UTF-8，Windows PowerShell 5.1 的
Get-Content
默认按 GBK 解码，于是显示成图里那串“鏈鍕煢”。加
-Encoding UTF8
才对：
Get-Content -Encoding UTF8 "$env:USERPROFILE\Desktop\result.log"
。

第二个坑是目标路径不能省：
scp 源
只给一个参数，scp 会直接打印
usage: scp ...
的用法说明，看起来像“命令坏了”，其实只是少写了“传给谁”。补上明确的目标
"$env:USERPROFILE\Desktop\result.log"
就成功了。末尾的
.
在 cmd 里表示当前目录、可以用，但 PowerShell 下容易被解析成别的东西，写绝对路径最稳。

说明

传输过程会显示进度百分比和速率，文件小的时候一闪而过（28 字节的文件也就 0.1 秒）

如果服务器改过端口，就要加
-P 2222
，且必须
写在最前面
（写成
scp 文件 -P 2222 ...
会报参数错误）

目录不加
-r
会提示
not a regular file
，这是最常见的报错

需要边看远端目录边传、或断点续传，可以用
sftp 用户@IP
进入交互式环境，用
get/put/ls
操作
了解

9.7 Samba：给 Windows 同事开一块共享盘
重点

公司里绝大多数同事用 Windows。让他们“打开资源管理器，输入
\\192.168.106.128\share
就能读写”，最省事的方案就是
Samba
。

Samba 在 Linux 上实现了 Windows 的
SMB/CIFS
文件共享协议，使用
445
（TCP，现代）和
139
（老式）端口。装好之后，Linux 服务器在 Windows 眼里就是一台“网络邻居”里的文件服务器。

9.7.1 配置文件与共享段

主配置文件：
/etc/samba/smb.conf
。共享目录靠
一段一段的配置块
来定义，段名用方括号，客户端看到的就是这个名字。

[share]
   comment = Linux共享目录
   path = /srv/samba/share
   browseable = yes
   read only = no
   valid users = @smbgroup
   create mask = 0664
   directory mask = 0775

| 参数 | 作用 |
| path | 共享的真实目录 （最核心的一项，考试常问） |
| comment | 备注说明，显示在客户端 |
| browseable | 是否在网络邻居里可见 |
| read only = no | 允许写入（yes 就是只读） |
| valid users | 允许访问的账号或组（ @组名 表示整组） |
| create mask / directory mask | 客户端新建文件/目录时的权限掩码 |

9.7.2 三套权限，缺一不可（这是最容易卡住的地方）

Samba 能不能写入，取决于
三个条件同时成立
：

系统文件权限
：目录的属主/属组与权限（
chown
、
chmod
），例如
2775
（2 表示新建文件继承属组）

Samba 账号
：
smbpasswd -a 用户
添加的账号。
Samba 密码独立于系统密码
，设过系统密码不代表能登录 Samba

smb.conf 授权
：
valid users
名单 +
read only = no

顺序推荐：装服务 → 建目录并设属主/权限 → 建组并把用户加进组 → 写共享段 →
testparm
检查语法 →
smbpasswd -a
加 Samba 账号 → 重启
smbd
→ 放行防火墙 → 客户端测试。

需求

共享路径
/srv/samba/share
，网络访问名
share

只有
smbgroup
组能进，且可读写

Windows 同事能直接打开并新建文件

操作

sudo apt install -y samba
sudo groupadd smbgroup
sudo usermod -aG smbgroup fht
sudo mkdir -p /srv/samba/share
sudo chown -R fht:smbgroup /srv/samba/share
sudo chmod 2775 /srv/samba/share
sudo vim /etc/samba/smb.conf
# 在文件末尾追加 [share] 段
sudo testparm -s
# 检查配置语法
sudo smbpasswd -a fht
# 添加 Samba 账号（密码独立）
sudo systemctl enable --now smbd
# 设开机自启，同时立刻启动
sudo systemctl restart smbd
sudo ufw allow samba
smbclient //192.168.106.128/share -U fht
# 本机自测：能 ls 就说明服务端通了

关键点解读

testparm -s
是
配置文件语法检查器
。写错段名或漏了 path，它会直接报错，比反复重启服务快得多

smbpasswd -a fht
会让你输入两遍 SMB 密码，成功显示
Added user fht.

ufw allow samba
一次性放行 Samba 需要的端口（137/138/139/445），比逐个写端口省事

smbclient //IP/share -U 用户
是 Linux 端的“测试客户端”，用
ls
能列出目录就说明服务端通了，再去试 Windows

操作

图形方式
：打开“此电脑”，在地址栏输入
\\192.168.106.128\share
回车，弹出登录框后输入用户名
fht
与
Samba 密码
（不是系统密码）

命令行方式（图中用的就是它）
：
net use Z: \\192.168.106.128\share
，按提示依次输入用户名和 Samba 密码，最后输出
命令成功完成。
，共享盘就变成了 Z: 盘

Get-SmbMapping
复核映射指向正确的共享；
Get-ChildItem Z:\
能看到目录里的文件

写入测试：
Set-Content -Encoding UTF8 Z:\from-win.txt "来自Windows"
，不报错就说明
可写
；回到 Linux 执行
ls -l /srv/samba/share
能看到这个文件，三套权限才算同时成立

Linux 端也可以挂载使用（了解）：
sudo apt install cifs-utils
后执行
sudo mount -t cifs //192.168.106.128/share /mnt/share -o username=fht

连不上？按这张表查

| 现象 | 原因 | 处理 |
| 提示“无法访问此网络位置” | 防火墙没放行 / smbd 没启动 | ufw allow samba ； systemctl status smbd |
| 能打开但登录失败 | 没加 Samba 账号，或用了系统密码 | sudo smbpasswd -a 用户 重设 |
| 能进目录但写入被拒 | 目录系统权限不足 / read only 没改 | 看目录属主与 2775 权限；确认 read only = no |
| 看不到共享名 | 段名写错、缺 path | sudo testparm -s 看报错 |

9.8 FTP 服务与 vsftpd
重点

如果需求只是“传文件”，不需要像网上邻居那样浏览目录树，FTP 是更轻量的选择，很多老系统和设备（路由器、打印机、工业设备）至今只认 FTP。

vsftpd
（very secure FTP daemon）是 Ubuntu 上最常用的 FTP 服务器。端口要记两个：
21
传控制命令，
20
（主动模式）传数据。

9.8.1 主动模式与被动模式
重点 / 难点

FTP 用两条连接：一条控制连接（21，一直在），一条数据连接（真正传文件时临时建立）。两种模式的区别就在于
数据连接由谁发起
：

| 模式 | 数据连接方向 | 优缺点 |
| 主动模式 (PORT) | 服务器主动去连客户端的某个端口 | 客户端在防火墙/NAT 后面时，服务器的连接会被挡掉，表现为“登录成功但列目录卡死” |
| 被动模式 (PASV) | 服务器开一个高端口，客户端来连 | 对客户端防火墙友好，是目前默认推荐的方式；服务器自己要放行一段端口范围 |

📌 一句话记住：
“谁在防火墙后面，就让它发起连接”。家用/公司电脑普遍有 NAT，所以实际都用
被动模式
，服务器端必须放行
pasv_min_port～pasv_max_port
这段端口，否则会出现“能登录、不能列目录”。

9.8.2 关键配置项

配置文件：
/etc/vsftpd.conf
，改完
sudo systemctl restart vsftpd
生效。

| 配置项 | 推荐值 | 含义 |
| listen | YES | 以独立进程方式监听（IPv4） |
| anonymous_enable | NO | 禁止匿名登录（安全第一） |
| local_enable | YES | 允许系统本地用户登录 |
| write_enable | YES | 允许上传/删除（否则只能下载） |
| chroot_local_user | YES | 把用户锁在自己家目录，不能向上浏览 |
| allow_writeable_chroot | YES | 允许家目录可写（否则 chroot 会报错） |
| pasv_enable 及端口范围 | YES / 40000-40100 | 开启被动模式并限定端口，便于防火墙放行 |

需求

禁止匿名，只允许系统用户登录；可上传下载

用户登录后被限制在家目录，看不到
/etc
这些系统目录

客户端在 Windows（有 NAT），因此必须用被动模式并放行端口

操作

sudo apt install -y vsftpd
sudo cp /etc/vsftpd.conf /etc/vsftpd.conf.bak
sudo vim /etc/vsftpd.conf
# 末尾追加：allow_writeable_chroot=YES、pasv_enable=YES、pasv_min_port=40000、pasv_max_port=40100
sudo ufw allow 21/tcp
sudo ufw allow 40000:40100/tcp
sudo systemctl enable --now vsftpd
# 设开机自启，同时立刻启动
sudo systemctl restart vsftpd

读输出

220 (vsFTPd 3.0.5)
：服务端打招呼，说明 21 端口通了

230 Login successful.
：账号密码正确

229 Entering Extended Passive Mode (|||40012|)
：进入被动模式，端口 40012 落在我们允许的 40000-40100 范围内

226 Transfer complete.
/
226 Directory send OK.
：文件传输/列目录成功

常用子命令：
ls
列表、
get 远程文件 [本地名]
下载、
put 本地文件
上传、
bye
退出。图形客户端 FileZilla 填主机、用户名、密码，传输模式选“被动”即可
了解
。

FTP 排错速查

| 现象 | 原因 |
| 连接超时 / 连不上 | 服务没启动，或 21 端口未放行 |
| 530 Login incorrect | 账号密码错，或该用户 shell 被设为 nologin |
| 500 OOPS: vsftpd: refusing to run with writable root inside chroot() | 开了 chroot 但目录可写，需 allow_writeable_chroot=YES |
| 能登录，但列目录/传输一直卡住 | 被动模式端口范围没放行（最常见） |
| 无法上传 | write_enable=NO ，或目录权限不足 |

9.9 防火墙与端口放行
重点

前面几个服务都有一句“放行端口”，这一步漏了，前面全白做。Ubuntu 默认用
UFW
（Uncomplicated Firewall）管理防火墙，规则简单到几乎不用学。

9.9.1 常用命令

sudo ufw status
# 查看状态与已有规则
sudo ufw enable
# 启用防火墙
sudo ufw disable
# 关闭防火墙
sudo ufw allow 22/tcp
# 放行端口
sudo ufw allow 40000:40100/tcp
# 放行一段端口（被动 FTP 用）
sudo ufw allow from 192.168.106.0/24 to any port 22
# 只允许某个网段访问
sudo ufw delete allow 21/tcp
# 删除规则

⚠️ 顺序错了会把自己关在门外：
一定要
先放行 SSH 端口，再 enable 防火墙
。如果先
enable
再想起来放行，你的远程连接会立刻断开，只能去 VMware 控制台本地登录补救。

9.9.2 端口与服务对照表（顺手记住，排错用得上）

| 端口 | 服务 | 说明 |
| 22 / 2222 | SSH | 远程登录；改过端口就要放行新端口 |
| 21 + 20 | FTP | 21 控制，20 主动模式数据 |
| 40000-40100 | FTP 被动模式 | 自己设定的范围，需与配置文件一致 |
| 139、445 | Samba | ufw allow samba 一次搞定 |
| 80、443 | Web（HTTP/HTTPS） | 网站服务用 |

📌 判断“是不是防火墙挡的”：
服务器本机
ss -tlnp
能看到端口在监听，但外部
telnet IP 端口
/
nc -vz IP 端口
连不上，基本就是防火墙或云安全组没放行。先在本机测，再去外面测，一步就能定位。

9.10 日常巡检与定时任务
重点

服务装好只是开始。运维真正的工作是“每天看一眼，别等它挂了才知道”。日常巡检就三件事：
服务还在吗、端口还在听吗、资源还够吗
。

9.10.1 每天三看

| 看什么 | 命令 | 正常标准 |
| 服务状态 | systemctl is-active ssh smbd vsftpd | 全部输出 active |
| 端口监听 | ss -tlnp | 该开的端口都在，进程名对得上 |
| 磁盘空间 | df -h / | 使用率低于 80% |
| 内存/负载 | free -h 、 uptime | 内存有余量，负载不超过 CPU 核数太多 |
| 占用最高的进程 | ps aux --sort=-%cpu | head -5 | 没有异常进程长期占满 CPU |

把这几条写进一个脚本，就是最朴素的“自动巡检”
了解
。脚本本身不难，难点在
怎么让它自动跑
——这就是 crontab。

9.10.2 crontab 定时任务
重点

Linux 的定时任务由
cron
服务负责。
crontab -e
编辑自己的任务表，
crontab -l
查看已有任务，
crontab -r
清空（慎用）。

核心是那一行
六个字段
的写法：

分  时  日  月  周   要执行的命令
30  2   *   *   *    /root/backup.sh >> /var/log/backup.log 2>&1

| 字段 | 取值范围 | 含义 |
| 第 1 个 | 0-59 | 分钟 |
| 第 2 个 | 0-23 | 小时（24 小时制，凌晨 2 点写 2） |
| 第 3 个 | 1-31 | 日期（几号） |
| 第 4 个 | 1-12 | 月份 |
| 第 5 个 | 0-7（0 和 7 都表示周日） | 星期 |
| 第 6 个 | — | 要执行的命令（ 用绝对路径 ） |

*
表示“每一个”，所以
30 2 * * *
就是“每天 2 点 30 分”。

几个常见写法（对照记）

| 写法 | 含义 |
| 30 2 * * * /root/backup.sh | 每天 2:30 执行一次 |
| 0 1 * * * /root/clean_tmp.sh | 每天 1:00 整执行一次 |
| */5 * * * * /root/check.sh | 每 5 分钟执行一次 |
| 0 8 * * 1-5 /root/report.sh | 每周一到周五 8:00 执行 |
| 0 23 * * 0 /root/backup.sh | 每周日 23:00 执行 |

🔔 写 crontab 的四个坑：

命令要写绝对路径
：cron 执行时环境变量和 PATH 都很“干净”，写
./backup.sh
常常找不到文件

输出不带重定向就看不到
：cron 不会把结果发到你屏幕上。用
>> 日志文件 2>&1
把正常输出和错误都追加进去（
2>&1
表示“把错误也当正常输出一起处理”）

脚本要有执行权限
：
chmod +x
，或用
bash /root/x.sh
的方式调用

分清是谁的任务
：
sudo crontab -e
改的是 root 的任务，
crontab -e
改的是当前用户的任务。需要 root 权限的命令要写进 root 的任务表

需求

检查根分区
/
的使用率，超过 80% 就输出告警

每天凌晨 2:30 自动执行一次，结果追加到
/var/log/disk_check.log

同时能快速看出哪些进程在吃 CPU

第 1 步：写脚本并手动跑通

vim disk_check.sh

#!/bin/bash
THRESHOLD=80
usage=$(df / | awk 'NR==2 {print $5}' | tr -d '%')
# 取出使用率数字，去掉 % 号
echo "根分区使用率：${usage}%"
if [ "$usage" -ge "$THRESHOLD" ]; then
    echo "[告警] 磁盘空间不足，请及时清理"
else
    echo "[正常] 磁盘空间充足"
fi

chmod +x disk_check.sh
./disk_check.sh

第 2 步：挂到 crontab 上

sudo crontab -e
# 加入一行
30 2 * * * /home/fht/disk_check.sh >> /var/log/disk_check.log 2>&1
sudo crontab -l
# 确认已写入

脚本里的三个关键写法

df /
的第 2 行才是数据行（第 1 行是表头），所以
awk 'NR==2 {print $5}'
取第 5 列使用率

tr -d '%'
把百分号删掉，得到纯数字，才能做数值比较

数值比较用
-ge
（大于等于），
不能用
>
：在
[ ]
里
>
是字符串比较，会得到错误结果

找 CPU 占用高的进程（了解）

ps aux --sort=-%cpu | head -5
# 按 CPU 降序，取前 5 行
top -bn1 | head -12
# 一次性输出 top 结果，适合写进脚本

要写成脚本并输出“PID + CPU 占用率 + 命令名”，可用
ps -eo pid,%cpu,comm --sort=-%cpu | head -6
，思路就是“按占用率排序 → 截取前几行”，这也是期末应用题的做法。

9.11 综合实训：一台新服务器的上线流程
重点

把本章所有内容串起来，就是运维岗位最典型的一天：
拿到一台裸机，把它变成一台“能被远程管理、能给同事共享文件、能自己报警”的服务器。

任务书

新上架一台 Ubuntu 服务器，目标是“从 Windows 能安全远程管理，并正常传文件”。按顺序完成：

| 步骤 | 任务 | 关键命令 / 要点 |
| 1 | 配置静态 IP | netplan 写 192.168.106.128/24 + 网关 + DNS， netplan apply |
| 2 | 安装 SSH 并开机自启 | apt install openssh-server ； systemctl enable ssh |
| 3 | 配置密钥免密登录 | ssh-keygen → 公钥追加进 authorized_keys （Linux 用 ssh-copy-id ，Windows 用打印+管道）；权限 700/600 |
| 4 | SSH 安全加固 | 禁 root、禁密码（端口保持 22，改端口只作理论）； sshd -t 后重启 |
| 5 | 开放防火墙 | 先 ufw allow 22/tcp ，再 ufw enable |
| 6 | Samba 共享 | /srv/samba/share ，组内可读写，Windows 能访问 |
| 7 | FTP 服务 | 禁匿名、限制家目录、被动端口放行 |
| 8 | 巡检与定时任务 | 巡检脚本 + crontab 每日执行 |

验收：用一条命令逐个确认

systemctl is-enabled ssh smbd vsftpd
# 三个都应是 enabled
ss -tlnp | grep -E ":22 |:445|:21 "
# 端口都在监听
ip addr show ens33 | grep inet
# 地址是静态的 192.168.106.128
sudo ufw status
# 规则与预期一致，状态 active

验收清单

Windows 用
ssh fht@192.168.106.128
能免密登录（端口保持 22）

sudo whoami
能输出
root
（普通用户有 sudo 权限）

密码登录已被拒绝（
PasswordAuthentication no
生效）

Windows 资源管理器能打开
\\192.168.106.128\share
并新建文件

FileZilla 用被动模式能上传、下载

./disk_check.sh
输出正常，
crontab -l
能看到任务行

大家最常踩的五个坑（提前避开）

| 现象 | 真正的原因 |
| netplan apply 后彻底断网 | YAML 用了 Tab，或网卡名写错、网关不在同网段。用 netplan try 或本地控制台还原 |
| 密钥明明传了，还是要密码 | .ssh 或 authorized_keys 权限过宽（必须 700 / 600），或公钥装到了别的用户名下 |
| （若真的改端口）改完 2222 连不上 | 只改了配置没 restart ，防火墙没放行 2222，或没关掉 ssh.socket |
| Samba 能看到目录但写不进去 | 目录系统权限不足、 read only 没改、或没加 Samba 账号 |
| FTP 登录成功但列不出目录 | 被动模式端口 40000-40100 没放行（客户端在 NAT 后面时必现） |

📌 运维好习惯（比命令更重要）：
改配置前先备份；改完先做语法检查（
netplan try
、
sshd -t
、
testparm -s
）；重启服务前留一条可用连接当退路；所有变更记进工作记录。这四条能救你无数次。

9.12 故障排查速查表
重点

9.12.1 网络不通，按由近及远查

ping -c 4 127.0.0.1
：不通 → 本机协议栈/网卡异常

ping -c 4 本机IP
：不通 → 地址没配好（
ip addr
看）

ping -c 4 网关
：不通 → 网线/虚拟网络模式/IP 与网段不匹配

ping -c 4 8.8.8.8
：不通 → 出口或外网问题，找网管

ping -c 4 域名
：不通但上一步通 →
DNS 问题
，查
/etc/resolv.conf

9.12.2 常见报错对照

| 报错 / 现象 | 可能原因 | 怎么处理 |
| No route to host | 网络根本不通 | 先 ping 对方，确认三层可达 |
| Connection refused | 端口没人监听（服务没起） | systemctl status 服务 ； ss -tlnp |
| Connection timed out | 被防火墙挡住 / 端口不通 | ufw status ；放行对应端口 |
| Permission denied (publickey) | 密钥没生效（权限、装错用户） | 查 700/600 权限与 authorized_keys 内容 |
| Host key verification failed | 服务器重装，指纹变了 | 删掉 known_hosts 里对应那行，重连 |
| netplan 报 cannot start any token | YAML 里有 Tab | 全部改空格，逐级缩进 2 格 |
| sudo: command not found （正常却报错） | PATH 被改坏 | 用绝对路径 /usr/bin/sudo 临时救急 |

📌 排错总原则：
先看日志（
journalctl -u 服务名 -n 20
），再看状态（
systemctl status
），最后才改配置。
不要盲改
——改得越多，越不知道是哪一步改坏的。

本章小结

必须会背会用的（重点）

| 知识点 | 核心命令 / 关键点 | 一句话记住 |
| 看网络现状 | ip addr / ip route | 先看有几个网卡、地址、网关 |
| 测连通 | ping -c 4 / nslookup | 由近及远：本机 → 网关 → 外网 → 域名 |
| 看端口 | ss -tlnp | 服务有没有起来，看端口在不在听 |
| 静态IP | /etc/netplan/*.yaml + netplan apply | YAML 只用空格缩进，改完必须 apply |
| 服务管理 | systemctl start/restart/enable/status | start 管现在，enable 管开机 |
| SSH 登录 | ssh 用户@IP / ssh -p 2222 | 默认 22 端口，加密远程管理 |
| 密钥登录 | ssh-keygen → ssh-copy-id | 公钥进服务器的 authorized_keys |
| 安全加固 | /etc/ssh/sshd_config | 改端口、禁 root、禁密码，改完 sshd -t |
| 传文件 | scp （ -r 、 -P ） | 冒号在哪边，哪边就是远程 |
| 共享盘 | /etc/samba/smb.conf | path 指定目录，三套权限要同时对 |
| FTP | /etc/vsftpd.conf | 21 控制，被动模式要放行高端口 |
| 防火墙 | ufw allow / status | 先放行 SSH，再 enable |
| 定时任务 | crontab -e/-l | 分 时 日 月 周 + 命令，命令写绝对路径 |

知道就行的（了解）

图形界面配静态 IP 的点击流程

VMware 桥接 / 仅主机模式的差别（能选对题即可）

旧式
/etc/network/interfaces
与 RHEL 的
/etc/sysconfig/network-scripts/

Samba 的
create mask
、
mount -t cifs
挂载

FTP 的主动模式细节、FileZilla 图形操作

巡检脚本的
awk
/
tr
写法细节

💡
一句话总结：
网络先“看清”，再“配对”；服务器先“连上”，再“加固”；文件先“传通”，再“共享”；最后用巡检和定时任务让它
自己看着自己
。

💡
一句话总结：
网络先“看清”，再“配对”；服务器先“连上”，再“加固”；文件先“传通”，再“共享”；最后用巡检和定时任务让它
自己看着自己
。

网络与运维真题对接

下面是本章相关的真题，题目与解析配对呈现，建议先自己写答案，再对照解析核对。

查看现状：
ip addr
，确认网卡名与当前地址。

编辑
/etc/netplan/
下实际的配置文件（以
ls
看到的文件名为准，本章机器是
50-cloud-init.yaml
），把该网卡写成静态地址：
network:
  version: 2
  ethernets:
    ens33:
      dhcp4: no
      addresses: [192.168.10.20/24]

network:
  version: 2
  ethernets:
    ens33:
      dhcp4: no
      addresses: [192.168.10.20/24]

生效：
sudo netplan apply
。

复核：
ip addr show ens33
，看到新地址才算成功。

sudo apt install openssh-server
sudo systemctl enable ssh
sudo systemctl status ssh

scp report.txt 192.168.1.10:/home/user/
scp 192.168.1.10:/home/user/data.txt .
scp -P 2222 report.txt 192.168.1.10:/home/user/

sudo apt install samba
sudo systemctl enable smbd
sudo systemctl status smbd

sudo apt install vsftpd
sudo systemctl enable vsftpd
sudo systemctl status vsftpd

30 2 * * * /root/backup.sh >> /var/log/backup.log 2>&1
0 1 * * * /root/clean_tmp.sh >> /var/log/clean.log 2>&1

#!/bin/bash
for svc in ssh cron
do
    if [ "$(systemctl is-active $svc)" = "active" ]; then
        echo "$svc: 运行中"
    else
        echo "$svc: 已停止"
    fi
done

#!/bin/bash
echo "PID    CPU%   COMMAND"
ps -eo pid,%cpu,comm --sort=-%cpu | head -6

课后练习（基础题）

下面 9 道题都是“照着本章做一遍就能写出答案”的基础题，建议先独立完成，再展开答案核对。

写出一条命令，只查看网卡
ens33
的 IP 地址信息。

已知地址为
192.168.106.128/24
，写出它的网络地址、广播地址和可用主机范围。

ping -c 4 192.168.106.2
中的
-c 4
是什么含义？不加这个参数会怎样？

写出 netplan 配置中“地址”“网关”“DNS”三部分对应的关键行（地址用 192.168.106.200/24，网关 192.168.106.2，DNS 223.5.5.5）。

netplan 配置文件修改后，用哪条命令使其生效？为什么配置文件里不能用 Tab 缩进？

按顺序写出配置 SSH 密钥免密登录的三条命令，并说明公钥最终被写到了服务器的哪个文件。

分别写出一条命令：把本地
a.txt
上传到服务器
/tmp
；把服务器上的
/var/log/syslog
下载到本地当前目录（服务器 SSH 端口已改为 2222）。

写出 crontab 中的一行配置：每天凌晨 3:10 执行
/root/check.sh
，输出追加保存到
/var/log/check.log
。

判断题：防火墙应该先
ufw enable
，再放行 SSH 端口。（　）

ip addr show ens33

网络地址 192.168.106.0；广播地址 192.168.106.255；可用主机 192.168.106.1～192.168.106.254（共 254 个）

-c 4
表示
只发送 4 个 ICMP 报文后自动结束
。不加的话 ping 会一直发下去，需要按
Ctrl+C
手动停止

addresses: - 192.168.106.200/24
；
routes: - to: default / via: 192.168.106.2
；
nameservers: addresses: [223.5.5.5]

sudo netplan apply
。YAML 规范不接受 Tab 作为缩进，出现 Tab 会报
found character that cannot start any token
，配置不生效

ssh-keygen -t rsa
→
ssh-copy-id 用户@IP
→
ssh 用户@IP
验证免密；公钥写入服务器的
~/.ssh/authorized_keys

上传：
scp -P 2222 a.txt 用户@IP:/tmp/
；下载：
scp -P 2222 用户@IP:/var/log/syslog .

10 3 * * * /root/check.sh >> /var/log/check.log 2>&1

✘ 错误。
必须先放行 SSH 端口再启用防火墙
，否则远程连接会立刻断开，只能到本地控制台补救

第九章 Linux网络基础与服务器运维基础 · 讲义

Ubuntu 24.04.5 LTS 实训环境 · 配套案例均可按图复现
