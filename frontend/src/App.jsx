import Home from "./Home";
import Results from "./results";
import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function App(){
    const [query,setQuery] = useState("")
    const [screen,setScreen] = useState("home");
    const [results,setResults] = useState([])

    async function handleSearch(text = query) {
        const res = await fetch(`${API_URL}/search?q=${encodeURIComponent(text)}`);
        const data = await res.json()
        setResults(data)
        setScreen("results")
        console.log("search results:", data);
    }
    if(screen === "results"){
        return <Results results={results} query={query}/>
    }
    return <Home onSearch={handleSearch} query={query} setQuery={setQuery} />;
    
        
}
export default App