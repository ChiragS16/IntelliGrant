# 🔬 AI-Based R&D Proposal Evaluation System

> An intelligent system that automatically evaluates, scores, and ranks R&D research proposals using NLP and machine learning — reducing evaluation time from weeks to minutes.

---

## 📌 Table of Contents

- [Problem Statement](#-problem-statement)
- [Proposed Solution](#-proposed-solution)
- [Objectives](#-objectives)
- [Applications](#-applications)
- [System Architecture](#-system-architecture)
- [Project Phases](#-project-phases)
- [Tech Stack](#-tech-stack)
- [Dataset](#-dataset)
- [Model Explanation](#-model-explanation)
- [Results](#-results)
- [Features](#-features)
- [Future Scope](#-future-scope)
- [Challenges Faced](#-challenges-faced)
- [Setup Instructions](#-setup-instructions)
- [Team](#-team)

---

## 🔴 Problem Statement

Government agencies, universities, and corporate R&D departments receive thousands of research proposals every year. Each proposal can range from 10 to 50 pages, making manual evaluation a significant bottleneck.

Key challenges with the current manual process:

- **Time-consuming** — Expert reviewers take weeks to evaluate a single batch of proposals
- **Not scalable** — Human reviewers cannot handle thousands of submissions simultaneously
- **Inconsistent** — Different reviewers apply different standards to the same proposal
- **Biased** — Unconscious bias can influence funding decisions
- **No standardized scoring** — Lack of a structured rubric leads to subjective outcomes

---

## 💡 Proposed Solution

This system automates the end-to-end evaluation of R&D proposals using a multi-stage AI pipeline. Instead of a simple accept/reject classifier, it produces a **multi-dimensional scorecard** for each proposal — making the evaluation process transparent, consistent, and explainable.

The system:
- Extracts and understands proposal text using NLP
- Detects how novel a proposal is by comparing it against a database of existing funded research
- Predicts feasibility using a trained machine learning model
- Evaluates methodology quality based on structural completeness
- Generates a final weighted rank among all submitted proposals
- Provides specific, content-aware improvement feedback using an LLM

---

## 🎯 Objectives

- Automate the evaluation of R&D proposals at scale
- Improve consistency and remove reviewer subjectivity
- Provide explainable, multi-dimensional scoring instead of a black-box decision
- Reduce proposal evaluation time from weeks to under 60 seconds
- Generate actionable, proposal-specific feedback for researchers

---

## 🌍 Applications

| Sector | Use Case |
|---|---|
| 🏛️ Government Funding Agencies | Automate proposal filtering and reduce evaluation backlog |
| 🏢 Corporate R&D Departments | Evaluate internal project ideas and investment priorities |
| 🎓 Universities | Rank thesis proposals and research submissions |
| 💡 Startup Incubators | Screen startup pitches and innovation proposals automatically |

---

## 🏗️ System Architecture

```
PDF Upload
    │
    ▼
Text Extraction (pdfplumber)
    │
    ▼
Section Segmentation (regex + keyword matching)
    │
    ├──→ Objective       
    ├──→ Methodology     
    ├──→ Innovation      
    ├──→ Outcome         
    └──→ Background      
    │
    ▼
Feature Engineering
    │
    ▼
┌─────────────────────────────────────┐
│         Scoring Models              │
│                                     │
│  ├── Novelty Score                  │
│  │   (FAISS vector similarity)      │
│  │                                  │
│  ├── Feasibility Score              │
│  │   (XGBoost classifier)           │
│  │                                  │
│  ├── Methodology Score              │
│  │   (rule-based structural scorer) │
│  │                                  │
│  └── Domain Relevance Score         │
│      (keyword-based classifier)     │
└─────────────────────────────────────┘
    │
    ▼
Weighted Final Score + Ranking
    │
    ▼
LLM Feedback (Groq / Llama 3.3 70B)
    │
    ▼
Scorecard Output
(Score + Decision + Rank + Specific Feedback)
```

---

## 📋 Project Phases

### ✅ Phase 1 — Data Collection
- Collected ~27,000 real-world funded research proposals using the NIH Reporter API
- Collected peer-reviewed paper acceptance/rejection data from the PeerRead dataset (GitHub)
- Combined and cleaned both datasets into a unified master dataset with standardized columns

### ✅ Phase 2 — NLP Pipeline
- Built a section segmenter to identify objectives, methodology, innovation, outcomes, and background from raw proposal text
- Performed keyword extraction using TF-IDF across the full dataset
- Built a rule-based domain classifier across 10 research domains

### ✅ Phase 3 — Scoring Models
- **Novelty Model** — Generated sentence embeddings using `sentence-transformers (all-MiniLM-L6-v2)` and built a FAISS index to compute similarity against existing proposals. Novelty = 1 − cosine similarity to nearest neighbor.
- **Feasibility Model** — Trained an XGBoost classifier on structural features (section coverage, word count, abstract length) to predict acceptance probability.
- **Methodology Model** — Rule-based scorer evaluating structural completeness of the proposal.
- **Domain Model** — Keyword-based domain relevance scoring across 10 research categories.

### ✅ Phase 4 — Ranking Engine
- Combined all 4 scores using a configurable weighted formula
- Built use-case specific weight profiles (Government, University, Corporate, Startup)
- Added SHAP-based explainability to identify which features drove each score

### ✅ Phase 5 — LLM Feedback Integration
- Integrated Groq API (Llama 3.3 70B) to generate specific, content-aware improvement feedback
- Feedback references actual sentences and claims from the uploaded proposal
- Structured into 5 sections: Novelty, Feasibility, Methodology, Missing Sections, Top 3 Improvements

### ✅ Phase 6 — Frontend Dashboard
- Built a premium React-based dashboard for PDF upload and results visualization
- Implemented **Dynamic Weighting** sliders allowing users to customize the importance of Novelty vs. Feasibility
- Connected UI to the production API with real-time analysis and ranking
- Added **Advanced Filtering** to the multi-file ranking table (by Decision and Research Domain)

### ✅ Phase 7 — Deployment
- Successfully deployed backend to HuggingFace Spaces
- Connected local development environment to production-ready API architecture

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Language | Python 3.10+ |
| Backend Framework | Flask |
| Frontend Framework | React 18 (Vite) |
| Styling | Tailwind CSS |
| UI Icons | Lucide React |
| Data Visualization | Recharts (Radar charts) |
| NLP / Embeddings | sentence-transformers, scikit-learn (TF-IDF) |
| Vector Search | FAISS |
| ML Model | XGBoost, Joblib |
| PDF Parsing | pdfplumber |
| LLM Feedback | Groq API (Llama 3.3 70B) |

---

## 📊 Dataset

| Source | Records | Description |
|---|---|---|
| NIH Reporter API | ~27,000 | Real funded proposals with title, abstract, funding amount, agency, fiscal year |
| PeerRead (AllenAI) | ~14,000 | Research papers with peer review scores and accept/reject labels |
| **Combined** | **~27,000 usable** | After deduplication and cleaning (abstracts > 100 words) |

**Key columns in master dataset:**
`title`, `abstract`, `accepted`, `source`, `domain`, `keywords`, `objective`, `methodology`, `innovation`, `outcome`, `novelty_score`, `feasibility_score`, `methodology_score`, `domain_score`, `final_score`, `decision`, `rank`

---

## 🧠 Model Explanation

### Novelty Score
Measures how unique a proposal is compared to existing funded research. Each proposal is converted into a dense vector embedding using a pre-trained sentence transformer. It is then compared against all proposals in a FAISS index using cosine similarity. A high similarity to existing work results in a low novelty research score.

### Feasibility Score
An XGBoost classifier trained on structural features of proposals — such as section coverage, word count, and abstract completeness — to predict the probability that a proposal would be accepted based on structural integrity.

### Methodology Score
A rule-based scorer that checks whether a proposal contains clearly defined objectives, methodology, expected outcomes, and an innovation statement. Proposals with complete, well-structured sections receive higher scores.

### Domain Relevance Score
A keyword-based classifier that maps proposal text to one of 10 research domains. The score reflects how clearly the proposal's content aligns with a recognized research domain.

### Final Score
```
Final Score = 0.30 × Novelty 
            + 0.30 × Feasibility 
            + 0.25 × Methodology 
            + 0.15 × Domain Relevance
```
Weights are configurable per use case.

---

## 📈 Results

### Example Output — Single Proposal Evaluation

```
╔══════════════════════════════════════════════════════╗
║         R&D PROPOSAL EVALUATION SCORECARD           ║
╠══════════════════════════════════════════════════════╣
║ File     : Sample-Research-Proposal.pdf             ║
║ Domain   : Manufacturing                            ║
║ Decision : ✅ ACCEPTED                              ║
╠══════════════════════════════════════════════════════╣
║ Novelty      : 0.64                                 ║
║ Feasibility  : 0.99                                 ║
║ Methodology  : 0.80                                 ║
║ Domain       : 1.00                                 ║
║ FINAL        : 0.84                                 ║
╚══════════════════════════════════════════════════════╝

📋 SPECIFIC FEEDBACK:
1. NOVELTY — The claim that "neoclassical growth models have given 
   way to endogenous growth models" is well-established. Strengthen 
   novelty by emphasizing the sub-national India focus.
2. FEASIBILITY — Study relies on secondary data which is feasible, 
   but budget, team size, and timeline details are missing.
3. METHODOLOGY — Use of TFP growth analysis is strong. Add 
   validation approach and data processing details.
```

### Dataset-Level Results

| Metric | Value |
|---|---|
| Total proposals scored | 27,197 |
| Accepted | 14,774 (54%) |
| Rejected | 12,423 (46%) |
| Final score range | 0.06 → 0.94 |
| Mean final score | 0.53 |

---

## ⚡ Features

- **Multi-dimensional scoring** — 4 independent scores instead of a single black-box decision
- **Explainable AI** — SHAP values identify which features drove each score
- **Proposal-specific feedback** — LLM reads the actual proposal text and references specific sentences
- **Configurable weights** — Adjust scoring priorities per use case (government vs. university vs. startup)
- **Batch ranking** — Upload multiple proposals and receive a ranked leaderboard
- **Real-time evaluation** — New proposals scored in under 60 seconds

---

## 🔭 Future Scope

- **Plagiarism detection** — Flag proposals that are too similar to previously funded work
- **Citation analysis** — Evaluate the quality and recency of references
- **Reviewer recommendation** — Match proposals to domain experts automatically
- **Funding prediction** — Predict the likely funding amount based on proposal characteristics
- **Multi-language support** — Evaluate proposals submitted in languages other than English
- **Full-text PDF scoring** — Extend beyond abstracts to score complete proposal documents

---

## ⚠️ Challenges Faced

- **NSF website geo-blocking** — The NSF award download portal is blocked for non-US IP addresses. Resolved by using the NIH Reporter REST API which is publicly accessible globally.
- **HuggingFace dataset deprecation** — The `allenai/peer_read` dataset on HuggingFace no longer supports loading scripts. Resolved by cloning the raw dataset directly from GitHub and parsing JSON files manually.
- **Mixed data types in review scores** — PeerRead stores scores as mixed string/integer types. Resolved by building a `safe_avg()` function that coerces all values to float before averaging.
- **Keyword extraction at scale** — KeyBERT was too slow for 27,000 records (20+ mins). Replaced with TF-IDF vectorization which processes the full dataset in under 30 seconds.
- **Google Colab session resets** — Colab frequently disconnects and loses variables. Resolved by saving all intermediate outputs to Google Drive and building a single reload cell for session recovery.

---

## 🛠️ Setup Instructions

### Prerequisites
- Python 3.10+
- Google Colab (recommended) or local environment with GPU

### Installation

```bash
git clone https://github.com/ChiragS16/IntelliGrant.git
cd IntelliGrant
```

### requirements.txt
```
pandas
numpy
scikit-learn
sentence-transformers
faiss-cpu
xgboost
shap
pdfplumber
groq
joblib
```

### Running the Backend API
```bash
cd rd-evaluator-api
pip install -r requirements.txt
python app.py
```
The API serves at `http://127.0.0.1:5000`.

### Running the Frontend Dashboard
```bash
cd frontend
npm install
npm run dev
```
The dashboard will be available at `http://localhost:5173`.

---

## 👥 Team

- **ChiragS16** — Lead Developer

| Name | Role |
|---|---|
| *(Your Name)* | *(Your Role)* |
| *(Team Member 2)* | *(Role)* |
| *(Team Member 3)* | *(Role)* |

---

## 📄 License

This project is developed as part of a final-year specialization project. All datasets used are publicly available and used for academic research purposes only.

---

