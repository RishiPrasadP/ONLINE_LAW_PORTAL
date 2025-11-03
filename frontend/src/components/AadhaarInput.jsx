import React from 'react';
import { useTranslation } from 'react-i18next';

const AadhaarInput = ({ value, onChange }) => {
  const { t } = useTranslation();
  const isValid = /^\d{12}$/.test(value);
  return (
    <div>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={t('aadhaar_placeholder')}
      />
      <small>{isValid ? t('aadhaar_ok') : t('aadhaar_invalid')}</small>
    </div>
  );
};

export default AadhaarInput;