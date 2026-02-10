import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(0);
  function decrement() {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  }
  function increment() {
    setCounter(counter + 1);
  }
  function reset() {
    setCounter(0);
  }

  return (
    <>
      <div className="main-card">
        <div className="sub-card">
          <button onClick={decrement} className="btn">
            -
          </button>
          <h1>{counter}</h1>

          <button onClick={increment} className="btn">
            +
          </button>
        </div>
        <button onClick={reset} className="rst-btn">
          reset
        </button>
      </div>
    </>
  );
}

export default App;
