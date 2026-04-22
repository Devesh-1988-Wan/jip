import { useState } from "react";
import DashboardPage from "./pages/DashboardPage";

function App() {
  const [projectType, setProjectType] = useState("governance");

  return (
    <div style={{ padding: "20px", background: "#0f172a", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <div style={{ marginBottom: "20px" }}>
        <h1 style={{ color: "white", marginBottom: "10px" }}>
          Jira Intelligence Platform (JIP)
        </h1>

        {/* PROJECT TYPE SELECTOR */}
        <select
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "6px",
            background: "#1e293b",
            color: "white",
            border: "1px solid #334155"
          }}
        >
          <option value="governance">Governance</option>
          <option value="compliance">Compliance</option>
        </select>
      </div>

      {/* DASHBOARD */}
      <DashboardPage projectType={projectType} />
    </div>
  );
}

export default App;