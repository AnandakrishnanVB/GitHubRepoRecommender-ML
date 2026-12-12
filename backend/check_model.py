import joblib
import pandas as pd
from scipy import sparse
from sklearn.metrics.pairwise import linear_kernel

vectorizer = joblib.load("../models/tfidf.joblib")
matrix = sparse.load_npz("../models/tfidf_matrix.npz")
names = pd.read_csv("../models/repo_names.csv")["full_name"]

query3 = "todo app"
query2 = "machine learning library"
query1 = "web scraper python"
q_vec = vectorizer.transform([query2])
scores = linear_kernel(q_vec, matrix).flatten()

top = scores.argsort()[::-1][:5]
for i in top:
    print(names.iloc[i], round(scores[i], 3))