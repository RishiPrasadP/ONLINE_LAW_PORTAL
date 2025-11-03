import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './features/auth/Login';
import DocumentUploader from './features/documents/DocumentUploader';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  return (
    <div>
      <label>{t('select_language')}:</label>
      <select value={i18n.language} onChange={e => i18n.changeLanguage(e.target.value)}>
        <option value="en">English</option>
        <option value="hi">हिंदी</option>
      </select>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '1rem' }}>
        <LanguageSwitcher />
        <nav>
          <Link to="/login">Login</Link> | <Link to="/upload">Upload</Link>
        </nav>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/upload" element={<DocumentUploader caseId="OLP-TEST-0001" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;