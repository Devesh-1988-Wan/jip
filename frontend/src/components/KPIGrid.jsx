export default function KPIGrid({ data }) {
  if (!data) return null;

  const kpis = [
    { label: "Total Issues", value: data.total_issues },
    { label: "Avg Cycle Time", value: data.avg_cycle_time },
    { label: "Throughput", value: data.throughput },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {kpis.map((kpi, i) => (
        <div key={i} className="bg-white shadow rounded-xl p-4">
          <div className="text-gray-500">{kpi.label}</div>
          <div className="text-xl font-bold">{kpi.value}</div>
        </div>
      ))}
    </div>
  );
}