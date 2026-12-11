# 博客操作速查

> 地址 https://hongbing5.github.io/ · 主题 redefine v2.9.0 · Hexo 6.3.0
> 源码在 `source` 分支，网站在 `gh-pages` 分支（`hexo d` 自动维护，别手动碰）。

---

## 发一篇文章（照这四步走）

```bash
cd D:\hexo\blog
hexo new "文章标题"     # 生成 source/_posts/标题.md，写好内容
hexo s                  # 本地预览，浏览器开 localhost:4000
hexo clean && hexo g && hexo d   # 确认没问题后部署上线
```

中间用 **VS Code 图形化备份源码**（左侧「源代码管理」面板）：
1. 提交信息框里写一句，比如 `新文章：xxx`
2. 点 **✓ 提交**
3. 点顶部 **↻ 同步更改** 推到 GitHub
4. 推之前把 **Clash 打开**（git 走代理，见下方注意事项）

> `git push` 备份的是源码（防丢/换电脑），`hexo d` 更新的是网站。两条线分开走，别混。
> 线上有 1~2 分钟缓存，部署后没变别急，稍后刷新（Ctrl+F5）。

---

## 常用命令

| 命令 | 用途 |
|---|---|
| `hexo s` | 本地预览（`Ctrl+C` 停止；加 `-o` 自动开浏览器） |
| `hexo new "标题"` | 新建文章 |
| `hexo new draft "标题"` | 新建草稿（写好用 `hexo publish "标题"` 发布） |
| `hexo clean` | 清缓存（改主题/配置后先跑） |
| `hexo g` | 生成静态文件 |
| `hexo d` | 部署上线 |
| `hexo clean && hexo g && hexo d` | 一条龙部署（最常用） |

---

## 改哪里

| 位置 | 改什么 |
|---|---|
| `source/_posts/` | 文章 |
| `source/images/` | 图片（**文件名全小写**） |
| `source/_data/masonry.yml` | 画廊照片清单 |
| `_config.redefine.yml` | 主题外观（头像/导航/配色）——调样式改这里 |
| `about/`、`tags/`、`links/`、`masonry/` | 对应独立页面 |

> `public/`（生成物）、`.deploy_git/`（部署内部目录）、`node_modules/` 都别手动改。
> 主题是 npm 包装的，`themes/` 是空的，别去翻 `node_modules` 里的主题源码。

---

## 文章开头模板

```markdown
---
title: 文章标题
date: 2026-12-11 13:00:00
tags:
  - 编程
  - 随笔
description: 一句话摘要（搜索和分享卡片用）
---

正文……
```

导航只留了 **Tags**，随手记的内容打多个标签最省事（`#编程` `#软件` `#灵感`）。文章名用英文/拼音，`title` 写中文。

---

## 注意事项（只在遇到时看）

- **图片打不开**：线上 Linux 区分大小写、本地 Windows 不区分。图片名一律小写英文，引用和实际文件名要一致。
- **改主题没生效**：`hexo s` 不热加载主题配置，改完 `_config.redefine.yml` 要 `Ctrl+C` 重启。
- **VS Code 同步失败 / 报 10053**：先开 Clash（默认端口 7897）。本机 git 代理已配好，别乱改。
- **同步时刷红字**（`POST git-receive-pack`、`RemoteException`）：无视，看到 `source -> source` 就是成功了。
- **Google 验证文件**（`source/google...html`）和 `_config.yml` 里的 `skip_render` 那行：**别删**，删了验证会失效。

---

## 换电脑（备用）

装 Node.js + Git → `npm install -g hexo-cli` → 克隆源码分支：

```bash
git clone -b source https://github.com/HongBing5/HongBing5.github.io.git blog
cd blog && npm install && hexo s
```

> 站点信息：GitHub 仓库 `HongBing5/HongBing5.github.io` · Pages Source = `gh-pages` · 站点地图 `https://hongbing5.github.io/sitemap.xml`

官方文档：https://hexo.io/zh-cn/docs/
