
import React from 'react';

const Step: React.FC<{ title: string; desc: string; icon: string; active?: boolean }> = ({ title, desc, icon, active }) => (
  <div className="relative group" aria-current={active ? 'step' : undefined}>
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-all duration-300 ${active ? 'bg-[#00FFC2] text-[#001a1c] shadow-[0_0_20px_rgba(0,255,194,0.3)]' : 'bg-slate-800 text-slate-500 group-hover:bg-slate-700'}`} aria-hidden="true">
      {icon}
    </div>
    <h4 className={`text-sm font-bold mb-1 ${active ? 'text-white' : 'text-slate-500'}`}>{title}</h4>
    <p className="text-[10px] text-slate-500 uppercase tracking-wider">{desc}</p>
    <div className="hidden lg:block absolute top-8 -right-16 w-32 h-[1px] bg-gradient-to-r from-slate-700 to-transparent" aria-hidden="true"></div>
  </div>
);

const TransparencySection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 mb-20">
        <div>
          <h2 id="transparency-heading" className="text-4xl font-bold text-white mb-4">Chain of Custody</h2>
          <p className="text-slate-400 max-w-xl">
            From St. Martin’s waters to international ports. Every spore, every gram, 
            and every carbon credit is accounted for on our immutable verified ledger.
          </p>
        </div>
        <button 
          className="px-8 py-3 rounded-full border border-[#00FFC2]/30 text-[#00FFC2] text-sm font-bold hover:bg-[#00FFC2]/5 transition-all focus-visible:ring-2 focus-visible:ring-[#00FFC2]"
          aria-label="Open the public master ledger to verify current batches"
        >
          View Master Ledger
        </button>
      </div>

      <nav aria-label="Project lifecycle steps" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-0">
        <Step title="Seeding" desc="St. Martin's Node" icon="⚓" active />
        <Step title="Cultivation" desc="60-Day Growth" icon="🌿" active />
        <Step title="Verification" desc="Scientific Oracle" icon="🔬" active />
        <Step title="Processing" desc="Village Hubs" icon="🏭" active />
        <Step title="Export" desc="Global Market" icon="🌎" />
      </nav>

      <div className="mt-20 glass p-8 rounded-3xl overflow-hidden relative">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-6">
            <div className="flex -space-x-3" aria-label="Visual avatars of recent verifiers">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#001a1c] overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="Verifier profile avatar" />
                </div>
              ))}
            </div>
            <div>
              <div className="text-white font-bold">Scientific Oracle Network</div>
              <div className="text-xs text-[#00FFC2]" aria-live="polite">452 Active University Students</div>
            </div>
          </div>
          <div className="text-center md:text-right" role="status" aria-label="Latest verified batch identification number">
            <div className="text-2xl font-mono font-bold text-white">#BH-7749-TX</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-widest">Last Verified Batch ID</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransparencySection;
