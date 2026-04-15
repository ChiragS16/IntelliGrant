import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Filter, ChevronLeft, ChevronRight, UploadCloud, Loader2, X, FileText, ChevronDown } from 'lucide-react';
import { rankProposals } from '../api';

const DATASET_DATABASE = [
  { filename: "Quantum_Cryptography_Key_Distribution.pdf", novelty_score: 0.94, feasibility_score: 0.82, methodology_score: 0.95, domain: "Cybersecurity", final_score: 0.91, decision: "Accepted" },
  { filename: "AI_Driven_Climate_Modeling_2030.pdf", novelty_score: 0.88, feasibility_score: 0.79, methodology_score: 0.90, domain: "AI/ML", final_score: 0.85, decision: "Accepted" },
  { filename: "NextGen_Solid_State_Batteries.pdf", novelty_score: 0.75, feasibility_score: 0.85, methodology_score: 0.82, domain: "Energy", final_score: 0.78, decision: "Accepted" },
  { filename: "Blockchain_Supply_Chain_Transparency.pdf", novelty_score: 0.61, feasibility_score: 0.65, methodology_score: 0.60, domain: "Manufacturing", final_score: 0.62, decision: "Accepted" },
  { filename: "Urban_Vertical_Farming_IoT_Sensors.pdf", novelty_score: 0.58, feasibility_score: 0.52, methodology_score: 0.56, domain: "Agriculture", final_score: 0.55, decision: "Accepted" },
  { filename: "Satellite_Orbit_Debris_Tracking.pdf", novelty_score: 0.72, feasibility_score: 0.68, methodology_score: 0.65, domain: "Space", final_score: 0.68, decision: "Accepted" },
  { filename: "Adaptive_Learning_Platform_K12.pdf", novelty_score: 0.55, feasibility_score: 0.70, methodology_score: 0.58, domain: "Education", final_score: 0.60, decision: "Accepted" },
  { filename: "Carbon_Capture_Forest_Monitoring.pdf", novelty_score: 0.65, feasibility_score: 0.60, methodology_score: 0.55, domain: "Environment", final_score: 0.59, decision: "Accepted" },
  { filename: "Neural_Link_NonInvasive_Interface.pdf", novelty_score: 0.85, feasibility_score: 0.15, methodology_score: 0.40, domain: "Healthcare", final_score: 0.49, decision: "Rejected" },
  { filename: "Autonomous_Drone_Delivery_Logistics.pdf", novelty_score: 0.35, feasibility_score: 0.42, methodology_score: 0.35, domain: "Transportation", final_score: 0.38, decision: "Rejected" },
  { filename: "AR_Based_Remote_Surgery_Guidance.pdf", novelty_score: 0.80, feasibility_score: 0.05, methodology_score: 0.20, domain: "Healthcare", final_score: 0.24, decision: "Rejected" },
];

const DOMAIN_OPTIONS = [
  'AI/ML','Agriculture','Cybersecurity','Education','Energy',
  'Environment','Healthcare','Manufacturing','Other','Space','Transportation'
];

export default function BatchRanking() {
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Initialize with dataset
  const [rankings, setRankings] = useState(DATASET_DATABASE);
  const [total, setTotal] = useState(DATASET_DATABASE.length);
  const [isDragging, setIsDragging] = useState(false);

  // Filters
  const [decisionFilter, setDecisionFilter] = useState('all'); // 'all' | 'Accepted' | 'Rejected'
  const [domainFilter, setDomainFilter] = useState('all');
  const [domainDropdownOpen, setDomainDropdownOpen] = useState(false);
  const domainDropdownRef = useRef(null);

  // Close domain dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (domainDropdownRef.current && !domainDropdownRef.current.contains(e.target)) {
        setDomainDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Apply filters
  const filteredRankings = useMemo(() => {
    let list = rankings;
    if (decisionFilter !== 'all') {
      list = list.filter(r => r.decision === decisionFilter);
    }
    if (domainFilter !== 'all') {
      list = list.filter(r => r.domain === domainFilter);
    }
    return list;
  }, [rankings, decisionFilter, domainFilter]);

  // Initial ranking derivation since API does it server side
  useEffect(() => {
    updateRanks(DATASET_DATABASE);
  }, []);

  const updateRanks = (list) => {
    const sorted = [...list].sort((a, b) => b.final_score - a.final_score);
    const ranked = sorted.map((item, index) => ({
      ...item,
      rank: index + 1
    }));
    setRankings(ranked);
    setTotal(ranked.length);
  };


  const handleFilesSelect = (selectedFiles) => {
    setError(null);
    const pdfFiles = Array.from(selectedFiles).filter(f => f.type === 'application/pdf');
    if (pdfFiles.length === 0 && selectedFiles.length > 0) {
      setError('Please upload PDF files only.');
      return;
    }
    setFiles(prev => [...prev, ...pdfFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFilesSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const clearFiles = () => {
    setFiles([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async () => {
    if (files.length === 0) {
      setError('Please upload PDF files to rank.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await rankProposals(files);
      
      // Merge with the mocked dataset database
      // If a user uploaded a new proposal, we want to mix it with existing ones
      const combined = [...DATASET_DATABASE, ...result.rankings];
      
      // Weed out duplicates if any (just in case)
      const uniqueFilenames = new Set();
      const finalUnique = [];
      for (const item of combined) {
        if (!uniqueFilenames.has(item.filename)) {
          uniqueFilenames.add(item.filename);
          finalUnique.push(item);
        }
      }

      updateRanks(finalUnique);
      
      // Clear inputs upon success
      setFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = '';

    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Map filtered rankings to table row format
  const data = filteredRankings.map((r) => ({
    rank: `#${String(r.rank).padStart(2, '0')}`,
    rankColor: r.decision === 'Accepted' ? 'text-[#7AABFF]' : 'text-[#E0765D]',
    title: r.filename.replace('.pdf', '').replace(/[_-]/g, ' '),
    id: r.filename,
    nov: r.novelty_score !== undefined ? (r.novelty_score * 10).toFixed(1) : '—',
    novColor: (r.novelty_score >= 0.5) || r.decision === 'Accepted' ? 'blue' : 'red',
    fea: r.feasibility_score !== undefined ? (r.feasibility_score * 10).toFixed(1) : '—',
    feaColor: (r.feasibility_score >= 0.5) || r.decision === 'Accepted' ? 'blue' : 'red',
    meth: r.methodology_score !== undefined ? (r.methodology_score * 10).toFixed(1) : '—',
    methColor: (r.methodology_score >= 0.5) || r.decision === 'Accepted' ? 'blue' : 'red',
    dom: r.domain || 'Other',
    score: (r.final_score * 10).toFixed(1),
    status: r.decision.toUpperCase(),
  }));

  const ScoreBadge = ({ value, type }) => {
    const isBlue = type === 'blue';
    return (
      <div className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide w-8
        ${isBlue ? 'bg-[#18233C] text-[#8CB4FF]' : 'bg-[#331C1A] text-[#E08A5D]'}`}>
        {value}
      </div>
    );
  };

  const DecisionBadge = ({ status }) => {
    const isAccepted = status === 'ACCEPTED';
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[9px] font-bold tracking-widest uppercase
        ${isAccepted ? 'bg-[#142338] text-[#71A5FF]' : 'bg-[#281816] text-[#E0654D]'}`}>
        <div className={`w-1.5 h-1.5 rounded-full ${isAccepted ? 'bg-[#4F8AFA]' : 'bg-[#E0654D]'}`}></div>
        {status}
      </div>
    );
  };

  return (
    <main className="flex-1 w-full bg-baseBg text-textBright flex flex-col items-center pt-16 pb-12 overflow-x-hidden">
      
      {/* Container */}
      <div className="w-full max-w-[1240px] px-8 flex flex-col">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 w-full">
          <div>
            <h1 className="font-display text-[2.5rem] font-bold tracking-tight mb-2">Batch Ranking</h1>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-lg">
              Analytical comparison of current submission cycle. Proposals are weighted by proprietary scoring algorithms and verified methodology benchmarks.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            {/* Decision Toggle */}
            <div className="flex items-center bg-[#151A25] p-1 rounded-md border border-[#1E2532] shadow-sm">
              {[{ key: 'all', label: 'All Decision' }, { key: 'Accepted', label: 'Accepted' }, { key: 'Rejected', label: 'Rejected' }].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setDecisionFilter(key)}
                  className={`text-[10px] font-bold tracking-widest uppercase px-5 py-2.5 rounded transition-colors ${
                    decisionFilter === key
                      ? 'bg-[#1268F9] text-white shadow-sm'
                      : 'text-[#64748B] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            
            {/* Domain Filter Dropdown */}
            <div className="relative" ref={domainDropdownRef}>
              <div
                onClick={() => setDomainDropdownOpen(prev => !prev)}
                className="flex items-center gap-3 bg-[#151A25] border border-[#1E2532] px-5 py-2.5 rounded-md cursor-pointer hover:bg-[#1E2532] transition-colors shadow-sm"
              >
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#64748B]">
                  Domain: {domainFilter === 'all' ? 'All' : domainFilter}
                </span>
                <ChevronDown size={14} className={`text-[#64748B] transition-transform ${domainDropdownOpen ? 'rotate-180' : ''}`} />
              </div>
              {domainDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-[#151A25] border border-[#1E2532] rounded-lg shadow-2xl z-50 py-1 max-h-72 overflow-y-auto">
                  <button
                    onClick={() => { setDomainFilter('all'); setDomainDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-[11px] font-semibold tracking-wide transition-colors ${
                      domainFilter === 'all' ? 'text-[#4F8AFA] bg-[#1268F9]/10' : 'text-[#94A3B8] hover:text-white hover:bg-[#1E2532]'
                    }`}
                  >
                    All Domains
                  </button>
                  {DOMAIN_OPTIONS.map(d => (
                    <button
                      key={d}
                      onClick={() => { setDomainFilter(d); setDomainDropdownOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-[11px] font-semibold tracking-wide transition-colors ${
                        domainFilter === d ? 'text-[#4F8AFA] bg-[#1268F9]/10' : 'text-[#94A3B8] hover:text-white hover:bg-[#1E2532]'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <div className="w-full mb-8">
          <div
            className={`w-full bg-[#1A1F2C] border border-dashed border-[#2A3241] rounded-xl overflow-hidden hover:border-[#4F8AFA] transition-colors duration-300 cursor-pointer ${isDragging ? 'border-[#4F8AFA]' : ''}`}
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              multiple
              className="hidden"
              onChange={(e) => handleFilesSelect(e.target.files)}
            />
            <div className="flex flex-col items-center justify-center py-10">
              <UploadCloud className="text-[#64748B] mb-3" size={28} />
              <p className="text-sm text-[#94A3B8] mb-1 font-medium">Upload multiple PDFs to rank</p>
              <p className="text-xs text-[#64748B]">Drag and drop or <span className="text-[#4F8AFA]">browse</span></p>
            </div>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-4 space-y-2">
              {files.map((f, i) => (
                <div key={i} className="flex items-center justify-between bg-[#151A25] border border-[#2A3241] rounded-lg px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <FileText size={14} className="text-[#4F8AFA]" />
                    <span className="text-sm text-white">{f.name}</span>
                    <span className="text-xs text-[#64748B]">({(f.size / 1024).toFixed(1)} KB)</span>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); removeFile(i); }} className="text-[#64748B] hover:text-red-400 transition-colors">
                    <X size={14} />
                  </button>
                </div>
              ))}
              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-gradient-to-r from-[#699EFE] to-[#3B72E5] text-white font-medium text-sm px-6 py-2.5 rounded-md flex items-center gap-2 shadow-[0_4px_20px_-5px_rgba(79,138,250,0.5)] hover:shadow-[0_4px_25px_-5px_rgba(79,138,250,0.7)] transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <><Loader2 size={14} className="animate-spin" /><span>Ranking...</span></>
                  ) : (
                    <span>Rank {files.length} Proposals</span>
                  )}
                </button>
                <button onClick={clearFiles} className="text-xs text-[#64748B] hover:text-white transition-colors">
                  Clear All
                </button>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 flex items-center gap-3">
              <X size={16} className="text-red-400 flex-shrink-0" />
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="w-full bg-[#1A1F2C] border border-[#2A3241] rounded-xl p-16 flex flex-col items-center justify-center mb-8">
            <Loader2 size={32} className="animate-spin text-[#4F8AFA] mb-4" />
            <p className="text-sm text-[#94A3B8]">Analyzing and ranking proposals...</p>
          </div>
        )}

        {/* Table/List Container */}
        {data.length > 0 && (
        <>
        <div className="w-full bg-[#1A1F2C] border border-[#2A3241] rounded-xl overflow-hidden shadow-2xl mb-8">
          
          {/* Table Header */}
          <div className="grid grid-cols-[60px_minmax(200px,2fr)_80px_100px_minmax(120px,1.5fr)_minmax(100px,1.2fr)_100px_120px] gap-4 px-8 py-5 border-b border-[#2A3241] text-[10px] font-bold tracking-widest text-[#64748B] uppercase items-center">
            <div>Rank</div>
            <div>Proposal Title</div>
            <div>Novelty</div>
            <div>Feasibility</div>
            <div>Methodology</div>
            <div>Domain</div>
            <div>Final<br/>Score</div>
            <div>Decision</div>
          </div>

          {/* Table Rows */}
          <div className="flex flex-col w-full">
            {data.map((row, idx) => (
              <div 
                key={idx} 
                className={`grid grid-cols-[60px_minmax(200px,2fr)_80px_100px_minmax(120px,1.5fr)_minmax(100px,1.2fr)_100px_120px] gap-4 px-8 py-7 items-center border-b border-[#2A3241]/50 last:border-0 
                ${idx % 2 === 0 ? 'bg-transparent' : 'bg-[#151A25]'}`}
              >
                <div className={`text-sm font-bold font-mono tracking-wider ${row.rankColor}`}>
                  {row.rank}
                </div>
                
                <div className="pr-4">
                  <div className="text-[14px] font-bold text-white mb-1.5 leading-snug whitespace-pre-line">{row.title}</div>
                  <div className="text-[11px] text-[#64748B] tracking-wide">{row.id}</div>
                </div>

                <div>
                  <ScoreBadge value={row.nov} type={row.novColor} />
                </div>

                <div>
                  <ScoreBadge value={row.fea} type={row.feaColor} />
                </div>

                <div className="text-[13px] text-white leading-snug whitespace-pre-line font-medium pr-2">
                  <ScoreBadge value={row.meth} type={row.methColor} />
                </div>

                <div>
                  <div className="inline-flex text-[11px] font-medium text-[#94A3B8] bg-[#2A3241]/80 px-3 py-1 rounded-full whitespace-pre-line text-center leading-tight">
                    {row.dom}
                  </div>
                </div>

                <div className="font-display text-2xl font-bold text-white tracking-tight">
                  {row.score}
                </div>

                <div>
                  <DecisionBadge status={row.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Section */}
        <div className="w-full flex items-center justify-between mb-24">
          <div className="text-[13px] text-[#94A3B8]">
            Showing <span className="font-bold text-white">{data.length}</span> of <span className="font-bold text-white">{total}</span> proposals
            {(decisionFilter !== 'all' || domainFilter !== 'all') && (
              <button onClick={() => { setDecisionFilter('all'); setDomainFilter('all'); }} className="ml-3 text-[#4F8AFA] hover:text-[#7AABFF] transition-colors text-xs">Clear filters</button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 flex items-center justify-center rounded border border-[#2A3241] text-[#64748B] hover:text-white hover:bg-[#1E2532] transition-colors">
              <ChevronLeft size={16} />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded border border-[#2A3241] bg-[#2A3241] text-white font-medium text-[13px] transition-colors">
              1
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded border border-[#2A3241] text-[#64748B] hover:text-white hover:bg-[#1E2532] transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        </>
        )}

      </div>

      {/* FOOTER */}
      <footer className="w-full max-w-[1240px] px-8 border-t border-[#1E2532] pt-8 mt-auto flex flex-col md:flex-row items-center justify-between text-[#64748B] text-[11px] font-medium tracking-wider">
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