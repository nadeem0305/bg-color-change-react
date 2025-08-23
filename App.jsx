import { useState } from "react";

const App = () => {
    const [color, setColor] = useState("");

    return (
        <main style={{ 
            backgroundColor: color
         }}>
            <input
                placeholder="Enter a color (e.g. red, blue, #ff0000)"
                value={color}
                onChange={(e) => setColor(e.target.value)}
            />
        </main>
    );
};

export default App;
