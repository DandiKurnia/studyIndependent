import { useEffect, useState } from 'react';
import { LanguageContext } from './language';

// Translation data
const translations = {
  en: {
    // Navigation
    'nav.notes': 'Notes',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'nav.logout': 'Logout',
    'nav.archive': 'Archive',

    // Pages
    'notes.title': 'Welcome back, {name}!',
    'notes.subtitle': 'Here are your active notes.',
    'notes.noNotes': 'No notes yet',
    'notes.getStarted': 'Get started by creating your first note.',
    'notes.failedToLoad': 'Failed to load notes',
    'notes.loading': 'Loading notes...',

    // Archive page
    'archive.title': 'Archived Notes',
    'archive.subtitle':
      'Your archived notes are stored here. You can restore or delete them.',
    'archive.noNotes': 'No archived notes yet',
    'archive.description': 'Notes you archive will appear here.',
    'archive.loading': 'Loading archived notes...',
    'archive.failedToLoad': 'Failed to load archived notes',

    // Add note page
    'addNote.title': 'Create New Note',
    'addNote.subtitle': 'Add a new note to your collection',
    'addNote.titleField': 'Title',
    'addNote.contentField': 'Content',
    'addNote.titlePlaceholder': 'Enter note title...',
    'addNote.contentPlaceholder': 'Write your note content here...',
    'addNote.creating': 'Creating Note...',
    'addNote.create': 'Create Note',
    'addNote.cancel': 'Cancel',
    'addNote.creatingAs': 'Creating note as:',
    'addNote.titleRequired': 'Title is required',
    'addNote.contentRequired': 'Note content is required',
    'addNote.failed': 'Failed to create note. Please try again.',
    'addNote.error': 'An error occurred. Please try again.',
    'addNote.characters': 'characters',

    // Note detail page
    'noteDetail.loading': 'Loading note...',
    'noteDetail.error': 'Error',
    'noteDetail.notFound': 'Note Not Found',
    'noteDetail.notFoundDesc': "The note you're looking for doesn't exist.",
    'noteDetail.backToNotes': 'Back to Notes',
    'noteDetail.created': 'Created:',
    'noteDetail.archived': 'Archived',
    'noteDetail.archive': 'Archive',
    'noteDetail.unarchive': 'Unarchive',
    'noteDetail.delete': 'Delete',
    'noteDetail.noteId': 'Note ID:',
    'noteDetail.owner': 'Owner:',

    // Login page
    'login.title': 'Sign in to your account',
    'login.or': 'or',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.emailPlaceholder': 'Enter your email',
    'login.passwordPlaceholder': 'Enter your password',
    'login.signIn': 'Sign In',
    'login.signing': 'Signing in...',
    'login.noAccount': "Don't have an account?",
    'login.signUp': 'Sign up',
    'login.emailRequired': 'Email is required',
    'login.passwordRequired': 'Password is required',
    'login.invalidEmail': 'Please enter a valid email',
    'login.failedToLogin': 'Failed to login. Please try again',

    // Register page
    'register.title': 'Create your account',
    'register.or': 'or',
    'register.name': 'Full Name',
    'register.email': 'Email',
    'register.password': 'Password',
    'register.confirmPassword': 'Confirm Password',
    'register.namePlaceholder': 'Enter your full name',
    'register.emailPlaceholder': 'Enter your email',
    'register.passwordPlaceholder': 'Enter your password',
    'register.confirmPasswordPlaceholder': 'Confirm your password',
    'register.signUp': 'Sign Up',
    'register.signing': 'Creating account...',
    'register.haveAccount': 'Already have an account?',
    'register.signIn': 'Sign in',
    'register.nameRequired': 'Name is required',
    'register.emailRequired': 'Email is required',
    'register.passwordRequired': 'Password is required',
    'register.confirmPasswordRequired': 'Please confirm your password',
    'register.invalidEmail': 'Please enter a valid email',
    'register.passwordLength': 'Password must be at least 6 characters',
    'register.passwordMismatch': 'Passwords do not match',
    'register.registrationFailed': 'Registration failed. Please try again.',
    'register.successful': 'Registration successful!',
    'register.successfulDesc':
      'Your account has been created. Redirecting to login page...',

    // Actions
    'action.viewDetails': 'View details',
    'action.archiveNote': 'Archive note',
    'action.restoreNote': 'Restore note',
    'action.deleteNote': 'Delete note',
    'action.failedToDelete': 'Failed to delete note',
    'action.failedToArchive': 'Failed to archive note',
    'action.failedToUnarchive': 'Failed to unarchive note',
    'action.deleteConfirm': 'Are you sure you want to delete this note?',
    'action.errorDeleting': 'An error occurred while deleting the note',
    'action.errorArchiving': 'An error occurred while archiving the note',
    'action.errorUnarchiving': 'An error occurred while unarchiving the note',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.required': '*',
    'common.characters': 'characters',
  },
  id: {
    // Navigation
    'nav.notes': 'Catatan',
    'nav.login': 'Masuk',
    'nav.register': 'Daftar',
    'nav.logout': 'Keluar',
    'nav.archive': 'Arsip',

    // Pages
    'notes.title': 'Selamat datang kembali, {name}!',
    'notes.subtitle': 'Berikut adalah catatan aktif Anda.',
    'notes.noNotes': 'Belum ada catatan',
    'notes.getStarted': 'Mulai dengan membuat catatan pertama Anda.',
    'notes.failedToLoad': 'Gagal memuat catatan',
    'notes.loading': 'Memuat catatan...',

    // Archive page
    'archive.title': 'Catatan Terarsip',
    'archive.subtitle':
      'Catatan terarsip Anda disimpan di sini. Anda dapat memulihkan atau menghapusnya.',
    'archive.noNotes': 'Belum ada catatan terarsip',
    'archive.description': 'Catatan yang Anda arsipkan akan muncul di sini.',
    'archive.loading': 'Memuat catatan terarsip...',
    'archive.failedToLoad': 'Gagal memuat catatan terarsip',

    // Add note page
    'addNote.title': 'Buat Catatan Baru',
    'addNote.subtitle': 'Tambahkan catatan baru ke koleksi Anda',
    'addNote.titleField': 'Judul',
    'addNote.contentField': 'Konten',
    'addNote.titlePlaceholder': 'Masukkan judul catatan...',
    'addNote.contentPlaceholder': 'Tulis konten catatan Anda di sini...',
    'addNote.creating': 'Membuat Catatan...',
    'addNote.create': 'Buat Catatan',
    'addNote.cancel': 'Batal',
    'addNote.creatingAs': 'Membuat catatan sebagai:',
    'addNote.titleRequired': 'Judul diperlukan',
    'addNote.contentRequired': 'Konten catatan diperlukan',
    'addNote.failed': 'Gagal membuat catatan. Silakan coba lagi.',
    'addNote.error': 'Terjadi kesalahan. Silakan coba lagi.',
    'addNote.characters': 'karakter',

    // Note detail page
    'noteDetail.loading': 'Memuat catatan...',
    'noteDetail.error': 'Kesalahan',
    'noteDetail.notFound': 'Catatan Tidak Ditemukan',
    'noteDetail.notFoundDesc': 'Catatan yang Anda cari tidak ada.',
    'noteDetail.backToNotes': 'Kembali ke Catatan',
    'noteDetail.created': 'Dibuat:',
    'noteDetail.archived': 'Terarsip',
    'noteDetail.archive': 'Arsipkan',
    'noteDetail.unarchive': 'Pulihkan',
    'noteDetail.delete': 'Hapus',
    'noteDetail.noteId': 'ID Catatan:',
    'noteDetail.owner': 'Pemilik:',

    // Login page
    'login.title': 'Masuk ke akun Anda',
    'login.or': 'atau',
    'login.subtitle': 'Selamat datang kembali! Silakan masuk untuk melanjutkan',
    'login.email': 'Email',
    'login.password': 'Kata Sandi',
    'login.emailPlaceholder': 'Masukkan email Anda',
    'login.passwordPlaceholder': 'Masukkan kata sandi Anda',
    'login.signIn': 'Masuk',
    'login.signing': 'Sedang masuk...',
    'login.noAccount': 'Tidak punya akun?',
    'login.signUp': 'Daftar',
    'login.emailRequired': 'Email diperlukan',
    'login.passwordRequired': 'Kata sandi diperlukan',
    'login.invalidEmail': 'Silakan masukkan email yang valid',
    'login.failedToLogin': 'Gagal masuk. Silakan coba lagi.',

    // Register page
    'register.title': 'Buat akun Anda',
    'register.or': 'atau',
    'register.name': 'Nama Lengkap',
    'register.email': 'Email',
    'register.password': 'Kata Sandi',
    'register.confirmPassword': 'Konfirmasi Kata Sandi',
    'register.namePlaceholder': 'Masukkan nama lengkap Anda',
    'register.emailPlaceholder': 'Masukkan email Anda',
    'register.passwordPlaceholder': 'Masukkan kata sandi Anda',
    'register.confirmPasswordPlaceholder': 'Konfirmasi kata sandi Anda',
    'register.signUp': 'Daftar',
    'register.signing': 'Membuat akun...',
    'register.haveAccount': 'Sudah punya akun?',
    'register.signIn': 'Masuk',
    'register.nameRequired': 'Nama diperlukan',
    'register.emailRequired': 'Email diperlukan',
    'register.passwordRequired': 'Kata sandi diperlukan',
    'register.confirmPasswordRequired': 'Silakan konfirmasi kata sandi Anda',
    'register.invalidEmail': 'Silakan masukkan email yang valid',
    'register.passwordLength': 'Kata sandi harus minimal 6 karakter',
    'register.passwordMismatch': 'Kata sandi tidak cocok',
    'register.registrationFailed': 'Pendaftaran gagal. Silakan coba lagi.',
    'register.successful': 'Pendaftaran berhasil!',
    'register.successfulDesc':
      'Akun Anda telah berhasil dibuat. Mengalihkan ke halaman masuk...',

    // Actions
    'action.viewDetails': 'Lihat detail',
    'action.archiveNote': 'Arsipkan catatan',
    'action.restoreNote': 'Pulihkan catatan',
    'action.deleteNote': 'Hapus catatan',
    'action.failedToDelete': 'Gagal menghapus catatan',
    'action.failedToArchive': 'Gagal mengarsipkan catatan',
    'action.failedToUnarchive': 'Gagal memulihkan catatan',
    'action.deleteConfirm': 'Apakah Anda yakin ingin menghapus catatan ini?',
    'action.errorDeleting': 'Terjadi kesalahan saat menghapus catatan',
    'action.errorArchiving': 'Terjadi kesalahan saat mengarsipkan catatan',
    'action.errorUnarchiving': 'Terjadi kesalahan saat memulihkan catatan',

    // Common
    'common.loading': 'Memuat...',
    'common.error': 'Terjadi kesalahan',
    'common.required': '*',
    'common.characters': 'karakter',
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Check localStorage first, then default to 'en'
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage || 'en';
  });

  useEffect(() => {
    // Update localStorage when language changes
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'id' : 'en'));
  };

  // Translation function
  const t = (key, params = {}) => {
    let translation = translations[language][key] || key;

    // Replace parameters in translation
    Object.keys(params).forEach((param) => {
      translation = translation.replace(`{${param}}`, params[param]);
    });

    return translation;
  };

  const value = {
    language,
    translations: translations[language],
    toggleLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
