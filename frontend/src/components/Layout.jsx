import React from 'react';

export function Layout({ children }) {
  return (
    <div className="layout-container">
      <header className="layout-header">
        <h1>EvaluationEngine</h1>
        <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
          <span style={{ color: 'var(--text-muted)' }}>Demo Mode</span>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '0.875rem' }}>
            SB
          </div>
        </div>
      </header>
      <main className="layout-main">
        {children}
      </main>
    </div>
  );
}
