import { useState } from "react";

export const NapInput = () => {
  const [napToday, setNapToday] = useState(""); 
  const [napStart, setNapStart] = useState("");
  const [napEnd, setNapEnd] = useState("");

  return (
    <div style={{ marginBottom: "20px" }}>
      <p style={{ fontWeight: "bold" }}>Nap:</p>
      
      <div style={{ marginBottom: "10px" }}>
        <label>
          <input
            type="radio"
            name="napToday"
            value="Yes"
            checked={napToday === "Yes"}
            onChange={(e) => setNapToday(e.target.value)}
          />
          Yes
        </label>
        <label style={{ marginLeft: "10px" }}>
          <input
            type="radio"
            name="napToday"
            value="No"
            checked={napToday === "No"}
            onChange={(e) => setNapToday(e.target.value)}
          />
          No
        </label>
      </div>

      {napToday === "Yes" && (
        <div>
          <label>
            Nap Start:
            <input
              type="time"
              value={napStart}
              onChange={(e) => setNapStart(e.target.value)}
              style={{ marginLeft: "10px" }}
            />
          </label>
          <br /><br />
          <label>
            Nap End:
            <input
              type="time"
              value={napEnd}
              onChange={(e) => setNapEnd(e.target.value)}
              style={{ marginLeft: "10px" }}
            />
          </label>
        </div>
      )}
    </div>
  );
};
