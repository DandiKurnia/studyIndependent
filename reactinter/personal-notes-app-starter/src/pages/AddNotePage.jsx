import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/local-data.js';

export default function AddNotePage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() || body.trim()) {
      addNote({
        title: title.trim() || '(untitled)',
        body: body.trim(),
      });
      navigate('/');
    }
  };

  return (
    <section className="add-new-page">
      <div className="add-new-page__input">
        <form onSubmit={handleSubmit}>
          <input
            className="add-new-page__input__title"
            type="text"
            placeholder="Catatan Rahasia ..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <textarea
            className="add-new-page__input__body"
            placeholder="Sebernatnya saya adalah ..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows="10"
          />
        </form>
      </div>
      <div className="add-new-page__action">
        <button
          className="action"
          type="submit"
          title="Simpan"
          onClick={handleSubmit}
        >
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
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path>
          </svg>
        </button>
      </div>
    </section>
  );
}
