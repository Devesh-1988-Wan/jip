export default function KPIGrid({ data }) {
  return (
    <div className="grid grid-cols-5 gap-4">
      <Card title="Total" value={data.total} />
      <Card title="Done" value={data.done} />
      <Card title="Throughput" value={data.throughput} />
      <Card title="Cycle Time" value={data.median_cycle_time} />
      <Card title="Predictability %" value={data.predictability} />
    </div>
  );
}