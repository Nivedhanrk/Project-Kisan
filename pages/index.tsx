import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#131612] font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <Image src="/logo.png" alt="Logo" width={32} height={32} />
          <h1 className="text-xl font-bold">🌾 Project Kisan: Farmer Assistant</h1>
        </div>
        <div>
          <Image
            src="/user.png"
            alt="User"
            width={40}
            height={40}
            className="rounded-full"
          />
        </div>
      </header>

      {/* Banner */}
<section
  className="w-full h-60 bg-cover bg-center flex items-center justify-center text-center text-2xl font-bold text-white"
  style={{ backgroundImage: "url('/banner.jpeg')" }} // Replace with your actual image filename
>
  <div className="bg-black bg-opacity-50 w-full h-full flex items-center justify-center">
    <p className="px-4">Empowering Farmers with Technology</p>
  </div>
</section>


      {/* Feature Cards */}
      <section className="px-4 py-8 flex flex-wrap justify-center gap-4">
        <Link href="/disease">
          <div className="w-44 h-36 bg-green-100 hover:bg-green-200 rounded-xl shadow flex flex-col items-center justify-center p-4 transition cursor-pointer">
            <Image src="/diagnosis.png" alt="Crop" width={40} height={40} />
            <span className="mt-2 font-semibold text-center">Crop Diagnosis</span>
          </div>
        </Link>
        <Link href="/market">
          <div className="w-44 h-36 bg-green-100 hover:bg-green-200 rounded-xl shadow flex flex-col items-center justify-center p-4 transition cursor-pointer">
            <Image src="/market.png" alt="Market" width={40} height={40} />
            <span className="mt-2 font-semibold text-center">Market Prices</span>
          </div>
        </Link>
        <Link href="/subsidy">
          <div className="w-44 h-36 bg-green-100 hover:bg-green-200 rounded-xl shadow flex flex-col items-center justify-center p-4 transition cursor-pointer">
            <Image src="/scheme.png" alt="Subsidy" width={40} height={40} />
            <span className="mt-2 font-semibold text-center">Scheme Navigator</span>
          </div>
        </Link>
        <Link href="/voice">
          <div className="w-44 h-36 bg-green-100 hover:bg-green-200 rounded-xl shadow flex flex-col items-center justify-center p-4 transition cursor-pointer">
            <Image src="/voice.png" alt="Voice" width={40} height={40} />
            <span className="mt-2 font-semibold text-center">Voice Assistant</span>
          </div>
        </Link>
      </section>

      {/* Government Schemes Section */}
      <section className="px-4 pt-4">
        <h2 className="text-xl font-bold mb-4">📰 Government Schemes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: "PM Kisan", src: "/pmkisan.jpg" },
            { title: "Soil Health Card", src: "/soil-health.jpeg" },
            { title: "Crop Insurance", src: "/crop-insurance.jpeg" },
          ].map((scheme, idx) => (
            <motion.div
              key={idx}
              className="rounded-xl overflow-hidden shadow hover:shadow-lg transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src={scheme.src}
                alt={scheme.title}
                width={400}
                height={240}
                className="object-cover w-full h-40"
              />
              <p className="p-3 text-center font-medium">{scheme.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 py-4 text-center text-gray-500 text-sm border-t">
        © 2025 Project Kisan
      </footer>
    </div>
  );
}
