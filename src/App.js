import React, { useState } from "react";

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center",
    border: "1px solid #ccc",
    borderRadius: "10px",
    fontFamily: "Arial, sans-serif",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginTop: "6px",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  button: {
    padding: "8px 16px",
    fontSize: "14px",
    cursor: "pointer",
  },
  result: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f0f0f0",
    borderRadius: "5px",
  },
  row: {
    display: "flex",
    gap: "8px",
    justifyContent: "center",
    marginBottom: "12px",
  },
  field: {
    flex: 1,
  },
  label: {
    display: "block",
    textAlign: "left",
    fontSize: "13px",
    marginBottom: "4px",
  },
};

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
      alert("Please enter valid numeric height (cm) and weight (kg).");
      return;
    }
    if (h < 50 || h > 300) {
      alert("Please enter a realistic height in centimeters (50 - 300).");
      return;
    }
    if (w < 2 || w > 500) {
      alert("Please enter a realistic weight in kilograms (2 - 500). ");
      return;
    }

    const heightMeters = h / 100;
    const calculated = +(w / (heightMeters * heightMeters)).toFixed(2);
    setBmi(calculated);

    if (calculated < 18.5) setStatus("Underweight");
    else if (calculated < 25) setStatus("Normal weight");
    else if (calculated < 30) setStatus("Overweight");
    else setStatus("Obese");
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setStatus("");
  };

  return (
    <div style={styles.container}>
      <h1>BMI Calculator</h1>

      <div style={styles.row}>
        <div style={styles.field}>
          <label style={styles.label}>Height (cm)</label>
          <input
            type="number"
            min="50"
            max="300"
            step="any"
            placeholder="e.g. 170"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Weight (kg)</label>
          <input
            type="number"
            min="2"
            max="500"
            step="any"
            placeholder="e.g. 65"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            style={styles.input}
          />
        </div>
      </div>

      <div>
        <button style={styles.button} onClick={calculateBMI}>
          Calculate BMI
        </button>
        <button style={{ ...styles.button, marginLeft: 8 }} onClick={reset}>
          Reset
        </button>
      </div>

      {bmi !== null && (
        <div style={styles.result}>
          <p>
            Your BMI is : <strong>{bmi}</strong>
          </p>
          <p>
            Status: <strong>{status}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;

  




