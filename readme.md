# Repo Match

A GitHub repository recommender. Type what you want to build, and Repo Match finds existing repos that match, ranked by a TF-IDF text model.

**Live demo:** https://anandakrishnanvb.github.io/GitHubRepoRecommender-ML/

> The demo runs on a laptop, so it's available only while the backend and tunnel are running.You can still see the frontend.

## Screenshots

![Home](docs/home.png)

![Results](docs/results.png)

## How it works

1. A sample of 80,000 GitHub repositories is described by its name, description, topics, and language.
2. Each repo's text is turned into numbers with TF-IDF (term frequency–inverse document frequency), which weights words by how distinctive they are.
3. A search query goes through the same vectorizer, and cosine similarity scores it against every repo.
4. The top results are returned, ranked by score.

The model is trained with bigrams (two-word phrases), English stop words removed, and rare words dropped.

## Project structure

```
backend/     FastAPI server: loads the model and serves /search
frontend/    React (Vite) site: Home and Results screens
models/      Saved vectorizer, matrix, and repo names
data/        Source datasets
notebooks/   Data cleaning and model experiments
```

## Running it locally

**Backend**

```bash
cd backend
python -m venv .venv
source .venv/Scripts/activate   # Windows Git Bash
pip install -r requirements.txt
uvicorn main:app --port 8000
```

Check it at `http://localhost:8000/` and `http://localhost:8000/search?q=python`.

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The frontend reads the backend address from `VITE_API_URL` and defaults to `http://localhost:8000`.

## Deploying the frontend

```bash
cd frontend
VITE_API_URL=https://your-backend-address npm run build
npm run deploy
```

`npm run deploy` publishes `dist/` to the `gh-pages` branch. The site is served from `/GitHubRepoRecommender-ML/`, which is set by `base` in `vite.config.js`.

## Backend configuration

- **CORS:** `allow_origins` in `backend/main.py` lists the sites allowed to call the API. Add your frontend origin there, in lowercase.
- **Limits:** queries longer than 200 characters are rejected, and `k` controls how many results return.

## Evaluation

Search quality was checked with hand-judged queries. For each query, the top 5 results were judged relevant or not:

| Query | Relevant (top 5) |
|---|---|
| todo app | 5 / 5 |
| machine learning library | 5 / 5 |
| web scraper python | 4 / 5 |

Results are a small test, not a formal benchmark. Known limits: matching is by exact word, so "JS" and "JavaScript" differ, and very short queries can rank short repo descriptions too high.This is a project where I'm exploring machine learning for the first time.

## Known limitations

- Searches only cover the 80K sample, not all of GitHub.
- Word matching doesn't understand meaning, so synonyms don't match.
- The live demo depends on the host machine being online.

## Design

The interface uses a neubrutalist style with a retro pixel touch. Bold colors sit on an off-white base, with thick black outlines and hard offset shadows, so each part of the page reads as a separate object. Headings use the Press Start 2P pixel font, and body text uses DM Mono for readability.

The palette is limited on purpose: one neutral base, one dark outline color, and a few accents for buttons, number badges, and match bars. Text contrast meets WCAG AA (4.5:1) on the off-white background.

Interactive elements respond to the mouse. Buttons lift on hover and press down on click, which keeps the chunky style feeling physical.

The visual style draws on [neubrutalism.com](https://neubrutalism.com/), a collection of neubrutalist design examples.

## Tech stack

Python, FastAPI, scikit-learn, pandas, SciPy · React, Vite · Cloudflare Tunnel · GitHub Pages