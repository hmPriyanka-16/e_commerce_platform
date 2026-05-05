import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="px-margin-mobile md:px-margin-desktop pt-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[3/4] md:aspect-[21/9] overflow-hidden group"
        >
          <img className="w-full h-full object-cover grayscale brightness-95 transition-transform duration-1000 group-hover:scale-105" alt="Fashion editorial" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWAdhRMFTPoUKiTqsmq_rLiGrA8JVJvVSpQbsLvEpV-aiftoExWnblpPYLZE_3exzHWZ2s6JySRSmyWIwO_i9rjnGVb9lRFjSgqtUFY9_75blmqLP9DahtqwIGYDbB6kHpPIBX_g3VF50QrhvrgTdae27CDz1KQOttEKNmdAPTKsDRL9r5urMvP1KsaKhkwS8796MCGl2VVlk5XfoAizTS8_tS6r9w28fG6dkLspPDS6o7vJ-vatlB-7w2-BoJXC_BfI5Cj-QOs34"/>
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-h1 text-white text-5xl md:text-7xl mb-4 italic leading-tight"
            >
              The Winter <br className="md:hidden"/> Narrative
            </motion.h2>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-body-md text-white/90 max-w-sm mb-8 tracking-wide text-sm md:text-base"
            >
              Exploring the intersection of architectural form and natural fibers.
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <Link to="/collection" className="inline-block px-10 py-4 bg-white text-primary font-label-caps hover:bg-black hover:text-white transition-all uppercase tracking-[0.2em] text-xs">
                EXPLORE NOW
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Core Materials Grid */}
      <section className="px-margin-mobile md:px-margin-desktop">
        <div className="flex justify-between items-baseline mb-12">
          <h3 className="font-h2 text-3xl text-primary">The Materials</h3>
          <Link to="/collection" className="font-label-caps text-[10px] text-secondary tracking-widest border-b border-secondary pb-1">VIEW ALL</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-gutter">
          {[
            { title: 'Cotton', desc: 'Unprocessed, raw, essential.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsigywuW02jzS0FH9hYiPmAQfQunoOLwABGLkaG233kaRbSZUD3ZjkCER-w55rCoWg5KGLBoQ6_EQN5a5F-ulrgpyrhfZ5CfYNtx6zglCGVIZXpKh9afPXIiwBT1ikDoZQSlaTVIu_pplS3w4G7rml4UJd24Q5yXOterQrOn-L_mCO7rb6-olXGO69vD-Oq5q2M1tmUAkRbViiQvZxGqRBl1MVAzC_LfDjN2RV3a7Uiih1m6v5YbaQCv3u45bS4G60WL1EGd5VI_M' },
            { title: 'Nylon', desc: 'Technical resilience and form.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYa3lbJnoQtucGURYRDHvHwksufpHmHDaRZ4u9zIsacUq_2zGA4AoWF1deCWQDHNpem2u_Ze6p4xYUK2UOChwvP66DIWVdAWZjeM8xg3MxQG_RI_rhN_RiA6zLRAmOQqBh1Yn3mrxo3mtZhqRP9KglnhgQtr6RkJDUHg_GFlbT7mJmqVLIyKTd1cDdbI7CDx3GvbE-TqsY-wLUPYmntSYxLwme1e2GqvkSWbMsx9tgtvFOrZY5W20F2fkRJNZpIUFXXEPY4ir-3vs' },
            { title: 'Silk', desc: 'Fluid movement, understated luster.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzDQbBW1KtucE9xNx0UF_sCTuHPW1GTEGw4vo7mrMr8XvbDMHWSXfmTCS4NVjmtGWjvBzAU7QbZ4vO6T2ltENXQrTJ6ygJOLIV9Qud_dYbgeeoZgCT3VarcE1duaPWBPc4kXopd2C0W9hzTWVrJfkHe8Yw4hd8lZKiadjeWElc0vWncFJjYmkB3JNEa8m062bScWxl_Hyfs0ZbcHIhWcFhZs9iHIZVYEEb0wOWPkPm5L9SP8pPpODba9PgtkCnt6_tRZDf1L5wUnw' }
          ].map((item, idx) => (
            <motion.div 
              key={item.title}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link to="/collection" className="group">
                <div className="aspect-[3/4] overflow-hidden mb-6 relative bg-stone-100">
                  <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src={item.img} alt={item.title}/>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
                </div>
                <h4 className="font-h3 text-xl text-stone-900 mb-2">{item.title}</h4>
                <p className="font-body-md text-stone-500 text-sm italic">{item.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Editorial Section */}
      <section className="bg-stone-900 py-32 text-stone-100 overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 space-y-8">
            <span className="font-label-caps text-stone-500 tracking-[0.3em] text-[10px]">ESSAY NO. 04</span>
            <h2 className="font-h1 text-4xl md:text-6xl leading-tight">The Architecture <br/> of Silence</h2>
            <p className="font-body-lg text-stone-400 leading-relaxed text-base md:text-lg">Exploring why space is the most important element of any garment. Silhouette through negative space.</p>
            <button className="border border-stone-700 px-10 py-4 font-label-caps text-[10px] tracking-widest hover:bg-stone-100 hover:text-stone-900 transition-all duration-500 uppercase">
              READ THE ESSAY
            </button>
          </div>
          <div className="order-1 md:order-2">
            <motion.div 
              whileInView={{ scale: 1, opacity: 1 }}
              initial={{ scale: 1.1, opacity: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="aspect-square overflow-hidden"
            >
              <img className="w-full h-full object-cover brightness-75" alt="Atelier" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNgMOQBEG2t5FjKMW7cOMmTB54N-xjUNd9_iOMxacTq2_29DrH7Bwc9Cud9uwK8z6ezrcMCvYgkw-Jl2C0fKKZcBiCtwNhYNXxP4GyDABkZ-m0giK7o-vUg1EW2N_piol1iG9hpkIpYbCgqvp9VpgRhtd5F4CYz1YBQNfDLkUoBLpJD9gD24vn4WiHKwfbLchxfuKe-ddfrysA_Wvi8ruIRJna5xiA6PKGzxshjQgP8GUWZHA7vG4qpiG0Vwlt-YhTlfwtJoinA0M"/>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-margin-mobile py-32 flex flex-col items-center text-center">
        <h3 className="font-h2 text-3xl text-primary mb-6">Join the Archive</h3>
        <p className="font-body-md text-secondary max-w-sm mb-12 italic text-sm">Weekly reflections on design, craft, and seasonal arrivals.</p>
        <div className="w-full max-w-sm flex border-b border-stone-300 py-4 focus-within:border-black transition-colors">
          <input className="bg-transparent border-none focus:ring-0 flex-grow font-body-md text-stone-900 placeholder:text-stone-400 text-sm" placeholder="Email address" type="email"/>
          <button className="font-label-caps text-[10px] tracking-[0.2em] text-stone-900 hover:opacity-50 transition-opacity">SIGN UP</button>
        </div>
      </section>
    </div>
  );
};

export default Home;
