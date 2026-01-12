
import React from 'react';

interface HeaderProps {
  scrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  return (
    <header 
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4 glass shadow-lg' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#" className="flex items-center space-x-2 focus-visible:ring-offset-2" aria-label="BlueHarvest Home">
          <div className="w-8 h-8 bg-[#00FFC2] rounded-full flex items-center justify-center shadow-[0_0_15px_#00FFC2]">
            <span className="text-[#004B50] font-black" aria-hidden="true">BH</span>
          </div>
          <span className="text-xl font-bold text-white tracking-tight">BlueHarvest</span>
        </a>
        
        <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
          {['Workforce', 'Dashboard', 'Innovations', 'Transparency'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-300 hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <button className="px-5 py-2 rounded-full border border-slate-700 text-sm font-medium hover:bg-slate-800 transition-colors focus-visible:bg-slate-800" aria-label="Login to your account">
            Login
          </button>
          <button className="px-5 py-2 rounded-full bg-[#00FFC2] text-[#004B50] text-sm font-bold shadow-[0_0_20px_rgba(0,255,194,0.3)] hover:scale-105 active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-white" aria-label="Open investment portal">
            Invest Now
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
