(() => {
  'use strict';
  const key = 'shuyu.library.v1';
  function id() {
    return Array.from(crypto.getRandomValues(new Uint8Array(16)), byte =>
      byte.toString(16).padStart(2, '0')).join('');
  }

  function sample() {
    const books = [
      ['山谷来信', '林知夏'], ['一座岛的四季', '沈澄'], ['远方的灯塔', '江照'],
      ['林间观鸟手记', '方小满'], ['雨后的旧书店', '许栖'], ['星河漫游指南', '顾野'],
      ['与风同行', '唐溪'], ['植物的时间', '陆清禾'], ['慢行小城', '夏牧'],
      ['海边的邮局', '白帆'], ['月亮的背面花园', '宋弦'], ['纸上群山', '简时']
    ].map(([title, author]) => ({ id: id(), title, author }));
    const readers = ['周雨桐', '陈沐阳', '林晓舟', '叶知遥', '宋可欣', '许安然']
      .map(name => ({ id: id(), name }));
    const now = Date.now();
    const ago = hours => new Date(now - hours * 3600000).toISOString();
    const loans = [[0, 0, 1], [1, 1, 5, 2], [2, 2, 25], [3, 3, 46],
      [4, 4, 73, 19], [5, 5, 98], [0, 3, 168, 48]].map(([b, r, start, end]) => ({
        id: id(), bookId: books[b].id, readerId: readers[r].id,
        bookTitle: books[b].title, readerName: readers[r].name,
        borrowedAt: ago(start), returnedAt: end == null ? null : ago(end)
      }));
    return { books, readers, loans };
  }

  function isIsoTimestamp(value) {
    // Require the exact format written by Date.toISOString(), including a valid calendar date.
    return typeof value === 'string' && new Date(value).toJSON() === value;
  }

  // Historical snapshots may outlive a book or reader. Only open loans require both.
  function validate(state) {
    const invalid = () => { throw new Error('图书馆数据格式异常，请检查本地数据。'); };
    function records(list, fields) {
      if (!Array.isArray(list)) invalid();
      const ids = new Set();
      for (const item of list) {
        if (!item || fields.some(f => typeof item[f] !== 'string' || !item[f].trim()) || ids.has(item.id)) invalid();
        ids.add(item.id);
      }
      return ids;
    }
    const books = records(state?.books, ['id', 'title', 'author']);
    const readers = records(state.readers, ['id', 'name']);
    records(state.loans, ['id', 'bookId', 'readerId', 'bookTitle', 'readerName', 'borrowedAt']);
    const open = new Set();
    for (const loan of state.loans) {
      if (!isIsoTimestamp(loan.borrowedAt)) invalid();
      if (loan.returnedAt !== null) {
        if (!isIsoTimestamp(loan.returnedAt)) invalid();
      } else {
        if (!books.has(loan.bookId) || !readers.has(loan.readerId) || open.has(loan.bookId)) invalid();
        open.add(loan.bookId);
      }
    }
    return state;
  }

  function load() {
    let raw;
    try { raw = localStorage.getItem(key); }
    catch { throw new Error('无法访问本地数据，请允许浏览器保存网站数据。'); }
    if (raw === null) return null;
    let state;
    try { state = JSON.parse(raw); }
    catch { throw new Error('本地数据无法解析，原始内容已保留。'); }
    return validate(state);
  }

  function save(state) {
    const raw = JSON.stringify(state);
    validate(JSON.parse(raw));
    try { localStorage.setItem(key, raw); }
    catch { throw new Error('保存失败，请检查浏览器存储权限和剩余空间。'); }
    return state;
  }

  function read() { return load() ?? save(sample()); }
  function update(fn) {
    const state = load() ?? sample();
    const result = fn(state);
    if (typeof result?.then === 'function') throw new Error('请使用同步操作更新数据。');
    return save(state);
  }
  window.Library = { read, update, id };
  // Let each page display read errors in its own UI without blocking navigation.
  try { read(); } catch { /* Keep unreadable storage intact. */ }

  const shell = document.getElementById('shell');
  if (!shell) return;
  const pages = [
    ['index', '首页概览', '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'],
    ['books', '图书管理', '<path d="M3 4h5v16H3zM8 4h5v16H8zM14 5l4-1 4 15-4 1zM4 8h3m2 8h3"/>'],
    ['readers', '读者管理', '<circle cx="9" cy="8" r="4"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M16 4a4 4 0 0 1 0 8m2 3q4 1 4 5"/>'],
    ['loans', '借阅管理', '<path d="M3 7h17l-4-4M21 17H4l4 4"/>']
  ];
  const current = location.pathname.split('/').pop() || 'index.html';
  shell.innerHTML = `
    <a class="shuyu-logo" href="index.html">
      <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
        <circle cx="21" cy="12" r="8" fill="#efbb69"/>
        <path fill="#fcf8e9" stroke="#173f37" stroke-width="2" d="M2 12q11 0 19 9 8-9 19-9v20q-10 0-19 7-9-7-19-7z"/>
        <path fill="none" stroke="#173f37" stroke-width="2" d="M21 21v18M3 26q10 0 18 8 8-8 18-8"/>
      </svg>书屿
    </a>
    <nav aria-label="主导航">${pages.map(([file, name, icon]) => `
      <a href="${file}.html" ${current === file + '.html' ? 'aria-current="page"' : ''}>
        <svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${name}
      </a>`).join('')}
    </nav>
    <div class="shuyu-note">数据保存在当前浏览器</div>`;
})();
