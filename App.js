import { useState } from "react";

function App() {
  const [symptoms, setSymptoms] = useState({
    trauma_exposure: 0,
    nightmares: 0,
    avoidance: 0,
    hypervigilance: 0,
    panic_attacks: 0,
    excessive_worry: 0,
    depressed_mood: 0,
    anhedonia: 0
  });
  const [result, setResult] = useState(null);

  const update = (key, value) => {
    setSymptoms({ ...symptoms, [key]: parseFloat(value) });
  };

  const diagnose = async () => {
    const res = await fetch("https://clinimind-ai.onrender.com/diagnose", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms })
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div style={{ padding: 30, fontFamily: "Arial, sans-serif" }}>
      <h1>CliniMind AI</h1>
      <p>Adjust the sliders for each symptom (0 = none, 1 = severe)</p>

      <h3>Trauma / PTSD</h3>
      {["trauma_exposure","nightmares","avoidance","hypervigilance"].map(key => (
        <div key={key}>
          <label>{key.replace("_"," ").toUpperCase()}: {symptoms[key]}</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={symptoms[key]}
            onChange={e => update(key, e.target.value)}
          />
        </div>
      ))}

      <h3>Anxiety</h3>
      <div>
        <label>Panic Attacks: {symptoms.panic_attacks}</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={symptoms.panic_attacks}
          onChange={e => update("panic_attacks", e.target.value)}
        />
      </div>
      <div>
        <label>Excessive Worry: {symptoms.excessive_worry}</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={symptoms.excessive_worry}
          onChange={e => update("excessive_worry", e.target.value)}
        />
      </div>

      <h3>Depression</h3>
      {["depressed_mood","anhedonia"].map(key => (
        <div key={key}>
          <label>{key.replace("_"," ").toUpperCase()}: {symptoms[key]}</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={symptoms[key]}
            onChange={e => update(key, e.target.value)}
          />
        </div>
      ))}

      <br/>
      <button onClick={diagnose} style={{ padding: "10px 20px", fontSize: 16 }}>Run CliniMind Analysis</button>

      {result && (
        <div style={{ marginTop: 30 }}>
          <h2>Primary Diagnosis</h2>
          <p>{result.primary_diagnosis.diagnosis} ({result.primary_diagnosis.confidence})</p>

          <h3>Differential</h3>
          <ul>
            {result.differential.map(d => (
              <li key={d.diagnosis}>{d.diagnosis}: {d.confidence}</li>
            ))}
          </ul>

          <h3>Clinical Reasoning</h3>
          <p>{result.clinical_reasoning}</p>
        </div>
      )}
    </div>
  );
}

export default App;
