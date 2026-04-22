import { useState } from "react";
import { fetchAIInsights } from "../api/dashboardApi";

export default function AIInsights({ data }) {
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(false);

  const generateInsights = async () => {
    setLoading(true);
    const res = await fetchAIInsights(data);
    setInsights(res.insights);
    setLoading(false);
  };

  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="font-semibold mb-3">AI Insights</h3>

      <button
        onClick={generateInsights}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Generate Insights
      </button>

      {loading && <div className="mt-2">Analyzing...</div>}
      {insights && <div className="mt-3">{insights}</div>}
    </div>
  );
}