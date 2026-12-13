import "./Results.css"
function Results({results,query,onSearch,setQuery,searchedQuery,onHome}) {
    
    // const repos = [
    //     { id: 1, name: "roach-php/core", lang: "PHP", color: "yellow", match: 67 },
    //     { id: 2, name: "Jomo/Calculator", lang: "PHP", color: "blue", match: 72 },
    //     { id: 3, name: "React/native", lang: "PHP", color: "purple", match: 80 },
    //     { id: 4, name: "john/reverse-engine", lang: "PHP", color: "orange", match: 40 },
    //     { id: 5, name: "tiger/API", lang: "PHP", color: "white", match: 20 },
    // ];

    return (
        <div className="results">
            <header className="results-header">
                <button className="results-logo-btn" onClick={onHome}>
                <h1 className="results-logo">REPO MATCH</h1>
                </button>
                <div className="results-search">
                <input type="text"
                placeholder="Describe what you want to build..." 
                value={query}
                onChange={(e) =>{setQuery(e.target.value); console.log("typed:", e.target.value);}}
                />
                <button onClick={() => onSearch()}>SEARCH</button>
                </div>
            </header>

            <h2 className="results-title">{results.length} REPOS FOUND!</h2>
            <p className="results-sub">for "{searchedQuery}"· bigger bar = better match</p>

            {results.map((repo,index) => (
            <div className="result-row" key={index + 1}>
            <div className={`result-num ${["num-yellow", "num-blue", "num-purple", "num-orange", "num-white"][index % 5]}`}>{index + 1}
                                                                            </div>

            <div className="result-info">
                <h3>{repo.name}</h3>
                <p>{repo.language} · ★ {repo.stars}</p>
            </div>

            <div className="result-match">
            <p>MATCH {Math.round(repo.score * 100)}%</p>
            <div className="result-bar">
                <div
                className="result-fill"
                style={{ width: `${Math.round(repo.score * 100)}%` }}
                ></div>
            </div>
            </div>

            <a
                className="open-btn"
                href={`https://github.com/${repo.name}`}
                target="_blank"
                rel="noopener noreferrer"
                >
                OPEN
            </a>
            </div>
            ))}
        </div>
    );
}

export default Results;