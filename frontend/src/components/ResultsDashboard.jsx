import React from 'react';
import { Shield, Zap, Target, BookOpen, ArrowLeft } from 'lucide-react';
import { ScoreCard } from './ScoreCard';
import { RadarChartDisplay } from './RadarChartDisplay';
import { FeedbackAccordion } from './FeedbackAccordion';

const scoreData = [
  { title: "Clarity", score: 85, maxScore: 100, icon: BookOpen },
  { title: "Completeness", score: 72, maxScore: 100, icon: Target },
  { title: "Formatting", score: 90, maxScore: 100, icon: Zap },
  { title: "Compliance", score: 65, maxScore: 100, icon: Shield },
];

const radarData = [
  { subject: 'Clarity', A: 85, fullMark: 100 },
  { subject: 'Completeness', A: 72, fullMark: 100 },
  { subject: 'Formatting', A: 90, fullMark: 100 },
  { subject: 'Compliance', A: 65, fullMark: 100 },
  { subject: 'Originality', A: 78, fullMark: 100 },
];

const feedbackData = [
  {
    type: 'success',
    title: 'Excellent structure and formatting',
    content: <p>The document is well-organized with clear headings and consistent typography. Tables and figures are properly labeled.</p>
  },
  {
    type: 'warning',
    title: 'Missing compliance sections',
    content: <p>Section 4.1 (Data Privacy) and Section 5.2 (Security Policies) are missing required contractual clauses. Please review the updated guidelines.</p>
  },
  {
    type: 'info',
    title: 'Readability could be improved',
    content: <p>The average sentence length is 24 words. Consider breaking down complex paragraphs into bullet points for better scannability.</p>
  }
];

export function ResultsDashboard({ onBack }) {
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-title">Evaluation Results</h2>
          <p className="dashboard-subtitle">Document: proposal_v2_final.pdf</p>
        </div>
        <button className="btn-primary" onClick={onBack} style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', marginTop: 0 }}>
          <ArrowLeft size={18} />
          New Evaluation
        </button>
      </div>

      <div className="dashboard-grid">
        {scoreData.map((data, idx) => (
          <ScoreCard key={idx} {...data} />
        ))}
      </div>

      <div className="dashboard-panels">
        <RadarChartDisplay data={radarData} />
        <FeedbackAccordion feedbacks={feedbackData} />
      </div>
    </div>
  );
}
