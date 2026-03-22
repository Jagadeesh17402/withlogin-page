// src/components/LoginPage.jsx
import React, { useState } from 'react';
import { Eye, EyeOff, CheckSquare, ArrowRight, Sparkles } from 'lucide-react';

const LoginPage = ({ onLogin, darkMode }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (isSignUp && !formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter a valid email';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    // Simulate auth — replace with real auth (Supabase, Firebase, etc.)
    setTimeout(() => {
      const user = {
        name: formData.name || formData.email.split('@')[0],
        email: formData.email,
      };
      localStorage.setItem('tm_user', JSON.stringify(user));
      setLoading(false);
      onLogin(user);
    }, 900);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const features = [
    'Organize tasks by priority & category',
    'Rich note-taking with tags',
    'Calendar & deadline tracking',
    'Dark mode & custom themes',
  ];

  return (
    <div
      className={`min-h-screen flex transition-all duration-300 ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-rose-50 via-rose-100 to-pink-50'
      }`}
    >
      {/* Left Panel — Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center p-12">
        {/* Decorative blobs */}
        <div className="absolute top-[-80px] left-[-80px] w-96 h-96 rounded-full bg-gradient-to-br from-rose-400 to-pink-300 opacity-30 blur-3xl" />
        <div className="absolute bottom-[-60px] right-[-60px] w-80 h-80 rounded-full bg-gradient-to-tr from-rose-600 to-pink-400 opacity-20 blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-rose-500/10 to-pink-400/10 blur-2xl" />

        <div className="relative z-10 max-w-md">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 bg-gradient-to-br from-rose-600 to-pink-500 rounded-2xl shadow-lg shadow-rose-300">
              <CheckSquare className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-700 to-pink-500 bg-clip-text text-transparent">
                Tasks & Notes
              </h1>
              <p className="text-xs text-rose-400 font-medium tracking-widest uppercase">
                Productivity Suite
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-extrabold text-gray-800 leading-tight mb-4">
            Stay organized,<br />
            <span className="bg-gradient-to-r from-rose-600 to-pink-500 bg-clip-text text-transparent">
              stay ahead.
            </span>
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Your all-in-one workspace for tasks, notes, and deadlines.
          </p>

          <ul className="space-y-4">
            {features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-pink-400 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-gray-600 font-medium">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Floating stats */}
          <div className="mt-12 flex gap-6">
            {[['10k+', 'Active Users'], ['99%', 'Uptime'], ['4.9★', 'Rating']].map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold text-rose-600">{val}</div>
                <div className="text-xs text-gray-400 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className={`w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 ${darkMode ? '' : ''}`}>
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="p-2.5 bg-gradient-to-br from-rose-600 to-pink-500 rounded-xl shadow">
              <CheckSquare className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-rose-700 to-pink-500 bg-clip-text text-transparent">
              Tasks & Notes
            </h1>
          </div>

          {/* Card */}
          <div
            className={`rounded-3xl shadow-2xl p-8 lg:p-10 transition-all duration-300 ${
              darkMode
                ? 'bg-gray-800 border border-gray-700'
                : 'bg-white/80 backdrop-blur-xl border border-rose-100'
            }`}
          >
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-5 w-5 text-rose-500" />
                <span className="text-sm font-semibold text-rose-500 uppercase tracking-wider">
                  {isSignUp ? 'Create Account' : 'Welcome Back'}
                </span>
              </div>
              <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {isSignUp ? 'Get started free' : 'Sign in to continue'}
              </h2>
              <p className={`mt-1 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {isSignUp
                  ? 'Create your account to start managing tasks'
                  : "Don't have an account? "}
                {!isSignUp && (
                  <button
                    onClick={() => { setIsSignUp(true); setErrors({}); }}
                    className="text-rose-500 hover:text-rose-600 font-semibold underline underline-offset-2"
                  >
                    Sign up
                  </button>
                )}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {isSignUp && (
                <div>
                  <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent ${
                      errors.name
                        ? 'border-red-400 bg-red-50'
                        : darkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400'
                    }`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
              )}

              <div>
                <label className={`block text-sm font-semibold mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent ${
                    errors.email
                      ? 'border-red-400 bg-red-50'
                      : darkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Password
                  </label>
                  {!isSignUp && (
                    <button type="button" className="text-xs text-rose-500 hover:text-rose-600 font-medium">
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`w-full px-4 py-3 pr-11 rounded-xl border text-sm transition-all outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent ${
                      errors.password
                        ? 'border-red-400 bg-red-50'
                        : darkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-rose-600 via-rose-500 to-pink-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-rose-200 hover:shadow-rose-300 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-3 my-2">
                <div className={`flex-1 h-px ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`} />
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>or continue with</span>
                <div className={`flex-1 h-px ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`} />
              </div>

              {/* Demo / Guest button */}
              <button
                type="button"
                onClick={() => {
                  const demo = { name: 'Demo User', email: 'demo@tasks.app' };
                  localStorage.setItem('tm_user', JSON.stringify(demo));
                  onLogin(demo);
                }}
                className={`w-full py-3 rounded-xl border font-medium text-sm transition-all duration-200 ${
                  darkMode
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                    : 'border-gray-200 text-gray-600 hover:bg-rose-50 hover:border-rose-200'
                }`}
              >
                Continue as Guest (Demo)
              </button>
            </form>

            {isSignUp && (
              <p className="text-center mt-6 text-sm">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Already have an account? </span>
                <button
                  onClick={() => { setIsSignUp(false); setErrors({}); }}
                  className="text-rose-500 hover:text-rose-600 font-semibold underline underline-offset-2"
                >
                  Sign in
                </button>
              </p>
            )}
          </div>

          <p className={`text-center text-xs mt-6 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
            By continuing, you agree to our{' '}
            <span className="text-rose-400 cursor-pointer hover:underline">Terms</span> and{' '}
            <span className="text-rose-400 cursor-pointer hover:underline">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
