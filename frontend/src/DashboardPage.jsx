// frontend/pages/DashboardPage.jsx

import { useState } from "react";
import Filters from "../components/Filters";
import KPIGrid from "../components/KPIGrid";
import RiskPanel from "../components/RiskPanel";
import AIInsights from "../components/AIInsights";
import { fetchDashboard } from "../api/dashboardApi";

export default function DashboardPage() {
  const [data, setData] = useState(null);

  const handleChange = async (type, value) => {
    const res = await fetchDashboard({
      project_type: value,
      start: "2026-01-01",
      end: "2026-04-01"
    });

    setData(res);
  };

  return (
    <div className="p-4 space-y-4">
      <Filters onChange={handleChange} />

      {data && (
        <>
          <RiskPanel rag={data.rag} />
          <KPIGrid data={data.metrics} />
          <AIInsights text={data.insight} />
        </>
      )}
    </div>
  );
}