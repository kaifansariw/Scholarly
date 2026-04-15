import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { buildApiUrl } from '../lib/api';
import { setStoredUser } from '../lib/auth';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const trimmedEmail = formData.email.trim().toLowerCase();

    if (!trimmedEmail || !formData.password) {
      setError('Please enter your email and password.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(buildApiUrl('/api/auth/login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trimmedEmail,
          password: formData.password,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || payload.error || 'Unable to sign in.');
      }

      setStoredUser(payload.user);
      navigate('/');
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center p-8 bg-gradient-to-br from-[#E6F0F1]/50 to-[#E8F0EA]/30 relative overflow-hidden min-h-[80vh]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-3xl opacity-60 pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl p-10 mt-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-scholarly-dark tracking-tight">Welcome Back</h1>
          <p className="text-sm text-slate-500 mt-2">Continue your journey in the Academic Atelier.</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="scholar@atelier.edu"
              className="w-full bg-slate-50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-scholarly-dark outline-none transition-shadow text-slate-800 placeholder-slate-300"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
              <a href="#" className="text-xs font-bold text-scholarly-dark hover:underline">Forgot password?</a>
            </div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full bg-slate-50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-scholarly-dark outline-none transition-shadow text-slate-800 placeholder-slate-300"
            />
          </div>

          <div className="flex items-center space-x-3 mt-4">
            <input type="checkbox" id="keep-logged-in" className="w-4 h-4 text-scholarly-dark bg-slate-100 border-slate-300 rounded focus:ring-scholarly-dark" />
            <label htmlFor="keep-logged-in" className="text-sm text-slate-600 font-medium leading-none">Keep me logged in</label>
          </div>

          {error && (
            <div className="rounded-lg px-4 py-3 text-sm bg-red-50 text-red-700 border border-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-scholarly-dark text-white font-bold py-4 rounded-lg hover:bg-opacity-90 transition-all shadow-md mt-6 text-lg disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="text-sm text-center text-slate-500 mt-8">
          New to Scholarly? <Link to="/signup" className="font-bold text-scholarly-dark hover:underline">Create Account</Link>
        </p>
      </div>

      <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] border-[16px] border-white rounded-full overflow-hidden shadow-2xl hidden lg:block z-20">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          alt="Library"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Login;
