import { useState } from "react";

export default function SubsidyPage() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=AIzaSyAKG6oJ8OGPnk_1IubMTJfbxV1CisArV8s", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: query }] }],
        }),
      });

      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "❌ No response from Gemini.";
      setResponse(text);
    } catch (err) {
      console.error("Gemini Error:", err);
      setResponse("❌ Failed to get response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white p-6 rounded shadow space-y-4">
        <h1 className="text-2xl font-bold text-center text-green-700">🎯 Subsidy & Scheme Assistant</h1>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="E.g., Drip irrigation subsidy in Tamil Nadu"
          className="w-full border border-gray-300 p-2 rounded"
        />

        <button
          onClick={handleAsk}
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {loading ? "Asking Gemini..." : "Ask Gemini"}
        </button>

        {response && (
          <div className="mt-4 border p-3 bg-gray-50 rounded whitespace-pre-wrap text-sm">
            {response}
          </div>
        )}
      </div>
    </div>
  );
}



