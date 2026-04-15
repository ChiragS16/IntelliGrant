import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Download, 
  CheckCircle, 
  XCircle,
  TrendingUp, 
  Sparkles, 
  Check, 
  AlertTriangle, 
  Lightbulb, 
  DollarSign,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';



const MetricCard = ({ title, subtitle, rawScore, color, textColor }) => {
  const displayScore = (rawScore * 10).toFixed(1);
  const percentage = rawScore * 100;

  return (
    <div className="bg-cardBg border border-borderDark rounded-xl p-6 shadow-sm flex flex-col justify-between">
       <div className="flex justify-between items-start mb-6">
          <div>
            <h4 className="font-semibold text-textBright text-base tracking-tight mb-1">{title}</h4>
            <p className="text-[13px] text-textMuted">{subtitle}</p>
          </div>
          <button className="bg-borderDark hover:bg-borderLight transition-colors p-2 rounded-md">
             <TrendingUp size={16} className={textColor} />
          </button>
       </div>
       <div>
         <div className="flex items-baseline gap-1 mb-3">
           <span className="font-display font-bold text-3xl text-textBright">{displayScore}</span>
           <span className="text-sm text-textMuted">/10</span>
         </div>
         <div className="h-1.5 w-full bg-[#1E2532] rounded-full overflow-hidden">
            <div className={`h-full ${color} rounded-full`} style={{ width: `${percentage}%` }}></div>
         </div>
         <div className={`mt-3 text-[13px] font-medium ${textColor}`}>
            {percentage >= 90 ? 'Excellent' : percentage >= 80 ? 'Very Good' : percentage >= 70 ? 'Good' : 'Fair'}
         </div>
       </div>
    </div>
  );
};

const AccordionItem = ({ title, count, icon, iconColorClass, isOpen, onClick, children }) => (
  <div className="border border-borderDark rounded-xl overflow-hidden bg-baseBg transition-colors hover:border-borderLight">
     <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 focus:outline-none"
     >
        <div className="flex items-center gap-3">
            <div className={`text-base flex items-center justify-center p-1.5 rounded-md bg-borderDark border border-borderLight`}>
                {React.cloneElement(icon, { className: iconColorClass, size: 16 })}
            </div>
            <span className="font-semibold text-sm text-textBright">{title}</span>
            <span className="text-xs text-textDarker font-medium">({count})</span>
        </div>
        <div className="text-textMuted">
           {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
     </button>
     
     {isOpen && (
        <div className="px-5 pb-5 pt-1 space-y-3">
           {children}
        </div>
     )}
  </div>
);

const BulletItem = ({ text, dotColorClass }) => (
  <div className="flex items-start gap-4 bg-cardBg border border-borderDark rounded-lg p-4">
     <div className={`w-1.5 h-1.5 rounded-full ${dotColorClass} mt-1.5 flex-shrink-0`}></div>
     <p className="text-[13px] text-textMuted leading-relaxed">{text}</p>
  </div>
);

export default function EvaluationResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;

  const [openSections, setOpenSections] = useState({
     strengths: true,
     improvements: true,
     methodology: true,
     budget: true
  });

  const toggleSection = (section) => {
     setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Guard: redirect if no data was passed
  if (!result) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center pt-10 pb-20 px-8">
        <h1 className="font-display text-2xl font-bold mb-4 text-textBright">No Evaluation Data</h1>
        <p className="text-textMuted text-sm mb-6">Please upload a proposal first to see results.</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-gradient-to-r from-[#699EFE] to-[#3B72E5] text-white font-medium text-sm px-6 py-3 rounded-md transition-all hover:-translate-y-0.5"
        >
          Go to Upload
        </button>
      </main>
    );
  }

  const { scores, filename, domain, decision, sections_found, word_count } = result;
  const isAccepted = decision === 'Accepted';

  const radarData = [
    { subject: 'Novelty', A: scores.novelty_score * 100, fullMark: 100 },
    { subject: 'Feasibility', A: scores.feasibility_score * 100, fullMark: 100 },
    { subject: 'Methodology', A: scores.methodology_score * 100, fullMark: 100 },
    { subject: 'Domain', A: scores.domain_score * 100, fullMark: 100 },
  ];

  return (
    <main className="flex-1 flex flex-col pt-10 pb-20 px-8 mx-auto w-full max-w-[1200px] overflow-x-hidden relative">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 w-full relative z-10">
        <div>
          <h1 className="font-display text-4xl font-bold mb-3 tracking-tight text-textBright">Evaluation Results</h1>
          <p className="text-textMuted text-[14px]">
             {filename}{domain ? ` — ${domain}` : ''}
          </p>
          <div className="flex items-center gap-3 mt-2 text-xs text-textDarker">
            {sections_found && <span>{sections_found.length} sections found</span>}
            {word_count && <span>• {word_count.toLocaleString()} words</span>}
          </div>
          <button className="mt-5 bg-cardBg hover:bg-borderDark border border-borderLight text-textBright text-xs font-semibold px-4 py-2.5 rounded-md flex items-center gap-2 transition-colors">
             <Download size={14} />
             <span>Download Full Report</span>
          </button>
        </div>
        
        <div className={`${isAccepted ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'} border rounded-lg px-4 py-3 flex items-center gap-3`}>
           {isAccepted
             ? <CheckCircle size={20} className="text-green-500" />
             : <XCircle size={20} className="text-red-500" />
           }
           <div className="flex flex-col">
              <span className={`text-[10px] uppercase tracking-wider ${isAccepted ? 'text-green-500/80' : 'text-red-500/80'} font-bold leading-none mb-1`}>Status</span>
              <span className={`${isAccepted ? 'text-green-400' : 'text-red-400'} font-bold leading-none text-[15px]`}>{decision}</span>
           </div>
        </div>
      </div>

      {/* Top Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 relative z-10">
         {/* Score Overview */}
         <div className="lg:col-span-4 bg-cardBg border border-borderDark rounded-xl p-6 shadow-sm flex flex-col">
            <h3 className="font-semibold text-[15px] mb-6 text-textBright">Score Overview</h3>
            <div className="flex-1 flex items-center justify-center min-h-[220px] -mt-5">
                <ResponsiveContainer width="100%" height={260}>
                   <RadarChart cx="50%" cy="50%" outerRadius="60%" data={radarData}>
                      <PolarGrid stroke="#2C3545" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 500 }} />
                      <Radar name="Score" dataKey="A" stroke="#4F8AFA" strokeWidth={1.5} fill="#4F8AFA" fillOpacity={0.15} />
                   </RadarChart>
                </ResponsiveContainer>
            </div>
            <div className="bg-baseBg rounded-lg p-5 border border-[#1E2532] flex flex-col mt-2">
               <span className="text-[11px] uppercase tracking-wider text-textMuted font-semibold mb-1">Overall Score</span>
               <span className="font-display font-bold text-4xl text-textBright drop-shadow-sm">{(scores.final_score * 10).toFixed(1)}<span className="text-xl text-textDarker font-normal">/10</span></span>
            </div>
         </div>
         
         {/* 4 Metric Cards */}
         <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
             <MetricCard 
                title="Novelty"
                subtitle="Innovation and originality"
                rawScore={scores.novelty_score}
                color="bg-primaryBlue"
                textColor="text-primaryBlue"
             />
             <MetricCard 
                title="Feasibility"
                subtitle="Practical viability"
                rawScore={scores.feasibility_score}
                color="bg-[#2DD4BF]" 
                textColor="text-[#2DD4BF]"
             />
             <MetricCard 
                title="Methodology"
                subtitle="Research approach quality"
                rawScore={scores.methodology_score}
                color="bg-primaryBlue"
                textColor="text-primaryBlue"
             />
             <MetricCard 
                title="Domain Relevance"
                subtitle="Field alignment and impact"
                rawScore={scores.domain_score}
                color="bg-[#2DD4BF]"
                textColor="text-[#2DD4BF]"
             />
         </div>
      </div>

      {/* AI-Generated Feedback */}
      <div className="bg-cardBg border border-borderDark rounded-xl p-6 shadow-sm w-full relative z-10">
         <div className="flex items-center gap-4 mb-8">
            <div className="bg-primaryBlue/10 p-2.5 rounded-lg border border-primaryBlue/20 text-primaryBlue shadow-[0_0_15px_rgba(79,138,250,0.15)]">
               <Sparkles size={20} />
            </div>
            <div>
               <h3 className="font-semibold text-[17px] text-textBright tracking-tight mb-0.5">AI-Generated Feedback</h3>
               <p className="text-[13px] text-textMuted">Detailed recommendations for improvement</p>
            </div>
         </div>
         
         <div className="space-y-4">
            <AccordionItem 
               title="Strengths"
               count={4}
               icon={<Check />}
               iconColorClass="text-green-500"
               isOpen={openSections.strengths}
               onClick={() => toggleSection('strengths')}
            >
               <BulletItem text="Innovative approach to combining satellite imagery with machine learning for climate prediction" dotColorClass="bg-green-500" />
               <BulletItem text="Well-structured methodology with clear experimental design" dotColorClass="bg-green-500" />
               <BulletItem text="Strong interdisciplinary team with proven track record" dotColorClass="bg-green-500" />
               <BulletItem text="Addresses critical gap in current climate modeling capabilities" dotColorClass="bg-green-500" />
            </AccordionItem>

            <AccordionItem 
               title="Areas for Improvement"
               count={4}
               icon={<AlertTriangle />}
               iconColorClass="text-orange-400"
               isOpen={openSections.improvements}
               onClick={() => toggleSection('improvements')}
            >
               <BulletItem text="Consider adding more detail on data preprocessing pipeline for satellite imagery" dotColorClass="bg-orange-400" />
               <BulletItem text="Include discussion of edge cases where the model may underperform" dotColorClass="bg-orange-400" />
               <BulletItem text="Expand on the computational requirements and scalability considerations" dotColorClass="bg-orange-400" />
               <BulletItem text="Add more specifics on validation metrics and benchmarking against existing systems" dotColorClass="bg-orange-400" />
            </AccordionItem>

            <AccordionItem 
               title="Methodology Recommendations"
               count={3}
               icon={<Lightbulb />}
               iconColorClass="text-primaryBlue"
               isOpen={openSections.methodology}
               onClick={() => toggleSection('methodology')}
            >
               <BulletItem text="Consider incorporating ensemble methods to improve prediction robustness" dotColorClass="bg-primaryBlue" />
               <BulletItem text="Add ablation studies to demonstrate the value of each data modality" dotColorClass="bg-primaryBlue" />
               <BulletItem text="Include sensitivity analysis for key hyperparameters" dotColorClass="bg-primaryBlue" />
            </AccordionItem>

            <AccordionItem 
               title="Budget & Timeline"
               count={2}
               icon={<DollarSign />}
               iconColorClass="text-[#2DD4BF]"
               isOpen={openSections.budget}
               onClick={() => toggleSection('budget')}
            >
               <BulletItem text="Timeline appears ambitious - consider adding buffer for data collection delays" dotColorClass="bg-[#2DD4BF]" />
               <BulletItem text="Personnel costs are well-justified but consider allocating more for compute resources" dotColorClass="bg-[#2DD4BF]" />
            </AccordionItem>
         </div>
      </div>
    </main>
  );
}
