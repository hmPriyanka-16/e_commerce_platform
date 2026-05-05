import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Register = () => {
  return (
    <main className="flex min-h-screen bg-[#F5F2ED]">
      {/* Editorial Visual Side (Desktop) */}
      <section className="hidden lg:block lg:w-1/2 relative overflow-hidden h-screen sticky top-0">
        <img 
          alt="High fashion editorial model" 
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-125" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDREJEANHPOP4_v-NBappzK0SFP_dWcdCq4cBK61CgOsWW5NTB0qCHMVirdBGm-6lqO9fhn7RxOxsD043-QZEwMeDHNsSG-kz6GCGei_dWnaNGGRiUtpi01bLP6fxqNyANH1oemYrPrwZRhxP_Z0_mPPrLleEs0w02Vz9GboH9QskQsdLNiYGZMxiu1H4x0NG4qYtWLybnakZm8sX-KoCiuLwrQA_i_VeJ2tqU-i5wLNH5yj2ZuHgQGH_R14lpbL0FvJq2jpKczF54"
        />
        <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
        <div className="absolute bottom-16 left-16 max-w-sm text-white">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-h1 text-5xl mb-6 leading-tight"
          >
            Define Your <br/> Silhouette.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body-lg text-lg opacity-80"
          >
            Join our community of intentional curators and slow fashion enthusiasts.
          </motion.p>
        </div>
      </section>

      {/* Form Section */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-12">
            <span className="font-label-caps text-xs text-secondary uppercase block mb-4 tracking-[0.2em]">Membership</span>
            <h1 className="font-h1 text-4xl text-primary">Create Account</h1>
          </div>
          
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="group relative">
              <label className="font-label-caps text-[10px] text-secondary uppercase block mb-2 group-focus-within:text-primary transition-colors tracking-widest" htmlFor="name">Full Name</label>
              <input 
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-stone-300 py-3 font-body-md text-primary focus:border-primary focus:ring-0 transition-colors placeholder-stone-300" 
                id="name" name="name" placeholder="Enter your name" type="text"
              />
            </div>
            <div className="group relative">
              <label className="font-label-caps text-[10px] text-secondary uppercase block mb-2 group-focus-within:text-primary transition-colors tracking-widest" htmlFor="email">Email Address</label>
              <input 
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-stone-300 py-3 font-body-md text-primary focus:border-primary focus:ring-0 transition-colors placeholder-stone-300" 
                id="email" name="email" placeholder="your@email.com" type="email"
              />
            </div>
            <div className="group relative">
              <label className="font-label-caps text-[10px] text-secondary uppercase block mb-2 group-focus-within:text-primary transition-colors tracking-widest" htmlFor="password">Password</label>
              <input 
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-stone-300 py-3 font-body-md text-primary focus:border-primary focus:ring-0 transition-colors placeholder-stone-300" 
                id="password" name="password" placeholder="••••••••" type="password"
              />
            </div>
            <div className="group relative">
              <label className="font-label-caps text-[10px] text-secondary uppercase block mb-2 group-focus-within:text-primary transition-colors tracking-widest" htmlFor="confirm_password">Confirm Password</label>
              <input 
                className="w-full bg-transparent border-t-0 border-x-0 border-b border-stone-300 py-3 font-body-md text-primary focus:border-primary focus:ring-0 transition-colors placeholder-stone-300" 
                id="confirm_password" name="confirm_password" placeholder="••••••••" type="password"
              />
            </div>

            <div className="pt-6 space-y-8">
              <button 
                className="w-full bg-white text-black py-5 font-label-caps text-xs uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all shadow-lg active:scale-[0.98] border border-stone-200" 
                type="submit"
              >
                Create Account
              </button>

              <div className="flex items-center justify-center space-x-4">
                <span className="h-px bg-stone-300 flex-grow"></span>
                <span className="font-label-caps text-[10px] text-stone-500 uppercase tracking-widest">Or continue with</span>
                <span className="h-px bg-stone-300 flex-grow"></span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="border border-stone-300 py-4 flex items-center justify-center gap-3 hover:bg-stone-100 transition-all font-label-caps text-[10px] uppercase tracking-widest" type="button">
                  <img alt="Google icon" className="w-4 h-4 grayscale opacity-70" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApqaGKnGIisSEbcQNqon1uzBx-OJO65LinqIJ6hW5qmEgvXof6Xw7VxSBr-mI5wkMRKjHUnXBGXSdgjlA1nW_oxOFxtoxYC4nC4Ldd6gzPoOooRUpEn8mp3czWgj95q7sQrGwOmFITcGPKm9W3ybY1oTeaxKEeE6qUhwCx7J4eExyctYnIg2Xpyp6UFCTrL5Hx3zhdbTEa_LR9rcH4GaO5U9-HWnwSjwXaEmgN-Jya2ugT5XaKIDPuie8FAK9R5ete_2div8to5f4"/>
                  Google
                </button>
                <button className="border border-stone-300 py-4 flex items-center justify-center gap-3 hover:bg-stone-100 transition-all font-label-caps text-[10px] uppercase tracking-widest" type="button">
                  <span className="material-symbols-outlined text-sm">brand_awareness</span>
                  Apple
                </button>
              </div>
            </div>
          </form>

          <div className="mt-12 text-center">
            <p className="font-body-md text-secondary text-sm">
              Already have an account? 
              <Link to="/login" className="text-primary font-bold underline underline-offset-4 ml-1">Sign In</Link>
            </p>
          </div>

          <div className="mt-16 pt-8 border-t border-stone-200">
            <p className="text-[10px] font-label-caps text-stone-400 leading-relaxed uppercase tracking-widest text-center">
              By creating an account, you agree to our <br/>
              <a className="underline hover:text-stone-600" href="#">Terms of Service</a> and <a className="underline hover:text-stone-600" href="#">Privacy Policy</a>.
            </p>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default Register;
