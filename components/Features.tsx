import Link from "next/link";
import Image from "next/image";

const features = [
  {
    name: "Crop Diagnosis",
    link: "/diagnosis",
    icon: "/icons/doctor.png",
  },
  {
    name: "Market Prices",
    link: "/market",
    icon: "/icons/market.png",
  },
  {
    name: "Scheme Navigator",
    link: "/subsidy",
    icon: "/icons/scheme.png",
  },
  {
    name: "Voice Assistant",
    link: "/voice",
    icon: "/icons/voice.png",
  },
];

const Features = () => {
  return (
    <section className="py-6 px-4 flex justify-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 max-w-2xl w-full">
        {features.map((feature) => (
          <Link href={feature.link} key={feature.name}>
            <div className="flex items-center justify-center gap-3 px-6 py-4 bg-green-300 hover:bg-green-400 transition-all rounded-xl shadow-md cursor-pointer">
              <Image
                src={feature.icon}
                alt={feature.name}
                width={30}
                height={30}
              />
              <span className="font-bold text-md">{feature.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Features;
