import React from 'react';
import { UploadCloud, FileUp, BarChart2, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <main className="flex-1 w-full bg-baseBg text-textBright flex flex-col items-center pt-24 pb-12 overflow-x-hidden">
      
      {/* Container shared max width */}
      <div className="w-full max-w-[1200px] px-8 flex flex-col items-center">
        
        {/* HERO SECTION */}
        <div className="w-full flex flex-col lg:flex-row items-center gap-16 justify-between mb-32">
          
          {/* Left Text Column */}
          <div className="flex-1 flex flex-col items-start max-w-xl">
            {/* Engineer Pill */}
            <div className="flex items-center gap-2 pl-2 pr-4 py-1.5 bg-[#121A2F]/40 border border-[#1E2B4D] rounded-full mb-8">
              <div className="w-2 h-2 rounded-full bg-primaryBlue"></div>
              <span className="text-[10px] font-bold tracking-widest text-[#BBD3FF] uppercase leading-[1.2]">
                Engineered for Precision
              </span>
            </div>

            <h1 className="font-display font-bold text-[4.3rem] leading-[1.01] tracking-tight mb-7">
              Evaluate R&amp;D<br />
              Proposals<br />
              with AI in <span className="text-primaryBlue">60</span><br />
              <span className="text-primaryBlue">Seconds</span>
            </h1>

            <p className="text-textMuted text-[1.1rem] leading-[1.65] mb-10 max-w-[440px]">
              Transform technical reviews into a data-driven process. Our engine analyzes complexity, feasibility, and impact across your entire R&amp;D pipeline instantly.
            </p>

            <div className="flex items-center gap-5">
               <Link to="/dashboard" className="bg-gradient-to-r from-[#699EFE] to-[#3B72E5] text-white font-medium text-[15px] px-8 py-3.5 rounded shadow-[0_4px_15px_-3px_rgba(79,138,250,0.4)] hover:shadow-[0_4px_20px_-3px_rgba(79,138,250,0.6)] hover:opacity-90 transition-all whitespace-nowrap">
                  Start Your Evaluation
               </Link>
               <Link to="/docs" className="bg-transparent border border-[#2A3241] text-textBright font-medium text-[15px] px-8 py-3.5 rounded hover:bg-[#151A25] transition-colors whitespace-nowrap">
                  View Documentation
               </Link>
            </div>
          </div>

          {/* Right Floating Card Column */}
          <div className="flex-1 w-full max-w-[480px]">
            <div className="bg-[#10141C] border border-borderLight rounded-xl p-7 shadow-glow relative">
               <div className="flex flex-wrap items-center justify-between mb-8 gap-3">
                 <div>
                   <div className="text-[9px] font-bold tracking-widest text-[#64748B] uppercase mb-2">Active Analysis</div>
                   <div className="text-[15px] font-bold text-textBright">DeepTech Quantum Cluster.pdf</div>
                 </div>
                 <div className="bg-[#2A1F1B] border border-[#3A2A20] text-[#E08A5D] px-2.5 py-1 rounded-sm text-[10px] font-bold tracking-wider uppercase whitespace-nowrap self-start">
                   Processing
                 </div>
               </div>

               {/* Progress Bar */}
               <div className="w-full bg-[#1E2532] h-1.5 rounded-full mb-8 overflow-hidden">
                 <div className="bg-[#BBD3FF] h-full w-[65%] rounded-full shadow-[0_0_12px_#BBD3FF]"></div>
               </div>

               {/* Sub Cards */}
               <div className="grid grid-cols-2 gap-5">
                 <div className="bg-[#141A25] rounded-xl p-5 border border-transparent shadow-[inset_0_2px_4px_#ffffff05]">
                   <div className="text-[11px] text-[#64748B] font-semibold tracking-wide mb-1.5">Technical Score</div>
                   <div className="font-display text-3xl font-bold tracking-tight">8.4</div>
                 </div>
                 <div className="bg-[#141A25] rounded-xl p-5 border border-transparent shadow-[inset_0_2px_4px_#ffffff05]">
                   <div className="text-[11px] text-[#64748B] font-semibold tracking-wide mb-1.5">Innovation Index</div>
                   <div className="font-display text-3xl font-bold text-[#f2a585] tracking-tight">9.1</div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* FEATURES TRIPTYCH */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          
          {/* Card 1 */}
          <div className="bg-[#10141C] border border-[#1E2532] rounded-2xl p-8 relative overflow-hidden group hover:border-[#2A3241] transition-colors shadow-sm">
            <div className="w-12 h-12 bg-[#171D28] rounded-md flex items-center justify-center mb-8 relative z-10 border border-[#232B39]">
              <FileUp size={20} className="text-[#BBD3FF]" />
            </div>
            <FileUp size={110} className="absolute -top-4 -right-4 text-white opacity-[0.03] group-hover:opacity-[0.05] transition-opacity" />
            <h3 className="text-[19px] font-bold font-sans mb-3 text-textBright tracking-tight">Upload PDF</h3>
            <p className="text-[13px] text-[#94A3B8] leading-[1.7] relative z-10">
              Drag and drop any R&amp;D proposal or whitepaper. Our AI parses complex diagrams, equations, and technical specifications with 99.8% accuracy.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#10141C] border border-[#1E2532] rounded-2xl p-8 relative overflow-hidden group hover:border-[#2A3241] transition-colors shadow-sm">
            <div className="w-12 h-12 bg-[#171D28] rounded-md flex items-center justify-center mb-8 relative z-10 border border-[#232B39]">
              <BarChart2 size={20} className="text-[#BBD3FF]" />
            </div>
            <BarChart2 size={110} className="absolute -top-4 -right-4 text-white opacity-[0.03] group-hover:opacity-[0.05] transition-opacity" />
            <h3 className="text-[19px] font-bold font-sans mb-3 text-textBright tracking-tight">Get 4 AI Scores</h3>
            <p className="text-[13px] text-[#94A3B8] leading-[1.7] relative z-10">
              Receive standardized metrics across Feasibility, Market Readiness, Technical Depth, and Risk Factor based on global industry benchmarks.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#10141C] border border-[#1E2532] rounded-2xl p-8 relative overflow-hidden group hover:border-[#2A3241] transition-colors shadow-sm">
            <div className="w-12 h-12 bg-[#171D28] rounded-md flex items-center justify-center mb-8 relative z-10 border border-[#232B39]">
              <MessageSquare size={20} className="text-[#BBD3FF]" />
            </div>
            <MessageSquare size={110} className="absolute -top-4 -right-4 text-white opacity-[0.03] group-hover:opacity-[0.05] transition-opacity transform scale-x-[-1]" />
            <h3 className="text-[19px] font-bold font-sans mb-3 text-textBright tracking-tight">Receive Specific Feedback</h3>
            <p className="text-[13px] text-[#94A3B8] leading-[1.7] relative z-10">
              Get actionable, line-item critiques of your technical approach. Identify blind spots and strengthen your R&amp;D narrative before submission.
            </p>
          </div>

        </div>

        {/* DATA VIZ PROMO CARD */}
        <div className="w-full bg-[#121620] border border-[#1E2532] rounded-[24px] p-10 lg:pl-16 lg:pr-14 lg:pb-14 lg:pt-32 relative overflow-hidden shadow-2xl">
          {/* Simulated Fake Text Layout using precise opacities mimicking a faint architectural view overlay */}
          <div className="absolute right-12 top-10 opacity-5 font-mono text-[2.5rem] font-bold tracking-[0.3em] select-none text-[#FFFFFF] drop-shadow-md">7.26</div>
          <div className="absolute right-12 top-36 opacity-[0.03] font-mono text-3xl font-bold tracking-[0.2em] select-none text-white blur-[0.5px]">23.06</div>
          <div className="absolute right-12 bottom-20 opacity-5 font-mono text-[2.5rem] font-bold tracking-[0.3em] select-none text-[#FFFFFF] drop-shadow-md">2.06</div>
          <div className="absolute right-12 -bottom-2 opacity-[0.03] font-mono text-3xl font-bold tracking-[0.2em] select-none text-white blur-[0.5px]">1.86</div>
          
          <div className="absolute left-16 top-10 opacity-5 font-mono text-[4rem] font-bold tracking-[0.1em] select-none text-[#FFFFFF] drop-shadow-md">00:01</div>
          <div className="absolute left-16 top-36 opacity-[0.03] font-mono text-3xl font-bold tracking-[0.1em] select-none text-white blur-[0.5px]">4.8e0</div>
          <div className="absolute left-16 bottom-20 opacity-5 font-mono text-[4rem] font-bold tracking-[0.1em] select-none text-[#FFFFFF] drop-shadow-md">00:03</div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[1px] bg-white opacity-[0.02]"></div>
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-white opacity-[0.01]"></div>
          <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[70%] h-[1px] bg-white opacity-[0.02]"></div>

          <div className="relative z-10 w-full flex flex-col md:flex-row items-end justify-between gap-10">
            <div className="max-w-xl">
               <div className="text-[10px] font-bold tracking-[0.15em] text-[#64748B] uppercase mb-4">Architectural View</div>
               <h2 className="font-display font-medium text-[2rem] tracking-tight mb-4 leading-[1.1] text-textBright">
                 Data Visualization Treated as Primary<br />Art
               </h2>
               <p className="text-[14px] text-[#94A3B8] leading-[1.65] max-w-[480px]">
                 Every proposal is mapped against our neural network of 10M+ successful R&amp;D entries to provide context that goes beyond the page.
               </p>
            </div>
            
            <button className="bg-[#2A3241]/80 hover:bg-[#343F53] border border-[#2A3241] text-[#E2E8F0] text-[11px] font-bold tracking-widest uppercase px-6 py-4 rounded-md transition-colors whitespace-nowrap shadow-sm mb-1">
               Explore Metrics
            </button>
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="w-full max-w-[1200px] px-8 pt-8 mt-4 flex flex-col md:flex-row items-center justify-between text-[#64748B] text-[11px] font-medium tracking-wider">
         <div className="font-display font-bold text-textBright flex items-center mb-4 md:mb-0 text-[13px] tracking-normal">
           ProposalAI
         </div>
         <div className="mb-4 md:mb-0">
           &copy; 2024 PROPOSALAI. ENGINEERED FOR PRECISION.
         </div>
         <div className="flex gap-7">
           <a href="#" className="hover:text-textBright transition-colors">DOCS</a>
           <a href="#" className="hover:text-textBright transition-colors">PRIVACY</a>
           <a href="#" className="hover:text-textBright transition-colors">TERMS</a>
         </div>
      </footer>
    </main>
  );
}
