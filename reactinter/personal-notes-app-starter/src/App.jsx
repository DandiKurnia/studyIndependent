import { Routes, Route, Link } from 'react-router-dom';
import ArchivePage from './pages/ArchivePage.jsx';
import AddNotePage from './pages/AddNotePage.jsx';
import HomePage from './pages/homePage.jsx';
import DetailPage from './pages/detailPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>
          <Link to="/">DanBilDad</Link>
        </h1>
        <nav className="navigation">
          <ul>
            <li>
              <Link to="/archives">Arsip</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/notes/:id" element={<DetailPage />} />
          <Route path="/archives" element={<ArchivePage />} />
          <Route path="/add" element={<AddNotePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
export default App;
