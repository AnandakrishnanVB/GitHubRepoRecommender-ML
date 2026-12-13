import "./Home.css";

function Home({onSearch,query,setQuery,message,onClose}) { 
    console.log(query);
    return (
        <div className="home">
            <h1>
            REPO  
                <br /> 
            MATCH
            </h1>
            <p className="tagline">
                Got a project in mind? Let's see what we've got.
            </p>
            <div className="search-box">
                <input 
                type="text" 
                placeholder="Describe what you want to build…"
                value={query}
                onChange={(e) => {setQuery(e.target.value); console.log("typed:", e.target.value);}}
                />
                <button onClick={() => onSearch()}>SEARCH</button>
            </div>
            

            {message && (
            <div className="popup-overlay">
                <div className="popup">
                <div className="popup-titlebar">
                    <span>alert.exe</span>
                </div>
                <div className="popup-body">
                    <p>{message}</p>
                    <button className="popup-ok" onClick={onClose}>OK</button>
                </div>
                </div>
            </div>
            )}


            <div className="quick-picks">
            <button
            className="quick-btn quick-blue"
            onClick={() => {
                setQuery("Password manager");
                onSearch("Password manager");
                }}
            >
            Password Manager
            </button>
            <button 
            className="quick-btn quick-purple" 
            onClick={() => {
            onSearch("machine learning library");
            setQuery("machine learning library")
                }}
            >machine learning</button>
            </div>
            <div className="match-card">
            <div className="match-titlebar">
                <span>top_match.exe</span>
                <div className="match-controls">
                <span></span>
                <span></span>
                </div>
            </div>
            <div className="match-body">
                <h2>torvalds/linux</h2>
                <p className="match-meta">C · ★ [stars]</p>
                <div className="match-bar">
                    <div className="match-fill">
                    </div>
                </div>
                <p className="match-label">MATCH 67%</p>
            </div>
            </div>
            <a
                className="profile-btn"
                href="https://github.com/AnandakrishnanVB"
                target="_blank"
                rel="noopener noreferrer"
                >
                <img src="../public/github.svg" alt="GitHub" width="20" height="20" />
            </a>
        </div>
    );
}

export default Home;