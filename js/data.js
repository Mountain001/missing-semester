/* ========================================
   Missing Semester - 课程数据
   ======================================== */

const lectureData = {
  '2019': [
    {
      id: 'course-overview',
      title: '课程概览',
      presenter: 'Anish',
      date: '2019-01-15',
      video: 'qw2c6ffSVOM',
      icon: '🎓',
      description: '了解课程背景和结构',
      content: `# 动机

本课程关于 [黑客](https://en.wikipedia.org/wiki/Hacker_culture) 工具，而非 [黑客](https://en.wikipedia.org/wiki/Security_hacker) 工具。

MIT 的课程没有深入涵盖这些内容。熟练使用工具能为你节省大量时间。

我们想教你新工具、如何充分利用你的工具、如何定制以及如何扩展你的工具。

# 课程结构

我们有 6 讲涵盖各种主题。课堂笔记在线提供，但课堂上会有很多内容（如演示）可能不在笔记中。我们会录制讲座。

每节课分为两段 50 分钟，中间休息 10 分钟。课程主要是现场演示，然后进行动手练习。`
    },
    {
      id: 'shell',
      title: 'Shell 与脚本',
      presenter: 'Jon',
      date: '2019-01-15',
      video: 'dbDRfmH5uSI',
      icon: '💻',
      description: 'Shell 编程、变量、管道、作业控制',
      content: `Shell 是计算机的高效文本界面。

## Shell 基础

Shell 提示符：打开终端时看到的提示符。可运行程序和命令：
- \`cd\` 切换目录
- \`ls\` 列出文件
- \`mv\` / \`cp\` 移动/复制文件

Shell 提供交互式编程语言（"脚本"）。常见 shell：\`sh\`、\`bash\`、\`fish\`、\`zsh\`。

## 变量与循环

\`\`\`bash
for i in $(seq 1 5); do echo hello; done

foo=bar
echo $foo
\`\`\`

特殊变量：\`$1\`-\`$9\`（参数）、\`$0\`（脚本名）、\`$#\`（参数个数）、\`$$\`（PID）。

## 管道与组合

Shell 的强大之处在于组合性。\`|\`（管道）是关键字符。

\`\`\`bash
ls | grep foo       # 列出包含 foo 的文件
ps | grep foo       # 查找包含 foo 的进程
ls | xargs file     # 对每个文件执行 file 命令
\`\`\`

## 作业控制

- \`&\` 后缀在后台运行程序
- \`jobs\` 查看后台作业
- \`fg %JOB\` 调到前台
- \`Ctrl+Z\` + \`bg\` 后台运行当前程序
- \`ps\` 列出进程，\`kill\` 发送信号
- \`SIGKILL\`（-9）强制终止，\`SIGTERM\`（-15）优雅退出`
    },
    {
      id: 'virtual-machines',
      title: '虚拟机和容器',
      presenter: 'Anish, Jon',
      date: '2019-01-15',
      video: 'LJ9ki5zq6Ik',
      icon: '🖥️',
      description: '虚拟机、Docker 容器基础',
      content: `# 虚拟机

虚拟机是模拟的计算机。你可以配置带有某种操作系统和配置的客户虚拟机，在隔离环境中使用。

**用途：**
- 隔离运行不同操作系统
- 开发和测试环境
- 服务器部署

# 容器

容器比虚拟机更轻量。它们共享主机操作系统内核，但提供进程级别的隔离。

- Docker 是最流行的容器平台
- 容器镜像定义了运行环境
- Dockerfile 描述如何构建镜像`
    },
    {
      id: 'editors',
      title: '编辑器（Vim）',
      presenter: 'Anish',
      date: '2019-01-22',
      video: '1vLcusYSrI4',
      icon: '✏️',
      description: '深入学习 Vim 编辑器的使用',
      content: `# 编辑器的重要性

作为程序员，我们大部分时间都在编辑纯文本文件。投入时间学习适合你的编辑器是非常值得的。

## Vim 基础

Vim 的核心是**模式编辑**：
- **普通模式**：导航和操作文本
- **插入模式**：输入文本（按 \`i\` 进入）
- **可视模式**：选择文本（按 \`v\` 进入）
- **命令模式**：执行命令（按 \`:\` 进入）

**基本导航：** \`h\` \`j\` \`k\` \`l\`（左 下 上 右）
\`w\` 下一个词，\`b\` 上一个词，\`0\` 行首，\`$\` 行尾

**编辑命令：**
- \`x\` 删除字符，\`dd\` 删除行，\`yy\` 复制行
- \`p\` 粘贴，\`u\` 撤销，\`Ctrl+r\` 重做
- \`/pattern\` 搜索，\`n\` 下一个匹配

**宏：**
- \`qa\` 开始录制宏 a，\`q\` 停止
- \`@a\` 回放宏 a`
    },
    {
      id: 'command-line',
      title: '命令行环境',
      presenter: 'Jose',
      date: '2019-01-17',
      video: 'i0rf1gpKL1E',
      icon: '⚙️',
      description: '别名、函数、终端多路复用',
      content: `## 别名与函数

大多数 shell 支持**别名**，为常用命令设置快捷方式：

\`\`\`bash
alias ll="ls -lh"
alias gs="git status"
alias gc="git commit"
alias mv="mv -i"
\`\`\`

别名不能接受参数。对于更复杂的行为，使用 shell 函数：

\`\`\`bash
mcd() { mkdir -p "$1" && cd "$1"; }
\`\`\`

## 终端多路复用（tmux）

\`tmux\` 让你在单个终端中管理多个会话：
- 会话（sessions）：独立工作区
- 窗口（windows）：类似标签页
- 面板（panes）：屏幕分割

**快捷键：** 所有快捷键前缀为 \`Ctrl+b\`
- \`Ctrl+b c\` 创建窗口，\`Ctrl+b n/p\` 切换
- \`Ctrl+b "\` 水平分割，\`Ctrl+b %\` 垂直分割
- \`Ctrl+b d\` 分离会话，\`tmux a\` 重新连接`
    },
    {
      id: 'data-wrangling',
      title: '数据整理',
      presenter: 'Jon',
      date: '2019-01-17',
      video: 'VW2jn9Okjhw',
      icon: '📊',
      description: '使用命令行工具处理文本数据',
      content: `数据整理是将数据从一种格式转换为另一种格式的过程。

## 基础工具

**grep**：搜索文本
\`\`\`bash
grep "pattern" file.txt
grep -v "exclude" file.txt    # 排除匹配
grep -i "case" file.txt       # 忽略大小写
grep -r "pattern" .           # 递归搜索
\`\`\`

**sed**：流编辑器
\`\`\`bash
sed 's/old/new/g' file.txt    # 替换所有匹配
sed -i 's/old/new/g' file.txt # 原地编辑
sed '3,5p' file.txt           # 打印 3-5 行
\`\`\`

**awk**：文本处理语言
\`\`\`bash
awk '{print $1}' file.txt     # 打印第一列
awk '{sum += $1} END {print sum}'
\`\`\`

**sort | uniq**：排序和去重
\`\`\`bash
sort file.txt | uniq -c       # 统计出现次数
sort file.txt | uniq -d       # 只显示重复行
\`\`\`

**正则表达式**：\`.\` 任意字符，\`*\` 零次或多次，\`+\` 一次或多次，\`[abc]\` 字符集，\`(pattern)\` 分组`
    },
    {
      id: 'version-control',
      title: '版本控制（Git）',
      presenter: 'Jon',
      date: '2019-01-22',
      video: '3fig2Vz8QXs',
      icon: '🔀',
      description: 'Git 的数据模型和基本用法',
      content: `版本控制系统（VCS）用于跟踪源代码的变更。

## Git 的数据模型

Git 的核心是**快照**系统：
- 每次提交都是整个仓库的快照
- 文件以 blob 形式存储
- 目录以 tree 形式存储
- 提交是带有父指针和元数据的快照

## 基本操作

\`\`\`bash
git init                    # 初始化仓库
git add file.txt            # 暂存文件
git commit -m "message"     # 提交
git log                     # 查看历史
git diff                    # 查看变更
git status                  # 查看状态
\`\`\`

## 分支与合并

\`\`\`bash
git branch feature          # 创建分支
git checkout feature        # 切换分支
git merge feature           # 合并分支
git rebase main            # 变基
\`\`\`

## 远程操作

\`\`\`bash
git clone url               # 克隆仓库
git push origin main        # 推送
git pull origin main        # 拉取
git remote -v               # 查看远程
\`\`\``
    },
    {
      id: 'dotfiles',
      title: 'Dotfiles',
      presenter: 'Anish',
      date: '2019-01-24',
      video: 'YSZBWWJw3mI',
      icon: '🔧',
      description: '使用 dotfiles 配置和定制开发环境',
      content: `许多程序使用纯文本文件配置，称为"dotfiles"（文件名以 \`.\` 开头）。

## 常见 dotfiles
- \`~/.bashrc\`、\`~/.bash_profile\` — bash 配置
- \`~/.gitconfig\` — Git 配置
- \`~/.vimrc\` — Vim 配置
- \`~/.ssh/config\` — SSH 配置
- \`~/.tmux.conf\` — tmux 配置

## 组织 dotfiles

最佳实践：
- 将 dotfiles 放在单独的文件夹中
- 使用版本控制
- 通过符号链接部署
- 编写安装脚本

\`\`\`bash
# 示例安装脚本
ln -s ~/dotfiles/.bashrc ~/.bashrc
ln -s ~/dotfiles/.gitconfig ~/.gitconfig
ln -s ~/dotfiles/.vimrc ~/.vimrc
\`\`\``
    },
    {
      id: 'automation',
      title: '自动化',
      presenter: 'Jose',
      date: '2019-01-24',
      video: 'BaLlAaHz-1k',
      icon: '🤖',
      special: true,
      description: 'cron 任务调度和自动化脚本',
      content: `有时你希望脚本定期运行。大多数 UNIX 系统带有 cron 守护进程，可以按计划运行任务。

## Cron

\`\`\`bash
# crontab 格式：分钟 小时 日 月 星期 命令
# 每天凌晨 2 点运行备份
0 2 * * * /home/user/backup.sh

# 每 5 分钟运行一次
*/5 * * * * /home/user/check.sh

# 每周一早上 9 点
0 9 * * 1 /home/user/weekly.sh
\`\`\`

使用 \`crontab -e\` 编辑定时任务，\`crontab -l\` 列出任务。`
    },
    {
      id: 'backups',
      title: '备份',
      presenter: 'Jose',
      date: '2019-01-24',
      video: 'lrpqYF8tcYQ',
      icon: '💾',
      special: true,
      description: '备份策略和最佳实践',
      content: `有两种人：做备份的和还没做备份的。

## 备份策略
- **3-2-1 规则**：3 份副本、2 种介质、1 份异地
- 自动化备份：使用 cron + rsync
- 版本化备份：使用 Git 或 Borg

\`\`\`bash
# 使用 rsync 备份
rsync -avz --delete /source/ /backup/

# 使用 tar 打包备份
tar -czf backup-$(date +%Y%m%d).tar.gz /path/to/data
\`\`\``
    },
    {
      id: 'machine-introspection',
      title: '机器自省',
      presenter: 'Jon',
      date: '2019-01-24',
      video: 'eNYT2Oq3PF8',
      icon: '🔍',
      special: true,
      description: '系统监控和诊断工具',
      content: `计算机有时会出故障，你需要知道原因。

## 系统监控工具

\`\`\`bash
top / htop        # 进程监控
ps aux            # 列出所有进程
df -h             # 磁盘使用情况
du -sh *          # 目录大小
free -h           # 内存使用
lsof              # 列出打开的文件
dmesg             # 内核消息
journalctl        # 系统日志
\`\`\`

**strace**：跟踪系统调用
\`\`\`bash
strace ls                   # 跟踪 ls 的系统调用
strace -e open ls          # 只跟踪 open 调用
strace -p PID              # 跟踪正在运行的进程
\`\`\``
    },
    {
      id: 'package-management',
      title: '包管理与依赖管理',
      presenter: 'Anish',
      date: '2019-01-29',
      video: 'tgvt473T8xA',
      icon: '📦',
      description: '软件包管理和依赖管理工具',
      content: `软件通常构建在其他软件之上，因此需要依赖管理。

## 系统包管理器

- **Debian/Ubuntu**：\`apt\`、\`dpkg\`
- **macOS**：\`brew\`（Homebrew）
- **Fedora**：\`dnf\`
- **Arch**：\`pacman\`

\`\`\`bash
# apt 示例
apt update
apt install python3
apt remove vim
apt upgrade
\`\`\`

## 语言级包管理器

- Python：\`pip\`、\`conda\`
- Node.js：\`npm\`、\`yarn\`
- Rust：\`cargo\`
- Ruby：\`gem\`、\`bundler\``
    },
    {
      id: 'program-introspection',
      title: '程序自省',
      presenter: 'Anish',
      date: '2019-01-29',
      video: '74MhV-7hYzg',
      icon: '🔬',
      description: '调试器和程序分析工具',
      content: `# 调试

当 printf 调试不够用时，使用调试器。

## GDB（GNU Debugger）

\`\`\`bash
gdb ./program          # 启动调试
(gdb) break main       # 设置断点
(gdb) run              # 运行
(gdb) next             # 下一步
(gdb) step             # 步入
(gdb) print var        # 打印变量
(gdb) backtrace        # 查看调用栈
(gdb) continue         # 继续运行
\`\`\`

## 静态分析

- Python：\`pyflakes\`、\`mypy\`、\`pylint\`
- JavaScript：\`eslint\`
- C：\`clang-tidy\`
- Rust：\`clippy\``
    },
    {
      id: 'os-customization',
      title: '操作系统定制',
      presenter: 'Anish',
      date: '2019-01-29',
      video: 'epSRVqQzeDo',
      icon: '🎨',
      special: true,
      description: '自定义操作系统设置和体验',
      content: `除了设置菜单中的选项，还有很多可以定制操作系统的地方。

## 窗口管理器
- i3、Awesome、bspwm（平铺式）
- GNOME、KDE（传统桌面）

## 系统主题
- GTK 主题
- 图标主题
- 字体配置

## 快捷键
自定义键盘快捷键可以极大提升效率。`
    },
    {
      id: 'remote-machines',
      title: '远程机器（SSH）',
      presenter: 'Jose',
      date: '2019-01-29',
      video: 'X5c2Y8BCowM',
      icon: '🌐',
      description: 'SSH 连接、配置和文件传输',
      content: `程序员越来越多地使用远程服务器。

## SSH 基础

\`\`\`bash
ssh user@hostname           # 基本连接
ssh -p 2222 user@host       # 指定端口
ssh user@host command       # 远程执行命令
\`\`\`

## 密钥认证

\`\`\`bash
ssh-keygen -t ed25519 -a 100   # 生成密钥
ssh-copy-id user@host          # 复制公钥到服务器
\`\`\`

## SSH 配置（~/.ssh/config）

\`\`\`
Host myserver
    HostName 192.168.1.100
    User alice
    Port 2222
    IdentityFile ~/.ssh/id_ed25519
\`\`\`

## 文件传输

\`\`\`bash
scp file.txt user@host:/path/     # 复制文件
rsync -avz source/ user@host:dest/ # 同步目录
\`\`\``
    },
    {
      id: 'web',
      title: 'Web 与浏览器',
      presenter: 'Jose',
      date: '2019-01-31',
      video: 'XpZO3S8odec',
      icon: '🌍',
      special: true,
      description: '浏览器效率工具和快捷键',
      content: `除了终端，Web 浏览器是另一个你花费大量时间的工具。

## 浏览器快捷键

- \`Ctrl+T\` 新建标签页
- \`Ctrl+W\` 关闭标签页
- \`Ctrl+Tab\` 切换标签页
- \`Ctrl+L\` 聚焦地址栏
- \`Ctrl+Shift+T\` 恢复关闭的标签页

## 开发者工具

- 元素检查（Elements）
- 控制台（Console）
- 网络面板（Network）
- 性能面板（Performance）`
    },
    {
      id: 'security',
      title: '安全与隐私',
      presenter: 'Jon',
      date: '2019-01-31',
      video: 'OBx_c-i-M8s',
      icon: '🔒',
      special: true,
      description: '安全基础和隐私保护实践',
      content: `世界很可怕，大家都在惦记你——好吧，也许不是，但这不意味着你应该放松警惕。

## 密码安全
- 使用密码管理器（如 KeePass、1Password、Bitwarden）
- 为每个账户使用不同密码
- 启用双因素认证（2FA）

## 加密基础
- 对称加密：\`openssl enc\`
- 公钥加密：SSH、GPG
- 哈希函数：SHA-256`

    }
  ],

  '2020': [
    {
      id: 'course-shell',
      title: '课程概览 + Shell 入门',
      presenter: 'Anish',
      date: '2020-01-13',
      video: 'Z56Jmr9Z34Q',
      icon: '🎓',
      description: '课程动机和 Shell 基础',
      content: `# 动机

计算机教育中缺失的一课。MIT 课程不深入涵盖这些内容，但熟练使用工具能极大提升效率。

# Shell 基础

Shell 是计算机的文本接口：

\`\`\`bash
echo "Hello World"
cd /path/to/dir
ls -la
pwd          # 当前目录
which python # 查找程序位置
\`\`\`

**PATH**：Shell 在 \`$PATH\` 中列出的目录中查找程序。`
    },
    {
      id: 'shell-tools',
      title: 'Shell 工具与脚本',
      presenter: 'Jon',
      date: '2020-01-14',
      video: 'kgII-YWo3Zw',
      icon: '💻',
      description: 'Shell 脚本编写和命令行工具',
      content: `## Shell 脚本

\`\`\`bash
#!/usr/bin/env bash

# 变量
name="World"
echo "Hello $name"

# 条件
if [[ $# -eq 0 ]]; then
    echo "No arguments"
    exit 1
fi

# 函数
mcd() { mkdir -p "$1" && cd "$1"; }

# 循环
for f in *.py; do
    echo "Processing $f"
done
\`\`\`

## 常用工具
- \`find\`：查找文件
- \`grep\`：搜索文本
- \`xargs\`：将输入转换为参数
- \`tree\`：显示目录树
- \`fzf\`：模糊搜索

\`\`\`bash
find . -name "*.py" -type f
grep -r "TODO" --include="*.py" .
find . -name "*.log" | xargs rm
\`\`\``
    },
    {
      id: 'editors',
      title: '编辑器（Vim）',
      presenter: 'Anish',
      date: '2020-01-15',
      video: 'a6Q8Na575qc',
      icon: '✏️',
      description: 'Vim 编辑器深入学习',
      content: `写英文单词和写代码是非常不同的活动。编程时你花更多时间切换文件、阅读、导航和编辑。

## Vim 哲学

Vim 的核心是**模式编辑**。每个键在不同模式下有不同功能。

### 普通模式
- \`h j k l\` — 左 下 上 右
- \`w b\` — 下/上一个词
- \`0 $\` — 行首/行尾
- \`^ g_\` — 第一个/最后一个非空白字符
- \`gg G\` — 文件首/尾

### 编辑
- \`i o a\` — 进入插入模式
- \`d y c p\` — 删除/复制/修改/粘贴
- \`u Ctrl+r\` — 撤销/重做
- \`x r .\` — 删除/替换/重复上次操作

### 可视模式
- \`v\` — 字符选择
- \`V\` — 行选择
- \`Ctrl+v\` — 块选择

### 命令模式（:）
- \`:w\` 保存，\`:q\` 退出
- \`:e file\` 打开文件
- \`:sp\` / \`:vsp\` 水平/垂直分割
- \`:!command\` 运行外部命令`
    },
    {
      id: 'data-wrangling',
      title: '数据整理',
      presenter: 'Anish',
      date: '2020-01-16',
      video: 'sz_dsktIjt4',
      icon: '📊',
      special: true,
      description: '使用命令行进行数据转换和处理',
      content: `你是否曾经有一堆文本想要处理？这就是数据整理的全部内容！

## 正则表达式

- \`.\` 任意字符
- \`*\` 前一个字符零次或多次
- \`+\` 一次或多次
- \`?\` 零次或一次
- \`[abc]\` 字符集
- \`(x|y)\` 分组或
- \`^$\` 行首/行尾

## 工具链示例

\`\`\`bash
cat server.log |
    grep "ERROR" |
    sed 's/\[.*\] //' |
    sort |
    uniq -c |
    sort -rn |
    head -10
\`\`\`

## 有用的工具

- **jq**：JSON 处理
- **pandoc**：文档格式转换
- **ffmpeg**：音视频处理`
    },
    {
      id: 'command-line',
      title: '命令行环境',
      presenter: 'Jon',
      date: '2020-01-21',
      video: 'e8BO_dYxk5c',
      icon: '⚙️',
      description: '作业控制、终端多路复用和 SSH',
      content: `## 作业控制

\`\`\`bash
sleep 100 &              # 后台运行
Ctrl+Z                   # 暂停当前程序
bg                       # 在后台继续
fg                       # 调到前台
jobs                     # 列出作业
kill -TERM %1            # 终止作业
\`\`\`

## 信号

\`SIGINT\`（\`Ctrl+C\`）中断，\`SIGTERM\` 请求终止，\`SIGKILL\` 强制终止，\`SIGSTOP\` 暂停（\`Ctrl+Z\`），\`SIGHUP\` 挂起。

## tmux（终端多路复用）

- 会话管理：分离后可以重新连接
- 窗口分割：水平/垂直分屏
- 持久化：在远程服务器上保持会话

## SSH

\`\`\`bash
ssh user@host
ssh-keygen -t ed25519
ssh-copy-id user@host
\`\`\`

## Dotfiles

\`\`\`bash
alias ll="ls -lh"
alias gs="git status"
export PATH="$PATH:~/bin"
\`\`\``
    },
    {
      id: 'version-control',
      title: '版本控制（Git）',
      presenter: 'Jon',
      date: '2020-01-22',
      video: '2sjqTHE0zok',
      icon: '🔀',
      description: 'Git 数据模型和协作工作流',
      content: `版本控制系统（VCS）是用于跟踪源代码变更的工具。

## Git 数据模型

- **blob**：文件内容
- **tree**：目录结构
- **commit**：快照 + 元数据

\`\`\`bash
# 基本操作
git init
git add -A
git commit -m "message"
git log --oneline --graph

# 分支
git branch -a
git checkout -b feature
git merge feature
git rebase main

# 远程
git remote add origin url
git push -u origin main
git pull --rebase
\`\`\`

## 实用技巧

\`\`\`bash
git stash           # 暂存更改
git stash pop       # 恢复
git blame file      # 查看每行谁改的
git bisect          # 二分查找 bug
git reset HEAD~1    # 撤销最后一次提交
\`\`\``
    },
    {
      id: 'debugging-profiling',
      title: '调试与性能分析',
      presenter: 'Jon',
      date: '2020-01-23',
      video: 'l812pUnKxME',
      icon: '🔍',
      description: '日志、调试器、静态分析和性能分析',
      content: `编程的一条黄金法则是代码不会按你期望的方式运行，而是按你告诉它的方式运行。

## printf 调试与日志

\`\`\`python
import logging
logging.basicConfig(level=logging.DEBUG)
logging.info("Starting process")
logging.debug(f"Value: {x}")
logging.error("Something went wrong")
\`\`\`

## 调试器（pdb）

\`\`\`python
import pdb

def buggy_func(x):
    pdb.set_trace()  # 在此设置断点
    result = x / 0
    return result
\`\`\`

## 性能分析

\`\`\`bash
python -m cProfile script.py   # Python 性能分析
time command                    # 测量执行时间
perf record ./program           # Linux 性能分析
\`\`\``
    },
    {
      id: 'metaprogramming',
      title: '元编程',
      presenter: 'Anish',
      date: '2020-01-27',
      video: '_Ms1Z4xfqv4',
      icon: '🏗️',
      description: '构建系统、依赖管理、测试和 CI',
      content: `"元编程"涵盖了构建系统、依赖管理、测试和 CI。

## 构建系统

- **Make**：通用构建工具
- **Webpack** / **Vite**：前端构建
- **Cargo**：Rust 构建工具

\`\`\`makefile
# Makefile 示例
build:
    gcc -o program main.c

test: build
    ./program --test

clean:
    rm -f program *.o
\`\`\`

## 测试类型
- 单元测试（Unit Tests）
- 集成测试（Integration Tests）
- 端到端测试（E2E Tests）
- 回归测试（Regression Tests）

## CI/CD

GitHub Actions、GitLab CI、Jenkins 等工具自动化构建和测试流程。`
    },
    {
      id: 'security',
      title: '安全与密码学',
      presenter: 'Jon',
      date: '2020-01-28',
      video: 'tjwobAmnKTo',
      icon: '🔒',
      special: true,
      description: '哈希函数、密钥派生和加密',
      content: `## 密码学基础

### 哈希函数
- \`SHA-256\`、\`SHA-3\` 等
- 确定性：相同输入 → 相同输出
- 不可逆：无法从哈希恢复原始数据
- Git 使用 SHA-1 标识提交

### 密钥派生函数（KDF）
- 用于从密码生成加密密钥
- 慢速哈希（如 bcrypt、scrypt、Argon2）防止暴力破解
- 加盐（salt）防止彩虹表攻击

### 对称加密
- AES、ChaCha20
- 用同一个密钥加密和解密

### 非对称加密
- RSA、Ed25519
- 公钥加密、私钥解密
- SSH 和 GPG 使用非对称加密`
    },
    {
      id: 'potpourri',
      title: '杂项',
      presenter: 'Jon',
      date: '2020-01-29',
      video: 'JZDt-PRq0uo',
      icon: '📋',
      special: true,
      description: '键盘映射、守护进程、备份、API 等',
      content: `## 键盘映射
- 使用 \`xmodmap\`（Linux）或 \`Karabiner\`（macOS）
- 将 Caps Lock 映射为 Ctrl 或 Escape

## 守护进程（Daemons）
- 后台运行的系统服务
- \`systemd\`：现代 Linux 服务管理器
- \`launchd\`：macOS 服务管理器

## 备份
- 3-2-1 策略
- \`rsync\`、\`borg\`、\`restic\` 等工具

## API 工具
- \`curl\`：HTTP 请求
- \`jq\`：JSON 处理
- \`httpie\`：友好的 HTTP 客户端

## 快捷键
学习常用应用的键盘快捷键可以显著提高效率。`
    },
    {
      id: 'qa',
      title: '问答',
      presenter: 'Anish, Jon, Jose',
      date: '2020-01-30',
      video: 'Wz50FvGG6xU',
      icon: '💬',
      special: true,
      description: '回答学生关于工具和开发实践的问题',
      content: `在最后一堂课中，我们回答了学生提交的问题：

## 讨论主题

- 操作系统选择和配置
- Shell 脚本最佳实践
- 工具推荐（编辑器、终端等）
- 学习资源和下一步
- 开发工作流优化`
    }
  ],

  '2026': [
    {
      id: 'course-shell',
      title: '课程概览 + Shell 入门',
      presenter: 'Anish',
      date: '2026-01-12',
      video: 'MSgoeuMqUmU',
      icon: '🎓',
      description: '课程介绍和 Shell 基础知识',
      content: `# 我们是谁？

Anish Athalye、Jon Gjengset、Jose Javier Gonzalez Ortiz。MIT CSAIL 的研究生。

# 课程动机

计算机科学教育中缺失的一课。MIT 不教这些内容，但你会在整个职业生涯中使用这些工具。

# Shell 基础

\`\`\`bash
echo "Hello World"
cd /tmp && ls -la
pwd
which python3
\`\`\`

Shell 是一个编程环境。它不仅仅是启动程序的启动器，还提供了变量、条件和循环等编程语言特性。

\`\`\`bash
# 变量
name="World"
echo "Hello, $name"

# 条件
if [[ -f file.txt ]]; then
    echo "File exists"
fi

# 循环
for f in *.txt; do
    echo $f
done
\`\`\``
    },
    {
      id: 'command-line-environment',
      title: '命令行环境',
      presenter: 'Jon',
      date: '2026-01-13',
      video: 'ccBGsPedE9Q',
      icon: '⚙️',
      description: 'CLI 程序、参数、流、环境变量、远程机器',
      content: `大多数 shell 不仅仅是启动其他程序的启动器，它们提供了完整的编程语言。

## 命令行界面

### 参数（Arguments）
Shell 程序接收一系列字符串作为参数。\`$1\`-\`$9\` 访问各个参数，\`$@\` 所有参数，\`$#\` 参数个数。

### Globbing（通配）
\`\`\`bash
rm *.py           # 删除所有 .py 文件
mv *{.py,.sh} dir  # 移动所有 .py 和 .sh 文件
touch file{a,b,c}.txt  # 创建 file{a,b,c}.txt
\`\`\`

### 流（Streams）
- stdin（标准输入）、stdout（标准输出）、stderr（标准错误）
- 管道 \`|\` 连接程序

\`\`\`bash
echo "hello" > file.txt       # 重定向 stdout
ls nonexistent 2> error.log   # 重定向 stderr
grep pattern < input.txt      # 重定向 stdin
cmd &> all.log                # stdout + stderr
\`\`\`

### 环境变量
\`\`\`bash
export PATH="$PATH:~/bin"
export DEBUG=1
TZ=Asia/Tokyo date    # 仅为该命令设置
\`\`\`

### 返回码
- 0 = 成功，非 0 = 失败
- \`&&\` 和 \`||\` 基于返回码做短路求值

### 信号
\`Ctrl+C\` (\`SIGINT\`)、\`Ctrl+\\\` (\`SIGQUIT\`)、\`Ctrl+Z\` (\`SIGTSTP\`)

## SSH

\`\`\`bash
ssh user@hostname
ssh-keygen -t ed25519 -a 100
ssh-copy-id user@host
\`\`\`

## 终端多路复用（tmux）

- **会话**（Sessions）：独立工作区
- **窗口**（Windows）：类似标签页
- **面板**（Panes）：分割屏幕

## Shell 定制

\`\`\`bash
alias ll="ls -lh"
alias gs="git status"
export PATH="$PATH:~/bin"
\`\`\`

## AI 工具
- \`llm\` 命令生成和管道处理
- Claude Code 等 AI Shell`
    },
    {
      id: 'development-environment',
      title: '开发环境与工具',
      presenter: 'Anish',
      date: '2026-01-14',
      video: 'QnM1nVzrkx8',
      icon: '🛠️',
      description: 'IDE、Vim、语言服务器和 AI 开发工具',
      content: `开发环境是用于开发软件的工具集。

## VS Code
- 最流行的编辑器之一
- 扩展（Extensions）提供语言支持
- 集成的终端和调试器
- 内置 Git 支持

## Vim
- 模式编辑：普通、插入、可视、命令
- 可高度定制（\`~/.vimrc\`）
- 插件生态系统
- 适用于远程编辑（终端内运行）

## 语言服务器（LSP）
LSP 为编辑器提供：
- 自动补全
- 跳转到定义
- 悬停查看类型
- 代码诊断（错误和警告）

## AI 开发工具
- GitHub Copilot 内联建议
- Claude Code 等 AI 编码代理
- 代码审查和测试生成`
    },
    {
      id: 'debugging-profiling',
      title: '调试与性能分析',
      presenter: 'Jon',
      date: '2026-01-15',
      video: '8VYT9TcUmKs',
      icon: '🔍',
      description: '日志、调试器、静态分析和性能分析',
      content: `编程的黄金法则：代码不会按你期望的方式运行，而是按你告诉它的方式运行。

## 调试

### printf 调试与日志

\`\`\`python
import logging
logging.basicConfig(level=logging.INFO)
logging.info("Processing started")
logging.debug(f"x = {x}")
logging.warning("Low disk space")
\`\`\`

### Python pdb

\`\`\`python
import pdb

def process(data):
    pdb.set_trace()
    result = data / 0
    return result
\`\`\`

pdb 命令：\`n\` 下一步，\`s\` 步入，\`c\` 继续，\`p\` 打印，\`l\` 查看上下文，\`q\` 退出。

### 静态分析

\`\`\`bash
mypy script.py        # 类型检查
ruff check .          # Python 代码质量
eslint app.js         # JavaScript 检查
\`\`\`

## 性能分析

\`\`\`bash
time python script.py           # 测量时间
python -m cProfile script.py    # Python 性能分析
perf stat ./program             # Linux 性能统计
\`\`\``
    },
    {
      id: 'version-control',
      title: '版本控制与 Git',
      presenter: 'Jon',
      date: '2026-01-16',
      video: '9K8lB61dl3Y',
      icon: '🔀',
      description: 'Git 数据模型和版本控制工作流',
      content: `## Git 数据模型

Git 的核心是内容寻址的文件系统。

- **blob**：文件内容的二进制表示
- **tree**：目录条目（文件名 → blob/tree 映射）
- **commit**：tree 的快照 + 父指针 + 元数据

### 基本操作

\`\`\`bash
git init
git add file.txt
git commit -m "Add file"
git log --oneline --graph
git diff
git status
\`\`\`

### 分支

\`\`\`bash
git branch feature-x
git checkout feature-x
git switch feature-x          # 新式语法
git merge feature-x
git branch -d feature-x
\`\`\`

### 远程协作

\`\`\`bash
git clone url
git push origin main
git pull origin main
git fetch origin
git remote -v
\`\`\`

### 高级

\`\`\`bash
git stash         # 暂存
git bisect        # 二分查找
git blame file    # 责任追溯
git rebase -i     # 交互式变基
git reflog        # 引用日志
\`\`\``
    },
    {
      id: 'shipping-code',
      title: '打包与发布代码',
      presenter: 'Jose',
      date: '2026-01-20',
      video: 'KBMiB-8P4Ns',
      icon: '📦',
      description: '项目打包、环境管理、版本化和部署',
      content: `让代码按预期工作很难；让代码在不同机器上运行更难。

## 打包
- Python：\`setuptools\`、\`pip\`、\`conda\`
- Node.js：\`npm\`、\`yarn\`、\`publish\`
- Rust：\`cargo publish\`
- Docker：容器化打包

## 环境管理
- \`virtualenv\` / \`venv\`（Python）
- \`conda env\`（数据科学）
- \`Docker\`（完整环境）
- \`nix\`（声明式环境）

## 版本号
- 语义化版本（SemVer）：\`主版本.次版本.补丁\`
- \`^1.2.3\` 兼容版本，\`~1.2.3\` 近似版本

## 部署
- CI/CD 流水线
- Docker + 容器编排
- 云平台（AWS、GCP、Azure）`
    },
    {
      id: 'agentic-coding',
      title: 'AI 编码代理',
      presenter: 'Jon',
      date: '2026-01-21',
      video: 'sTdz6PZoAnw',
      icon: '🤖',
      description: '使用 AI 编码代理进行软件开发',
      content: `编码代理是具有工具访问权限（读写文件、Web 搜索、调用 Shell 命令）的对话式 AI 模型。

## 编码代理的功能

- 代码生成和编辑
- 调试和错误修复
- 代码审查和优化
- 文档编写
- 测试生成

## 使用原则
- 明确描述你想要什么
- 审查生成的代码，不要盲目信任
- 理解 AI 的局限性
- 结合版本控制管理 AI 生成的更改

## 工具
- Claude Code（命令行编码代理）
- GitHub Copilot（IDE 内联建议）
- Cursor（AI 原生 IDE）
- Windsurf（AI 驱动编辑器）`
    },
    {
      id: 'beyond-code',
      title: '代码之外',
      presenter: 'Anish',
      date: '2026-01-22',
      video: '2DOEATfXT8k',
      icon: '📝',
      description: '文档、开源社区规范和 AI 礼仪',
      content: `成为一名优秀的软件工程师不仅仅是编写能运行的代码，还要编写他人（包括未来的你）能理解和维护的代码。

## 文档
- 代码注释：解释"为什么"而不是"是什么"
- README：项目概述和入门指南
- API 文档：使用标准和清晰的示例
- 更新日志（Changelog）

## 开源规范
- 行为准则
- 贡献指南（CONTRIBUTING.md）
- 问题和 PR 模板
- 代码审查礼仪

## AI 礼仪
- 在使用 AI 工具的仓库中标明
- 审查 AI 生成的所有代码
- 遵守项目的许可证和贡献条款`
    },
    {
      id: 'code-quality',
      title: '代码质量',
      presenter: 'Jose',
      date: '2026-01-23',
      video: 'XBiLUNx84CQ',
      icon: '✅',
      description: '格式化、代码检查、测试和持续集成',
      content: `有许多工具和技术支持开发者编写高质量的代码。

## 代码格式化
- Python：\`black\`、\`ruff format\`
- JavaScript：\`prettier\`
- Rust：\`rustfmt\`
- Go：\`gofmt\`

\`\`\`bash
black script.py          # 自动格式化 Python
prettier --write src/    # 格式化 JavaScript
\`\`\`

## 代码检查（Linting）
- Python：\`ruff\`、\`pylint\`
- JavaScript：\`eslint\`
- TypeScript：\`tsc --noEmit\`

## 测试
\`\`\`bash
pytest tests/            # Python 测试
npm test                 # JavaScript 测试
cargo test               # Rust 测试
\`\`\`

## CI/CD
- 每次推送自动运行测试
- 代码质量门禁
- 自动部署`
    }
  ]
};

/* --- 辅助数据 --- */
const yearsMeta = {
  '2019': { icon: '📚', count: 17, desc: '2019 年 IAP 课程，17 讲，涵盖 Shell、Vim、Git、数据整理等核心主题。还包括虚拟机、安全等专题。' },
  '2020': { icon: '📖', count: 11, desc: '2020 年 IAP 课程，11 讲，在 2019 年基础上扩展了调试、元编程、安全密码学等内容。' },
  '2026': { icon: '📕', count: 9, desc: '2026 年 IAP 最新课程，9 讲，加入了 AI 编码代理、开发环境、代码质量等前沿主题。' }
};
