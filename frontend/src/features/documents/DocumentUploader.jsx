import React, { useState } from 'react';
import api from '../../services/api';
import { useTranslation } from 'react-i18next';

const DocumentUploader = ({ caseId }) => {
  const { t } = useTranslation();
  const [file, setFile] = useState(null);

  const onUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert('Select a file');
    const form = new FormData();
    form.append('file', file);
    form.append('caseId', caseId);
    const res = await api.post('/documents/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    alert('Uploaded: ' + res.data.doc.filename);
  };

  return (
    <div>
      <h3>{t('upload_document')}</h3>
      <form onSubmit={onUpload}>
        <input type="file" onChange={e => setFile(e.target.files[0])} />
        <button type="submit">{t('upload_document')}</button>
      </form>
    </div>
  );
};

export default DocumentUploader;