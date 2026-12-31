# 零基础保姆级指南：第一次用开源模版搭建属于自己的博客

从来没写过前端代码、没用过终端命令行、也没搭过个人网站？**完全没关系！**
这份指南专为**第一次使用 GitHub 博客模版的新手**编写，不讲晦涩术语，带你一步步拥有自己的独立博客。

---

## 先选适合你的路线（两条路线任选其一）

```mermaid
flowchart LR
  B{"你想怎么使用？"} -->|"路线一：网页发布"| C["Use this template 建仓库<br/>开启 GitHub Pages"]
  B -->|"路线二：本地预览"| D["下载 ZIP 并解压<br/>安装 Node.js 和编辑器"]
```

- **如果你今天只想最快看到自己的网站上线，不想在电脑上装环境**：直接看 **【路线一：用网页发布到 GitHub Pages】**。
- **想先在电脑上写作、查看效果**：直接看 **【路线二】**。下载模板 ZIP 并解压即可，本地预览不需要建仓库、登录 GitHub 或上传任何文件。

---

## 日常使用的 4 个位置

写文章和设置站点时，常用的是下面这些文件。

| 你想做的事 | 只需要打开的位置 | 说明 |
| :--- | :--- | :--- |
| **1. 改博客名字、签名、链接** | `src/config/site.config.ts` | 全站唯一的设置表，把引号里的文字改成你的即可 |
| **2. 改“关于我”个人介绍** | `src/pages/about.astro` | 把里面的中文段落改成你自己的自我介绍 |
| **3. 写新文章 / 删改旧文章** | `src/content/blog/` 文件夹 | 每个 `.md` 或 `.mdx` 文件是一篇文章 |
| **4. 给文章放配图** | `public/images/posts/` 文件夹 | 把图片放进这里，文章里就能直接引用展示 |

---

## 路线一：用网页发布到 GitHub Pages（无需安装任何软件）

只要你有一个 [GitHub](https://github.com/) 账号，全程在浏览器里点鼠标就能上线：

### 第 1 步：一键复制这套模版到你名下
1. 打开本模版仓库主页，点击页面右上角绿色的 **`Use this template`** 按钮 → 选择 **`Create a new repository`**。
2. 在 **Repository name（仓库名称）** 一栏，填入：
   ```text
   你的GitHub用户名.github.io
   ```
   > 例如用户名是 `zhangsan`，仓库名就填 `zhangsan.github.io`。如果已有个人主页，可以另建 `blog` 仓库，对应的访问地址是 `https://zhangsan.github.io/blog/`。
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
   base: '/',                                    // 若另建 blog 仓库则改为 '/blog'
   githubUrl: 'https://github.com/zhangsan',     // 换成你的用户名
   ```
3. 点击页面右上角绿色的 **`Commit changes...`** 按钮确认保存！
4. 等 Actions 里的发布任务成功，再访问你设置的地址。请把 `siteUrl` 的示例域名换成自己的，保持其中不含子目录名。RSS、站点地图与分享图都靠它生成完整链接。

### 第 4 步：纯网页怎么发新文章？
1. 在仓库页面点进 `src/content/blog/` 文件夹。
2. 点击右上角 **`Add file` → `Create new file`**。
3. 文件名填英文或拼音加 `.md`，例如 `my-first-post.md`。
4. 复制粘贴下面这段最简模板，在横线下面写正文，点右上角 **`Commit changes...`** 保存，等待 Actions 完成发布：
   ```markdown
   ---
   title: "我的第一篇博客"
   description: "记录搭建个人博客的第一天。"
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

### 第 1 步：安装本地写作工具（只需装一次）
1. **安装 Node.js**（博客的本地编译引擎）：
   - **Windows / macOS 通用简单装法**：打开官网 https://nodejs.org/ ，下载左边带 **LTS（长期支持版）** 的安装包，一路点“下一步”安装完成。
   - *(macOS 如果装过 Homebrew，也可以打开“终端”输入 `brew install node` 回车)*。
2. **安装顺手的写作编辑器（任选其一，全免费）**：
   - 喜欢所见即所得像写 Word 一样：下载 **[Obsidian](https://obsidian.md/)**（直接把项目的 `src/content/blog` 文件夹当成笔记库打开即可！）
   - 喜欢全能代码与文章一体：下载 **[VS Code](https://code.visualstudio.com/)**
   - 需要与 GitHub 同步时，可另装 [GitHub Desktop](https://desktop.github.com/)。

### 第 2 步：把你的博客仓库下载到电脑桌面
- 只想在本地试用：在模板仓库点 **Code → Download ZIP**，解压后打开含有 `package.json` 的文件夹。
- 已完成路线一：打开 GitHub Desktop，登录后点 **Clone a repository**，选自己的博客仓库并保存到桌面。

### 第 3 步：打开终端运行本地预览
- **macOS 打开终端方法**：在桌面文件夹上右键 → 选择“新建位于文件夹位置的终端窗口”（或在 VS Code 里按 `` Ctrl + ` `` 打开底部终端）。
- **Windows 打开终端方法**：进入桌面上的博客文件夹，在文件管理器顶部地址栏输入 `cmd` 回车（或右键“在终端中打开”）。

依次输入以下两行命令（第一行只需第一次运行时执行）：

```bash
# 按锁文件安装项目依赖
npm ci

# 启动本地实时预览服务器
npm run dev
```

打开终端里 `Local` 旁的网址，例如 `http://localhost:4321/`。若设了 `base: '/blog'`，则打开 `http://localhost:4321/blog/`。保存文章后，浏览器会自动刷新。按 `Ctrl+C` 可结束预览。

### 第 4 步：日常写新文章、插图片与发布上线

1. **一键生成新文章文件**：
   在终端按 `Ctrl + C` 暂停预览（或新开一个终端窗口），输入：
   ```bash
   npm run new "周末读书笔记"
   ```
   去 `src/content/blog/` 打开新生成的 `.md` 文件。未写完时，可在开头两行 `---` 之间加上 `draft: true`。
2. **怎么插入本地图片？**
   - 把你的截图或照片（比如 `cat.jpg`）复制进项目的 `public/images/posts/` 文件夹里；
   - 在文章正文想放图的地方写一行：
     ```markdown
     ![我家小猫](/images/posts/cat.jpg)
     ```
   - 注意路径开头直接写 `/images/posts/...`（**不要**带 `/public` 这几个字）。发布后读者点击图片还能全屏放大！
3. **核对正式版，再决定是否发布**
   - 在项目目录运行 `npm run build`，再运行 `npm run preview`。这两步不会上传。打开终端给出的本地地址，可以检查正式版是否隐藏草稿。
   - 构建后，在 `dist/og/posts/` 查看每篇文章的分享图片。改标题、种子或默认主题后，重新构建即可更新。
   - 只做本地预览到这里即可。准备上线时，核对个人信息和要提交的文件。在自己已配置 Pages 工作流的仓库中，用 GitHub Desktop 提交并推送到 `main`。等 Actions 完成，查看正式网址。无需运行 `npm run deploy`。

---

## 新手常见问题急救箱（FAQ）

### Q1：修改了文章或配置，线上网址打开还是旧的？
1. 先点开你 GitHub 仓库顶部的 **`Actions`** 标签页，确认最新一次任务已经变成 **绿色对勾 ✓**（黄圈表示还在运行）。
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
运行 `npm run dev`，从首页、归档或标签点进带「草稿」标记的文章。它不会出现在搜索或 RSS 中，也没有正式页面和分享图。写好后删除 `draft: true` 再构建。

**草稿不等于保密。** 公开仓库里的 Markdown 文件仍可被读取。`public/` 中的资源也会原样发布，包括仅草稿使用的配图。

### Q3：我不想要某篇文章顶部的数学曲线插画，或者想换一种图案怎么办？
从「关于」页打开「函数图鉴」（`/motifs/`），输入 `fourier-01`，选中 P-03 高斯包络波包和 C-05 费马叶序涡旋印章。点击 **复制文章配置**，再打开文章文件。把复制的内容粘贴在第二个 `---` 分隔符之前，效果如下：

```yaml
---
title: "周末读书笔记"
pubDate: 2026-12-23
motif:
  seed: "fourier-01"
  prelude: "wave-packet"
  coda: "fermat-spiral"
---
```

保留自己的标题和日期。`motif:` 顶格写，下面三行各缩进两格。已有 `motif:` 时要替换整段。复制受限时，点 **YAML** 可查看并手动复制。换成 `fourier-02`，观察图形如何变化。

- **想在某篇文章单独关掉曲线**：在文章开头写：
  ```yaml
  motif:
    enabled: false
  ```
- **想全站所有文章都关掉曲线**：打开 `src/config/site.config.ts`，把 `motifs: true` 改成 `motifs: false` 即可。

### Q4：如何验证站内搜索？

按 `/` 或 `Cmd/Ctrl + K`，也可点导航中的「检索」。示例文章中，试搜「黄金角」查看正文片段，再搜「阻尼谐振波」查看代码示例。索引仅在打开搜索时加载；若加载失败，点「重新加载」。
