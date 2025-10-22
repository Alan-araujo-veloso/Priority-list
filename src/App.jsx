import React from "react";
import PriorityListApp from "./PriorityListApp.jsx";

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif", background: "#222", color: "white", minHeight: "100vh" }}>
      <h1>Priority List</h1>
      <PriorityListApp />
    </div>
  );
}
