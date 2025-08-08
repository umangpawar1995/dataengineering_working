import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoginHeader from '../../pages/user-login/components/LoginHeader';
import LoginForm from '../../pages/user-login/components/LoginForm';
import SocialLogin from '../../pages/user-login/components/SocialLogin';
import RegistrationForm from '../../pages/user-registration/components/RegistrationForm';
import SocialRegistration from '../../pages/user-registration/components/SocialRegistration';

const AuthModal = ({ open, initialMode = 'login', onClose }) => {
  const navigate = useNavigate();
  const { user, loading, signIn, signUp } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError('');
      setSuccess('');
    }
  }, [open, initialMode]);

  useEffect(() => {
    if (user && open) {
      onClose?.();
      // admin redirect
      const role = (user?.user_metadata?.role) || ''
      if (role === 'admin') {
        navigate('/admin-dashboard', { replace: true });
      } else {
        navigate('/questions-preparation-hub', { replace: true });
      }
    }
  }, [user, open, navigate, onClose]);

  if (!open) return null;

  const handleLogin = async (formData) => {
    setSubmitting(true);
    setError('');
    try {
      const { error } = await signIn(formData.email, formData.password);
      if (error) setError(error.message || 'Login failed.');
    } catch (e) {
      setError('Login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (formData) => {
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      const userData = { full_name: formData.fullName, role: 'user' };
      const { error } = await signUp(formData.email, formData.password, userData);
      if (error) {
        setError(error.message || 'Registration failed.');
        return;
      }
      setSuccess('Registration successful! Please check your email to confirm your account.');
    } catch (e) {
      setError('Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const modal = (
    <div className="fixed inset-0 z-[9999]">
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-xl p-0 shadow-xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700">
            <h3 className="text-white font-semibold">{mode === 'login' ? 'Sign In' : 'Create an account'}</h3>
            <button onClick={onClose} className="text-gray-300 hover:text-white">✕</button>
          </div>
          <div className="p-6">
          {mode === 'login' ? (
            <>
              <LoginHeader />
              {error && (
                <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 text-red-200 rounded text-sm">{error}</div>
              )}
              <LoginForm onSubmit={handleLogin} loading={submitting || loading} />
              <div className="mt-4">
                <SocialLogin />
              </div>
              <div className="mt-6 text-center text-sm text-gray-300">
                Don't have an account?{' '}
                <button className="text-purple-400 hover:text-purple-300" onClick={() => { setMode('register'); setError(''); setSuccess(''); }}>
                  Register
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="text-center mb-4">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Create an account</h2>
                <p className="text-gray-400">Access exclusive content and contribute to the community</p>
              </div>
              {success && (
                <div className="mb-4 p-3 bg-green-900/20 border border-green-500/30 text-green-200 rounded text-sm">{success}</div>
              )}
              {error && (
                <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 text-red-200 rounded text-sm">{error}</div>
              )}
              <RegistrationForm onSubmit={handleRegister} loading={submitting || loading} disabled={!!success} />
              {!success && (
                <div className="mt-4">
                  <SocialRegistration />
                </div>
              )}
              <div className="mt-6 text-center text-sm text-gray-300">
                Already have an account?{' '}
                <button className="text-purple-400 hover:text-purple-300" onClick={() => { setMode('login'); setError(''); setSuccess(''); }}>
                  Sign in
                </button>
              </div>
            </>
          )}
          </div>
        </motion.div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modal, document.body);
};

export default AuthModal;


