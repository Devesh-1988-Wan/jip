import { useEffect, useState } from "react";
import KPIGrid from "../components/KPIGrid";
import RiskPanel from "../components/RiskPanel";
import AIInsights from "../components/AIInsights";
import { fetchDashboard } from "../api/dashboardApi";

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await fetchDashboard();
      setData(res);
    } catch (err) {
      setError("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-4">Loading dashboard...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="p-6 space-y-6">
      <KPIGrid data={data} />
      <RiskPanel data={data} />
      <AIInsights data={data} />
    </div>
  );
}