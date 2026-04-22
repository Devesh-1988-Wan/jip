export default function RiskPanel({ rag }) {
  const color = rag === "RED" ? "bg-red-500" :
                rag === "AMBER" ? "bg-yellow-400" :
                "bg-green-500";

  return (
    <div className={`p-4 text-white ${color}`}>
      <h2>Project Health: {rag}</h2>
    </div>
  );
}