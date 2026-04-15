import React, { useState } from 'react';
import { BookOpen, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { buildApiUrl } from '../lib/api';

const Signup = () => {
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(buildApiUrl('/api/auth/register'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          password: formData.password,
          role,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || payload.error || 'Unable to create account.');
      }

      setSuccess('Account created successfully. Redirecting you to login...');
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      });

      window.setTimeout(() => {
        navigate('/login');
      }, 900);
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center p-8 bg-gradient-to-br from-[#F8FAFC] to-[#E6F0F1]">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h4 className="text-scholarly-accent font-bold tracking-widest text-sm uppercase">Join the Atelier</h4>
            <h1 className="text-5xl md:text-6xl font-extrabold text-[#111827] leading-tight tracking-tight">
              Start Your<br />Scholarly<br />Journey.
            </h1>
            <p className="text-lg text-slate-600 max-w-md leading-relaxed">
              Experience education as a curated art form. Join a community of scholars and master practitioners dedicated to deep focus and excellence.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="bg-scholarly-light p-3 rounded-lg text-scholarly-dark">
                <BookOpen size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Curated Curriculum</h3>
                <p className="text-sm text-slate-500 mt-1">Expert-led courses designed for depth and retention.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="bg-scholarly-light p-3 rounded-lg text-scholarly-dark">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Verified Credentials</h3>
                <p className="text-sm text-slate-500 mt-1">Earn certificates that hold real academic authority.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border-t-8 border-scholarly-dark">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Choose your role</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${role === 'student' ? 'border-scholarly-dark bg-scholarly-light text-scholarly-dark' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'}`}
                >
                  <svg className="w-6 h-6 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  <span className="font-semibold text-sm">Student</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('instructor')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${role === 'instructor' ? 'border-scholarly-dark bg-scholarly-light text-scholarly-dark' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'}`}
                >
                  <svg className="w-6 h-6 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
                  <span className="font-semibold text-sm">Instructor</span>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Evelyn Thorne"
                className="w-full bg-slate-50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-scholarly-dark outline-none transition-shadow text-slate-800 placeholder-slate-300"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="evelyn@scholarly.edu"
                className="w-full bg-slate-50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-scholarly-dark outline-none transition-shadow text-slate-800 placeholder-slate-300"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full bg-slate-50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-scholarly-dark outline-none transition-shadow text-slate-800 placeholder-slate-300"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Confirm</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className="w-full bg-slate-50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-scholarly-dark outline-none transition-shadow text-slate-800 placeholder-slate-300"
                />
              </div>
            </div>

            {(error || success) && (
              <div className={`rounded-lg px-4 py-3 text-sm ${error ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
                {error || success}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-scholarly-dark text-white font-bold py-4 rounded-lg hover:bg-opacity-90 transition-all shadow-md mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>

            <p className="text-xs text-center text-slate-400 mt-4 leading-relaxed">
              By creating an account, you agree to our <a href="#" className="font-bold text-scholarly-dark hover:underline">Terms of Service</a> and <a href="#" className="font-bold text-scholarly-dark hover:underline">Privacy Policy</a>.
            </p>

            <p className="text-sm text-center text-slate-500 mt-6">
              Already have an account? <Link to="/login" className="font-bold text-scholarly-dark hover:underline">Sign In</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
