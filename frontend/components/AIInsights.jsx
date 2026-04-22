export default function AIInsights({ text }) {
  return (
    <div className="bg-gray-900 text-white p-4 rounded-xl">
      <h3>AI Executive Summary</h3>
      <p>{text}</p>
    </div>
  );
}