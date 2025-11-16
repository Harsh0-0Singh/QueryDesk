import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 space-y-4 md:space-y-0">
          
          {/* Copyright */}
          <p className="text-center md:text-left">
            &copy; {currentYear} **QueryDesk**. All rights reserved.
          </p>

          {/* Legal Links */}
          <div className="flex space-x-6">
            <a href="/privacy" className="hover:text-indigo-600 transition">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-indigo-600 transition">
              Terms of Service
            </a>
            <a href="/sitemap" className="hover:text-indigo-600 transition">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;