const express = require('express');
const { nanoid } = require('nanoid');

const app = express();
app.use(express.json());

const books = [];

app.post('/books', (req, res) => {
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = req.body;

  if (!name) {
    return res.status(400).type('application/json').send({
      status: 'fail',
      message: 'Gagal menambahkan buku. Mohon isi nama buku',
    });
  }

  if (readPage > pageCount) {
    return res.status(400).type('application/json').send({
      status: 'fail',
      message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount',
    });
  }

  const id = nanoid(16);
  const insertedAt = new Date().toISOString();
  const updatedAt = insertedAt;
  const finished = pageCount === readPage;

  const newBook = {
    id, name, year, author, summary, publisher,
    pageCount, readPage, finished, reading,
    insertedAt, updatedAt,
  };

  books.push(newBook);

  return res.status(201).type('application/json').send({
    status: 'success',
    message: 'Buku berhasil ditambahkan',
    data: { bookId: id },
  });
});

app.get('/books', (req, res) => {
  const { name, reading, finished } = req.query;
  let filteredBooks = books;

  if (name) {
    filteredBooks = filteredBooks.filter((b) =>
      b.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  if (reading !== undefined) {
    const isReading = reading === '1';
    filteredBooks = filteredBooks.filter((b) => Boolean(b.reading) === isReading);
  }

  if (finished !== undefined) {
    const isFinished = finished === '1';
    filteredBooks = filteredBooks.filter((b) => Boolean(b.finished) === isFinished);
  }

  const mappedBooks = filteredBooks.map(({ id, name, publisher }) => ({
    id, name, publisher,
  }));

  return res.status(200).type('application/json').send({
    status: 'success',
    data: { books: mappedBooks },
  });
});

app.get('/books/:bookId', (req, res) => {
  const { bookId } = req.params;
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return res.status(404).type('application/json').send({
      status: 'fail',
      message: 'Buku tidak ditemukan',
    });
  }

  return res.status(200).type('application/json').send({
    status: 'success',
    data: { book },
  });
});

app.put('/books/:bookId', (req, res) => {
  const { bookId } = req.params;
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = req.body;

  const index = books.findIndex((b) => b.id === bookId);

  if (index === -1) {
    return res.status(404).type('application/json').send({
      status: 'fail',
      message: 'Gagal memperbarui buku. Id tidak ditemukan',
    });
  }

  if (!name) {
    return res.status(400).type('application/json').send({
      status: 'fail',
      message: 'Gagal memperbarui buku. Mohon isi nama buku',
    });
  }

  if (readPage > pageCount) {
    return res.status(400).type('application/json').send({
      status: 'fail',
      message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount',
    });
  }

  const updatedAt = new Date().toISOString();
  const finished = pageCount === readPage;

  books[index] = {
    ...books[index],
    name, year, author, summary, publisher, pageCount,
    readPage, finished, reading, updatedAt,
  };

  return res.status(200).type('application/json').send({
    status: 'success',
    message: 'Buku berhasil diperbarui',
  });
});

app.delete('/books/:bookId', (req, res) => {
  const { bookId } = req.params;
  const index = books.findIndex((b) => b.id === bookId);

  if (index === -1) {
    return res.status(404).type('application/json').send({
      status: 'fail',
      message: 'Buku gagal dihapus. Id tidak ditemukan',
    });
  }

  books.splice(index, 1);

  return res.status(200).type('application/json').send({
    status: 'success',
    message: 'Buku berhasil dihapus',
  });
});

app.use((req, res) => {
  return res.status(404).type('application/json').send({
    status: 'fail',
    message: 'Route tidak ditemukan',
  });
});

const PORT = 9000;
app.listen(PORT, () => {
  console.log(`Server berjalan pada http://localhost:${PORT}`);
});
