import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, SlidersHorizontal, Briefcase, Info, BadgeCheck, BarChart2, ChevronDown, Loader2, X, FileText } from 'lucide-react';
import { evaluateProposal } from '../api';

export default function ConfigureAnalysis() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [weights, setWeights] = useState({
    novelty: 85,
    feasibility: 60,
    methodology: 45,
    domain: 70
  });

  const [useCase, setUseCase] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const DOMAIN_OPTIONS = [
    'AI/ML','Agriculture','Cybersecurity','Education','Energy',
    'Environment','Healthcare','Manufacturing','Other','Space','Transportation'
  ];

  const handleSliderChange = (e, key) => {
    setWeights({ ...weights, [key]: Number(e.target.value) });
  };

  const getGradient = (val) => `linear-gradient(to right, #4F8AFA ${val}%, #2C3545 ${val}%)`;

  const handleFileSelect = (selectedFile) => {
    setError(null);
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
    } else if (selectedFile) {
      setError('Please upload a PDF file.');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    handleFileSelect(droppedFile);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleSubmit = async () => {
    if (!file) {
      setError('Please upload a PDF file before submitting.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await evaluateProposal(file, { weights, useCase: useCase || undefined });
      navigate('/evaluate', { state: { result } });
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <main className="flex-1 flex flex-col items-center pt-16 pb-20 px-4">
      {/* Header */}
      <div className="text-center mb-10 w-full max-w-4xl">
        <h1 className="font-display text-4xl font-bold mb-3 tracking-tight">Configure Analysis</h1>
        <p className="text-textMuted text-sm">
          Upload your documents and adjust weighting parameters for high-precision ranking.
        </p>
      </div>

      {/* Upload Dropzone */}
      <div
        className={`w-full max-w-4xl bg-cardBg border border-borderLight rounded-xl border-dashed overflow-hidden shadow-glow hover:border-primaryBlue transition-colors duration-300 relative cursor-pointer ${isDragging ? 'border-primaryBlue' : ''}`}
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => handleFileSelect(e.target.files[0])}
        />
        <div className="absolute inset-0 bg-primaryBlue opacity-[0.02]"></div>
        <div className="flex flex-col items-center justify-center py-16 relative z-10">
          <div className="w-14 h-14 bg-baseBg rounded-full flex items-center justify-center mb-4 shadow-inner-glow relative">
             <UploadCloud className="text-[#BBD3FF]" size={28} />
             <div className="absolute inset-0 bg-primaryBlue rounded-full opacity-20 blur-md"></div>
          </div>
          {file ? (
            <>
              <div className="flex items-center gap-2 mb-1">
                <FileText size={16} className="text-primaryBlue" />
                <h3 className="font-semibold text-base">{file.name}</h3>
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(); }}
                  className="ml-1 text-textMuted hover:text-red-400 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="text-sm text-textMuted">
                {(file.size / 1024).toFixed(1)} KB — Click or drop to replace
              </p>
            </>
          ) : (
            <>
              <h3 className="font-semibold text-base mb-2">Upload Proposals</h3>
              <p className="text-sm text-textMuted max-w-sm text-center leading-relaxed">
                Drag and drop PDF files here or <span className="text-primaryBlue hover:text-[#BBD3FF] cursor-pointer transition-colors">browse computer</span>
              </p>
            </>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="w-full max-w-4xl mt-4 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 flex items-center gap-3">
          <X size={16} className="text-red-400 flex-shrink-0" />
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {/* Configurations Grid */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        
        {/* Scoring Weights Box */}
        <div className="bg-cardBg border border-borderDark rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6 text-xs font-semibold tracking-wider text-textMuted uppercase">
            <SlidersHorizontal size={14} />
            <span>Scoring Weights</span>
          </div>

          <div className="space-y-6">
            {[
              { key: 'novelty', label: 'Novelty Weight' },
              { key: 'feasibility', label: 'Feasibility Weight' },
              { key: 'methodology', label: 'Methodology Weight' },
              { key: 'domain', label: 'Domain Weight' }
            ].map(({ key, label }) => (
              <div key={key}>
                <div className="flex items-center justify-between mb-3 text-sm font-medium">
                  <span>{label}</span>
                  <div className="bg-borderDark text-textMuted text-xs px-2 py-0.5 rounded border border-borderLight font-mono">
                    {(weights[key] / 100).toFixed(2)}
                  </div>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={weights[key]} 
                  onChange={(e) => handleSliderChange(e, key)}
                  style={{ background: getGradient(weights[key]) }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Contextual Framework Box */}
        <div className="bg-cardBg border border-borderDark rounded-xl p-6 shadow-sm flex flex-col gap-5">
          <div className="flex items-center gap-3 mb-1 text-xs font-semibold tracking-wider text-textMuted uppercase">
            <Briefcase size={14} />
            <span>Contextual Framework</span>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Select Domain / Use Case</label>
            <div className="relative">
              <select
                value={useCase}
                onChange={(e) => setUseCase(e.target.value)}
                className="w-full bg-borderDark/50 border border-borderLight text-textBright text-sm rounded-md py-3 px-4 appearance-none outline-none focus:border-primaryBlue transition-colors cursor-pointer pr-10 hover:bg-borderDark/80"
              >
                <option value="">Auto-detect (any domain)</option>
                {DOMAIN_OPTIONS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-textMuted">
                <ChevronDown size={16} />
              </div>
            </div>
          </div>

          <div className="bg-[#1C1716] border border-[#2A2322] rounded-md p-4 flex gap-3 mt-1">
            <Info className="flex-shrink-0 mt-0.5 text-[#F59E0B]" size={18} />
            <p className="text-xs text-textMuted leading-relaxed">
              Selecting a specific framework adjusts the underlying LLM evaluation logic to prioritize criteria relevant to that sector.
            </p>
          </div>

          <div className="mt-auto bg-successBoxBg border border-borderLight rounded-md p-3.5 flex items-center gap-3">
            <BadgeCheck className="text-successIcon" size={18} />
            <span className="text-sm text-textMuted">Neural analysis engine ready</span>
          </div>
        </div>
      </div>

      {/* Action Button Section */}
      <div className="mt-14 flex flex-col items-center">
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-gradient-to-r from-[#699EFE] to-[#3B72E5] text-white font-medium text-sm px-8 py-3.5 rounded-md flex items-center gap-3 shadow-[0_4px_20px_-5px_rgba(79,138,250,0.5)] hover:shadow-[0_4px_25px_-5px_rgba(79,138,250,0.7)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[0_4px_20px_-5px_rgba(79,138,250,0.5)]"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <span>Analyze Proposal</span>
              <BarChart2 size={16} className="text-white opacity-90" />
            </>
          )}
        </button>
        <div className="mt-4 text-[10px] tracking-widest text-[#4B5563] uppercase border-b border-[#1E2532] pb-1">
          Estimated Processing Time: ~45 seconds per batch
        </div>
      </div>
    </main>
  );
}
