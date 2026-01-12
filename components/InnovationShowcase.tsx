
import React, { useState, useRef, useEffect } from 'react';

const InnovationShowcase: React.FC = () => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const quizRef = useRef<HTMLDivElement>(null);

  const quiz = [
    { q: "What is the optimal sea temperature for Kappaphycus seaweed?", a: ["20°C", "28°C", "35°C"], correct: 1 },
    { q: "Which bKash menu option is used for payout verification?", a: ["Merchant Pay", "Send Money", "BlueHarvest QR"], correct: 2 },
    { q: "How many hours of drying time are needed for 'Grade A' biomass?", a: ["12 hours", "48 hours", "72 hours"], correct: 1 }
  ];

  useEffect(() => {
    if (showQuiz && quizRef.current) {
      quizRef.current.focus();
    }
  }, [showQuiz]);

  return (
    <div className="bg-[#002b2e] rounded-[40px] overflow-hidden shadow-2xl border border-white/5">
      <div className="p-8 md:p-12">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2">
            <h2 id="innovations-heading" className="text-3xl font-bold text-white mb-6">Technical Innovation: <span className="text-[#00FFC2]">Proof of Learning</span></h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              To ensure data integrity, every Gigger and Verifier must complete a video-based 'Verification Quiz'. 
              Our platform uses high-compression HEVC video layers optimized for 2G/3G connectivity in coastal zones.
            </p>
            
            <div className="space-y-6">
              <div className="flex space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#00FFC2]/10 flex items-center justify-center text-[#00FFC2]" aria-hidden="true">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-bold">AV1/HEVC Optimization</h4>
                  <p className="text-sm text-slate-500">90% reduction in data usage for offshore training.</p>
                </div>
              </div>
              <div className="flex space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#00FFC2]/10 flex items-center justify-center text-[#00FFC2]" aria-hidden="true">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-bold">Immutable Verification</h4>
                  <p className="text-sm text-slate-500">Answers are hashed and signed by the Student Oracle.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative min-h-[400px]">
            <div className="absolute inset-0 rounded-3xl overflow-hidden bg-slate-900 shadow-inner group">
              <img 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" 
                alt="Offshore aquaculture educational training video" 
                className={`w-full h-full object-cover transition-all duration-700 ${showQuiz ? 'blur-md scale-105' : 'blur-0'}`} 
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                {!showQuiz ? (
                  <button 
                    onClick={() => setShowQuiz(true)}
                    aria-label="Start Proof of Learning Quiz"
                    aria-expanded={showQuiz}
                    className="w-20 h-20 rounded-full bg-[#00FFC2] flex items-center justify-center shadow-[0_0_30px_rgba(0,255,194,0.5)] hover:scale-110 transition-transform focus-visible:ring-4 focus-visible:ring-white"
                  >
                    <svg className="w-10 h-10 text-[#001a1c] ml-1" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.333-5.89a1.5 1.5 0 000-2.538L6.3 2.841z" />
                    </svg>
                  </button>
                ) : (
                  <div 
                    ref={quizRef} 
                    tabIndex={-1} 
                    role="dialog" 
                    aria-modal="false" 
                    aria-labelledby="quiz-status"
                    className="p-8 w-full max-w-md focus:outline-none"
                  >
                    <div className="glass p-6 rounded-2xl">
                      <div className="flex justify-between items-center mb-6">
                        <span id="quiz-status" className="text-[10px] font-bold text-[#00FFC2] uppercase tracking-widest">Question {currentQuestion + 1} of 3</span>
                        <div className="flex space-x-1" aria-hidden="true">
                          {[0, 1, 2].map(i => (
                            <div key={i} className={`w-6 h-1 rounded-full ${i <= currentQuestion ? 'bg-[#00FFC2]' : 'bg-slate-700'}`}></div>
                          ))}
                        </div>
                      </div>
                      <h4 className="text-white font-bold text-lg mb-6">{quiz[currentQuestion].q}</h4>
                      <div className="space-y-3" role="group" aria-label="Possible answers">
                        {quiz[currentQuestion].a.map((opt, i) => (
                          <button 
                            key={i} 
                            onClick={() => {
                              if (currentQuestion < 2) setCurrentQuestion(v => v + 1);
                              else {
                                setShowQuiz(false);
                                setCurrentQuestion(0);
                              }
                            }}
                            className="w-full py-3 px-4 rounded-xl border border-white/10 text-left text-sm text-slate-300 hover:bg-[#00FFC2] hover:text-[#001a1c] hover:border-[#00FFC2] transition-all font-medium focus-visible:bg-[#00FFC2] focus-visible:text-[#001a1c]"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="absolute bottom-6 left-6 flex items-center space-x-2" aria-hidden="true">
                <div className="px-2 py-1 rounded bg-black/60 text-[8px] font-bold text-white uppercase border border-white/10">HEVC v3.1</div>
                <div className="px-2 py-1 rounded bg-red-600/80 text-[8px] font-bold text-white uppercase">Live Proof</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InnovationShowcase;
