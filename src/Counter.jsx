import React, { useState } from 'react';
import './Counter.css';   // CSS फ़ाइल इम्पोर्ट करें

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount(count + step);
  const decrement = () => setCount(count - step);
  const reset = () => setCount(0);

  const handleStepChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    setStep(value);
  };

  return (
    <div className="counter-container">
      <h1>Counter : {count}</h1>
      
      <div className="step-container">
        <label>Step value: </label>
        <input 
          type="number" 
          value={step} 
          onChange={handleStepChange} 
          min="1"
          className="step-input"
        />
      </div>

      <div className="button-group">
        <button onClick={increment} className="btn">+ Increment</button>
        <button onClick={decrement} className="btn">- Decrement</button>
        <button onClick={reset} className="btn">⟲ Reset</button>
      </div>
    </div>
  );
}

export default Counter;