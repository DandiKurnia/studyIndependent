import { Link } from 'react-router-dom';
import { useRef } from 'react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { t } = useLanguage();
  const navbarRef = useRef(null);

  const handleLogout = () => {
    logout();
  };

  return (
    <header
      ref={navbarRef}
      className={`transition-all duration-300 z-50 relative bg-white dark:bg-gray-1000 border-b border-gray-200 dark:border-gray-500`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <h1>
            <Link
              to="/"
              className="font-bold text-2xl md:text-3xl text-gray-800 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              DanbilDad
            </Link>
          </h1>
          <nav className="flex gap-3 md:gap-5 justify-center items-center font-semibold">
            {isAuthenticated ? (
              <>
                <Link
                  to="/"
                  className="hidden sm:block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {t('nav.notes')}
                </Link>
                <Link
                  to="/archive"
                  className="hidden sm:block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {t('nav.archive')}
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 md:px-4 rounded-md text-sm transition-colors cursor-pointer"
                >
                  {t('nav.logout')}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/register"
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {t('nav.register')}
                </Link>
              </>
            )}
            <LanguageToggle />
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
