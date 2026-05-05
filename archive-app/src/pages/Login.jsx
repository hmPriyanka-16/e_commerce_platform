import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Mock Authentication Logic
    setTimeout(() => {
      if (email === 'user@archive.com' && password === 'password123') {
        // success
        navigate('/');
      } else {
        setError('Invalid email or password. Hint: user@archive.com / password123');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <main className="min-h-screen grid grid-cols-1 md:grid-cols-12 overflow-hidden bg-[#F5F2ED]">
      {/* Brand Visual Side (Desktop) */}
      <section className="hidden md:flex md:col-span-7 lg:col-span-8 bg-surface-dim relative overflow-hidden h-full">
        <img 
          alt="High-end fashion boutique interior" 
          className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-multiply opacity-80" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAc7iCcfj2CRgFRn5Sdl-Z9pIheitkpAEqyxjyrKYUPOa6vFGAtxV5UByWylCY-Uq-YfD0AsGVq-DKw50Zhkp9MTve4BYqfIGsoSkxpOlm6yFdjjF8tHG9wTDOWxWQOdpXnF2--HPzowTds5J0nvX__w-tNBC5h_0ObVTGc8oH_3psGkuS0qftwiB1fQwf3jnPCzVlJQI06zhZ1jkcxAQ_2803cHxef2O4sjWk0TO_5ceXT4R3uxmmZPd1Ap4l0KGU_OQRIDWGoD3k"
        />
        <div className="absolute inset-0 bg-primary/10"></div>
        <div className="relative z-10 flex flex-col justify-end p-margin-desktop text-white">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-label-caps uppercase tracking-[0.4em] mb-4 text-xs"
          >
            Established 2024
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-h1 text-[64px] mb-8 leading-none"
          >
            Curated <br/>Simplicity.
          </motion.h1>
        </div>
      </section>

      {/* Form Section */}
      <section className="col-span-1 md:col-span-5 lg:col-span-4 flex flex-col items-center justify-center p-margin-mobile md:p-12 lg:p-20">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-sm"
        >
          <Link to="/" className="mb-16 text-center block">
            <span className="font-h1 text-3xl font-light tracking-[0.4em] text-stone-900 uppercase">ARCHIVE</span>
          </Link>
          
          <header className="mb-12">
            <h2 className="font-h2 text-primary mb-2 text-3xl">Welcome Back</h2>
            <p className="font-body-md text-secondary">Please enter your details to access your collection.</p>
          </header>

          <form className="space-y-10" onSubmit={handleLogin}>
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-red-50 border border-red-100 p-4 text-red-600 font-body-md text-xs italic"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="group relative">
              <label className="font-label-caps text-[10px] text-secondary uppercase mb-2 block tracking-widest group-focus-within:text-primary transition-colors" htmlFor="email">Email Address</label>
              <input 
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-stone-300 focus:border-primary focus:ring-0 px-0 py-3 transition-colors placeholder:text-stone-300 font-body-md" 
                id="email" 
                name="email" 
                placeholder="user@archive.com" 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="group relative">
              <div className="flex justify-between items-end mb-2">
                <label className="font-label-caps text-[10px] text-secondary uppercase block tracking-widest group-focus-within:text-primary transition-colors" htmlFor="password">Password</label>
                <Link to="/forgot-password" title="Go to Forgot Password Page" className="font-label-caps text-secondary font-bold hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-0.5 text-[10px] tracking-widest uppercase">Forgot?</Link>
              </div>
              <input 
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-stone-300 focus:border-primary focus:ring-0 px-0 py-3 transition-colors placeholder:text-stone-300 font-body-md" 
                id="password" 
                name="password" 
                placeholder="password123" 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="pt-6">
              <button 
                className="w-full bg-white text-black py-5 font-label-caps text-xs uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all shadow-lg active:scale-[0.98] border border-stone-200 disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-2" 
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="material-symbols-outlined animate-spin text-xl">progress_activity</span>
                ) : (
                  'Sign In'
                )}
              </button>
            </div>
          </form>

          <div className="mt-12 pt-12 border-t border-stone-200">
            <p className="font-body-md text-secondary text-center mb-8">
              Don't have an account? 
              <Link to="/register" className="text-primary font-bold border-b border-primary pb-0.5 hover:opacity-70 transition-opacity ml-1">Register</Link>
            </p>
            <button className="w-full flex items-center justify-center gap-3 border border-stone-300 px-6 py-4 hover:bg-white transition-all font-label-caps text-[10px] uppercase tracking-widest group">
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 200" }}>qr_code_2</span>
              Login with Passkey
            </button>
          </div>

          <footer className="mt-20 pt-12 flex justify-center gap-6">
            <a className="font-label-caps text-[9px] text-stone-400 hover:text-stone-600 uppercase tracking-[0.3em] transition-colors" href="#">Privacy</a>
            <a className="font-label-caps text-[9px] text-stone-400 hover:text-stone-600 uppercase tracking-[0.3em] transition-colors" href="#">Terms</a>
            <a className="font-label-caps text-[9px] text-stone-400 hover:text-stone-600 uppercase tracking-[0.3em] transition-colors" href="#">Support</a>
          </footer>
        </motion.div>
      </section>
    </main>
  );
};

export default Login;
