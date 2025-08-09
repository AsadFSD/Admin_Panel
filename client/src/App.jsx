import React, { useState, useEffect } from "react";
import DatabaseSelector from "./components/DatabaseSelector";
import TableListView from "./components/TableList";
import DataViewer from "./components/DataViewer";

export default function App() {
  const [databases, setDatabases] = useState([]);
  const [selectedDb, setSelectedDb] = useState("");
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState("");
  const [tableData, setTableData] = useState([]);

  
  useEffect(() => {
    fetch("/databases")
      .then((res) => res.json())
      .then((data) => setDatabases(data))
      .catch((err) => console.error(err));
  }, []);

  
  useEffect(() => {
    if (selectedDb) {
      fetch(`/tables?db=${selectedDb}`)  
        .then((res) => res.json())
        .then((data) => setTables(data))
        .catch((err) => console.error(err));
    } else {
      setTables([]);
      setSelectedTable("");
      setTableData([]);
    }
  }, [selectedDb]);

  
  useEffect(() => {
    if (selectedDb && selectedTable) {
      fetch(`/data?db=${selectedDb}&table=${selectedTable}`)  
        .then((res) => res.json())
        .then((data) => setTableData(data))
        .catch((err) => console.error(err));
    } else {
      setTableData([]);
    }
  }, [selectedDb, selectedTable]);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Postgres Admin Panel</h1>
      <DatabaseSelector
        databases={databases}
        selectedDb={selectedDb}
        onSelectDB={setSelectedDb}
      />
      {tables.length > 0 && (
        <TableListView
          tables={tables.map(t => t.table_name)}  
          selectedTable={selectedTable}
          onSelectTable={setSelectedTable}
        />
      )}
      {tableData.length > 0 && <DataViewer data={tableData} />}
    </div>
  );
}
