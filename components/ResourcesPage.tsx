
import React, { useState } from 'react';
import { 
  Search, ArrowRight, Bookmark, Clock, User, Sparkles, 
  ArrowUpRight, BarChart3, ShieldCheck, Download, ChevronRight,
  TrendingUp, Activity, Inbox, Calendar, Mail
} from 'lucide-react';

interface ResourcesPageProps {
  onNavigate: (page: 'home' | 'features' | 'pricing' | 'about' | 'resources') => void;
}

const blogPosts = [
  {
    id: 1,
    category: 'ERP',
    title: 'Spa ERP vs Booking Software: What’s the Difference?',
    preview: 'Understand why professional management requires more than just a calendar. Learn how ERP logic transforms back-of-house operations.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070',
    date: 'Oct 12, 2024',
    readTime: '8 min read'
  },
  {
    id: 2,
    category: 'Operations',
    title: 'How to Reduce No-Shows in Your Spa',
    preview: 'Practical systems and automated workflows that ensure your therapists remain productive and your schedule stays full.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2070',
    date: 'Oct 08, 2024',
    readTime: '6 min read'
  },
  {
    id: 3,
    category: 'Inventory',
    title: 'Inventory Management Best Practices for Spas',
    preview: 'Eliminate waste and optimize retail sales with precision tracking. See how professional inventory modules prevent stock-outs.',
    image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2070',
    date: 'Sep 28, 2024',
    readTime: '10 min read'
  },
  {
    id: 4,
    category: 'Growth',
    title: 'How ERP Helps Multi-Branch Spas Scale',
    preview: 'Scaling shouldn’t mean complexity. Explore how unified systems allow owners to manage 10+ locations from a single dashboard.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069',
    date: 'Sep 15, 2024',
    readTime: '12 min read'
  },
  {
    id: 5,
    category: 'Case Studies',
    title: 'Case Study: How ERP Increased Spa Revenue by 40%',
    preview: 'A detailed walkthrough of how Zenith Wellness migrated to MySpa and optimized their resource allocation for massive growth.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2070',
    date: 'Sep 10, 2024',
    readTime: '15 min read'
  },
  {
    id: 6,
    category: 'Growth',
    title: '5 Metrics Every Spa Owner Should Monitor Daily',
    preview: 'Move beyond total revenue. Discover the critical performance indicators that signal real business health and sustainability.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070',
    date: 'Aug 25, 2024',
    readTime: '7 min read'
  }
];

const categories = ['All', 'ERP', 'Growth', 'Inventory', 'Case Studies'];

const ResourcesPage: React.FC<ResourcesPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="bg-white text-[#111827] font-['Inter'] selection:bg-[#207D40] selection:text-white">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden border-b border-gray-50">
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="h-px w-10 bg-[#207D40]/30"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#207D40]">Knowledge Hub</span>
              <span className="h-px w-10 bg-[#207D40]/30"></span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] text-[#111827] mb-8">
              Insights to Help You <br />
              <span className="text-[#207D40]">Grow & Manage</span> <br />
              Your Spa Better.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed mb-12">
              Our resources are designed to help spa owners make informed decisions, improve operations, and grow sustainably.
            </p>
            
            <button className="bg-[#F7A300] text-white px-10 py-5 rounded-xl font-black text-sm hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/10 active:scale-95">
              Subscribe for Spa Growth Insights
            </button>
          </div>
        </div>
      </section>

      {/* ARTICLES GRID */}
      <section className="py-24 bg-[#F8FAFC]/50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
            <h2 className="text-2xl font-black tracking-tight border-l-4 border-[#207D40] pl-6">Featured Insights</h2>
            <div className="flex flex-wrap items-center gap-2 p-1 bg-white rounded-xl border border-gray-100 shadow-sm">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-lg text-xs font-black transition-all ${
                    activeCategory === cat 
                      ? 'bg-[#111827] text-white shadow-md' 
                      : 'text-gray-400 hover:text-gray-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div 
                key={post.id} 
                className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000" />
                  <div className="absolute top-5 left-5">
                    <span className="bg-[#207D40] text-white px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-widest">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                    <span className="flex items-center gap-1.5"><Clock size={12} className="text-[#207D40]" /> {post.readTime}</span>
                    <span className="flex items-center gap-1.5"><Calendar size={12} className="text-[#F7A300]" /> {post.date}</span>
                  </div>
                  <h3 className="text-xl font-black text-[#111827] mb-4 leading-tight group-hover:text-[#207D40] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed mb-8 flex-grow line-clamp-3">{post.preview}</p>
                  <button className="flex items-center gap-2 text-xs font-black text-[#207D40] group/btn w-fit">
                    Read More <ArrowRight size={14} className="group-hover/btn:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SPA OWNERS TRUST SECTION */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
               <div className="flex items-center gap-4 mb-8">
                <span className="h-[2px] w-8 bg-[#F7A300]"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#F7A300]">Educational Foundation</span>
              </div>
              <h2 className="text-5xl font-black tracking-tighter leading-[0.9] text-[#111827] mb-10">
                Why Spa Owners <br /> Trust Our Insights.
              </h2>
              <p className="text-lg text-gray-400 font-medium leading-relaxed mb-12">
                Our content is built on real ERP implementation experience across Africa, not theory. Every guide reflects practical systems designed to increase revenue, reduce inefficiencies, and support sustainable spa growth.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-[#207D40]">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase">Practical Systems</h4>
                    <p className="text-[10px] text-gray-400 font-bold">Built for real-world spa owners</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-[#F7A300]">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase">Growth Focused</h4>
                    <p className="text-[10px] text-gray-400 font-bold">Focusing on high-impact ROI and KPI</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070" 
                  alt="MySpa Insights Tablet" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAY AHEAD SUBSCRIPTION SECTION */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="relative rounded-[3rem] overflow-hidden min-h-[500px] flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1544161515-4ad6ce6db874?q=80&w=2070" 
              className="absolute inset-0 w-full h-full object-cover"
              alt="Massage Background"
            />
            <div className="absolute inset-0 bg-[#111827]/85 backdrop-blur-[2px]"></div>
            
            <div className="relative z-10 text-center max-w-2xl px-8">
              <div className="w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center text-[#207D40] mx-auto mb-10">
                <Mail size={24} />
              </div>
              <h2 className="text-5xl font-black text-white tracking-tighter mb-8 leading-none">
                Stay Ahead in the <br /> Spa Industry.
              </h2>
              <p className="text-gray-300 font-medium mb-12">Get expert insights, ERP best practices, and operational strategies delivered to your salon every month.</p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <input 
                  type="email" 
                  placeholder="Enter your professional email" 
                  className="flex-grow bg-white px-8 py-5 rounded-xl font-medium focus:outline-none shadow-xl text-sm"
                />
                <button className="bg-[#F7A300] text-white px-10 py-5 rounded-xl font-black text-sm hover:bg-orange-600 transition-all shadow-xl active:scale-95 whitespace-nowrap">
                  Subscribe for Spa Growth Insights
                </button>
              </div>
              
              <div className="flex justify-center gap-10">
                <button className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-[#F7A300] transition-colors border-b border-white/10 pb-1">Download Free Guides</button>
                <button className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-[#207D40] transition-colors border-b border-white/10 pb-1">Book a Demo</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FINAL SEARCH / CTA STRIP */}
      <div className="py-20 bg-white">
         <div className="container mx-auto px-4 md:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 p-10 bg-white rounded-[2rem] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
               <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-[#207D40]">
                     <Activity size={28} className="animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-[#111827] tracking-tight">Looking for specific data?</h4>
                    <p className="text-xs text-gray-400 font-bold">Our research can provide localized reports for your region.</p>
                  </div>
               </div>
               <button className="bg-[#111827] text-white px-10 py-4 rounded-xl font-black text-xs hover:bg-gray-800 transition-all active:scale-95">
                  Request Custom Research
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ResourcesPage;
