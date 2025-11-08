import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Farmer Dashboard</h1>
      <ul className="space-y-4 mt-4">
        <li><Link href="/disease">🌿 Crop Diagnosis</Link></li>
        <li>📈 Market Prices</li>
        <li>🎯 Scheme Navigator</li>
        <li>🎙️ Voice Assistant</li>
      </ul>
    </div>
  );
}
