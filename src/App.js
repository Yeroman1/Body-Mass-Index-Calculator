import React, { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const getCategory = (bmiValue) => {
    if (bmiValue < 18.5) {
      return {
        label: "Underweight",
        tone: "underweight",
        message: "Your health state is underweight. A balanced nutrition plan may help.",
      };
    }
    if (bmiValue < 25) {
      return {
        label: "Normal",
        tone: "normal",
        message: "Your health state is normal. Keep maintaining your healthy routine.",
      };
    }
    if (bmiValue < 30) {
      return {
        label: "Overweight",
        tone: "overweight",
        message: "Your health state is overweight. Regular activity and diet control can help.",
      };
    }
    return {
      label: "Obese",
      tone: "obese",
      message: "Your health state is obese. Consider consulting a healthcare professional.",
    };
  };

  const handleCalculate = (event) => {
    event.preventDefault();
    setError("");

    const parsedWeight = parseFloat(weight);
    const parsedHeight = parseFloat(height);

    if (!parsedWeight || !parsedHeight || parsedWeight <= 0 || parsedHeight <= 0) {
      setResult(null);
      setError("Please enter valid values greater than 0.");
      return;
    }

    const weightInKg = weightUnit === "kg" ? parsedWeight : parsedWeight * 0.45359237;
    const heightInCm = heightUnit === "cm" ? parsedHeight : parsedHeight * 2.54;
    const heightInMeters = heightInCm / 100;
    const bmi = weightInKg / (heightInMeters * heightInMeters);
    const bmiValue = bmi.toFixed(1);
    const category = getCategory(Number(bmiValue));

    setResult({ bmiValue, category });
  };

  const handleClear = () => {
    setWeight("");
    setHeight("");
    setWeightUnit("kg");
    setHeightUnit("cm");
    setResult(null);
    setError("");
  };

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">Health Tool</p>
        <h1>BMI Calculator</h1>
        <p className="subtext">Enter your height and weight to calculate Body Mass Index.</p>

        <form className="form" onSubmit={handleCalculate}>
          <label htmlFor="weight">Weight</label>
          <div className="input-row">
            <input
              id="weight"
              type="number"
              min="1"
              step="0.1"
              placeholder={weightUnit === "kg" ? "e.g. 72.5" : "e.g. 160"}
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
            <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value)}>
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>

          <label htmlFor="height">Height</label>
          <div className="input-row">
            <input
              id="height"
              type="number"
              min="1"
              step="0.1"
              placeholder={heightUnit === "cm" ? "e.g. 175" : "e.g. 69"}
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
            <select value={heightUnit} onChange={(e) => setHeightUnit(e.target.value)}>
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>

          <div className="actions">
            <button type="submit" className="primary">
              Calculate BMI
            </button>
            <button type="button" className="secondary" onClick={handleClear}>
              Clear
            </button>
          </div>
        </form>

        {error && <p className="error">{error}</p>}

        {result && (
          <article className="result">
            <p className="result-label">Your BMI</p>
            <p className="result-value">{result.bmiValue}</p>
            <span className={`category ${result.category.tone}`}>{result.category.label}</span>
            <p className="health-state">{result.category.message}</p>
          </article>
        )}
      </section>
    </main>
  );
}

export default App;
