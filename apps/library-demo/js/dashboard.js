(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const date = new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' });
  const heading = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'full' });

  function render() {
    byId('today').textContent = heading.format(new Date());
    const rows = byId('recent');
    rows.replaceChildren();
    const error = byId('error');
    error.hidden = true;
    try {
      const { books, readers, loans } = Library.read();
      byId('books').textContent = books.length;
      byId('readers').textContent = readers.length;
      byId('open').textContent = loans.filter(loan => loan.returnedAt === null).length;
      byId('total').textContent = loans.length;
      if (!loans.length) {
        const cell = rows.insertRow().insertCell();
        cell.colSpan = 4;
        cell.className = 'muted';
        cell.textContent = '暂无借阅记录';
      }
      loans.sort((a, b) => Date.parse(b.borrowedAt) - Date.parse(a.borrowedAt));
      for (const loan of loans.slice(0, 5)) {
        const row = rows.insertRow();
        row.insertCell().textContent = loan.bookTitle;
        row.insertCell().textContent = loan.readerName;
        row.insertCell().textContent = date.format(new Date(loan.borrowedAt));
        const badge = document.createElement('span');
        badge.className = loan.returnedAt ? 'badge returned' : 'badge';
        badge.textContent = loan.returnedAt ? '已归还' : '借阅中';
        row.insertCell().append(badge);
      }
    } catch (err) {
      for (const number of document.querySelectorAll('.stats strong')) number.textContent = '—';
      error.textContent = err.message;
      error.hidden = false;
    }
  }
  render();
  window.addEventListener('pageshow', render);
  window.addEventListener('storage', render);
})();
