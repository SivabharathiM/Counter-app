import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);

  const decrement = () => {
    setCount(prev => (prev > 0 ? prev - 1 : 0));
  };

  const reset = () => setCount(0);

  return (
    <div className="container">
      <h1>Counter Application</h1>

      <h2 className="count">{count}</h2>

      {/* Conditional message */}
      {count === 0 && (
        <p className="message">Minimum limit reached</p>
      )}

      <div className="buttons">
        <button onClick={increment}>Increment</button>

        <button onClick={decrement} disabled={count === 0}>
          Decrement
        </button>

        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;

