// frontend/components/Charts.jsx

import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function Charts({ data }) {
  if (!data) return null;

  return (
    <BarChart width={500} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" />
    </BarChart>
  );
}