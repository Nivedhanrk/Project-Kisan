// pages/market.tsx
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const mockPrices = [
  { date: "Jul 5", price: 48 },
  { date: "Jul 6", price: 52 },
  { date: "Jul 7", price: 50 },
  { date: "Jul 8", price: 54 },
  { date: "Jul 9", price: 53 },
  { date: "Jul 10", price: 51 },
];

export default function MarketPrices() {
  const [latestPrice, setLatestPrice] = useState<number | null>(null);

  useEffect(() => {
    const todayPrice = mockPrices[mockPrices.length - 1].price;
    setLatestPrice(todayPrice);
  }, []);

  return (
    <div className="min-h-screen bg-green-50 p-4 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-2">📈 Market Prices</h1>
      <p className="text-lg mb-4">
        Today’s Tomato Price in <strong>Chennai</strong>: ₹
        <span className="font-semibold">{latestPrice}/kg</span>
      </p>

      <div className="w-full max-w-lg bg-white shadow-md rounded p-4 mb-6">
        <h2 className="text-md font-semibold mb-2">Last 6 Days Price Trend</h2>
        <ul className="space-y-1">
          {mockPrices.map((data) => (
            <li
              key={data.date}
              className="flex justify-between border-b py-1 text-gray-700"
            >
              <span>{data.date}</span>
              <span>₹{data.price}/kg</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="w-full max-w-3xl h-[300px] bg-white rounded shadow-md p-4">
        <h2 className="text-md font-semibold mb-4">Price Chart</h2>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mockPrices}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[40, 60]} />
            <Tooltip />
            <Bar dataKey="price" fill="#34d399" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
