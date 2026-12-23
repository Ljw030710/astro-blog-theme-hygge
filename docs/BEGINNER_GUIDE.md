# 零基础保姆级指南：第一次用开源模版搭建属于自己的博客

从来没写过前端代码、没用过终端命令行、也没搭过个人网站？**完全没关系！**
这份指南专为**第一次使用 GitHub 博客模版的新手**编写，不讲晦涩术语，带你一步步拥有自己的独立博客。

---

## 先选适合你的路线（两条路线任选其一）

```mermaid
flowchart LR
  A["点击右上角绿色按钮<br/>Use this template"] --> B{"你想怎么使用？"}
  B -->|"路线一：纯网页操作<br/>不用装任何软件（5分钟上线）"| C["开启 GitHub Pages<br/>直接在网页修改名字与写文章"]
  B -->|"路线二：电脑本地写作<br/>边写边预览（推荐长期写作者）"| D["电脑安装 Node.js 与编辑器<br/>本地写 Markdown 一键同步"]
```

- **如果你今天只想最快看到自己的网站上线，不想在电脑上装环境**：直接看 **【路线一：5 分钟纯网页零代码上线】**。
- **如果你想在自己电脑上用舒服的编辑器（如 Obsidian / VS Code / Typora）写文章并实时预览**：看完路线一建好仓库后，接着看 **【路线二：电脑本地写作完整步骤】**。

---

## 别害怕代码目录：你永远只需要认识这 3 个地方！

打开项目后你会看到十几个文件夹，**90% 的系统代码你一辈子都不用碰**。日常使用只需要记住这 **3 个位置**：

| 你想做的事 | 只需要打开的位置 | 说明 |
| :--- | :--- | :--- |
| **1. 改博客名字、签名、链接** | `src/config/site.config.ts` | 全站唯一的设置表，把引号里的文字改成你的即可 |
| **2. 改“关于我”个人介绍** | `src/pages/about.astro` | 把里面的中文段落改成你自己的自我介绍 |
| **3. 写新文章 / 删改旧文章** | `src/content/blog/` 文件夹 | 里面每一个 `.md` 文件就是一篇文章 |
| **4. 给文章放配图** | `public/images/posts/` 文件夹 | 把图片放进这里，文章里就能直接引用展示 |

---

## 路线一：5 分钟纯网页零代码上线（无需安装任何软件）

只要你有一个 [GitHub](https://github.com/) 账号，全程在浏览器里点鼠标就能上线：

### 第 1 步：一键复制这套模版到你名下
1. 打开本模版仓库主页，点击页面右上角绿色的 **`Use this template`** 按钮 → 选择 **`Create a new repository`**。
2. 在 **Repository name（仓库名称）** 一栏，填入：
   ```text
   你的GitHub用户名.github.io
   ```
   > **举例**：假如你的 GitHub 用户名叫 `zhangsan`，那就填 `zhangsan.github.io`（注意大小写无所谓，但后缀必须是 `.github.io`，这样 GitHub 会免费送你这个网址！）。
3. 确保勾选 **Public（公开）**，点击右下角绿色的 **`Create repository`**。

### 第 2 步：开启 GitHub 自动建站开关
1. 在你刚创建好的仓库页面顶部，点击齿轮图标 **`Settings`（设置）**。
2. 在左侧菜单栏找到并点击 **`Pages`**。
3. 在右侧 **Build and deployment** 下方的 **Source** 下拉框中，把默认的 `Deploy from a branch` 改成 **`GitHub Actions`**（选完会自动保存，无需点按钮）。

### 第 3 步：在网页上改成你自己的博客名字
1. 回到你仓库顶部的 **`Code`** 标签页，依次点进文件夹：`src` → `config` → 点击打开 **`site.config.ts`**。
2. 点击文件右上角的 **铅笔图标（Edit this file）**，把前几行引号里的文字改成你自己的：
   ```ts
   title: '张三的笔记',                           // 改成你的博客名字
   subtitle: '记录生活与思考。',                   // 改成你的一句话签名
   description: '记录生活与思考。',                // 同上
   author: '张三',                                // 你的名字
   siteUrl: 'https://zhangsan.github.io',        // 换成你的用户名
   githubUrl: 'https://github.com/zhangsan',     // 换成你的用户名
   ```
3. 点击页面右上角绿色的 **`Commit changes...`** 按钮确认保存！
4. 等待约 **1 分钟**（你可以点仓库顶部的 `Actions` 标签看黄色小圆圈变成绿色对勾 ✓），在浏览器输入 `https://你的用户名.github.io` —— **恭喜，你的专属博客已经正式上线全球可访问了！**

### 第 4 步：纯网页怎么发新文章？
1. 在仓库页面点进 `src/content/blog/` 文件夹。
2. 点击右上角 **`Add file` → `Create new file`**。
3. 文件名填英文或拼音加 `.md`，例如 `my-first-post.md`。
4. 复制粘贴下面这段最简模板，在横线下面写正文，点右上角 **`Commit changes...`** 保存，等 1 分钟网站就自动更新了：
   ```markdown
   ---
   title: "我的第一篇博客"
   description: "今天用五分钟搭好了自己的小站。"
   pubDate: 2026-12-23
   tags: ["随笔"]
   ---

   在这里随便写你的正文内容！

   ## 这是一个二级小标题

   普通段落直接打字即可，段与段之间空一行。**加粗文字**用两个星号包起来。
   ```

---

## 路线二：电脑本地写作与实时预览（推荐长期写作者）

如果你喜欢在电脑上离线写长文、拖放本地图片、边写边看排版效果，按下面做一次初始化即可：

### 第 1 步：安装两个必备免费工具（只需装一次）
1. **安装 Node.js**（博客的本地编译引擎）：
   - **Windows / macOS 通用简单装法**：打开官网 https://nodejs.org/ ，下载左边带 **LTS（长期支持版）** 的安装包，一路点“下一步”安装完成。
   - *(macOS 如果装过 Homebrew，也可以打开“终端”输入 `brew install node` 回车)*。
2. **安装顺手的写作编辑器（任选其一，全免费）**：
   - 喜欢所见即所得像写 Word 一样：下载 **[Obsidian](https://obsidian.md/)**（直接把项目的 `src/content/blog` 文件夹当成笔记库打开即可！）
   - 喜欢全能代码与文章一体：下载 **[VS Code](https://code.visualstudio.com/)**
   - 以及安装 **[GitHub Desktop](https://desktop.github.com/)**（纯图形界面同步代码到 GitHub，完全不用背 `git` 命令！）。

### 第 2 步：把你的博客仓库下载到电脑桌面
1. 打开 **GitHub Desktop**，登录你的 GitHub 账号。
2. 点击 **Clone a repository**，选中你在路线一创建的 `<你的用户名>.github.io` 仓库，选择保存在桌面（Desktop），点击 **Clone**。

### 第 3 步：打开终端运行本地预览
- **macOS 打开终端方法**：在桌面文件夹上右键 → 选择“新建位于文件夹位置的终端窗口”（或在 VS Code 里按 `` Ctrl + ` `` 打开底部终端）。
- **Windows 打开终端方法**：进入桌面上的博客文件夹，在文件管理器顶部地址栏输入 `cmd` 回车（或右键“在终端中打开”）。

依次输入以下两行命令（第一行只需第一次运行时执行）：

```bash
# 第一次下载后安装所需组件（约需半分钟）
npm install

# 启动本地实时预览服务器
npm run dev
```

看到屏幕出现 `Local: http://localhost:4321/` 后，用浏览器打开 **http://localhost:4321/** —— 现在你在电脑上修改任何文章按下保存（`Cmd+S` / `Ctrl+S`），浏览器画面会**毫秒级自动刷新**！

### 第 4 步：日常写新文章、插图片与发布上线

1. **一键生成新文章文件**：
   在终端按 `Ctrl + C` 暂停预览（或新开一个终端窗口），输入：
   ```bash
   npm run new "周末读书笔记"
   ```
   然后去 `src/content/blog/` 文件夹打开刚生成的 `.md` 文件开始写正文。
2. **怎么插入本地图片？**
   - 把你的截图或照片（比如 `cat.jpg`）复制进项目的 `public/images/posts/` 文件夹里；
   - 在文章正文想放图的地方写一行：
     ```markdown
     ![我家小猫](/images/posts/cat.jpg)
     ```
   - 注意路径开头直接写 `/images/posts/...`（**不要**带 `/public` 这几个字）。发布后读者点击图片还能全屏放大！
3. **怎么同步发布到线上？**
   - 打开 **GitHub Desktop**，左下角 Summary 随便填一句（比如“发了新文章”），点蓝色 **`Commit to main`**，再点顶部 **`Push origin`**！
   - 推送上去后，路线一配置好的 GitHub Actions 会自动在云端帮你编译并更新线上网站，约 1 分钟即可在线看到新文章！

---

## 新手常见问题急救箱（FAQ）

### Q1：修改了文章或配置，线上网址打开还是旧的？
1. 先点开你 GitHub 仓库顶部的 **`Actions`** 标签页，确认最新一次任务已经变成 **绿色对勾 ✓**（正在转黄圈说明还在云端编译中，大约需要 40–60 秒）。
2. 变绿后如果浏览器还是旧画面，是因为浏览器缓存，按 **`Cmd + Shift + R`**（Mac）或 **`Ctrl + F5`**（Windows）强制刷新一次就出来了。

### Q2：文章写了一半还没写完，怎么先保存但不显示在网站上？
在文章最开头的 `---` 属性区里加一行 `draft: true`：
```yaml
---
title: "还没写完的草稿"
pubDate: 2026-12-23
draft: true
---
```
这样本地预览或保存备份都没问题，正式网站上会自动隐藏这篇文章；等写完了把 `draft: true` 删掉即可。

### Q3：我不想要某篇文章顶部的数学曲线插画，或者想换一种图案怎么办？
- **想换一种你喜欢的曲线**：打开你博客里的 **`函数图鉴`** 页面（`/motifs`），看中哪一个记下它的英文 ID（例如 `chebyshev-fan` 或 `fermat-spiral`），在文章开头加上：
  ```yaml
  motif:
    prelude: "chebyshev-fan"
    coda: "fermat-spiral"
  ```
- **想在某篇文章单独关掉曲线**：在文章开头写：
  ```yaml
  motif:
    enabled: false
  ```
- **想全站所有文章都关掉曲线**：打开 `src/config/site.config.ts`，把 `motifs: true` 改成 `motifs: false` 即可。

### Q4：执行 `npm install` 在国内网络下载太慢卡住怎么办？
先在终端运行一行切换国内淘宝镜像源，再重新 `npm install` 就会飞快：
```bash
npm config set registry https://registry.npmmirror.com
npm install
```
