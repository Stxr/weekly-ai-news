(() => {
  'use strict';

  const CATEGORY_ORDER = [
    '大模型与前沿研究',
    '智能体与开发工具',
    '多模态与生成式 AI',
    '机器人与硬件前沿',
    '行业动态与生态',
  ];

  const state = {
    meta: null,
    episodes: [],
    epByIndex: new Map(),
    flatItems: [],
    view: 'episodes', // 'episodes' | 'items'
    year: 'all',
    category: 'all',
    query: '',
    linksOnly: false,
    sort: 'desc',
    itemsLimit: 60,
    openEpIndex: null,
  };

  const $ = (id) => document.getElementById(id);

  // ---------- Theme Toggle (adheres to dark-mode & dark-mode-toggle guides) ----------
  const colorMeta = document.querySelector('meta[name="color-scheme"]');
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getSystemScheme() {
    return darkQuery.matches ? 'dark' : 'light';
  }

  function getStoredScheme() {
    try {
      const v = localStorage.getItem('color-scheme');
      return v === 'light' || v === 'dark' ? v : null;
    } catch {
      return null;
    }
  }

  function applyMetaScheme(val) {
    colorMeta.content = val === 'light' || val === 'dark' ? val : 'light dark';
  }

  function toggleTheme() {
    const stored = getStoredScheme();
    const system = getSystemScheme();
    const rendered = stored ?? system;
    const target = rendered === 'dark' ? 'light' : 'dark';
    if (target === system) {
      try { localStorage.removeItem('color-scheme'); } catch {}
      applyMetaScheme(null);
    } else {
      try { localStorage.setItem('color-scheme', target); } catch {}
      applyMetaScheme(target);
    }
  }

  window.addEventListener('storage', (e) => {
    if (e.key === 'color-scheme') {
      applyMetaScheme(e.newValue);
    }
  });

  // ---------- Safe DOM & Text Helpers ----------
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('data-')) node.setAttribute(k, String(v));
      else if (k.startsWith('aria-')) node.setAttribute(k, String(v));
      else if (k === 'href' || k === 'target' || k === 'rel' || k === 'id' || k === 'type' || k === 'title' || k === 'role' || k === 'tabindex' || k === 'style') {
        node.setAttribute(k, String(v));
      } else {
        node[k] = v;
      }
    }
    for (const child of children) {
      if (child === null || child === undefined || child === false) continue;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  function isSafeUrl(url) {
    return typeof url === 'string' && /^https?:\/\/[^\s]+$/i.test(url.trim());
  }

  function formatDuration(sec) {
    const total = Number(sec) || 0;
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function formatNumber(n) {
    return Number(n || 0).toLocaleString('zh-CN');
  }

  function padIndex(i) {
    return String(i).padStart(3, '0');
  }

  function buildHighlightedNodes(text, tokens) {
    const str = String(text || '');
    if (!tokens.length) return [document.createTextNode(str)];
    const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const re = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = str.split(re);
    const nodes = [];
    for (let i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      if (i % 2 === 1) {
        nodes.push(el('mark', { text: parts[i] }));
      } else {
        nodes.push(document.createTextNode(parts[i]));
      }
    }
    return nodes;
  }

  function getQueryTokens() {
    return state.query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
  }

  function matchesTokens(haystack, tokens) {
    if (!tokens.length) return true;
    for (const tok of tokens) {
      if (!haystack.includes(tok)) return false;
    }
    return true;
  }

  function linkKindIcon(url) {
    const u = url.toLowerCase();
    if (u.includes('github.com')) return 'GitHub';
    if (u.includes('huggingface.co')) return 'HF';
    if (u.includes('arxiv.org')) return 'arXiv';
    return 'Web';
  }

  function buildLinkPills(links) {
    const safeLinks = (links || []).filter((lk) => isSafeUrl(lk.url));
    if (!safeLinks.length) return null;

    const counts = new Map();
    for (const lk of safeLinks) {
      counts.set(lk.label, (counts.get(lk.label) || 0) + 1);
    }

    const wrap = el('div', { class: 'link-pills' });
    for (const lk of safeLinks) {
      let label = lk.label || '相关链接';
      if ((counts.get(label) || 0) > 1) {
        try {
          const parsed = new URL(lk.url);
          const segs = parsed.pathname.split('/').filter(Boolean);
          let suf = segs[segs.length - 1] || parsed.hostname;
          if (suf.length > 26) suf = suf.slice(0, 23) + '…';
          label = `${label} · ${suf}`;
        } catch {}
      }
      const kind = linkKindIcon(lk.url);
      const badge = kind === 'GitHub' ? '⌥ ' : kind === 'HF' ? '🤗 ' : kind === 'arXiv' ? '📄 ' : '↗ ';
      const a = el('a', {
        class: 'link-pill',
        href: lk.url,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, [badge + label]);
      a.addEventListener('click', (e) => e.stopPropagation());
      wrap.appendChild(a);
    }
    return wrap;
  }

  // ---------- Filtering ----------
  function filterEpisodes() {
    const tokens = getQueryTokens();
    const out = [];

    for (const ep of state.episodes) {
      if (state.year !== 'all' && ep.year !== state.year) continue;

      const matchedItems = ep.items.filter((it) => {
        if (state.category !== 'all' && it.category !== state.category) return false;
        if (state.linksOnly && (!it.links || it.links.length === 0)) return false;
        if (!tokens.length) return true;
        return matchesTokens(it._search, tokens);
      });

      const epHeaderMatch =
        tokens.length > 0 &&
        state.category === 'all' &&
        !state.linksOnly &&
        matchesTokens(ep._headSearch, tokens);

      if (matchedItems.length > 0 || epHeaderMatch) {
        out.push({ ep, matchedItems });
      }
    }

    if (state.sort === 'asc') out.reverse();
    return out;
  }

  function filterFlatItems() {
    const tokens = getQueryTokens();
    const out = [];
    for (const row of state.flatItems) {
      if (state.year !== 'all' && row.ep.year !== state.year) continue;
      if (state.category !== 'all' && row.item.category !== state.category) continue;
      if (state.linksOnly && (!row.item.links || row.item.links.length === 0)) continue;
      if (tokens.length && !matchesTokens(row.item._search, tokens)) continue;
      out.push(row);
    }
    if (state.sort === 'asc') out.reverse();
    return out;
  }

  // ---------- Render Hero & Filter Controls ----------
  function renderHero() {
    const m = state.meta;
    $('heroRange').textContent = `${m.first_date.slice(0, 4)} – ${m.last_date.slice(0, 4)}`;
    $('statEpisodes').textContent = formatNumber(m.episodes_count);
    $('statItems').textContent = formatNumber(m.items_count);
    $('statLinks').textContent = formatNumber(m.links_count);
    $('statUpdated').textContent = m.updated_at;

    // Year bars
    const yearMap = new Map();
    for (const ep of state.episodes) {
      const rec = yearMap.get(ep.year) || { eps: 0, items: 0 };
      rec.eps += 1;
      rec.items += ep.items.length;
      yearMap.set(ep.year, rec);
    }
    const years = Array.from(yearMap.keys()).sort().reverse();
    const maxItems = Math.max(...years.map((y) => yearMap.get(y).items), 1);

    const barsWrap = $('yearBars');
    barsWrap.replaceChildren();
    for (const y of years) {
      const rec = yearMap.get(y);
      const pct = Math.max(12, Math.round((rec.items / maxItems) * 100));
      const row = el('button', {
        type: 'button',
        class: `year-bar-row${state.year === y ? ' is-active' : ''}`,
        'data-year': y,
      }, [
        el('span', { class: 'year-bar-label', text: y }),
        el('span', { class: 'year-bar-track' }, [
          el('span', { class: 'year-bar-fill', style: `width:${pct}%` }),
        ]),
        el('span', { class: 'year-bar-meta', text: `${rec.eps} 期 · ${rec.items} 条` }),
      ]);
      row.addEventListener('click', () => {
        state.year = state.year === y ? 'all' : y;
        state.itemsLimit = 60;
        renderAll();
      });
      barsWrap.appendChild(row);
    }
  }

  function renderPills() {
    const yearCounts = new Map();
    const catCounts = new Map();
    for (const ep of state.episodes) {
      yearCounts.set(ep.year, (yearCounts.get(ep.year) || 0) + 1);
      for (const it of ep.items) {
        catCounts.set(it.category, (catCounts.get(it.category) || 0) + 1);
      }
    }
    const years = Array.from(yearCounts.keys()).sort().reverse();

    const yearPills = $('yearPills');
    yearPills.replaceChildren();
    const makeYearPill = (val, label, cnt) => {
      const btn = el('button', {
        type: 'button',
        class: `filter-pill${state.year === val ? ' is-active' : ''}`,
        'aria-pressed': String(state.year === val),
      }, [
        label,
        el('span', { class: 'pill-count', text: String(cnt) }),
      ]);
      btn.addEventListener('click', () => {
        state.year = val;
        state.itemsLimit = 60;
        renderAll();
      });
      return btn;
    };
    yearPills.appendChild(makeYearPill('all', '全部年份', state.episodes.length));
    for (const y of years) {
      yearPills.appendChild(makeYearPill(y, `${y} 年`, yearCounts.get(y)));
    }

    const catPills = $('categoryPills');
    catPills.replaceChildren();
    const makeCatPill = (val, label, cnt) => {
      const btn = el('button', {
        type: 'button',
        class: `filter-pill${state.category === val ? ' is-active' : ''}`,
        'aria-pressed': String(state.category === val),
      }, [
        label,
        el('span', { class: 'pill-count', text: String(cnt) }),
      ]);
      btn.addEventListener('click', () => {
        state.category = val;
        state.itemsLimit = 60;
        renderAll();
      });
      return btn;
    };
    catPills.appendChild(makeCatPill('all', '全部主题', state.flatItems.length));
    for (const cat of CATEGORY_ORDER) {
      catPills.appendChild(makeCatPill(cat, cat, catCounts.get(cat) || 0));
    }

    // Sync year bars active highlight
    for (const row of $('yearBars').querySelectorAll('.year-bar-row')) {
      row.classList.toggle('is-active', row.dataset.year === state.year);
    }

    const hasActiveFilters =
      state.year !== 'all' ||
      state.category !== 'all' ||
      state.query.trim() !== '' ||
      state.linksOnly ||
      state.sort !== 'desc';
    $('resetFiltersBtn').hidden = !hasActiveFilters;
    const hasQuery = state.query.trim() !== '';
    $('clearSearchBtn').hidden = !hasQuery;
    $('searchInput').closest('.search-box')?.classList.toggle('has-value', hasQuery);
  }

  // ---------- Render Main Feed ----------
  function renderEpisodesView() {
    const results = filterEpisodes();
    const tokens = getQueryTokens();
    const feedRoot = $('feedRoot');
    feedRoot.replaceChildren();
    $('loadMoreWrap').hidden = true;

    const matchedItemSum = results.reduce((acc, r) => acc + r.matchedItems.length, 0);
    $('resultCount').textContent =
      `共匹配 ${results.length} 期周报（含 ${formatNumber(matchedItemSum)} 条 AI 动态）`;

    if (!results.length) {
      feedRoot.appendChild(
        el('div', { class: 'empty-state', text: '没有找到符合条件的期次，试试换个关键词或重置筛选。' })
      );
      return;
    }

    // Group by year preserving sort order
    const groups = [];
    const groupMap = new Map();
    for (const entry of results) {
      const y = entry.ep.year;
      if (!groupMap.has(y)) {
        const g = { year: y, entries: [] };
        groupMap.set(y, g);
        groups.push(g);
      }
      groupMap.get(y).entries.push(entry);
    }

    let cardSeq = 0;
    for (const group of groups) {
      const section = el('section', { class: 'year-section', id: `year-${group.year}` });
      const totalInYear = group.entries.reduce((acc, e) => acc + e.matchedItems.length, 0);
      section.appendChild(
        el('div', { class: 'year-heading' }, [
          el('h2', { text: `${group.year} 年` }),
          el('span', { class: 'year-heading-meta', text: `${group.entries.length} 期 · ${formatNumber(totalInYear)} 条动态` }),
        ])
      );

      const grid = el('div', { class: 'episodes-grid' });
      for (const { ep, matchedItems } of group.entries) {
        const isDeferred = cardSeq >= 8;
        cardSeq += 1;

        const catSet = new Map();
        for (const it of matchedItems) {
          catSet.set(it.category, (catSet.get(it.category) || 0) + 1);
        }
        const topCats = CATEGORY_ORDER.filter((c) => catSet.has(c)).slice(0, 3);
        const linkCount = matchedItems.reduce((acc, it) => acc + (it.links ? it.links.length : 0), 0);

        const card = el('article', {
          class: `ep-card${isDeferred ? ' deferred-card' : ''}`,
          tabindex: '0',
          role: 'button',
          'aria-label': `打开第 ${padIndex(ep.index)} 期：${ep.title}`,
        });

        card.appendChild(
          el('div', { class: 'ep-card-top' }, [
            el('span', { class: 'ep-num', text: `#${padIndex(ep.index)}` }),
            el('span', { text: `${ep.pubdate} · ${formatDuration(ep.duration)}` }),
          ])
        );

        card.appendChild(
          el('h3', { class: 'ep-card-title' }, buildHighlightedNodes(ep.title, tokens))
        );

        card.appendChild(
          el('p', { class: 'ep-card-highlights' }, buildHighlightedNodes(ep.highlights, tokens))
        );

        // When searching or filtering by category/links, preview top matched items directly on card
        if (tokens.length || state.category !== 'all' || state.linksOnly) {
          const previewWrap = el('div', { class: 'ep-card-matches' });
          for (const it of matchedItems.slice(0, 3)) {
            const line = el('div', { class: 'ep-match-line' }, [
              el('strong', {}, buildHighlightedNodes(`· ${it.heading}`, tokens)),
            ]);
            previewWrap.appendChild(line);
          }
          if (matchedItems.length > 3) {
            previewWrap.appendChild(
              el('div', { class: 'ep-match-line', text: `… 另有 ${matchedItems.length - 3} 条匹配动态` })
            );
          }
          card.appendChild(previewWrap);
        }

        const catDots = el('div', { class: 'ep-cat-dots' });
        for (const cat of topCats) {
          catDots.appendChild(el('span', { class: 'cat-chip', 'data-cat': cat, text: cat }));
        }

        card.appendChild(
          el('div', { class: 'ep-card-foot' }, [
            catDots,
            el('span', {
              class: 'ep-open-hint',
              text: `${matchedItems.length} 条${linkCount ? ` · ${linkCount} 链` : ''} →`,
            }),
          ])
        );

        const openThis = () => openEpisodeDialog(ep.index);
        card.addEventListener('click', openThis);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openThis();
          }
        });

        grid.appendChild(card);
      }

      section.appendChild(grid);
      feedRoot.appendChild(section);
    }
  }

  function renderItemsView() {
    const rows = filterFlatItems();
    const tokens = getQueryTokens();
    const feedRoot = $('feedRoot');
    feedRoot.replaceChildren();

    $('resultCount').textContent = `共匹配 ${formatNumber(rows.length)} 条跨期 AI 动态`;

    if (!rows.length) {
      $('loadMoreWrap').hidden = true;
      feedRoot.appendChild(
        el('div', { class: 'empty-state', text: '没有找到符合条件的 AI 动态，试试调整关键词或筛选条件。' })
      );
      return;
    }

    const slice = rows.slice(0, state.itemsLimit);
    const list = el('div', { class: 'items-stream' });

    slice.forEach(({ ep, item }, idx) => {
      const card = el('article', {
        class: `news-card${idx >= 8 ? ' deferred-card' : ''}`,
      });

      const epBtn = el('button', {
        type: 'button',
        class: 'news-ep-btn',
        text: `#${padIndex(ep.index)} · ${ep.pubdate} · 查看当期完整周报 →`,
      });
      epBtn.addEventListener('click', () => openEpisodeDialog(ep.index));

      card.appendChild(
        el('div', { class: 'news-card-meta' }, [
          el('span', { class: 'cat-chip', 'data-cat': item.category, text: item.category }),
          epBtn,
        ])
      );

      card.appendChild(
        el('h3', { class: 'news-card-title' }, buildHighlightedNodes(item.heading, tokens))
      );

      card.appendChild(
        el('p', { class: 'news-card-summary' }, buildHighlightedNodes(item.summary, tokens))
      );

      const pills = buildLinkPills(item.links);
      if (pills) card.appendChild(pills);

      list.appendChild(card);
    });

    feedRoot.appendChild(list);

    const remaining = rows.length - slice.length;
    if (remaining > 0) {
      $('loadMoreWrap').hidden = false;
      $('loadMoreBtn').textContent = `继续加载（剩余 ${formatNumber(remaining)} 条）`;
    } else {
      $('loadMoreWrap').hidden = true;
    }
  }

  function renderAll() {
    renderPills();
    $('viewEpisodesBtn').classList.toggle('is-active', state.view === 'episodes');
    $('viewEpisodesBtn').setAttribute('aria-selected', String(state.view === 'episodes'));
    $('viewItemsBtn').classList.toggle('is-active', state.view === 'items');
    $('viewItemsBtn').setAttribute('aria-selected', String(state.view === 'items'));

    if (state.view === 'episodes') {
      renderEpisodesView();
    } else {
      renderItemsView();
    }
  }

  // ---------- Episode Reader Dialog ----------
  const dialog = $('episodeDialog');

  function updateHash(epIndex) {
    const nextHash = epIndex ? `#ep=${epIndex}` : '';
    if (window.location.hash !== nextHash) {
      history.replaceState(null, '', nextHash || window.location.pathname + window.location.search);
    }
  }

  function openEpisodeDialog(epIndex) {
    const ep = state.epByIndex.get(Number(epIndex));
    if (!ep) return;
    state.openEpIndex = ep.index;
    const tokens = getQueryTokens();

    $('dialogBadge').textContent = `#${padIndex(ep.index)}`;
    $('dialogDate').textContent = ep.pubdate;
    $('dialogDuration').textContent = `· ${formatDuration(ep.duration)}`;
    $('dialogTitle').textContent = ep.title;
    $('dialogOverview').textContent = ep.overview;
    $('dialogBiliLink').href = ep.url;
    $('dialogCopyText').textContent = '复制链接';

    const prevBtn = $('dialogPrevBtn');
    const nextBtn = $('dialogNextBtn');
    prevBtn.disabled = !state.epByIndex.has(ep.index - 1);
    nextBtn.disabled = !state.epByIndex.has(ep.index + 1);

    // Group items by category
    const byCat = new Map();
    for (const it of ep.items) {
      if (!byCat.has(it.category)) byCat.set(it.category, []);
      byCat.get(it.category).push(it);
    }

    const activeCats = CATEGORY_ORDER.filter((c) => byCat.has(c));
    const catJump = $('dialogCatJump');
    catJump.replaceChildren();
    const sectionsWrap = $('dialogSections');
    sectionsWrap.replaceChildren();
    activeCats.forEach((cat, idx) => {
      const secId = `dialog-cat-${idx}`;
      const jumpBtn = el('button', {
        type: 'button',
        class: 'cat-chip dialog-cat-btn',
        'data-cat': cat,
        text: `${cat} (${byCat.get(cat).length})`,
      });
      jumpBtn.addEventListener('click', () => {
        const target = document.getElementById(secId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      catJump.appendChild(jumpBtn);

      const sec = el('section', { class: 'dialog-section', id: secId });
      sec.appendChild(
        el('h3', { class: 'dialog-section-head' }, [
          el('span', { class: 'cat-chip', 'data-cat': cat, text: cat }),
          el('span', { text: `${byCat.get(cat).length} 条` }),
        ])
      );

      const ul = el('ul', { class: 'dialog-item-list' });
      for (const it of byCat.get(cat)) {
        const li = el('li', { class: 'dialog-item' });
        li.appendChild(
          el('p', { class: 'dialog-item-title' }, buildHighlightedNodes(it.heading, tokens))
        );
        li.appendChild(
          el('p', { class: 'dialog-item-summary' }, buildHighlightedNodes(it.summary, tokens))
        );
        const pills = buildLinkPills(it.links);
        if (pills) li.appendChild(pills);
        ul.appendChild(li);
      }
      sec.appendChild(ul);
      sectionsWrap.appendChild(sec);
    });

    const repoBase = (state.meta?.repo_url || 'https://github.com/Stxr/weekly-ai-news').replace(/\/$/, '');
    const footer = $('dialogFooter');
    footer.replaceChildren(
      el('span', { text: `本期共收录 ${ep.items.length} 条 AI 动态` }),
      el('span', {}, [
        el('a', {
          href: `${repoBase}/blob/main/${ep.readme_path}`,
          target: '_blank',
          rel: 'noopener noreferrer',
          text: 'Markdown 原页',
        }),
        ep.txt_path ? ' · ' : '',
        ep.txt_path
          ? el('a', {
              href: `${repoBase}/blob/main/${ep.txt_path}`,
              target: '_blank',
              rel: 'noopener noreferrer',
              text: '原始字幕 (TXT)',
            })
          : null,
        ep.srt_path ? ' · ' : '',
        ep.srt_path
          ? el('a', {
              href: `${repoBase}/blob/main/${ep.srt_path}`,
              target: '_blank',
              rel: 'noopener noreferrer',
              text: '时间轴字幕 (SRT)',
            })
          : null,
      ])
    );

    $('dialogBody').scrollTop = 0;
    updateHash(ep.index);
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  // Mandatory Safari fallback for <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    });
  }

  dialog.addEventListener('close', () => {
    state.openEpIndex = null;
    updateHash(null);
  });

  // ---------- Event Bindings ----------
  function bindEvents() {
    $('themeToggle').addEventListener('click', toggleTheme);

    $('openLatestBtn').addEventListener('click', () => {
      if (state.episodes.length) openEpisodeDialog(state.episodes[0].index);
    });

    let searchTimer = null;
    $('searchInput').addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = e.target.value;
        state.itemsLimit = 60;
        renderAll();
      }, 120);
    });

    $('clearSearchBtn').addEventListener('click', () => {
      state.query = '';
      $('searchInput').value = '';
      $('searchInput').focus();
      state.itemsLimit = 60;
      renderAll();
    });

    for (const btn of document.querySelectorAll('.view-btn')) {
      btn.addEventListener('click', () => {
        state.view = btn.dataset.view;
        state.itemsLimit = 60;
        renderAll();
      });
    }

    $('linksOnlyCheck').addEventListener('change', (e) => {
      state.linksOnly = e.target.checked;
      state.itemsLimit = 60;
      renderAll();
    });

    $('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      state.itemsLimit = 60;
      renderAll();
    });

    $('resetFiltersBtn').addEventListener('click', () => {
      state.year = 'all';
      state.category = 'all';
      state.query = '';
      state.linksOnly = false;
      state.sort = 'desc';
      state.itemsLimit = 60;
      $('searchInput').value = '';
      $('linksOnlyCheck').checked = false;
      $('sortSelect').value = 'desc';
      renderAll();
    });

    $('loadMoreBtn').addEventListener('click', () => {
      state.itemsLimit += 60;
      renderItemsView();
    });

    $('dialogCloseBtn').addEventListener('click', () => dialog.close());
    $('dialogPrevBtn').addEventListener('click', () => {
      if (state.openEpIndex && state.epByIndex.has(state.openEpIndex - 1)) {
        openEpisodeDialog(state.openEpIndex - 1);
      }
    });
    $('dialogNextBtn').addEventListener('click', () => {
      if (state.openEpIndex && state.epByIndex.has(state.openEpIndex + 1)) {
        openEpisodeDialog(state.openEpIndex + 1);
      }
    });
    $('dialogCopyBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        $('dialogCopyText').textContent = '已复制 ✓';
        setTimeout(() => { $('dialogCopyText').textContent = '复制链接'; }, 1600);
      } catch {}
    });

    // Global keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (dialog.open) {
        if (e.key === 'ArrowLeft' && state.openEpIndex && state.epByIndex.has(state.openEpIndex - 1)) {
          e.preventDefault();
          openEpisodeDialog(state.openEpIndex - 1);
        } else if (e.key === 'ArrowRight' && state.openEpIndex && state.epByIndex.has(state.openEpIndex + 1)) {
          e.preventDefault();
          openEpisodeDialog(state.openEpIndex + 1);
        }
        return;
      }
      if (e.key === '/' && document.activeElement !== $('searchInput') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        $('searchInput').focus();
      }
    });

    window.addEventListener('hashchange', handleHashRoute);
  }

  function handleHashRoute() {
    const m = window.location.hash.match(/^#ep=(\d+)$/);
    if (m) {
      const idx = Number(m[1]);
      if (state.epByIndex.has(idx) && state.openEpIndex !== idx) {
        openEpisodeDialog(idx);
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }

  // ---------- Bootstrap ----------
  async function init() {
    bindEvents();
    try {
      const res = await fetch('./data.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      state.meta = payload.meta;
      state.episodes = payload.episodes || [];

      for (const ep of state.episodes) {
        ep._headSearch = `${ep.index} ${ep.pubdate} ${ep.title} ${ep.overview} ${ep.highlights}`.toLowerCase();
        state.epByIndex.set(ep.index, ep);
        for (const item of ep.items) {
          const linkText = (item.links || []).map((l) => `${l.label} ${l.url}`).join(' ');
          item._search = `${ep.pubdate} ${ep.title} ${item.category} ${item.entity} ${item.heading} ${item.title} ${item.summary} ${linkText}`.toLowerCase();
          state.flatItems.push({ ep, item });
        }
      }

      renderHero();
      renderAll();
      handleHashRoute();
    } catch (err) {
      $('feedRoot').replaceChildren(
        el('div', { class: 'empty-state', text: `数据加载失败：${err.message}` })
      );
      $('resultCount').textContent = '加载失败';
    }
  }

  init();
})();
