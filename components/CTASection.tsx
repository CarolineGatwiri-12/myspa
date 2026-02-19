
import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-[#F7A300] rounded-[3rem] p-8 md:p-20 text-white relative overflow-hidden shadow-[0_40px_80px_-20px_rgba(247,163,0,0.3)]">
          <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/10 to-transparent"></div>
          
          <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
            <div className="lg:w-1/2 text-center lg:text-left lg:pl-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-black uppercase tracking-[0.3em] mb-8">
                Ready to Scale?
              </div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-tight max-w-lg">
                Transform Your <br /> Business Today
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-12 max-w-lg font-medium leading-relaxed">
                Experience the ultimate ERP solution tailored specifically for high-end wellness. See how we save our partners an average of 15 hours per week on operations.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                <button className="w-full sm:w-auto bg-[#207D40] hover:bg-[#111827] text-white px-12 py-6 rounded-2xl font-black text-xl transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3 group">
                  Request a Demo
                  <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                </button>
                <button className="text-sm font-bold border-b border-white/30 cursor-pointer hover:border-white transition-all py-1">
                  Talk to an expert
                </button>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative group w-full max-w-md lg:max-w-full">
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000" 
                    alt="MySpa Analytics Preview" 
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;