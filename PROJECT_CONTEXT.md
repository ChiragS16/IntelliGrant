# ProposalAI — Project Context for AI Agent

## What This Project Does
An AI system that evaluates R&D research proposals from PDFs.
User uploads a PDF → system scores it based on user-defined weights and domain context → shows standardized results.

## Live API
Base URL: http://localhost:7860 (Local development) / https://ChiragS16-rd-evaluator-api.hf.space (Production)

### Endpoints

POST /evaluate
- Input: multipart/form-data
  - `file`: (single PDF)
  - `w_novelty`: (float, 0-1)
  - `w_feasibility`: (float, 0-1)
  - `w_methodology`: (float, 0-1)
  - `w_domain`: (float, 0-1)
  - `use_case`: (string, domain name hint)
- Output:
{
  "filename": "proposal.pdf",
  "domain": "Healthcare",
  "decision": "Accepted" or "Rejected",
  "scores": {
    "novelty_score": 0.64,
    "feasibility_score": 0.99,
    "methodology_score": 0.80,
    "domain_score": 1.00,
    "final_score": 0.84
  },
  "weights_used": { ... },
  "use_case": "Healthcare",
  "sections_found": ["objective", "methodology", "innovation"],
  "word_count": 1200
}

POST /rank
- Input: multipart/form-data
  - `files`: (multiple PDFs)
  - `w_novelty`, `w_feasibility`, `w_methodology`, `w_domain`
  - `use_case`
- Output:
{
  "total": 3,
  "rankings": [
    {
      "filename": "proposal_a.pdf",
      "final_score": 0.87,
      "decision": "Accepted",
      "rank": 1,
      "domain": "AI/ML",
      ...
    }
  ]
}

## Frontend Stack
- React + Tailwind CSS
- Lucide React (icons)
- Recharts (visualizations)

## UI Pages
- **LandingPage.jsx** (`/`): Hero section and feature walkthrough.
- **ConfigureAnalysis.jsx** (`/dashboard`): PDF upload zone, **Dynamic Weight Sliders**, and **Domain/Use-Case Selector**.
- **EvaluationResults.jsx** (`/evaluate`): Multi-dimensional scorecard, Radar chart, and AI feedback.
- **BatchRanking.jsx** (`/batch-ranking`): Batch processing table with **Multi-column Filtering** (Decision, Domain).

## Current State of UI
- ✅ **Fully connected** to the Python Flask API.
- ✅ **Functional Sliders**: Weights directly affect the final score calculated by the backend.
- ✅ **Use-Case Selection**: Selecting a domain boosts its relevance in the analysis.
- ✅ **Filtering & Ranking**: Batch ranking page supports filtering by acceptance and research domain.
- ✅ **State Management**: Results are passed seamlessly between analysis and visualization pages via React Router.

## Supported Research Domains
1. AI/ML
2. Agriculture
3. Cybersecurity
4. Education
5. Energy
6. Environment
7. Healthcare
8. Manufacturing
9. Space
10. Transportation
11. Other

## File Structure of React Project
src/
├── pages/
│   ├── LandingPage.jsx
│   ├── BatchRanking.jsx
│   ├── EvaluationResults.jsx
│   └── Settings.jsx
├── components/
│   ├── ConfigureAnalysis.jsx
│   ├── Navbar.jsx
│   └── ... (Visual components)
├── api.js            ← All API communication
├── config.js         ← API_URL configuration
└── App.jsx           ← Routes management

## Important Rules for Agent
- Maintain visual excellence and premium aesthetic.
- Ensure weights and domain hints are always synchronized between UI and API.
- Performance: Ensure batch processing handled loading states gracefully.
- Accessibility: Use descriptive IDs for interactive elements.

cd frontend
npm run dev

cd rd-evaluator-api
python app.py