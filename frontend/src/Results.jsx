import "./Results.css"
function Results() {
    
    const repos = [
        { id: 1, name: "roach-php/core", lang: "PHP", color: "yellow", match: 67 },
        { id: 2, name: "Jomo/Calculator", lang: "PHP", color: "blue", match: 72 },
        { id: 3, name: "React/native", lang: "PHP", color: "purple", match: 80 },
        { id: 4, name: "john/reverse-engine", lang: "PHP", color: "orange", match: 40 },
        { id: 5, name: "tiger/API", lang: "PHP", color: "white", match: 20 },
    ];

    return (
        <div className="results">
            <header className="results-header">
                <h1 className="results-logo">REPO MATCH</h1>
                <div className="results-search">
                <input type="text" placeholder="Describe what you want to build..." />
                <button>SEARCH</button>
                </div>
            </header>

            <h2 className="results-title">5 REPOS FOUND!</h2>
            <p className="results-sub">for "web scraping tool" · bigger bar = better match</p>

            {repos.map((repo) => (
            <div className="result-row" key={repo.id}>
            <div className={`result-num num-${repo.color}`}>{repo.id}</div>

            <div className="result-info">
                <h3>{repo.name}</h3>
                <p>{repo.lang} · ★ [stars]</p>
            </div>

            <div className="result-match">
                <p>MATCH {repo.match}%</p>
                <div className="result-bar">
                <div className="result-fill" style={{ width: `${repo.match}%` }}></div>
                </div>
            </div>

            <button className="open-btn">OPEN</button>
            </div>
            ))}
        </div>
    );
}

export default Results;