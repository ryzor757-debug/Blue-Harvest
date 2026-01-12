import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer role="contentinfo" className="bg-[#000d0e] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6" aria-hidden="true">
              <div className="w-8 h-8 bg-[#00FFC2] rounded-full flex items-center justify-center">
                <span className="text-[#004B50] font-black">BH</span>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">BlueHarvest</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Pioneering the seaweed-based circular economy in the Bay of Bengal. 
              Scaling social impact through scientific verification.
            </p>
          </div>

          <nav aria-labelledby="footer-project">
            <h4 id="footer-project" className="text-white font-bold mb-6">Project</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#hero" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">Our Mission</a></li>
              <li><a href="#transparency" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">Impact Reports</a></li>
              <li><a href="#dashboard" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">Investor Deck</a></li>
              <li><a href="#innovations" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">Whitepaper</a></li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-workforce">
            <h4 id="footer-workforce" className="text-white font-bold mb-6">Workforce</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#workforce" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">Apply as Gigger</a></li>
              <li><a href="#workforce" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">Student Oracle Program</a></li>
              <li><a href="#workforce" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">Artisan Training</a></li>
              <li><a href="#dashboard" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">Micro-Loan Portal</a></li>
            </ul>
          </nav>

          <address className="not-italic">
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li>Dhaka Hub: Banani, Block E</li>
              <li>Coastal Node: St. Martin's Island</li>
              <li><a href="mailto:contact@blueharvest.bd" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">contact@blueharvest.bd</a></li>
              <li><a href="tel:+8801700000000" className="hover:text-[#00FFC2] transition-colors focus-visible:text-[#00FFC2]">+880 17XX XXX XXX</a></li>
            </ul>
          </address>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 uppercase tracking-[0.2em]">
          <div>© 2025 Project BlueHarvest. All Rights Reserved.</div>
          <nav aria-label="Legal links" className="flex space-x-6">
            <a href="#" className="hover:text-[#00FFC2] focus-visible:text-[#00FFC2]">Privacy Policy</a>
            <a href="#" className="hover:text-[#00FFC2] focus-visible:text-[#00FFC2]">Terms of Service</a>
            <a href="#" className="hover:text-[#00FFC2] focus-visible:text-[#00FFC2]">Cookie Policy</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;