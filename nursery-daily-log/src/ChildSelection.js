export const ChildSelection = ({ category, setCategory, childName, setChildName, childrenData }) => {
  const filteredChildren = category ? childrenData[category] : [];

  return (
    <div style={{ marginBottom: "20px" }}>
      <label>
        Category:
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setChildName("");
          }}
          style={{ marginLeft: "10px" }}
        >
          <option value="">Select category</option>
          {Object.keys(childrenData).map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </label>

      <br /><br />

      {category && (
        <label>
          Child Name:
          <input
            type="text"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            placeholder="Start typing a name..."
            list="childNames"
            style={{ marginLeft: "10px" }}
          />
          <datalist id="childNames">
            {filteredChildren.map(child => (
              <option key={child} value={child} />
            ))}
          </datalist>
        </label>
      )}
    </div>
  );
};
