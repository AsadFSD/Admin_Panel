import React from "react";

export default function TableList({ tables, selectedTable, onSelectTable }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Tables</h2>
      <select
        value={selectedTable}
        onChange={(e) => onSelectTable(e.target.value)}
      >
        <option value="">-- Choose Table --</option>
        {tables.map((table, idx) => (
          <option key={idx} value={table}>
            {table}
          </option>
        ))}
      </select>
    </div>
  );
}
