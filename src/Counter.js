import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Counter() {

  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  const handleInputChange = (event) => {
    const value = Number(event.target.value);
    setCount(isNaN(value) ? 0 : value);
  };

  return (
    <div className="container text-center mt-5 p-4 border rounded shadow-sm" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4">Counter App</h2>
      <h3 className="mb-3">Current Count: {count}</h3>

      <div className="d-flex justify-content-center gap-2 mb-3">
        <button className="btn btn-success" onClick={increment}>+</button>
        <button className="btn btn-danger" onClick={decrement}>−</button>
        <button className="btn btn-secondary" onClick={reset}>Reset</button>
      </div>

      <input
        type="number"
        className="form-control"
        placeholder="Set custom count"
        onChange={handleInputChange}
      />
    </div>
  );
}
