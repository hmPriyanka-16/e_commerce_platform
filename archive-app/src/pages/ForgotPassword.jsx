import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ForgotPassword = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#F5F2ED] relative overflow-hidden">
      {/* Visual Anchor: Editorial image in background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          className="w-full h-full object-cover grayscale" 
          alt="Abstract architecture" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEgqrXk9pnuvEgkpat7io-BiLcnnm8zQslqCbcKCvs4Ly4kcPEfbWeKhmoVNBLeuoMCla1nyvcfq4XVIpMURw4ZQGjQJ1UmT5B46vEB2NGWt-ZCjdxK_jYq9blcJgAaAXMUUoOUZ2PlAjQnHzwcDAMznm7loS3vdw9xqfhcTEpvOPCYi45dLnJgjdKGA94DqnS7_2meGBYHJOrFDKYAwuc4rsor7yrZ2nA7JmvlBFb_Oq5ksFNUQpqSEpWAqWEH0hMoFO4YfgqZjg"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white p-8 md:p-12 shadow-2xl z-10"
      >
        <div className="text-center mb-12 space-y-4">
          <h2 className="font-h2 text-3xl text-primary">Reset Password</h2>
          <p className="font-body-md text-secondary max-w-[280px] mx-auto italic text-sm">
            Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>

        <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
          <div className="relative group">
            <label className="font-label-caps text-[10px] text-secondary mb-2 block uppercase tracking-[0.2em] group-focus-within:text-primary transition-colors" htmlFor="email">
              Email Address
            </label>
            <input 
              className="w-full bg-transparent border-t-0 border-x-0 border-b border-stone-300 focus:border-primary focus:ring-0 px-0 py-3 font-body-md text-primary transition-colors outline-none placeholder-stone-300" 
              id="email" name="email" placeholder="example@archive.com" type="email"
            />
          </div>
          <div className="pt-4">
            <button 
              className="w-full bg-white text-black py-5 font-label-caps text-xs uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all shadow-lg active:scale-[0.98] border border-stone-200" 
              type="submit"
            >
              Send Reset Link
            </button>
          </div>
        </form>

        <div className="mt-12 text-center">
          <Link 
            to="/login" 
            className="font-label-caps text-[10px] text-secondary uppercase tracking-[0.2em] border-b border-transparent hover:border-secondary transition-all"
          >
            Return to Login
          </Link>
        </div>
      </motion.div>

      <footer className="w-full py-8 text-center bg-transparent z-10 mt-12">
        <p className="font-label-caps text-[9px] text-stone-400 tracking-[0.3em] uppercase">
          © 2024 Archive. Editorial Minimalism.
        </p>
      </footer>
    </main>
  );
};

export default ForgotPassword;
