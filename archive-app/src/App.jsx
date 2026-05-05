import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Collection from './pages/Collection';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import TrackOrder from './pages/TrackOrder';
import ForgotPassword from './pages/ForgotPassword';
import { CartProvider } from './context/CartContext';

function Drawer({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-[100]"
          />
          <motion.aside 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-[110] flex flex-col p-8 bg-[#F5F2ED] w-80 shadow-2xl border-r border-stone-200"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-h1 text-xl italic text-stone-900 uppercase tracking-widest">Categories</span>
              <button onClick={onClose} className="material-symbols-outlined">close</button>
            </div>
            <nav className="space-y-6">
              <Link to="/collection" onClick={onClose} className="block text-stone-900 bg-white p-4 font-body-md tracking-tighter text-lg shadow-sm">Cotton</Link>
              <Link to="/collection" onClick={onClose} className="block text-stone-500 hover:bg-white p-4 font-body-md tracking-tighter text-lg transition-colors">Nylon</Link>
              <Link to="/collection" onClick={onClose} className="block text-stone-500 hover:bg-white p-4 font-body-md tracking-tighter text-lg transition-colors">Silk</Link>
              <Link to="/collection" onClick={onClose} className="block text-stone-500 hover:bg-white p-4 font-body-md tracking-tighter text-lg flex items-center gap-2 transition-colors">
                <span className="material-symbols-outlined">straighten</span>
                Size Guide
              </Link>
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Layout({ children }) {
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const isAuthPage = ['/login', '/register', '/forgot-password'].includes(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  if (isAuthPage) return children;

  return (
    <div className="bg-[#F5F2ED] min-h-screen">
      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#F5F2ED]/95 backdrop-blur-md border-b border-stone-200">
        <button onClick={() => setIsDrawerOpen(true)} className="hover:opacity-70 transition-opacity flex items-center justify-center p-2">
          <span className="material-symbols-outlined text-stone-900">menu</span>
        </button>
        <Link to="/" className="text-xl font-light tracking-[0.4em] text-stone-900 font-h1 uppercase">ARCHIVE</Link>
        <Link to="/cart" className="hover:opacity-70 transition-opacity flex items-center justify-center p-2 relative">
          <span className="material-symbols-outlined text-stone-900">shopping_bag</span>
        </Link>
      </header>
      
      <main className="pt-16 pb-24 max-w-screen-xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 h-20 bg-[#F5F2ED]/95 backdrop-blur-md border-t border-stone-200">
        <Link to="/" className={`flex flex-col items-center justify-center transition-all ${location.pathname === '/' ? 'text-primary scale-110' : 'text-stone-400'}`}>
          <span className={`material-symbols-outlined ${location.pathname === '/' ? 'fill-1' : ''}`} style={{ fontVariationSettings: location.pathname === '/' ? "'FILL' 1" : "" }}>home</span>
          <span className="font-body-md text-[10px] tracking-widest uppercase mt-1">Home</span>
        </Link>
        <Link to="/collection" className={`flex flex-col items-center justify-center transition-all ${location.pathname === '/collection' ? 'text-primary scale-110' : 'text-stone-400'}`}>
          <span className="material-symbols-outlined">grid_view</span>
          <span className="font-body-md text-[10px] tracking-widest uppercase mt-1">Shop</span>
        </Link>
        <Link to="/cart" className={`flex flex-col items-center justify-center transition-all ${location.pathname === '/cart' ? 'text-primary scale-110' : 'text-stone-400'}`}>
          <span className="material-symbols-outlined">local_mall</span>
          <span className="font-body-md text-[10px] tracking-widest uppercase mt-1">Bag</span>
        </Link>
        <Link to="/login" className={`flex flex-col items-center justify-center transition-all ${location.pathname === '/login' ? 'text-primary scale-110' : 'text-stone-400'}`}>
          <span className="material-symbols-outlined">person</span>
          <span className="font-body-md text-[10px] tracking-widest uppercase mt-1">Account</span>
        </Link>
      </nav>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
          </Routes>
        </Layout>
      </Router>
    </CartProvider>
  )
}

export default App
