import { useState } from "react";

export default function DiseaseDetectionPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile) return alert("Please select an image");

    setLoading(true);
    setResult("");

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = (reader.result as string).split(",")[1];

      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.NEXT_PUBLIC_GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text:
                        "You are an expert in crop disease detection. Analyze this image and return the disease name, explanation, and simple treatment advice.",
                    },
                    {
                      inlineData: {
                        mimeType: selectedFile.type,
                        data: base64,
                      },
                    },
                  ],
                },
              ],
            }),
          }
        );

        const data = await res.json();
        console.log("🌿 Gemini API response:", JSON.stringify(data, null, 2));

        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
        setResult(reply || "⚠️ No useful response from Gemini.");
      } catch (err) {
        console.error("❌ Error calling Gemini:", err);
        setResult("❌ Error connecting to Gemini API.");
      }

      setLoading(false);
    };

    reader.readAsDataURL(selectedFile);
  };

  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold mb-4">🌿 Crop Disease Diagnosis</h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="mb-4"
      />

      <button
        onClick={handleSubmit}
        className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
        disabled={loading || !selectedFile}
      >
        {loading ? "Analyzing..." : "Analyze Image"}
      </button>

      {result && (
        <div className="mt-6 bg-white p-4 rounded shadow w-full max-w-lg text-gray-800 whitespace-pre-line">
          {result}
        </div>
      )}
    </div>
  );
}
