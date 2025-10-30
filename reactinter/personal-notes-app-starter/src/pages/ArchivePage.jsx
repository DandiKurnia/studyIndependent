import { getArchivedNotes } from '../utils/local-data.js';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils/index.js';

export default function ArchivePage() {
  const [notes, setNotes] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');

  // Load archived notes on component mount
  useEffect(() => {
    setNotes(getArchivedNotes());
  }, []);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  return (
    <>
      <section className="homepage">
        <h2>Catatan Arsip</h2>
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
            <p className="notes-list__empty">Tidak ada catatan arsip</p>
          </section>
        )}
      </section>
    </>
  );
}
