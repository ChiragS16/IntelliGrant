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
import jsPDF from 'jspdf';


/**
 * Generate and download a PDF report from the evaluation result data.
 */
function downloadReport(result) {
  const { scores, filename, domain, decision, sections_found, word_count } = result;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentW = pageW - margin * 2;
  let y = margin;

  // ── Colors ──
  const blue     = [79, 138, 250];
  const teal     = [45, 212, 191];
  const dark     = [17, 21, 30];
  const cardBg   = [23, 28, 38];
  const border   = [44, 53, 69];
  const textHi   = [241, 245, 249];
  const textMid  = [148, 163, 184];
  const green    = [34, 197, 94];
  const red      = [239, 68, 68];
  const orange   = [251, 146, 60];

  // ── Helpers ──
  const ratingLabel = (pct) =>
    pct >= 90 ? 'Excellent' : pct >= 80 ? 'Very Good' : pct >= 70 ? 'Good' : 'Fair';

  const addNewPage = () => {
    doc.addPage();
    // Fill background for the new page
    doc.setFillColor(...dark);
    doc.rect(0, 0, pageW, pageH, 'F');
    y = margin;
  };

  const ensureSpace = (needed) => {
    if (y + needed > pageH - margin) {
      addNewPage();
    }
  };

  const drawBar = (x, barY, width, pct, barColor) => {
    doc.setFillColor(...border);
    doc.roundedRect(x, barY, width, 3.5, 1.75, 1.75, 'F');
    if (pct > 0) {
      doc.setFillColor(...barColor);
      doc.roundedRect(x, barY, Math.max(width * (pct / 100), 3.5), 3.5, 1.75, 1.75, 'F');
    }
  };

  // ── Page 1 background ──
  doc.setFillColor(...dark);
  doc.rect(0, 0, pageW, pageH, 'F');

  // ── Header bar ──
  doc.setFillColor(...cardBg);
  doc.rect(0, 0, pageW, 42, 'F');
  doc.setDrawColor(...border);
  doc.line(0, 42, pageW, 42);

  doc.setTextColor(...blue);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('IntelliGrant', margin, 18);

  doc.setFontSize(9);
  doc.setTextColor(...textMid);
  doc.setFont('helvetica', 'normal');
  doc.text('R&D Proposal Evaluation Report', margin, 26);
  doc.text(`Generated ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, margin, 33);

  y = 52;

  // ── File info row ──
  const infoH = 24;
  doc.setFillColor(...cardBg);
  doc.roundedRect(margin, y, contentW, infoH, 3, 3, 'F');
  doc.setDrawColor(...border);
  doc.roundedRect(margin, y, contentW, infoH, 3, 3, 'S');

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...textHi);
  doc.text(filename || 'Untitled Proposal', margin + 8, y + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...textMid);
  const meta = [
    domain ? `Domain: ${domain}` : null,
    sections_found ? `${sections_found.length} sections` : null,
    word_count ? `${word_count.toLocaleString()} words` : null,
  ].filter(Boolean).join('   |   ');
  doc.text(meta, margin + 8, y + 18);

  // Decision badge (right side)
  const isAccepted = decision === 'Accepted';
  const badgeColor = isAccepted ? green : red;
  const badgeText = decision || 'Pending';
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  const badgeW = doc.getTextWidth(badgeText) + 14;
  doc.setFillColor(...badgeColor.map(c => Math.round(c * 0.2 + dark[0] * 0.8)));
  doc.roundedRect(margin + contentW - badgeW - 8, y + 6, badgeW, 12, 2, 2, 'F');
  doc.setTextColor(...badgeColor);
  doc.text(badgeText, margin + contentW - badgeW / 2 - 5, y + 14, { align: 'center' });

  y += infoH + 10;

  // ── Overall Score ──
  const overallH = 28;
  ensureSpace(overallH + 10);
  doc.setFillColor(...cardBg);
  doc.roundedRect(margin, y, contentW, overallH, 3, 3, 'F');
  doc.setDrawColor(...border);
  doc.roundedRect(margin, y, contentW, overallH, 3, 3, 'S');

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textMid);
  doc.text('OVERALL SCORE', margin + 8, y + 8);

  const scoreText = (scores.final_score * 10).toFixed(1);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(...textHi);
  doc.text(scoreText, margin + 8, y + 22);

  const scoreTextW = doc.getTextWidth(scoreText);
  doc.setFontSize(11);
  doc.setTextColor(...textMid);
  doc.setFont('helvetica', 'normal');
  doc.text(' / 10', margin + 8 + scoreTextW, y + 22);

  // Rating label on the right
  const overallPct = scores.final_score * 100;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...blue);
  doc.text(ratingLabel(overallPct), margin + contentW - 8, y + 18, { align: 'right' });

  y += overallH + 12;

  // ── Score Breakdown ──
  ensureSpace(30);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...textHi);
  doc.text('Score Breakdown', margin, y);
  y += 10;

  const scoreItems = [
    { label: 'Novelty',          sub: 'Innovation and originality',    score: scores.novelty_score,       color: blue },
    { label: 'Feasibility',      sub: 'Practical viability',          score: scores.feasibility_score,   color: teal },
    { label: 'Methodology',      sub: 'Research approach quality',    score: scores.methodology_score,   color: blue },
    { label: 'Domain Relevance', sub: 'Field alignment and impact',   score: scores.domain_score,        color: teal },
  ];

  const cardH = 26;
  scoreItems.forEach(({ label, sub, score, color }) => {
    ensureSpace(cardH + 4);
    const pct = score * 100;
    const display = (score * 10).toFixed(1);

    doc.setFillColor(...cardBg);
    doc.roundedRect(margin, y, contentW, cardH, 2.5, 2.5, 'F');
    doc.setDrawColor(...border);
    doc.roundedRect(margin, y, contentW, cardH, 2.5, 2.5, 'S');

    // Label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...textHi);
    doc.text(label, margin + 8, y + 8);

    // Subtitle
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...textMid);
    doc.text(sub, margin + 8, y + 14);

    // Progress bar
    drawBar(margin + 8, y + 19, contentW * 0.45, pct, color);

    // Score value (right aligned)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...textHi);
    doc.text(`${display} / 10`, margin + contentW - 8, y + 10, { align: 'right' });

    // Rating label (right aligned, below score)
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...color);
    doc.text(ratingLabel(pct), margin + contentW - 8, y + 17, { align: 'right' });

    y += cardH + 4;
  });

  y += 8;

  // ── AI Feedback Sections ──
  ensureSpace(20);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...textHi);
  doc.text('AI-Generated Feedback', margin, y);
  y += 10;

  const feedbackSections = [
    {
      title: 'Strengths',
      color: green,
      items: [
        'Innovative approach to combining satellite imagery with machine learning for climate prediction',
        'Well-structured methodology with clear experimental design',
        'Strong interdisciplinary team with proven track record',
        'Addresses critical gap in current climate modeling capabilities',
      ],
    },
    {
      title: 'Areas for Improvement',
      color: orange,
      items: [
        'Consider adding more detail on data preprocessing pipeline for satellite imagery',
        'Include discussion of edge cases where the model may underperform',
        'Expand on the computational requirements and scalability considerations',
        'Add more specifics on validation metrics and benchmarking against existing systems',
      ],
    },
    {
      title: 'Methodology Recommendations',
      color: blue,
      items: [
        'Consider incorporating ensemble methods to improve prediction robustness',
        'Add ablation studies to demonstrate the value of each data modality',
        'Include sensitivity analysis for key hyperparameters',
      ],
    },
    {
      title: 'Budget & Timeline',
      color: teal,
      items: [
        'Timeline appears ambitious - consider adding buffer for data collection delays',
        'Personnel costs are well-justified but consider allocating more for compute resources',
      ],
    },
  ];

  const lineH = 5; // mm per line of wrapped text

  feedbackSections.forEach(({ title, color, items }) => {
    ensureSpace(25);

    // Section title
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...color);
    doc.text(title, margin, y);
    y += 8;

    items.forEach((text) => {
      // Set font BEFORE measuring text width
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);

      const bulletText = text;
      const lines = doc.splitTextToSize(bulletText, contentW - 20);
      const textBlockH = lines.length * lineH;
      const blockH = textBlockH + 8; // 4mm top + 4mm bottom padding

      ensureSpace(blockH + 3);

      // Card background
      doc.setFillColor(...cardBg);
      doc.roundedRect(margin, y, contentW, blockH, 2, 2, 'F');

      // Colored dot
      doc.setFillColor(...color);
      doc.circle(margin + 7, y + 7, 1.2, 'F');

      // Text
      doc.setTextColor(...textMid);
      doc.text(lines, margin + 14, y + 6, { lineHeightFactor: 1.8 });

      y += blockH + 3;
    });

    y += 6;
  });

  // ── Footer on all pages ──
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...textMid);
    doc.text(
      `IntelliGrant Report   |   Page ${i} of ${pageCount}`,
      pageW / 2,
      pageH - 10,
      { align: 'center' }
    );
  }

  // Save
  const safeName = (filename || 'proposal').replace(/\.pdf$/i, '');
  doc.save(`${safeName}_evaluation_report.pdf`);
}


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
          <button
            onClick={() => downloadReport(result)}
            className="mt-5 bg-cardBg hover:bg-borderDark border border-borderLight text-textBright text-xs font-semibold px-4 py-2.5 rounded-md flex items-center gap-2 transition-colors"
          >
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
