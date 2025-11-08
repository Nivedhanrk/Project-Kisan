// components/Schemes.tsx
import Image from "next/image";

const schemes = [
  {
    title: "PM Kisan",
    image: "/pmkisan.jpg",
  },
  {
    title: "Crop Insurance",
    image: "/crop-insurance.jpeg",
  },
  {
    title: "Soil Health Card",
    image: "/soil-health.jpeg",
  },
];

export default function Schemes() {
  return (
    <section className="py-6 px-4">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        📄 Government Schemes
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {schemes.map((scheme, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105"
          >
            <div className="relative w-full h-[200px]">
              <Image
                src={scheme.image}
                alt={scheme.title}
                layout="fill"
                objectFit="cover"
                className="rounded-t-lg"
              />
            </div>
            <div className="p-3 text-center font-medium text-gray-800">
              {scheme.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
