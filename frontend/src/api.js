export async function sendMessage(message, history, mode) {
  console.log(" Sending request to backend...");
  console.log("  Endpoint: http://localhost:8000/chat");
  console.log("  Payload:", { message, history, mode });

  try {
    const res = await fetch("http://localhost:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history, mode }),
    });

    console.log("Response status:", res.status, res.statusText);

    const data = await res.json();
    console.log("Response data:", data);

    if (!res.ok) {
      console.error("API Error:", data);
      throw new Error(data.detail || data.message || "API Error");
    }

    return data;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}