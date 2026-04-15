import React from 'react';
import { UploadCloud, FileText } from 'lucide-react';

export function PdfUpload({ onUpload }) {
  return (
    <div className="upload-container">
      <h2 className="upload-title">Evaluate Document</h2>
      <p className="upload-subtitle">Upload your PDF for comprehensive analysis</p>
      
      <div 
        className="upload-dropzone"
        onClick={() => onUpload()}
      >
        <UploadCloud className="upload-icon" size={56} strokeWidth={1.5} />
        <h3 style={{ marginBottom: 'var(--space-2)' }}>Click or drag to upload</h3>
        <p style={{ color: 'var(--text-muted)' }}>PDF up to 20MB</p>
        
        <button className="btn-primary" onClick={(e) => { e.stopPropagation(); onUpload(); }}>
          <FileText size={18} />
          Select File
        </button>
      </div>
    </div>
  );
}
