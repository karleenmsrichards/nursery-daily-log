import { useState } from "react";

export const NotesInput = () => {
  const [teacherNotes, setTeacherNotes] = useState("");
  const [reminders, setReminders] = useState("");

  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{ display: "block", marginBottom: "10px" }}>
        Teacher's Notes:
        <textarea
          value={teacherNotes}
          onChange={(e) => setTeacherNotes(e.target.value)}
          placeholder="Brief summary of the child's day"
          style={{ width: "100%", minHeight: "50px", marginTop: "5px" }}
        />
      </label>

      <label style={{ display: "block", marginBottom: "10px" }}>
        Supplies / Reminders:
        <textarea
          value={reminders}
          onChange={(e) => setReminders(e.target.value)}
          placeholder="Notes about supplies, events, or reminders"
          style={{ width: "100%", minHeight: "50px", marginTop: "5px" }}
        />
      </label>
    </div>
  );
};