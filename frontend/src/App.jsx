import "./App.css"

function App(){
    return(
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
                <input type="text" placeholder="Describe what you want to build…" />
                <button>SEARCH</button>
            </div>
            <div className="quick-picks">
                <button className="quick-btn quick-blue">Password Manager</button>
                <button className="quick-btn quick-purple">Sudoku</button>
            </div>
        </div>
    );
}
export default App