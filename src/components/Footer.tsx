import React from 'react';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Seva Utsav</h3>
            </div>
            <p className="text-gray-600 text-sm leading-6">
              Connecting volunteers with meaningful opportunities to serve and strengthen our community together.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#events" className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                  Volunteer Events
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#guidelines" className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                  Volunteer Guidelines
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600 text-sm">info@sevautsav.org</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600 text-sm">Community Center, Main St</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8">
          <p className="text-center text-gray-500 text-sm">
            © 2025 Seva Utsav. Made with ❤️ for community service.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;