import { useState, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState("");
  const [response, setResponse] = useState("");

  const genAI = new GoogleGenerativeAI("AIzaSyAKG6oJ8OGPnk_1IubMTJfbxV1CisArV8s");

  useEffect(() => {
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onresult = async (event: any) => {
      const text = event.results[0][0].transcript;
      setSpokenText(text);

      try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
        const result = await model.generateContent(text);
        const geminiResponse = result.response.text();
        setResponse(geminiResponse);
      } catch (err) {
        console.error("❌ Gemini API Error:", err);
        setResponse("Error getting response. Please try again.");
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
    };

    if (isListening) {
      recognition.start();
    } else {
      recognition.stop();
    }

    return () => {
      recognition.stop();
    };
  }, [isListening]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-4">
      <h1 className="text-3xl font-bold mb-6 text-green-700">🎙️ Voice Assistant</h1>
      <button
        className={`px-6 py-3 rounded-lg font-semibold text-white ${
          isListening ? "bg-red-500" : "bg-green-600"
        }`}
        onClick={() => setIsListening((prev) => !prev)}
      >
        {isListening ? "Stop Listening" : "Start Listening"}
      </button>

      {spokenText && (
        <div className="mt-6 w-full max-w-xl">
          <h2 className="text-xl font-semibold mb-2 text-gray-800">You said:</h2>
          <p className="p-3 bg-gray-100 rounded-md">{spokenText}</p>
        </div>
      )}

      {response && (
        <div className="mt-6 w-full max-w-xl">
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Gemini Response:</h2>
          <p className="p-3 bg-green-50 border border-green-300 rounded-md">{response}</p>
        </div>
      )}
    </div>
  );
}
