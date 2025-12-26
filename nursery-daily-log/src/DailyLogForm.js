import { useState } from "react";
import { childrenData } from "./ChildrenData";
import { NapInput } from "./NapInput";
import { NappyChangesInput } from "./NappyChangesInput";
import { NotesInput } from "./NotesInput";
import { ChildSelection } from "./ChildSelection";
import { MealSelection } from "./MealSelection";
import { mealOptions } from "./MealData";

const DailyLogForm = () => {
const [category, setCategory] = useState("");
const [childName, setChildName] = useState("");
const [mealType, setMealType] = useState("");
const [mealItem, setMealItem] = useState(""); 
const [napStart, setNapStart] = useState("");
const [napEnd, setNapEnd] = useState("");
const [nappyChanges, setNappyChanges] = useState(0);
const [notes, setNotes] = useState("");
const [saved, setSaved] = useState(false);

    
    

  const handleSave = () => {
    const entry = {
      category,
      childName,
      mealType,
      napStart,
      napEnd,
      nappyChanges,
      notes,
      date: new Date().toLocaleDateString()
    };

    const existing = JSON.parse(localStorage.getItem("dailyLogs")) || [];
    localStorage.setItem("dailyLogs", JSON.stringify([...existing, entry]));

    setSaved(true);

    setCategory("");
    setChildName("");
    setMealType("");
    setNapStart("");
    setNapEnd("");
    setNappyChanges(0);
    setNotes("");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "sans-serif" }}>
      <h2>Nursery Daily Log</h2>

<ChildSelection
              category={category}
              setCategory={setCategory}
              childName={childName}
              setChildName={setChildName}
              childrenData={childrenData}
/>

      <br /><br />
      <br /><br />

<MealSelection
  mealType={mealType}
  setMealType={setMealType}
  mealItem={mealItem}
  setMealItem={setMealItem}
  mealOptions={mealOptions}
/>

      <br /><br />

  
       <NapInput />
   
      <br /><br />

     <NappyChangesInput />
      <br /><br />

    <NotesInput />
      <br /><br />

      <button onClick={handleSave}>Save Entry</button>
      {saved && <p style={{ color: "green" }}>Saved successfully!</p>}
    </div>
  );
};

export default DailyLogForm;
