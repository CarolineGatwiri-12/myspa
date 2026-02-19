
import React from 'react';
import { 
  CheckCircle2, Award, Users, Trophy, LayoutGrid, 
  BarChart3, Receipt, Wallet, Gift, Users2, Box, Sparkles 
} from 'lucide-react';

const AboutSection: React.FC = () => {
  const modules = [
    { name: "Dashboard", desc: "Your spa's command center with real-time revenue and analytics.", icon: BarChart3 },
    { name: "Clients", desc: "Comprehensive CRM with profiles, history, and loyalty programs.", icon: Users },
    { name: "Orders & Invoices", desc: "Automated billing and payment integration.", icon: Receipt },
    { name: "Accounting", desc: "Integrated financial tools to track expenses.", icon: Wallet },
    { name: "Gift / Vouchers", desc: "Customizable gift cards and vouchers.", icon: Gift },
    { name: "HR Management", desc: "Staff schedules and performance tracking.", icon: Users2 },
    { name: "Stock & Inventory", desc: "Real-time tracking of product usage.", icon: Box },
    { name: "System Insights", desc: "Advanced reporting for smarter decisions.", icon: Sparkles }
  ];

  return (
    <section className="py-32 bg-[#F5F7FA] overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-8 mb-20">
          <div className="lg:w-2/3">
            <div className="flex items-center gap-2 text-[#207D40] font-black uppercase tracking-widest text-[10px] mb-4">
               <Trophy size={14} /> Enterprise Spa ERP
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-[#111827] leading-[1.0] tracking-tighter">
              The highest-rated spa software in the industry.
            </h2>
          </div>
          <div className="lg:w-1/3">
            <p className="text-lg text-gray-500 leading-relaxed font-medium mb-4">
              Welcome to MySpa, your ultimate solution in revolutionizing the way you manage and grow your wellness business.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-0 rounded-[3.5rem] overflow-hidden shadow-2xl bg-white border border-white">
          <div className="relative min-h-[500px] lg:min-h-full group bg-gray-900">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015" 
              alt="MySpa Platform" 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/30 to-transparent"></div>
            
            <div className="absolute top-10 left-10">
               <div className="bg-[#207D40] text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-xl flex items-center gap-2">
                  <LayoutGrid size={14} /> Modular Infrastructure
               </div>
            </div>

            <div className="absolute bottom-12 left-12 right-12">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 text-white">
                  <Award className="text-[#F7A300] mb-2" size={24} />
                  <div className="text-2xl font-black">#1 Rated</div>
                  <div className="text-[10px] opacity-60 font-bold uppercase tracking-widest">Global SaaS 2024</div>
                </div>
                <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 text-white">
                  <CheckCircle2 className="text-[#207D40] mb-2" size={24} />
                  <div className="text-2xl font-black">99.9%</div>
                  <div className="text-[10px] opacity-60 font-bold uppercase tracking-widest">Uptime Record</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-12 md:p-16 lg:p-24 flex flex-col justify-center">
            <h3 className="text-3xl md:text-4xl font-black text-[#111827] mb-8 leading-tight tracking-tight">
              A serene, high-precision <br /> system for your team.
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {modules.map((item, idx) => (
                <div key={idx} className="group">
                  <div className="flex gap-4 items-center mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 group-hover:bg-[#207D40] group-hover:text-white transition-all duration-300">
                      <item.icon size={18} className="text-[#111827] group-hover:text-white" />
                    </div>
                    <p className="text-[#111827] font-black text-sm uppercase tracking-wider">{item.name}</p>
                  </div>
                  <p className="text-xs text-gray-400 font-medium leading-relaxed pl-14">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;