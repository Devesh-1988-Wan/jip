const BASE_URL = "http://localhost:8000";

export const fetchDashboard = async () => {
  const res = await fetch(`${BASE_URL}/dashboard`);
  if (!res.ok) throw new Error("API error");
  return res.json();
};

export const fetchAIInsights = async (data) => {
  const res = await fetch(`${BASE_URL}/ai-insights`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};