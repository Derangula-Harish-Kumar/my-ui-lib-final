import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { InputField } from "./components/InputField";
import { DataTable, Column } from "./components/DataTable";

const App = () => {
  const columns: Column<{ id: number; name: string; age: number }>[] = [
    { key: "name", title: "Name", dataIndex: "name" },
    { key: "age", title: "Age", dataIndex: "age" },
  ];

  const data = [
    { id: 1, name: "Alice", age: 24 },
    { id: 2, name: "Bob", age: 30 },
  ];

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">UI Components Demo</h1>
      <InputField label="Name" placeholder="Enter your name" />
      <DataTable data={data} columns={columns} selectable />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
