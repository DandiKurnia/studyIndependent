const STORAGE_KEY = 'bookshelfApp';
let books = [];
let editingId = null;
const btnCancel = document.getElementById('bookFormCancel');
btnCancel.style.display = 'none';

// ===== Storage =====
function saveBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function loadBooks() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    books = JSON.parse(data);
  }
}

// ===== Book =====
function makeBook(title, author, year, isComplete) {
  return {
    id: Date.now(),
    title,
    author,
    year: parseInt(year),
    isComplete,
  };
}

function addBook(book) {
  books.push(book);
  saveBooks();
  renderBooks();
}

function updateBook(id, data) {
  const idx = books.findIndex((b) => b.id == id);
  if (idx > -1) {
    books[idx] = { ...books[idx], ...data };
    saveBooks();
    renderBooks();
  }
}

function removeBook(id) {
  const confirmDelete = confirm(`Apakah anda yakin ingin menghapus buku ini?`);
  if (!confirmDelete) return;
  books = books.filter((b) => b.id != id);
  saveBooks();
  renderBooks();
}

function toggleComplete(id) {
  const book = books.find((b) => b.id == id);
  if (book) {
    book.isComplete = !book.isComplete;
    saveBooks();
    renderBooks();
  }
}

// ===== Render =====
function createBookElement(book) {
  const div = document.createElement('div');
  div.className = 'book-item';
  div.setAttribute('data-bookid', book.id);
  div.setAttribute('data-testid', 'bookItem');

  div.innerHTML = `
    <h3 data-testid="bookItemTitle">${book.title}</h3>
    <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
    <p data-testid="bookItemYear">Tahun: ${book.year}</p>
    <div class="book-actions">
      <button class="btn btn-complete" data-testid="bookItemIsCompleteButton">
        ${book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca'}
      </button>
      <button class="btn btn-delete" data-testid="bookItemDeleteButton">Hapus</button>
      <button class="btn btn-edit" data-testid="bookItemEditButton">Edit</button>
    </div>
  `;

  div
    .querySelector('.btn-complete')
    .addEventListener('click', () => toggleComplete(book.id));
  div
    .querySelector('.btn-delete')
    .addEventListener('click', () => removeBook(book.id));
  div
    .querySelector('.btn-edit')
    .addEventListener('click', () => startEdit(book.id));

  return div;
}

function renderBooks(list = books) {
  const incomplete = document.getElementById('incompleteBookList');
  const complete = document.getElementById('completeBookList');

  incomplete.innerHTML = '';
  complete.innerHTML = '';

  list.forEach((book) => {
    const el = createBookElement(book);
    if (book.isComplete) {
      complete.appendChild(el);
    } else {
      incomplete.appendChild(el);
    }
  });

  if (incomplete.innerHTML === '') {
    incomplete.innerHTML = `<p class="empty-shelf">Tidak ada buku di rak ini.</p>`;
  }
  if (complete.innerHTML === '') {
    complete.innerHTML = `<p class="empty-shelf">Tidak ada buku di rak ini.</p>`;
  }
}

// ===== Form =====
function handleForm(e) {
  e.preventDefault();
  const title = document.getElementById('bookFormTitle').value;
  const author = document.getElementById('bookFormAuthor').value;
  const year = document.getElementById('bookFormYear').value;
  const isComplete = document.getElementById('bookFormIsComplete').checked;

  if (!title || !author || !year) return;

  if (editingId) {
    updateBook(editingId, { title, author, year: parseInt(year), isComplete });
    editingId = null;
  } else {
    addBook(makeBook(title, author, year, isComplete));
  }

  e.target.reset();
  updateFormButton();
}

function handleSearch(e) {
  e.preventDefault();
  const keyword = document
    .getElementById('searchBookTitle')
    .value.toLowerCase();
  const filtered = books.filter((b) => b.title.toLowerCase().includes(keyword));
  renderBooks(filtered);
}

// ===== Edit =====
function startEdit(id) {
  const book = books.find((b) => b.id == id);
  if (!book) return;

  document.getElementById('bookFormTitle').value = book.title;
  document.getElementById('bookFormAuthor').value = book.author;
  document.getElementById('bookFormYear').value = book.year;
  document.getElementById('bookFormIsComplete').checked = book.isComplete;

  editingId = id;
  updateFormButton();

  document.getElementById('bookForm').scrollIntoView({ behavior: 'smooth' });
}

function updateFormButton() {
  const btn = document.getElementById('bookFormSubmit');

  const span = btn.querySelector('span');

  if (editingId) {
    btnCancel.style.display = 'inline';
    btn.firstChild.textContent = 'Update Buku '; // tetap ada span
  } else {
    btnCancel.style.display = 'none';
    const checked = document.getElementById('bookFormIsComplete').checked;
    span.textContent = checked ? 'Selesai dibaca' : 'Belum selesai dibaca';
    btn.firstChild.textContent = 'Masukkan Buku ke rak '; // ubah teks sebelum span
  }
}

function cancelEdit() {
  editingId = null;
  document.getElementById('bookForm').reset();
  updateFormButton();
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  loadBooks();
  renderBooks();

  document.getElementById('bookForm').addEventListener('submit', handleForm);
  document
    .getElementById('searchBook')
    .addEventListener('submit', handleSearch);
  document
    .getElementById('bookFormIsComplete')
    .addEventListener('change', updateFormButton);
});
