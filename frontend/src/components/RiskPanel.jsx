export default function RiskPanel({ data }) {
  if (!data) return null;

  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="font-semibold mb-3">Risk Panel</h3>
      <div>Aging Issues: {data.aging_issues}</div>
      <div>SLA Breaches: {data.sla_breaches}</div>
    </div>
  );
}