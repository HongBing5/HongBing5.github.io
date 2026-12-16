/*
 * 免 nodejieba 的「推荐阅读」
 * 主题原生推荐依赖 nodejieba(需本地编译)，这里用「同标签/同分类优先 + 按日期兜底」算相关度，
 * 直接复用主题自带的 recommended-article 样式与 CSS，零额外依赖、主题升级不丢失。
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
