import React from "react";

export default function DatabaseSelector({ databases, selectedDb, onSelectDB }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Select Database</h2>
      <select
        value={selectedDb}
        onChange={(e) => onSelectDB(e.target.value)}
      >
        <option value="">-- Choose Database --</option>
            {databases.map(db => (
            <option key={db.datname} value={db.datname}>
                {db.datname}
            </option>
            ))}
      </select>
    </div>
  );
}
