import { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [waterMl, setWaterMl] = useState<number | null>(null);

  const calculateWater = () => {
    const weightKg = parseFloat(weight);

    if (!weightKg || weightKg <= 0) {
      alert("Please enter a valid weight.");
      return;
    }

    const result = weightKg * 35;
    setWaterMl(result);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="logo">💧</div>

        <h1 className="title">Water Intake Calculator</h1>

        <p className="subtitle">
          Enter your weight to discover how much water you should drink daily.
        </p>

        <div className="input-group">
          <label>Weight (kg)</label>

          <input
            type="number"
            placeholder="Enter your weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <button onClick={calculateWater}>Calculate Water Intake</button>

        {waterMl && (
          <div className="result">
            <h2 className="result-title">Your Daily Water Intake</h2>

            <div className="water-value">
              {(waterMl / 1000).toFixed(2)} L
            </div>

            <div className="info">
              <p>💧 {waterMl.toFixed(0)} ml per day</p>
              <p>🥛 {Math.round(waterMl / 250)} glasses of water</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;