import Home from "./Home";
import Results from "./results";
import { useState } from "react";

function App(){
    const [screen,setScreen] = useState("home");
    if(screen === "results"){
        return <Results/>
    }
    return(
        <Home onSearch={() => setScreen("results")}/>
    );
}
export default App