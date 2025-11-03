import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from './authSlice';
import AadhaarInput from '../../components/AadhaarInput';
import { useTranslation } from 'react-i18next';

const Login = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [aadhaar, setAadhaar] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(login({ aadhaar, password }));
    if (res.payload?.token) {
      localStorage.setItem('token', res.payload.token);
      alert('Login success');
    }
  };

  return (
    <div>
      <h2>{t('login')}</h2>
      <form onSubmit={onSubmit}>
        <AadhaarInput value={aadhaar} onChange={setAadhaar} />
        <div>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        </div>
        <button type="submit">{t('login')}</button>
      </form>
    </div>
  );
};

export default Login;