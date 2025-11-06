import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const max = 20;
  const min = 0;

  return (
    <div className="counter">
      <button
        className="counter-btn"
        onClick={() => setCount((c) => Math.max(min, c - 1))}
        disabled={count === min}
      >
        -
      </button>
      <span className="counter-value">{count}</span>
      <button
        className="counter-btn"
        onClick={() => setCount((c) => Math.min(max, c + 1))}
        disabled={count === max}
      >
        +
      </button>
      {count > 15 && <span style={{ color: "#dc2626", marginLeft: 8 }}>Snack Overload!</span>}
    </div>
  );
}

export default Counter;
