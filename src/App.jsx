import { useState } from "react";

function App() { 
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Counter App</h1>
      <h2>Count: {count}</h2>

      <button 
        onClick={() => setCount(count + 1)} 
        style={{ margin: "5px", padding: "10px" }}
      >
        Increment
      </button>

      <button 
        onClick={() => setCount(count - 1)} 
        style={{ margin: "5px", padding: "10px" }}
        disabled={count === 0} // disable when count is 0
      >
        Decrement
      </button>

      <button 
        onClick={() => setCount(0)} 
        style={{ margin: "5px", padding: "10px" }}
      >
        Reset
      </button>
    </div>
  );
}

export default App;
