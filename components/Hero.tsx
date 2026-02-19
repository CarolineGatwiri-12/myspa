
import React from 'react';
import { Play, ShieldCheck, Star, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-56 lg:pb-40 overflow-hidden bg-white">
      {/* Background Gradients */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[#f8fafc]"></div>
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-[#207D40]/5 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 -left-24 w-[400px] h-[400px] bg-[#F7A300]/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2 text-center lg:text-left z-10">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#111827] leading-[1.1] mb-8 tracking-tight">
              Simplify Spa Operations. <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#207D40] to-[#F7A300]">Grow with Confidence.</span> 
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              My Spa Management System is a cloud-based Spa ERP designed exclusively for spas — helping owners digitize operations, gain real-time visibility, and scale with confidence from anywhere.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              <button className="w-full sm:w-auto bg-[#207D40] hover:bg-[#1a6333] text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-[#207D40]/20 transition-all active:scale-95">
                Start Free Trial
              </button>
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border-2 border-gray-100 text-gray-800 hover:bg-gray-50 px-10 py-5 rounded-2xl font-bold text-lg transition-all hover:border-[#F7A300] group">
                <div className="w-8 h-8 bg-orange-50 rounded-full flex items-center justify-center text-[#F7A300] group-hover:bg-[#F7A300] group-hover:text-white transition-colors">
                  <Play size={16} fill="currentColor" className="ml-0.5" />
                </div>
                Book a Demo
              </button>
            </div>

            {/* Social Proof Mini */}
            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-8 opacity-60 transition-all duration-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-[#207D40]" size={20} />
                <span className="text-sm font-bold text-gray-700 uppercase tracking-widest">PCI Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-[#F7A300]" fill="currentColor" size={20} />
                <span className="text-sm font-bold text-gray-700 uppercase tracking-widest">4.9/5 Rating</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative z-10 p-1.5 bg-white/40 backdrop-blur-md rounded-3xl shadow-2xl border border-white/60">
              <div className="relative bg-white rounded-[1.25rem] overflow-hidden shadow-inner border border-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200" 
                  alt="MySpa Platform Interface" 
                  className="w-full h-auto"
                />
              </div>

              {/* Floating UI Elements */}
              <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-50 hidden md:block animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-50 text-[#207D40] rounded-full flex items-center justify-center">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Revenue Growth</p>
                    <p className="text-lg font-black text-[#111827] leading-none">+24.5%</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-10 -right-6 bg-white p-5 rounded-2xl shadow-2xl border border-gray-50 hidden md:block animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[8px] font-bold overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?u=${i}`} className="rounded-full" alt="User" />
                      </div>
                    ))}
                  </div>
                  <div className="text-xs font-bold text-gray-800">
                    5 New Bookings
                    <p className="text-[10px] text-[#207D40]">Just now</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;