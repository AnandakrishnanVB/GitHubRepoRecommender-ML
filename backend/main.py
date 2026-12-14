from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import joblib
from scipy import sparse
from pathlib import Path
from sklearn.metrics.pairwise import linear_kernel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://anandakrishnanvb.github.io",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


MODELS = Path(__file__).resolve().parent.parent / "models"
vectorizer = joblib.load(MODELS / "tfidf.joblib")
matrix = sparse.load_npz(MODELS / "tfidf_matrix.npz")
names = pd.read_csv(MODELS / "repo_names.csv")

@app.get("/")
def root():
    return {"status" : "ok","repos":len(names)}

@app.get("/search")
def search(q: str,k: int=10): #k is the no of repos
    k = min(k,50)
    if len(q) > 200:
        raise HTTPException(status_code=400, detail="Query too long")
    q_vec = vectorizer.transform([q])
    scores = linear_kernel(q_vec,matrix).flatten()
    top = scores.argsort()[::-1][:k]
    return [ #list comprehension
        {
        "name": names.iloc[i]["full_name"],
        "language": names.iloc[i]["language"],
        "stars": int(names.iloc[i]["stargazers_count"]),
        "score": round(float(scores[i]), 3),
        }
        for i in top
    ]
