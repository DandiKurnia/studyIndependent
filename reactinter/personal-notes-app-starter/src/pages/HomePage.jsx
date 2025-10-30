import { getActiveNotes } from '../utils/local-data.js';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils/index.js';

export default function HomePage() {
  const [notes, setNotes] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');

  // Load active notes on component mount
  useEffect(() => {
    setNotes(getActiveNotes());
  }, []);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  return (
    <>
      <section className="homepage">
        <h2>Catatan Aktif</h2>
        <section className="search-bar">
          <input
            type="text"
            placeholder="Cari berdasarkan judul ...."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </section>
        {filteredNotes.length > 0 ? (
          <section className="notes-list">
            {filteredNotes.map((note) => (
              <article className="note-item" key={note.id}>
                <h3 className="note-title">
                  <Link to={`/notes/${note.id}`}>{note.title}</Link>
                </h3>
                <p className="note-body">{note.body}</p>
                <p className="note-createdAt">
                  {showFormattedDate(note.createdAt)}
                </p>
              </article>
            ))}
          </section>
        ) : (
          <section className="notes-list-empty">
            <p className="notes-list__empty">Tidak ada catatan</p>
          </section>
        )}
      </section>
      <div className="homepage__action">
        <Link to="/add" className="action" title="Tambah">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth={0}
            viewBox="0 0 24 24"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path fill="none" d="M0 0h24v24H0V0z"></path>
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path>
          </svg>
        </Link>
      </div>
    </>
  );
}
