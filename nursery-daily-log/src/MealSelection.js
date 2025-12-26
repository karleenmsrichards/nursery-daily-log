export const MealSelection = ({ mealType, setMealType, mealItem, setMealItem, mealOptions }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <p style={{ fontWeight: "bold", marginBottom: "5px" }}>Meal:</p>
      
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        {["Breakfast", "Lunch", "Snack"].map(type => (
          <button
            key={type}
            style={{
              padding: "8px",
              backgroundColor: mealType === type ? "#4CAF50" : "#f0f0f0",
              color: mealType === type ? "white" : "black",
              border: "1px solid #ccc",
              borderRadius: "4px",
              cursor: "pointer"
            }}
            onClick={() => {
              setMealType(type);
              setMealItem("");
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {mealType && (
        <label>
          Meal Item:
          <select
            value={mealItem}
            onChange={(e) => setMealItem(e.target.value)}
            style={{ marginLeft: "10px" }}
          >
            <option value="">Select meal item</option>
            {mealOptions[mealType].map(item => (
              <option key={item.name} value={item.name}>
                {item.name} ({item.type})
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
};
