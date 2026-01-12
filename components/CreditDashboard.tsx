
import React from 'react';

const CreditDashboard: React.FC = () => {
  const score = 784;
  const maxScore = 1000;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / maxScore) * circumference;

  return (
    <div className="glass p-8 rounded-[40px] relative overflow-hidden" role="group" aria-labelledby="credit-summary-title">
      <h3 id="credit-summary-title" className="sr-only">Your Blue Credit Summary</h3>
      
      <div className="absolute top-0 right-0 p-8" aria-hidden="true">
        <div className="w-12 h-12 bg-[#00FFC2]/10 rounded-xl flex items-center justify-center">
          <span className="text-xl">🏆</span>
        </div>
      </div>

      <div className="flex flex-col items-center mb-12">
        <div className="relative w-64 h-64 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" aria-label={`Credit Score Chart: ${score} out of ${maxScore}`}>
            <title>Credit Score Chart</title>
            <circle
              cx="128"
              cy="128"
              r={radius}
              className="stroke-slate-800 fill-transparent"
              strokeWidth="12"
            />
            <circle
              cx="128"
              cy="128"
              r={radius}
              className="stroke-[#00FFC2] fill-transparent transition-all duration-1000 ease-out"
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-6xl font-bold text-white text-glow" aria-label={`Current Score: ${score}`}>{score}</span>
            <span className="text-xs font-bold text-[#00FFC2] uppercase tracking-[0.2em] mt-1">Credit Score</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10" role="list">
        <div className="bg-[#001a1c]/40 p-5 rounded-2xl border border-white/5" role="listitem">
          <div className="text-slate-500 text-[10px] uppercase font-bold mb-1">Status</div>
          <div className="text-[#00FFC2] font-bold">Elite Gigger</div>
        </div>
        <div className="bg-[#001a1c]/40 p-5 rounded-2xl border border-white/5" role="listitem">
          <div className="text-slate-500 text-[10px] uppercase font-bold mb-1">Loan Eligibility</div>
          <div className="text-white font-bold">৳25,000</div>
        </div>
        <div className="bg-[#001a1c]/40 p-5 rounded-2xl border border-white/5" role="listitem">
          <div className="text-slate-500 text-[10px] uppercase font-bold mb-1">Yield Rank</div>
          <div className="text-white font-bold">Top 5%</div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span id="growth-label" className="text-slate-400 font-medium">Growth Progress</span>
          <span className="text-[#00FFC2]" aria-labelledby="growth-label">82%</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden" role="progressbar" aria-valuenow={82} aria-valuemin={0} aria-valuemax={100} aria-labelledby="growth-label">
          <div className="h-full bg-gradient-to-r from-teal-500 to-[#00FFC2] w-[82%] rounded-full"></div>
        </div>
        <button 
          className="w-full py-4 rounded-2xl bg-white text-[#001a1c] font-bold text-sm uppercase tracking-widest hover:bg-[#F5F5DC] transition-colors mt-6 focus-visible:ring-4 focus-visible:ring-[#00FFC2]/50"
          aria-label="Submit a request for a micro-loan based on your current score"
        >
          Request Micro-Loan
        </button>
      </div>
    </div>
  );
};

export default CreditDashboard;
