---
title: "Hexo 推荐阅读"
excerpt: "Theme Redefine 主题的推荐阅读用 nodejieba 分词算文章相似度。如果你和我一样不想额外装依赖，也可以用标签和分类算相关度、复用主题原生样式做出推荐卡片。本文记录这套做法和主题升级后的恢复步骤。"
date: 2026-12-17 10:45:00
category: 建站
tags: [Hexo, 建站, 主题]
banner: "https://s.panlai.com/zb_users/upload/2026/01/bizhihui_com_202601141768399481120749.jpg"
---

主题自带的推荐阅读很好用，只是原生方案用 `nodejieba` 分词。如果你和本站一样想不装这个包，也有办法做出一样的推荐卡片 ✨

## 🎯 一、它解决什么问题

先说明一下：[Theme Redefine](https://redefine.ohevan.com/) 是我很喜欢的一个 Hexo 主题，功能完整、样式也漂亮——本站用的就是它。它自带的「推荐阅读」功能，原生方案是通过 `nodejieba` 分词来计算文章相似度的，效果很细致。

`nodejieba` 本身是个成熟的分词库，装得上、也能用。这里记录的只是**另一种选择**：如果你和我一样，出于各种原因不想额外安装它，依然可以用现成的标签和分类做出同样的推荐卡片。

> 不装任何包，直接用文章已有的 `tags` 和 `category` 算相关度，复用主题原生的推荐卡片样式。

而且脚本放在 `scripts/` 目录，**主题升级不会丢**；只有一行模板调用需要补回来。这也是我写这篇笔记的原因——下次主题升级，照着重做一遍就行。

## 🧠 二、核心思路：不分词，也能算「相关」

分词的作用是判断两篇文章"像不像"，而判断相似度还有个更现成的信号：**每篇文章的标签和分类，本来就是博主自己归纳好的**。所以直接拿它们打分：

| 信号 | 权重 | 说明 |
|---|---|---|
| 标签重合 | 每个 +2 | 标签比分类更精确，权重更高 |
| 分类相同 | +1 | 同分类的文章天然相关 |
| 日期兜底 | 同分按时间倒序 | 保证推荐的是「最相关且最新」的 |

算完分排序、取前 N 篇，套上主题自带的 `recommended-article-item` 等 class——**CSS 一行都不用新写**，视觉上和原生推荐阅读完全一致。

## 📦 三、第一步：创建脚本文件

在博客**根目录**的 `scripts/` 文件夹下，新建 `recommendation.js`（没有 `scripts/` 文件夹就先建一个），把下面整段代码复制进去：

```js
/*
 * 免 nodejieba 的「推荐阅读」
 * 只在文章页渲染，复用 _config.redefine.yml 里 articles.recommendation 的标题/limit/placeholder。
 */

const cfgKey = 'articles.recommendation';

function getCfg() {
  const a = (hexo.theme && hexo.theme.config && hexo.theme.config.articles) || {};
  return a.recommendation || {};
}

function coverOf(post, placeholder) {
  return post.thumbnail || post.banner || post.cover || placeholder || '/images/wallhaven-wqery6-light.webp';
}

function tagNames(post) {
  const set = new Set();
  try {
    (post.tags || []).forEach(function (t) { set.add(String(t.name || t)); });
  } catch (e) {}
  return set;
}

function categoryNames(post) {
  const set = new Set();
  try {
    const cats = post.categories || [];
    (cats.forEach ? cats : [cats]).forEach(function (c) {
      if (c && c.name) set.add(String(c.name));
    });
  } catch (e) {}
  return set;
}

hexo.extend.helper.register('hbRecommendation', function (post) {
  if (!post || !post.path) return '';
  const cfg = getCfg();
  const skipDirs = cfg.skip_dirs || [];
  for (const dir of skipDirs) {
    if (new RegExp('^' + dir).test(post.path)) return '';
  }

  const limit = cfg.limit || 3;
  const title = cfg.title || '推荐阅读';
  const placeholder = cfg.placeholder || '/images/wallhaven-wqery6-light.webp';

  const curTags = tagNames(post);
  const curCats = categoryNames(post);

  const all = (hexo.locals.get('posts') || []).filter(function (p) {
    return p && p.path && p.path !== post.path && (p.layout === 'post' || !p.layout);
  });

  const scored = all.map(function (p) {
    let score = 0;
    tagNames(p).forEach(function (t) { if (curTags.has(t)) score += 2; });
    categoryNames(p).forEach(function (c) { if (curCats.has(c)) score += 1; });
    const t = +new Date(p.date || 0);
    return { post: p, score: score, time: isNaN(t) ? 0 : t };
  });

  scored.sort(function (a, b) {
    if (b.score !== a.score) return b.score - a.score;
    return b.time - a.time;
  });

  const picks = scored.slice(0, limit);

  function item(it) {
    const url = hexo.extend.helper.get('url_for').call(hexo, it.post.path);
    const cover = coverOf(it.post, placeholder);
    const t = it.post.title || '';
    return '<a class="recommended-article-item" href="' + url + '" title="' + t + '" rel="bookmark">'
      + '<img src="' + cover + '" alt="' + t + '" class="!max-w-none">'
      + '<span class="title">' + t + '</span>'
      + '</a>';
  }

  const html = picks.map(item).join('');
  const htmlMobile = picks.slice(0, cfg.mobile_limit || limit).map(item).join('');
  const header = '<div class="recommended-article-header text-xl md:text-3xl font-bold mt-10">'
    + '<i aria-hidden="true"></i><span>' + title + '</span></div>';

  return ''
    + '<div class="recommended-article px-2 sm:px-6 md:px-8">'
    + '<div class="recommended-desktop">' + header + '<div class="recommended-article-group">' + html + '</div></div>'
    + '<div class="recommended-mobile">' + header + '<div class="recommended-article-group">' + htmlMobile + '</div></div>'
    + '</div>';
});
```

### 可选的调整

脚本从 `_config.redefine.yml` 的 `articles.recommendation` 里读这几个值，**不填也有默认值**：

| 配置项 | 作用 | 默认值 |
|---|---|---|
| `title` | 推荐区标题 | 推荐阅读 |
| `limit` | 桌面端显示条数 | 3 |
| `mobile_limit` | 移动端显示条数 | 同 `limit` |
| `placeholder` | 文章没封面时的占位图 | `/images/wallhaven-wqery6-light.webp` |
| `skip_dirs` | 跳过哪些路径（如关于页） | 空 |

> ⚠️ 注意：主题原生有个 `articles.recommendation.enable` 开关，**我们这个方案不用管它**。脚本是独立的 helper，不看那个开关，保持 `false` 也能正常显示。

## 🔧 四、第二步：改一行模板调用

打开这个文件：

```text
node_modules/hexo-theme-redefine/layout/pages/post/article-content.ejs
```

找到文章标签列表结束的位置（`<% } %>` 之后、上一篇/下一篇 `article-nav` 之前），插入这一行：

```ejs
<%- hbRecommendation(page) %>
```

也就是让它夹在这两块中间：

```ejs
		<% if (page?.tags?.length) { %>
		<ul class="post-tags-box ...">
			...
		</ul>
		<% } %>

		<%- hbRecommendation(page) %>          <!-- 👈 加这一行 -->

		<% if (page?.prev || page?.next) { %>
		<div class="article-nav ...">
			...
```

> 💡 别死记行号（主题版本不同位置会变），认准「标签块的 `<% } %>` 和 `article-nav` 之间」这个特征就行。我这篇写的时候是在 v2.9.0 的第 86 行。

## 🚀 五、重建生效

在博客根目录跑一次全量重建：

```bash
hexo clean && hexo g && hexo d
```

进任意一篇文章拉到底部，看到三张横版大卡片、标题叫「推荐阅读」，就成了 ✅


## ⚠️ 六、主题升级后怎么办（重要）

这正是我写这篇笔记的原因：

- ✅ `scripts/recommendation.js` 在项目的 `scripts/` 目录，**主题升级不会动它**
- ❌ `node_modules/.../article-content.ejs` 那一行**会被主题覆盖**——升级后推荐阅读消失，就是它没了

所以主题升级后，只要回到**第四步**，把 `<%- hbRecommendation(page) %>` 那行加回去，再 `hexo clean && hexo g && hexo d` 即可，两分钟的事。


## 💬 七、写在最后

对博主来说，推荐阅读是延长读者停留时间的小细节；对读者来说，它是「看完这篇还能看啥」的自然引导。用标签和分类来算相关度，其实是借用每篇文章本来就填好的信息——够用、轻快，也不用额外装包。

希望这篇笔记能帮到不想额外安装 `nodejieba` 的朋友。如果照着做遇到问题，欢迎在评论区留言，我看到就回 👋

*   🏠 主题官网：[https://redefine.ohevan.com/](https://redefine.ohevan.com/)
*   📖 建站系列：[个人博客搭建](/2023/03/15/hello-world/) · [Hexo博客搭建之修改主题](/2023/03/17/Hexo博客搭建之修改主题/)
*   ☕ 支持作者：[https://ifdian.net/a/hongbing5](https://ifdian.net/a/hongbing5)

> 本文章采用 CC BY-NC-SA 4.0 进行许可。
