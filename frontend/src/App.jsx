import Home from "./Home";
import Results from "./results";
import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function App(){
    const [query,setQuery] = useState("")
    const [screen,setScreen] = useState("home");
    const [results,setResults] = useState([])
    const [searchedQuery, setSearchedQuery] = useState("");
    const [message,setMessage] = useState("")

    function goHome() {
        setScreen("home");
    }

    async function handleSearch(text = query) {
        if (!text.trim()) {
            setMessage("Type something to search.😊")
            return;
        }

        const res = await fetch(`${API_URL}/search?q=${encodeURIComponent(text)}`);
        const data = await res.json()
        setResults(data)
        setScreen("results")
        setSearchedQuery(text)
        console.log("search results:", data);
    }
    if(screen === "results"){
        return <Results results={results} onSearch={handleSearch} query={query} setQuery={setQuery} searchedQuery={searchedQuery} onHome={goHome}/>
    }
    function closeMessage() {
        setMessage("");
    }
    return <Home onSearch={handleSearch} query={query} setQuery={setQuery} message={message} onClose={closeMessage}/>;
    
        
}
export default App