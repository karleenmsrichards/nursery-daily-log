import { useState } from "react";
export const NappyChangesInput = () => {
  const [nappyTime, setNappyTime] = useState("");
  const [nappyType, setNappyType] = useState("Wet");
  const [nappyChanges, setNappyChanges] = useState([]);

  const addChange = () => {
    if (!nappyTime) return;
    setNappyChanges([...nappyChanges, { time: nappyTime, type: nappyType }]);
    setNappyTime("");
    setNappyType("Wet");
  };

  const removeChange = (index) => {
    const updated = nappyChanges.filter((_, i) => i !== index);
    setNappyChanges(updated);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <p style={{ fontWeight: "bold" }}>Nappy Changes:</p>
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input
          type="time"
          value={nappyTime}
          onChange={(e) => setNappyTime(e.target.value)}
        />
        <select value={nappyType} onChange={(e) => setNappyType(e.target.value)}>
          <option value="Wet">Wet</option>
          <option value="Dry">Dry</option>
          <option value="Poo runny">Poo (runny)</option>
          <option value="Poo solid">Poo (solid)</option>
        </select>
        <button type="button" onClick={addChange}>Add</button>
      </div>

      <ul>
        {nappyChanges.map((change, index) => (
          <li key={index}>
            {change.time} - {change.type}{" "}
            <button type="button" onClick={() => removeChange(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
