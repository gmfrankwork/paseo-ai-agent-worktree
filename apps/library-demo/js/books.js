(() => {
  const { Library } = window;
  const keyword = document.querySelector('#keyword');
  const availability = document.querySelector('#availability');
  const list = document.querySelector('#book-list');
  const template = document.querySelector('#book-template');
  const count = document.querySelector('#book-count');
  const empty = document.querySelector('#books-empty');
  const reset = document.querySelector('#reset-filter');
  const pageError = document.querySelector('#books-error');
  const addDialog = document.querySelector('#book-dialog');
  const deleteDialog = document.querySelector('#delete-dialog');
  const addForm = document.querySelector('#book-form');
  let selectedId;

  function showError(target, message = '') {
    target.textContent = message;
    target.hidden = !message;
  }

  function borrowedIds(loans) {
    return new Set(loans.filter(loan => loan.returnedAt === null).map(loan => loan.bookId));
  }

  function bookRow(book, borrowed) {
    const row = template.content.firstElementChild.cloneNode(true);
    row.querySelector('strong').textContent = book.title;
    row.querySelector('.book-author').textContent = book.author;
    const cover = row.querySelector('.book-cover');
    let design = 0;
    for (const char of book.title) design = (design * 31 + char.codePointAt(0)) % 6;
    cover.dataset.design = design;
    cover.classList.toggle('arch', design % 2 === 1);

    const status = row.querySelector('.book-status');
    status.textContent = borrowed ? '借阅中' : '在馆';
    status.classList.toggle('borrowed', borrowed);
    const remove = row.querySelector('.remove-book');
    remove.disabled = borrowed;
    remove.title = borrowed ? '请先归还图书，再删除' : `删除《${book.title}》`;
    remove.setAttribute('aria-label', remove.title);
    remove.addEventListener('click', () => {
      selectedId = book.id;
      deleteDialog.querySelector('strong').textContent = book.title;
      openDialog(deleteDialog);
    });
    return row;
  }

  function render() {
    showError(pageError);
    list.replaceChildren();
    empty.hidden = true;
    count.textContent = '';
    try {
      const { books, loans } = Library.read();
      const borrowed = borrowedIds(loans);
      const query = keyword.value.trim().toLowerCase();
      const rows = document.createDocumentFragment();
      for (const book of books) {
        const out = borrowed.has(book.id);
        if (availability.value !== 'all' && availability.value !== (out ? 'borrowed' : 'available')) continue;
        if (![book.title, book.author].some(text => text.toLowerCase().includes(query))) continue;
        rows.append(bookRow(book, out));
      }
      list.append(rows);
      count.textContent = `共 ${list.childElementCount} 本`;
      empty.hidden = list.childElementCount > 0;
      reset.hidden = books.length === 0;
      empty.querySelector('p').textContent = books.length ? '没有符合条件的图书' : '馆藏为空，点击「新增图书」添加第一本书。';
    } catch (error) {
      showError(pageError, error.message);
    }
  }

  function clearFilters() {
    keyword.value = '';
    availability.value = 'all';
  }

  function openDialog(dialog) {
    showError(dialog.querySelector('[role="alert"]'));
    dialog.showModal();
  }

  for (const dialog of [addDialog, deleteDialog]) {
    dialog.querySelector('[type="button"]').addEventListener('click', () => dialog.close());
  }
  document.querySelector('#add-book').addEventListener('click', () => {
    addForm.reset();
    openDialog(addDialog);
  });
  addForm.addEventListener('submit', event => {
    event.preventDefault();
    const title = addForm.elements.namedItem('title').value.trim();
    const author = addForm.elements.namedItem('author').value.trim();
    const errorBox = addDialog.querySelector('[role="alert"]');
    if (!title || !author) return showError(errorBox, '书名和作者不能为空。');
    if (title.length > 100 || author.length > 50) return showError(errorBox, '书名最多 100 字，作者最多 50 字。');
    try {
      Library.update(state => {
        state.books.unshift({ id: Library.id(), title, author });
      });
    } catch (error) {
      return showError(errorBox, error.message);
    }
    addDialog.close();
    clearFilters();
    render();
  });

  document.querySelector('#delete-form').addEventListener('submit', event => {
    event.preventDefault();
    try {
      // 确认期间其他页面可能已借出或删除这本书。
      Library.update(({ books, loans }) => {
        const index = books.findIndex(book => book.id === selectedId);
        if (index < 0) throw new Error('图书已不存在。');
        if (borrowedIds(loans).has(selectedId)) throw new Error('该书正在借阅中，请先归还。');
        books.splice(index, 1);
      });
      deleteDialog.close();
    } catch (error) {
      showError(deleteDialog.querySelector('[role="alert"]'), error.message);
    }
    render();
  });

  keyword.addEventListener('input', render);
  availability.addEventListener('change', render);
  reset.addEventListener('click', () => {
    clearFilters();
    render();
    keyword.focus();
  });
  window.addEventListener('pageshow', render);
  window.addEventListener('storage', render);
  render();
})();
