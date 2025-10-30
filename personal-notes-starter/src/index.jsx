import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getInitialData, showFormattedDate } from './utils/index.js';

// import style
import './styles/style.css';

const Index = () => {
  const [notes, setNotes] = useState(getInitialData());
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');

  const handleAddNote = (e) => {
    e.preventDefault();
    if (title.trim() == '' || body.trim() == '') return;

    const newNote = {
      id: +new Date(),
      title,
      body,
      archived: false,
      createdAt: new Date().toISOString(),
    };

    setNotes([newNote, ...notes]);
    setTitle('');
    setBody('');
  };

  const handleDelete = (id) => {
    const newNotes = notes.filter((note) => note.id !== id);
    setNotes(newNotes);
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  const handleArchive = (id) => {
    const newNotes = filteredNotes.map((note) => {
      if (note.id === id) {
        return { ...note, archived: !note.archived };
      }
      return note;
    });
    setNotes(newNotes);
  };

  return (
    <div className="note-app">
      <div className="note-app__header">
        <h1>Note DanBilDad</h1>

        <div className="note-search">
          <input
            type="text"
            placeholder="Cari catatan..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
      </div>

      <div className="note-app__body">
        <div className="note-input">
          <h2>Buat Catatan</h2>
          <form onSubmit={handleAddNote}>
            <div className="note-input__title__char-limit">
              Sisa Karakter: {50 - title.length}
            </div>
            <input
              type="text"
              placeholder="Judul Catatan"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength="50"
              required
            />
            <textarea
              placeholder="Tulis catatanmu di sini..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
            ></textarea>
            <button type="submit">Tambah</button>
          </form>
        </div>

        <h2>Daftar Catatan</h2>
        {filteredNotes.filter((note) => !note.archived).length > 0 ? (
          <div className="notes-list">
            {filteredNotes
              .filter((note) => !note.archived)
              .map((note) => (
                <div className="note-item" key={note.id}>
                  <div className="note-item__content">
                    <h3 className="note-item__title">{note.title}</h3>
                    <p className="note-item__date">
                      {showFormattedDate(note.createdAt)}
                    </p>
                    <p className="note-item__body">{note.body}</p>
                  </div>
                  <div className="note-item__action">
                    <button
                      className="note-item__delete-button"
                      onClick={() => handleDelete(note.id)}
                    >
                      Hapus
                    </button>
                    <button
                      className="note-item__archive-button"
                      onClick={() => handleArchive(note.id)}
                    >
                      Arsipkan
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <p className="notes-list__empty-message">Tidak Ada Catatan</p>
        )}
        <h2>Arsip</h2>
        {filteredNotes.filter((note) => note.archived).length > 0 ? (
          <div className="notes-list">
            {filteredNotes
              .filter((note) => note.archived)
              .map((note) => (
                <div className="note-item" key={note.id}>
                  <div className="note-item__content">
                    <h3 className="note-item__title">{note.title}</h3>
                    <p className="note-item__date">
                      {showFormattedDate(note.createdAt)}
                    </p>
                    <p className="note-item__body">{note.body}</p>
                  </div>
                  <div className="note-item__action">
                    <button
                      className="note-item__delete-button"
                      onClick={() => handleDelete(note.id)}
                    >
                      Hapus
                    </button>
                    <button
                      className="note-item__archive-button"
                      onClick={() => handleArchive(note.id)}
                    >
                      Pindahkan
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <p className="notes-list__empty-message">Tidak Ada Catatan</p>
        )}
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<Index />);
