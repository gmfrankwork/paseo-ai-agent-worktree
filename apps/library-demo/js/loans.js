(() => {
  const byId = id => document.getElementById(id);
  const dialog = byId('loan-dialog');
  const book = byId('book');
  const reader = byId('reader');
  const query = byId('query');
  const status = byId('status');
  const time = new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  let data;
  let bookNumbers, readerNumbers;
  let returnId = null;

  function cell(row, text, label) {
    const td = row.insertCell();
    td.textContent = text;
    if (label) td.dataset.label = label;
    return td;
  }

  function addNumber(td, number) {
    if (!number) return;
    const note = document.createElement('small');
    note.className = 'loan-number muted';
    note.textContent = number;
    td.append(note);
  }

  function render() {
    if (!data) return;
    const keyword = query.value.trim().toLowerCase();
    const matches = data.loans.filter(loan => {
      const state = loan.returnedAt === null ? 'open' : 'closed';
      return (status.value === 'all' || status.value === state) &&
        [loan.bookTitle, loan.readerName].some(value => value.toLowerCase().includes(keyword));
    }).sort((a, b) => Date.parse(b.borrowedAt) - Date.parse(a.borrowedAt));

    const records = byId('records');
    records.replaceChildren();
    for (const loan of matches) {
      const row = records.insertRow();
      const open = loan.returnedAt === null;
      const title = cell(row, loan.bookTitle);
      const name = cell(row, loan.readerName, '读者');
      if (open) {
        addNumber(title, bookNumbers.get(loan.bookId));
        addNumber(name, readerNumbers.get(loan.readerId));
      }
      cell(row, time.format(new Date(loan.borrowedAt)), '借出时间');
      cell(row, open ? '—' : time.format(new Date(loan.returnedAt)), '归还时间');
      const badge = document.createElement('span');
      badge.className = open ? 'badge loan-open' : 'badge';
      badge.textContent = open ? '借阅中' : '已归还';
      cell(row, '').append(badge);
      const actions = cell(row, '');
      if (open) {
        const button = document.createElement('button');
        button.className = 'btn';
        button.textContent = '归还';
        button.addEventListener('click', () => showDialog(loan));
        actions.append(button);
      }
    }
    byId('loan-count').textContent = `共 ${matches.length} 条记录`;
    byId('loan-list').hidden = !matches.length;
    byId('loan-empty').hidden = !!matches.length;
    byId('loan-empty').textContent = data.loans.length
      ? '未找到匹配的记录，请调整搜索或筛选条件。' : '暂无借阅记录，点击「登记借阅」开始。';
  }

  // 同名时增加编号，后缀冲突则展示完整编号。借出中的书也参与消歧。
  const bookLabel = item => `${item.title} · ${item.author}`;
  const readerLabel = item => item.name;

  function duplicateNumbers(items, labelOf) {
    const groups = new Map();
    for (const item of items) {
      const label = labelOf(item);
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(item.id);
    }
    const numbers = new Map();
    for (const ids of groups.values()) {
      if (ids.length < 2) continue;
      for (const id of ids) {
        const suffix = id.slice(-6);
        const conflict = ids.some(other => other !== id && other.slice(-6) === suffix);
        numbers.set(id, `编号 ${conflict ? id : suffix}`);
      }
    }
    return numbers;
  }

  function fillOptions(select, items, labelOf, numbers, placeholder, unavailable = new Set()) {
    const previous = select.value;
    select.replaceChildren(new Option(placeholder, ''));
    for (const item of items) {
      if (unavailable.has(item.id)) continue;
      const number = numbers.get(item.id);
      const label = labelOf(item);
      select.add(new Option(number ? `${number} · ${label}` : label, item.id));
    }
    select.value = previous;
    if (select.selectedIndex < 0) select.selectedIndex = 0;
  }

  function refreshDialog() {
    const returning = returnId !== null;
    byId('loan-fields').hidden = returning;
    byId('return-detail').hidden = !returning;
    book.disabled = reader.disabled = returning;
    byId('loan-heading').textContent = returning ? '归还图书' : '登记借阅';
    byId('confirm').textContent = returning ? '确认归还' : '确认借出';
    if (returning) {
      const loan = data.loans.find(item => item.id === returnId);
      const open = loan?.returnedAt === null;
      byId('return-detail').textContent = open
        ? [`确认归还《${loan.bookTitle}》？`, bookNumbers.get(loan.bookId),
          `读者：${loan.readerName}`, readerNumbers.get(loan.readerId)].filter(Boolean).join('\n')
        : '该记录已归还或不存在。';
      byId('confirm').disabled = !open;
      return;
    }
    const busy = new Set(data.loans.filter(item => item.returnedAt === null).map(item => item.bookId));
    fillOptions(book, data.books, bookLabel, bookNumbers, '请选择图书', busy);
    fillOptions(reader, data.readers, readerLabel, readerNumbers, '请选择读者');
    byId('loan-hint').textContent = book.length === 1 ? '暂无可借图书，请先添加图书或办理归还。'
      : reader.length === 1 ? '暂无读者，请先添加读者。' : '仅列出可借图书，借出时间将自动记录。';
    byId('confirm').disabled = book.length === 1 || reader.length === 1;
  }

  function showDialog(loan) {
    returnId = loan?.id ?? null;
    book.value = reader.value = '';
    byId('loan-error').textContent = '';
    refreshDialog();
    dialog.showModal();
  }

  function refresh() {
    try {
      data = window.Library.read();
      bookNumbers = duplicateNumbers(data.books, item => item.title);
      readerNumbers = duplicateNumbers(data.readers, readerLabel);
      render();
      if (dialog.open) refreshDialog();
      byId('load-error').textContent = '';
      byId('new-loan').disabled = false;
    } catch (error) {
      data = null;
      dialog.close();
      byId('new-loan').disabled = true;
      byId('loan-list').hidden = byId('loan-empty').hidden = true;
      byId('loan-count').textContent = '';
      byId('load-error').textContent = error.message;
    }
  }

  function save(state) {
    const now = new Date().toISOString();
    if (returnId !== null) {
      const loan = state.loans.find(item => item.id === returnId);
      if (!loan) throw new Error('借阅记录不存在。');
      if (loan.returnedAt !== null) throw new Error('该图书已归还，请勿重复操作。');
      loan.returnedAt = now;
      return;
    }
    const selectedBook = state.books.find(item => item.id === book.value);
    const selectedReader = state.readers.find(item => item.id === reader.value);
    if (!selectedBook) throw new Error('图书不存在，请重新选择。');
    if (!selectedReader) throw new Error('读者不存在，请重新选择。');
    if (state.loans.some(item => item.bookId === selectedBook.id && item.returnedAt === null)) {
      throw new Error('该图书已借出，请重新选择。');
    }
    state.loans.push({
      id: window.Library.id(), bookId: selectedBook.id, readerId: selectedReader.id,
      bookTitle: selectedBook.title, readerName: selectedReader.name, borrowedAt: now, returnedAt: null
    });
  }

  byId('loan-form').addEventListener('submit', event => {
    event.preventDefault();
    try {
      window.Library.update(save);
      dialog.close();
      query.value = '';
      status.value = 'all';
    } catch (error) {
      byId('loan-error').textContent = error.message;
    }
    refresh();
  });
  byId('new-loan').addEventListener('click', () => showDialog());
  byId('cancel').addEventListener('click', () => dialog.close());
  query.addEventListener('input', render);
  status.addEventListener('change', render);
  window.addEventListener('storage', refresh);
  window.addEventListener('pageshow', refresh);
  refresh();
})();
