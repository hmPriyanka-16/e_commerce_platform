import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const products = [
  { id: 1, name: 'Sculptural Poplin Shirt', material: 'Organic Cotton', price: 185, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZYj0SKKKYx3u09xSPrkYeuqT6JibgYHJi8ggaQYw58PQct-9eV-iDfZ4rjG48vjAc4OL_N2xWlI84aVs42fq09gbRgBuWrQCMN9DPiFusSuAT_PKk-BscWFfForfh9HtxQ4yGZKo02vzIqbRdScsJq2kjXsdtMTtv1DE-SpR82HzVrTkUA-wDJCRbSpm2LRQBPFXLTPvQkFBqY8rWNUejW1QuJ10eiyG0KVRRdtqnNCOh7Md56HXLrSVvzpvCs7a8yDoV-fu4gTE' },
  { id: 2, name: 'Column Maxi Dress', material: 'Mercerized Cotton', price: 240, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAU_PLVa1wFoSlJ_byDUiReChU93IYaYONF4Hu95tR-adl1aRRtXjJtY-g76nnqaRH610OWuiaK0bg-HOZwDOLgDTXYxR2ZkW9zGKm79c9zYu_adqQ8fFKIgt-JnmUh81ipgde1mnArvmmDF4eF1HqC9Y6g4C_CY8lrfnMPlPx_m7XDLixHEBuHENUut-p5kUt1yUyXc0PSn4cBVRDgkwT5F7FekIGf8RoUJfFwEwbtvhuqLg-55XkV5QWeeOD649yYXt6NTzl_anA' },
  { id: 3, name: 'Essential Ribbed Tee', material: 'Supima Cotton', price: 95, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwMaC_S4Mam0VLrRNATSA0O3eWmw1zaRiDcbkEyFNmsWq6Xr869cY5EzXcMvlD4Pt_gcgVUYPRqxx-YVoRBccHw2ovLt82f3C3macxJ_LX4fmEBFwMXJ_9FKV11OTDWQfQ5fIjrHpW68BgHu03JR45Sq6JkwUQMKtPyeXjkGZPtb6Octd-ZAnMolca07iIg7oyiZCrm6_rXwklbddyjCn6BB1SZbnXlO3p7_HgrWNRc0wJqR4WnxH_MN0QH_np6cLV1FSbh-ZnGq0' },
  { id: 4, name: 'Utility Canvas Overshirt', material: 'Heavy Drill Cotton', price: 210, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9S9mxz6w5hy4Bk2ENr441Zap_cb-roXiSCW_Xjfm-br506ftxuhD1MsZELAfmLe1AB79_SJ3jtPGNq1VDhQ6-BZNTIl6YWWyvOtVCDlAIzKwPdfu1sYKA05OQ6_h6BZRUD0mj7A6fVqhHWgJElkegVPVzVjqT1LpKhxXVKYqZkcRFF9cwtJoXnb1i2Uw-CMdJV4-MbXTaTTHi2wxj4-DDT8oM0qWzBqKZWOuVjwmM7kK3IQ25GXdWSX2CueYH_d31sWdQEG183Nw' },
  { id: 5, name: 'A-Line Wrap Dress', material: 'Organic Voile Cotton', price: 275, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjk0JYKcZaclRDNwlZ8de-e86XQrr_9Is9N2_nXSksQ16GZL1BKRbcPWlFT3VjpWVk7ktUHr5zBkMJ1ZMmyF7IwZf7q2ZUA7IQAxb_AEFUsNrlevjh2AHYgiPchB08sJKu77_pJNx48EuarfRiRRTOHS4h0uiYU6GlrMVD1_athGi5-E2qzL5EzYRfXEyrOL_f2K84UkfZ7dLaptO2efQcaBat9rqQCfSs6n6uARxYliyZhS2ZMrqyCJY5fMWmKEuZkr9yUyRbhR8' },
  { id: 6, name: 'Heavyweight Boxy Tee', material: 'Brushed Cotton', price: 80, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2tUyBCIyp2wBzs38877TcnJ9yVFgjB7be4452DxHbQx6nMTABeHGkUgk7-jQPiLTy28U9Mvnda2BAfaammUWor1f4axYFG7QWms5o21tYjJhlsW0L7vReSe_i0a5gisJwns5xLr-ACjRzBzY5zJWWuDo8ce0JJFaXsA7eTYb613_J-2AObOIdWYEKIKg0OsKSvTKXP4cu-OL0I17v_Kg9fG6K9WwY-TXXUEh-caD_AFEGWjMYaXyZlK4Y6pF4D1VOiBnl7_Oezfo' },
];

const Collection = () => {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  const handleAdd = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="max-w-screen-xl mx-auto px-margin-mobile md:px-margin-desktop py-12">
      <header className="mb-20 space-y-6 max-w-2xl">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-label-caps text-[10px] text-secondary tracking-[0.3em] uppercase block"
        >
          Selected Material
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-h1 text-5xl md:text-7xl text-primary"
        >
          Cotton
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-body-md text-secondary leading-relaxed italic"
        >
          Our organic cotton collection celebrates the purity of natural fibers. Architectural silhouettes designed for breathability.
        </motion.p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
        {products.map((product, idx) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="group"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#E9E8E7] mb-8">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <button 
                onClick={() => handleAdd(product)}
                className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm px-6 py-4 font-label-caps text-[10px] tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all shadow-xl"
              >
                {addedId === product.id ? 'Added to Bag' : 'Add to Bag'}
              </button>
              <div className="absolute top-6 left-6">
                 {idx === 0 && <span className="bg-primary text-white px-3 py-1 font-label-caps text-[8px] tracking-widest uppercase">New Arrival</span>}
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-h3 text-2xl font-normal leading-tight">{product.name}</h3>
                  <p className="font-label-caps text-[10px] text-secondary tracking-widest uppercase">{product.material}</p>
                </div>
                <p className="font-body-md text-primary text-lg">${product.price.toFixed(2)}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Collection;
