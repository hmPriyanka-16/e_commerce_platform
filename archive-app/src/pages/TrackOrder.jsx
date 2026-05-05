import React from 'react';
import { motion } from 'framer-motion';

const TrackOrder = () => {
  return (
    <div className="max-w-screen-xl mx-auto px-margin-mobile md:px-margin-desktop py-12">
      {/* Header Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-stone-200 pb-8">
          <div>
            <span className="font-label-caps text-[10px] text-secondary mb-2 block uppercase tracking-widest">Order Tracking</span>
            <h2 className="font-h1 text-4xl text-primary">#ARC-928374</h2>
          </div>
          <div className="md:text-right">
            <p className="font-body-md text-secondary text-sm italic">Ordered on Oct 12, 2023</p>
            <p className="font-label-caps text-xs text-primary uppercase mt-1 tracking-widest">Status: <span className="bg-stone-900 text-white px-2 py-0.5 ml-2">Shipped</span></p>
          </div>
        </div>
      </motion.section>

      {/* Tracking Visualizer */}
      <section className="mb-24 overflow-x-auto pb-4">
        <div className="relative py-12 min-w-[600px]">
          {/* Progress Lines */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-stone-200 -translate-y-1/2"></div>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '66%' }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-1/2 left-0 h-[2px] bg-primary -translate-y-1/2 z-1"
          ></motion.div>

          {/* Milestones */}
          <div className="relative flex justify-between">
            {[
              { label: 'Order Placed', time: 'Oct 12, 09:30 AM', icon: 'check', active: true },
              { label: 'Processing', time: 'Oct 12, 11:45 AM', icon: 'inventory_2', active: true },
              { label: 'Shipped', time: 'Oct 14, 02:15 PM', icon: 'local_shipping', active: true, current: true },
              { label: 'Delivered', time: 'Estimated Oct 18', icon: 'package_2', active: false },
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center gap-6 bg-[#F5F2ED] px-4 z-10 relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-[#F5F2ED] transition-colors duration-500 ${step.active ? 'bg-primary text-white scale-110 shadow-lg' : 'bg-stone-200 text-stone-400'}`}>
                  <span className="material-symbols-outlined text-xl">{step.icon}</span>
                </div>
                <div className="text-center space-y-1">
                  <p className={`font-label-caps text-[10px] uppercase tracking-widest ${step.active ? 'text-primary font-bold' : 'text-stone-400'}`}>{step.label}</p>
                  <p className="text-[9px] text-secondary tracking-tighter italic">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Order Details (Left) */}
        <div className="lg:col-span-8 space-y-16">
          <section className="bg-white p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-stone-100">
            <h3 className="font-h3 text-2xl mb-12 border-b border-stone-100 pb-6 italic">Your Items</h3>
            <div className="space-y-12">
              {[
                { name: 'Sculptural Cotton Shirt', spec: 'Off-White / Size M', price: 185, qty: 1, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2vlichu2Sd85eYtOjjaJatY5Ff5g31Z6l9Hzp0SWbr-yBtqZ4jqcpkuz45d8LkYrgUMvtvUXXSRvqVzn0UuBgqfyXj4oFU8WlBOFgUxVuyVgRH5iWv1Drxi6sUJZWFIuVgQ59NdfpxKejqX3o74Gnm9fvQghUZJ5PpF_HnOXw7zTbYnYpzuH4zha6kBwRMFwBvpUogC9rWzeayvpNblrs3ITR0OOduy23I0Htyx_HXBGOEkel24RjhnS0rsIQjNaHc6VArdcsshg' },
                { name: 'Architectural Silk Scarf', spec: 'Charcoal / One Size', price: 120, qty: 1, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHruAowxOUje-o3fMuOLvXYy87DvBSlZvalUUiRg07TGRdFkWZj7oei1vdhoHEZ7Omg5PSPcy8VpjMrefZJ4O1X6OLxjORh8353H9sfBs6e1LteVtXqzTK8ZhgSQ1DjopENw2-krVcwpEpD4xD5H0r8jfxWWkZrgJSdjmmTpYmwIUPley4d5WnOuFf8ylsCpguTsjYYt9p-PdY-NcXI7Gkq7iqBmsqeKf5erI2-qxJXtWPOSdw16fLSNnMtT2ddRsy2UHW0oUqNFI' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-8 group">
                  <div className="w-32 aspect-[3/4] bg-stone-100 overflow-hidden shadow-sm">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div className="space-y-1">
                      <p className="font-h3 text-xl">{item.name}</p>
                      <p className="font-label-caps text-[10px] text-secondary uppercase tracking-[0.2em]">{item.spec}</p>
                    </div>
                    <div className="flex justify-between items-end border-t border-stone-50 pt-4">
                      <p className="text-secondary font-body-md text-sm italic">Qty: {item.qty}</p>
                      <p className="font-h3 text-xl">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Shipment Journey */}
          <section className="bg-white p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-stone-100">
            <h3 className="font-h3 text-2xl mb-8 italic">Shipment Journey</h3>
            <div className="space-y-8">
              {[
                { time: 'Today, 2:15 PM', status: 'Departed local sorting facility', location: 'Brooklyn, NY', current: true },
                { time: 'Oct 13, 10:00 AM', status: 'Arrived at sorting facility', location: 'Jersey City, NJ' },
                { time: 'Oct 12, 09:30 AM', status: 'Order processing completed', location: 'ARCHIVE Distribution Center' },
              ].map((log, idx) => (
                <div key={idx} className="flex gap-8 items-start relative pb-8 last:pb-0">
                  {idx !== 2 && <div className="absolute left-[5px] top-6 bottom-0 w-[1px] bg-stone-100"></div>}
                  <div className={`w-3 h-3 rounded-full mt-2 z-10 transition-colors ${log.current ? 'bg-primary ring-4 ring-stone-900/10' : 'bg-stone-200'}`}></div>
                  <div className="space-y-1">
                    <p className={`font-label-caps text-[10px] tracking-widest uppercase ${log.current ? 'text-primary' : 'text-stone-400'}`}>{log.time}</p>
                    <p className="font-body-md font-semibold text-stone-900">{log.status}</p>
                    <p className="text-stone-500 text-xs italic">{log.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Summary (Right / Sticky) */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-primary text-white p-10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-1000"></div>
            <h4 className="font-label-caps text-[10px] mb-8 uppercase tracking-[0.3em] opacity-60">Delivery Address</h4>
            <div className="space-y-6">
              <p className="font-h3 text-xl">Eleanor Vance</p>
              <p className="font-body-md opacity-80 leading-relaxed text-sm">
                842 Minimalist Way, Apt 4C<br/>
                Brooklyn, NY 11211<br/>
                United States
              </p>
            </div>
            <div className="mt-12 pt-8 border-t border-white/10">
              <h4 className="font-label-caps text-[10px] mb-4 uppercase tracking-[0.3em] opacity-60">Tracking Number</h4>
              <div className="flex items-center justify-between">
                <p className="font-mono text-sm tracking-wider">AR2930411029US</p>
                <button className="material-symbols-outlined text-sm hover:opacity-100 opacity-60 transition-opacity">content_copy</button>
              </div>
            </div>
          </div>

          <div className="bg-stone-100/50 p-10 flex flex-col items-center text-center space-y-6 border border-stone-200/50">
            <span className="material-symbols-outlined text-4xl text-primary font-light">contact_support</span>
            <div className="space-y-2">
              <h4 className="font-h3 text-xl italic">Need Help?</h4>
              <p className="text-stone-500 text-xs leading-relaxed italic">Our curators are available 24/7 to assist with your delivery journey.</p>
            </div>
            <button className="w-full py-5 border border-primary font-label-caps text-[10px] tracking-widest uppercase hover:bg-primary hover:text-white transition-all duration-500">
              Contact Support
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default TrackOrder;
