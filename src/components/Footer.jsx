import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Share2, Globe, MessageCircle, PlayCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy dark:bg-gray-950 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CS</span>
              </div>
              <span className="font-bold text-xl text-white">Clothing<span className="text-primary">Store</span></span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">Your one-stop destination for premium clothing. Quality fashion at affordable prices.</p>
            <div className="flex gap-3">
              {[Share2, Globe, MessageCircle, PlayCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 bg-gray-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors"><Icon size={15} /></a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[['/', 'Home'], ['/category/men', "Men's"], ['/category/women', "Women's"], ['/category/kids', 'Kids'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([path, label]) => (
                <li key={path}><Link to={path} className="hover:text-primary transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-white mb-4">Help</h4>
            <ul className="space-y-2 text-sm">
              {[['/faq', 'FAQ'], ['/orders', 'Track Order'], ['/privacy', 'Privacy Policy'], ['/terms', 'Terms & Conditions']].map(([path, label]) => (
                <li key={path}><Link to={path} className="hover:text-primary transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex items-center gap-2"><Phone size={14} className="text-primary" /><span>+91 98765 43210</span></div>
              <div className="flex items-center gap-2"><Mail size={14} className="text-primary" /><span>support@clothingstore.com</span></div>
              <div className="flex items-center gap-2"><MapPin size={14} className="text-primary shrink-0" /><span>123 Fashion Street, Mumbai 400001</span></div>
            </div>
            <h4 className="font-semibold text-white mb-2 mt-4">Newsletter</h4>
            <div className="flex gap-2">
              <input placeholder="Your email" className="flex-1 px-3 py-2 text-sm rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-primary text-white placeholder-gray-400" />
              <button className="px-3 py-2 bg-primary hover:bg-orange-600 text-white text-sm rounded-lg transition-colors">Go</button>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-500">
        © 2024 ClothingStore. All rights reserved. | Made with ❤️ in India
      </div>
    </footer>
  );
}
