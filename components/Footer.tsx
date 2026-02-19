
import React from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: 'home' | 'features' | 'pricing' | 'about' | 'resources') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#111827] text-white pt-20 pb-10 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => onNavigate?.('home')}>
              <div className="w-8 h-8 bg-[#207D40] rounded flex items-center justify-center text-white font-bold">M</div>
              <span className="text-2xl font-bold">MySpa</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Leading the wellness industry with cutting-edge management tools. Powered by Dimetech Group Ltd.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-[#F7A300] pl-3">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex gap-3 items-center">
                <Phone size={18} className="text-[#207D40]" />
                <span>+254 708 178 500</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={18} className="text-[#207D40]" />
                <span>sales@dimetechgroup.com</span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <h4 className="text-lg font-bold mb-6 border-l-4 border-[#207D40] pl-3">Explore</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><button onClick={() => onNavigate?.('home')} className="hover:text-[#207D40] transition-colors text-left">Home</button></li>
                <li><button onClick={() => onNavigate?.('features')} className="hover:text-[#207D40] transition-colors text-left">Features</button></li>
                <li><button onClick={() => onNavigate?.('pricing')} className="hover:text-[#207D40] transition-colors text-left">Pricing</button></li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-[#F7A300] pl-3">Subscribe</h4>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#207D40] text-sm"
              />
              <button className="bg-[#207D40] hover:bg-[#1a6333] p-2 rounded-lg transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-800 text-center text-gray-500 text-xs">
          <p>copyright © 2024 MySpa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;