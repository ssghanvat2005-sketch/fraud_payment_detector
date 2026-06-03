const API_BASE_URL = process.env.REACT_APP_API_URL || "http://127.0.0.1:5000";

export async function predictFraud(features) {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ features }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error || "Prediction failed");
  }

  return data;
}