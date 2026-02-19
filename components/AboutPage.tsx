import React from 'react';
import { 
  Shield, 
  Lightbulb, 
  Target, 
  ArrowRight, 
  Zap, 
  Building2,
  Heart,
  CheckCircle2,
  Globe,
  Settings
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: 'home' | 'features' | 'pricing' | 'about' | 'resources') => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const values = [
    {
      title: "Innovation",
      desc: "Pushing boundaries with cutting-edge ERP logic to future-proof your business in an evolving market.",
      icon: Lightbulb,
      bgColor: "bg-white"
    },
    {
      title: "Reliability",
      desc: "99.9% uptime guaranteed for your business continuity, ensuring your spa never stops serving.",
      icon: Shield,
      bgColor: "bg-[#F0FDF4]" // Light green tint as seen in screenshot
    },
    {
      title: "Customer Success",
      desc: "Your growth is our ultimate metric. We succeed only when your revenue and efficiency hit new heights.",
      icon: Target,
      bgColor: "bg-white"
    },
    {
      title: "Simplicity",
      desc: "Complex backend logic delivered through an effortlessly intuitive interface for your front-of-house staff.",
      icon: Zap,
      bgColor: "bg-white"
    },
    {
      title: "Long-term Partnerships",
      desc: "We don't just sell software; we invest in your journey with persistent local support and upgrades.",
      icon: Heart,
      bgColor: "bg-white"
    }
  ];

  return (
    <div className="bg-white text-[#111827] font-['Inter'] selection:bg-[#207D40] selection:text-white">
      {/* SECTION 1: HERO */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">
            <div className="lg:w-[55%]">
              <div className="flex items-center gap-4 mb-8">
                <span className="h-[2px] w-12 bg-[#207D40]"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#207D40]">Corporate Pedigree</span>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#111827] leading-[0.95] tracking-tighter mb-8">
                Built by ERP Experts. <br />
                <span className="text-[#207D40]">Designed</span> <br />
                <span className="text-[#F7A300]">Specifically</span> <br />
                for Spas.
              </h1>
              <p className="text-lg text-gray-500 font-medium max-w-xl leading-relaxed mb-10">
                Dimetech Group has over a decade of experience building industry-specific ERP solutions across Africa. After working closely with service-based businesses, we recognized that spas require more than appointment tools — they require structured, scalable business systems.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button 
                  onClick={() => onNavigate('home')}
                  className="w-full sm:w-auto bg-[#207D40] text-white px-10 py-4 rounded-full font-bold text-base hover:bg-[#1a6333] transition-all active:scale-95"
                >
                  Meet Our Team
                </button>
                <button className="w-full sm:w-auto bg-[#F7A300] text-white px-10 py-4 rounded-full font-bold text-base hover:bg-orange-600 transition-all active:scale-95">
                  Let’s Grow Together
                </button>
              </div>
            </div>
            
            <div className="lg:w-[45%] relative">
               <div className="relative h-full">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069" 
                      alt="Modern Office Hallway" 
                      className="w-full h-[550px] object-cover"
                    />
                  </div>
                  {/* Floating Parent Company Card */}
                  <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-gray-50 max-w-sm hidden md:block z-20">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 bg-[#207D40] rounded-lg flex items-center justify-center text-white">
                           <Building2 size={20} />
                        </div>
                        <div>
                          <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">Parent Company</p>
                          <p className="font-black text-[#111827] text-sm leading-tight">Dimetech Group Ltd</p>
                        </div>
                      </div>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                        MySpa Management System was developed to solve real-world spa operational challenges, combining global ERP standards with dedicated local support in Kenya.
                      </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STORY & EXPERTISE */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start border-t border-gray-100 pt-24">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-12 leading-tight">
                Over a Decade of <br />
                ERP Excellence <span className="text-[#207D40]">Across Africa</span>
              </h2>
              <div className="flex gap-12">
                <div className="flex-1">
                  <div className="h-1.5 w-full bg-gray-100 rounded-full mb-4">
                    <div className="h-full w-2/3 bg-[#207D40] rounded-full"></div>
                  </div>
                  <p className="text-4xl font-black text-[#111827] mb-1">10+</p>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Years Experience</p>
                </div>
                <div className="flex-1">
                  <div className="h-1.5 w-full bg-gray-100 rounded-full mb-4">
                    <div className="h-full w-full bg-[#F7A300] rounded-full"></div>
                  </div>
                  <p className="text-4xl font-black text-[#111827] mb-1">100%</p>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">African Built</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 grid gap-12">
               <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-300">
                     <Settings size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black mb-3 tracking-tight">Industry-Specific Logic</h4>
                    <p className="text-gray-500 text-sm leading-relaxed font-medium">
                      Unlike generic SaaS tools, MySpa is built on specific business logic that understands treatment rooms, therapist commissions, and inventory shrinkage.
                    </p>
                  </div>
               </div>
               <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-300">
                     <Target size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black mb-3 tracking-tight">Built for Service Businesses</h4>
                    <p className="text-gray-500 text-sm leading-relaxed font-medium">
                      We specialize in the high-touch, high-transaction environment of spas, ensuring your system handles peak-hour pressure with zero lag.
                    </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR VALUES */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-20">
            <h2 className="text-5xl font-black tracking-tighter mb-6">Our Values</h2>
            <p className="text-lg text-gray-400 max-w-2xl font-medium leading-relaxed">
              An established ERP company doesn't just build code; we build pillars for your business. Our values are the foundation of our long-term reliability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-gray-100 rounded-[2.5rem] overflow-hidden border border-gray-100">
            {values.map((v, i) => (
              <div key={i} className={`${v.bgColor} p-10 flex flex-col items-start hover:bg-gray-50 transition-colors`}>
                <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-400 mb-8">
                   <v.icon size={18} />
                </div>
                <h4 className="text-lg font-black mb-4 tracking-tight">{v.title}</h4>
                <p className="text-[11px] text-gray-400 font-medium leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: LOCAL SUPPORT */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] flex flex-col lg:flex-row">
            <div className="lg:w-2/5 min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1576400883215-7083980b8e93?q=80&w=2000" 
                alt="Local Office View" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:w-3/5 p-12 lg:p-20">
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-orange-50 text-[#F7A300] text-[10px] font-black uppercase tracking-[0.3em] mb-10">
                 <Globe size={14} /> Global Standards, Local Expertise
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-[#111827] tracking-tighter mb-8 leading-tight">
                Dedicated Local <br />
                <span className="text-[#F7A300]">Support in Kenya</span>
              </h3>
              <p className="text-lg text-gray-500 font-medium leading-relaxed mb-12">
                We provide dedicated support from our Kenyan team, ensuring fast response times, local understanding, and hands-on assistance when needed. This section should reduce fear for spa owners, knowing that we are physically here to help.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                {[
                  "Fast Response Times",
                  "Local Market Understanding",
                  "Hands-on Implementation",
                  "24/7 Priority Assistance"
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#207D40]" />
                    <span className="text-sm font-bold text-[#111827]">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FINAL CTA */}
      <section className="relative py-40 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070" 
            className="w-full h-full object-cover"
            alt="Office Lobby Background"
          />
          <div className="absolute inset-0 bg-[#1e2b4d]/85 mix-blend-multiply"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center text-white">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-10 leading-[1.0]">
            Let's Build a Smarter <br /> Spa Together.
          </h2>
          <p className="text-lg md:text-xl text-gray-300 font-medium mb-16 opacity-80">Join the future of wellness management with global ERP standards.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="w-full sm:w-auto bg-[#F7A300] text-white px-10 py-5 rounded-full font-black text-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-2 group">
              Let’s Grow Together
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto bg-transparent border-2 border-white/30 text-white px-10 py-5 rounded-full font-black text-lg hover:bg-white/10 transition-all">
              Meet Our Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;