import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#F8FAFC] py-8 px-8 border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
        <div>
          <h3 className="text-scholarly-dark font-bold text-base mb-1">Scholarly Editorial</h3>
          <p>© 2026 Scholarly Editorial. All rights reserved.</p>
        </div>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-scholarly-dark transition-colors">Help Center</a>
          <a href="#" className="hover:text-scholarly-dark transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-scholarly-dark transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-scholarly-dark transition-colors">Accessibility</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
