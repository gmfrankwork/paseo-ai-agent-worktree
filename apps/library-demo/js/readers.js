(() => {
  const byId = id => document.getElementById(id);
  const search = byId('reader-search');
  const filter = byId('reader-filter');
  const rows = byId('reader-rows');
  const empty = byId('reader-empty');
  const dialog = byId('reader-dialog');
  const nameInput = byId('reader-name');
  const cancel = byId('reader-cancel');
  const submit = byId('reader-submit');
  const confirmation = byId('reader-confirm');
  let target = null;

  function showError(id, message = '') {
    const element = byId(id);
    element.hidden = !message;
    element.textContent = message;
  }

  function readerRow(reader, { active, returned }) {
    const row = document.createElement('tr');
    row.insertCell().textContent = reader.name;
    row.insertCell().textContent = reader.id;
    const current = document.createElement('span');
    current.className = active ? 'badge' : 'muted';
    current.textContent = `${active} 本`;
    row.insertCell().append(current);
    row.insertCell().textContent = `${returned} 本`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'reader-delete';
    button.textContent = '删除';
    button.setAttribute('aria-label', `删除 ${reader.name}，编号 ${reader.id}`);
    button.addEventListener('click', () => openForm(reader));
    row.insertCell().append(button);
    return row;
  }

  function refresh() {
    rows.replaceChildren();
    empty.hidden = true;
    byId('reader-list').hidden = true;
    byId('reader-count').textContent = '';
    showError('reader-error');
    try {
      const { readers, loans } = Library.read();
      const counts = new Map();
      for (const loan of loans) {
        const count = counts.get(loan.readerId) || { active: 0, returned: 0 };
        if (loan.returnedAt === null) count.active++;
        else count.returned++;
        counts.set(loan.readerId, count);
      }
      const query = search.value.trim().toLowerCase();
      for (const reader of readers) {
        if (![reader.name, reader.id].some(text => text.toLowerCase().includes(query))) continue;
        const count = counts.get(reader.id) || { active: 0, returned: 0 };
        if (filter.value === 'active' && !count.active) continue;
        if (filter.value === 'clear' && count.active) continue;
        rows.append(readerRow(reader, count));
      }
      const total = rows.childElementCount;
      byId('reader-count').textContent = `共 ${total} 位读者`;
      byId('reader-list').hidden = total === 0;
      empty.hidden = total !== 0;
      empty.textContent = readers.length ? '没有匹配的读者，请调整搜索或筛选条件。' : '暂无读者，点击「新增读者」开始登记。';
    } catch (error) {
      showError('reader-error', error.message);
    }
  }

  function openForm(reader = null) {
    target = reader;
    showError('reader-form-error');
    byId('reader-title').textContent = reader ? '删除读者' : '新增读者';
    byId('reader-field').hidden = !!reader;
    nameInput.disabled = !!reader;
    nameInput.value = '';
    confirmation.hidden = !reader;
    confirmation.textContent = reader
      ? `确定删除「${reader.name}」吗？\n读者编号：${reader.id}\n删除后无法恢复，已归还的借阅记录会保留。` : '';
    submit.textContent = reader ? '确认删除' : '确认新增';
    submit.classList.toggle('danger', !!reader);
    dialog.showModal();
    (reader ? cancel : nameInput).focus();
  }

  byId('reader-form').addEventListener('submit', event => {
    event.preventDefault();
    try {
      const name = nameInput.value.trim();
      if (!target && (!name || name.length > 40)) {
        nameInput.focus();
        throw new Error('请输入 1 至 40 个字符的读者姓名。');
      }
      Library.update(({ readers, loans }) => {
        if (!target) {
          readers.unshift({ id: Library.id(), name });
          return;
        }
        // 确认期间借阅状态可能在其他标签页改变，以提交时的数据为准。
        const index = readers.findIndex(reader => reader.id === target.id);
        if (index < 0) throw new Error('该读者已不存在。');
        if (loans.some(loan => loan.readerId === target.id && loan.returnedAt === null)) {
          throw new Error('该读者还有未归还的图书，请先归还后再删除。');
        }
        readers.splice(index, 1);
      });
      if (!target) {
        search.value = '';
        filter.value = 'all';
      }
      dialog.close();
      refresh();
    } catch (error) {
      showError('reader-form-error', error.message);
    }
  });

  byId('add-reader').addEventListener('click', () => openForm());
  cancel.addEventListener('click', () => dialog.close());
  search.addEventListener('input', refresh);
  filter.addEventListener('change', refresh);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', refresh);
  refresh();
})();
