from flask import Flask, request, jsonify
from flask_cors import CORS
import pdfplumber, numpy as np, pandas as pd
import joblib, faiss, re, io
from sentence_transformers import SentenceTransformer

app = Flask(__name__)
CORS(app)  # allows React to call this API

print("Loading models...")
embedder       = SentenceTransformer("all-MiniLM-L6-v2")
model          = joblib.load("feasibility_model.pkl")
ref_embeddings = np.load("embeddings.npy").astype("float32")
faiss.normalize_L2(ref_embeddings)
index = faiss.IndexFlatIP(ref_embeddings.shape[1])
index.add(ref_embeddings)
print("✅ Models loaded!")

SECTION_KEYWORDS = {
    "objective":   ["objective","goal","aim","purpose"],
    "methodology": ["methodology","method","approach","experiment"],
    "innovation":  ["novel","innovation","contribution","unique"],
    "outcome":     ["outcome","result","expected","deliverable"],
    "background":  ["background","introduction","motivation"]
}

DOMAIN_MAP = {
    "Healthcare":     ["health","medical","clinical","disease","drug"],
    "AI/ML":          ["machine learning","neural","deep learning","nlp"],
    "Environment":    ["climate","environment","carbon","ecosystem"],
    "Energy":         ["energy","solar","battery","renewable"],
    "Cybersecurity":  ["security","cyber","encryption","attack"],
    "Education":      ["education","learning","student","curriculum"],
    "Agriculture":    ["agriculture","crop","farming","soil"],
    "Space":          ["space","satellite","nasa","orbit"],
    "Manufacturing":  ["manufacturing","robot","automation"],
    "Transportation": ["transport","vehicle","autonomous","traffic"]
}

def extract_text(file_bytes):
    text = ""
    with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
        for page in pdf.pages:
            text += (page.extract_text() or "") + " "
    return text.strip()

def extract_sections(text):
    text_lower = text.lower()
    sentences  = re.split(r'(?<=[.!?])\s+', text_lower)
    sections   = {}
    for section, keywords in SECTION_KEYWORDS.items():
        found = [s for s in sentences if any(k in s for k in keywords)]
        sections[section] = " ".join(found[:3]) if found else None
    return sections

def classify_domain(text):
    text   = text.lower()
    scores = {d: sum(1 for k in kws if k in text)
              for d, kws in DOMAIN_MAP.items()}
    best   = max(scores, key=scores.get)
    return best if scores[best] > 0 else "Other"

def compute_novelty(text):
    emb = embedder.encode([text], convert_to_numpy=True).astype("float32")
    faiss.normalize_L2(emb)
    distances, _ = index.search(emb, 2)
    return float(1 - distances[0][1])

def compute_methodology(sections, word_count):
    score = 0.0
    if sections.get("methodology"): score += 3.0
    if sections.get("objective"):   score += 2.0
    if sections.get("outcome"):     score += 2.0
    if word_count > 150:            score += 2.0
    if sections.get("innovation"):  score += 1.0
    return round(score / 10.0, 3)

@app.route("/")
def root():
    return jsonify({"status": "R&D Evaluator API is running ✅"})

VALID_DOMAINS = ["AI/ML","Agriculture","Cybersecurity","Education","Energy",
                 "Environment","Healthcare","Manufacturing","Other","Space","Transportation"]

def parse_weights(req):
    """Extract user weights from form data, default to equal weighting."""
    try:
        w_nov  = float(req.form.get("w_novelty",     0.30))
        w_fea  = float(req.form.get("w_feasibility", 0.30))
        w_met  = float(req.form.get("w_methodology", 0.25))
        w_dom  = float(req.form.get("w_domain",      0.15))
    except (ValueError, TypeError):
        w_nov, w_fea, w_met, w_dom = 0.30, 0.30, 0.25, 0.15
    total = w_nov + w_fea + w_met + w_dom
    if total == 0:
        w_nov, w_fea, w_met, w_dom = 0.30, 0.30, 0.25, 0.15
        total = 1.0
    return w_nov/total, w_fea/total, w_met/total, w_dom/total

def apply_use_case_boost(domain, domain_score, use_case):
    """Boost domain_score when the classified domain matches the user-selected use_case."""
    if use_case and use_case in VALID_DOMAINS and domain == use_case:
        return min(domain_score * 1.25, 1.0)
    return domain_score

@app.route("/evaluate", methods=["POST"])
def evaluate():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file         = request.files["file"]
    file_bytes   = file.read()
    text         = extract_text(file_bytes)

    if len(text) < 100:
        return jsonify({"error": "Could not extract text from PDF"}), 400

    # Parse user-supplied weights and use_case
    w_nov, w_fea, w_met, w_dom = parse_weights(request)
    use_case = request.form.get("use_case", "")

    sections     = extract_sections(text)
    word_count   = len(text.split())
    novelty      = compute_novelty(text)
    methodology  = compute_methodology(sections, word_count)
    domain       = classify_domain(text)
    domain_score = min(sum(1 for s in sections.values() if s) / 4.0, 1.0)
    domain_score = apply_use_case_boost(domain, domain_score, use_case)

    features = pd.DataFrame([{
        "abstract_length":  len(text),
        "word_count":       word_count,
        "has_objective":    int(sections.get("objective") is not None),
        "has_methodology":  int(sections.get("methodology") is not None),
        "has_outcome":      int(sections.get("outcome") is not None),
        "has_innovation":   int(sections.get("innovation") is not None),
        "section_coverage": sum(1 for s in sections.values() if s),
        "novelty_score":    novelty
    }])

    feasibility = float(model.predict_proba(features)[0][1])
    final_score = round(
        w_nov*novelty + w_fea*feasibility +
        w_met*methodology + w_dom*domain_score, 3
    )

    return jsonify({
        "filename":   file.filename,
        "domain":     domain,
        "decision":   "Accepted" if final_score >= 0.5 else "Rejected",
        "scores": {
            "novelty_score":     round(novelty, 3),
            "feasibility_score": round(feasibility, 3),
            "methodology_score": round(methodology, 3),
            "domain_score":      round(domain_score, 3),
            "final_score":       final_score
        },
        "weights_used": {"novelty": round(w_nov,3), "feasibility": round(w_fea,3),
                         "methodology": round(w_met,3), "domain": round(w_dom,3)},
        "use_case":       use_case or "None",
        "sections_found": [k for k,v in sections.items() if v],
        "word_count":     word_count
    })

@app.route("/rank", methods=["POST"])
def rank_batch():
    files    = request.files.getlist("files")
    w_nov, w_fea, w_met, w_dom = parse_weights(request)
    use_case = request.form.get("use_case", "")
    results  = []
    for file in files:
        file_bytes   = file.read()
        text         = extract_text(file_bytes)
        sections     = extract_sections(text)
        word_count   = len(text.split())
        novelty      = compute_novelty(text)
        methodology  = compute_methodology(sections, word_count)
        domain       = classify_domain(text)
        domain_score = min(sum(1 for s in sections.values() if s) / 4.0, 1.0)
        domain_score = apply_use_case_boost(domain, domain_score, use_case)
        features     = pd.DataFrame([{
            "abstract_length":  len(text),
            "word_count":       word_count,
            "has_objective":    int(sections.get("objective") is not None),
            "has_methodology":  int(sections.get("methodology") is not None),
            "has_outcome":      int(sections.get("outcome") is not None),
            "has_innovation":   int(sections.get("innovation") is not None),
            "section_coverage": sum(1 for s in sections.values() if s),
            "novelty_score":    novelty
        }])
        feasibility  = float(model.predict_proba(features)[0][1])
        final_score  = round(
            w_nov*novelty + w_fea*feasibility +
            w_met*methodology + w_dom*domain_score, 3
        )
        results.append({
            "filename":          file.filename,
            "final_score":       final_score,
            "novelty_score":     round(novelty, 3),
            "feasibility_score": round(feasibility, 3),
            "methodology_score": round(methodology, 3),
            "domain":            domain,
            "decision":          "Accepted" if final_score >= 0.5 else "Rejected"
        })

    results = sorted(results, key=lambda x: x["final_score"], reverse=True)
    for i, r in enumerate(results):
        r["rank"] = i + 1
    return jsonify({"total": len(results), "rankings": results})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=7860)