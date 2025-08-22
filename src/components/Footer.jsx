import React from 'react';
import { Heart, Code2 } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Code2 className="h-6 w-6 text-indigo-400" />
            <span className="text-lg font-bold text-white">M.A Olamide</span>
          </div>

          <div className="flex items-center space-x-1 text-gray-400">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-400 fill-current" />
            <span>and lots of</span>
            <span className="text-indigo-400">React</span>
          </div>

          <div className="text-gray-400 text-sm mt-4 md:mt-0">
            © {currentYear} M.A Olamide. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;