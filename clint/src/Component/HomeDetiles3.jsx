import React, { useEffect } from 'react';
import {
  FaRegLightbulb,
  FaCode,
  FaPuzzlePiece,
  FaLock,
  FaMobileAlt,
} from 'react-icons/fa';
import { GoGraph } from 'react-icons/go';
import { MdSupportAgent } from 'react-icons/md';
import { Settings } from 'lucide-react';
import { HiReply } from 'react-icons/hi';
import { GiBreakingChain } from 'react-icons/gi';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from './Footer';


// Icon wrapper for consistent styling
const IconWrapper = ({ children, bg = "from-orange-400 to-yellow-400", label }) => (
  <div
    role="img"
    aria-label={label}
    className={`${bg} bg-gradient-to-br p-4 rounded-full inline-flex items-center justify-center mb-4 shadow-lg`}
  >
    {children}
  </div>
);

const features = [
  {
    icon: <FaRegLightbulb className="text-yellow-500 text-3xl" />,
    title: "Cutting Edge Technology",
    desc: "Datayaan provides the newest, most advanced version of a product or service. Our deep industry expertise can help you embrace the future of work and reshape your enterprise for what lies ahead.",
    bg: "from-yellow-50 to-orange-50",
    gradient: "from-yellow-400 to-orange-400",
    label: "Lightbulb icon",
  },
  {
    icon: <FaCode className="text-blue-600 text-3xl" />,
    title: "Right Value Propositions",
    desc: "Datayaan provides accurate and needed solutions for the client to increase their sales & revenue by retaining their customers in every possible way.",
    bg: "from-blue-50 to-indigo-50",
    gradient: "from-blue-500 to-indigo-500",
    label: "Code icon",
  },
  {
    icon: <GoGraph className="text-green-600 text-3xl" />,
    title: "Digital Engineering",
    desc: "We offer a Digital Foundry for rapid prototyping and MVP development, helping clients capitalize on the digital landscape.",
    bg: "from-green-50 to-emerald-50",
    gradient: "from-green-500 to-emerald-500",
    label: "Graph icon",
  },
  {
    icon: <FaPuzzlePiece className="text-cyan-600 text-3xl" />,
    title: "Product Engineering",
    desc: "Cloud and mobile-friendly agile model with test automation to accelerate time-to-market and build competitive advantage.",
    bg: "from-cyan-50 to-blue-50",
    gradient: "from-cyan-500 to-blue-500",
    label: "Puzzle icon",
  },
  {
    icon: <Settings className="text-red-500 text-3xl" />,
    title: "Cognitive Solutions",
    desc: "We focus on the next generation of cognitive technology solutions to transform how we interact with computers and enterprise systems.",
    bg: "from-red-50 to-pink-50",
    gradient: "from-red-500 to-pink-500",
    label: "Settings icon",
  },
  {
    icon: <HiReply className="text-purple-600 text-3xl" />,
    title: "Blockchain Solutions",
    desc: "Empowering financial firms with blockchain using trusted nodes, distributed ledgers, and governance mechanisms.",
    bg: "from-purple-50 to-violet-50",
    gradient: "from-purple-500 to-violet-500",
    label: "Reply icon",
  },
  {
    icon: <GiBreakingChain className="text-pink-500 text-3xl" />,
    title: "AI-Powered",
    desc: "We integrate intelligent automation to streamline operations.",
    bg: "from-pink-50 to-rose-50",
    gradient: "from-pink-500 to-rose-500",
    label: "Chain breaking icon",
  },
  {
    icon: <FaLock className="text-indigo-600 text-3xl" />,
    title: "Enterprise Security",
    desc: "Proactive security solutions using global threat intelligence to counter digital threats effectively.",
    bg: "from-indigo-50 to-purple-50",
    gradient: "from-indigo-500 to-purple-500",
    label: "Lock icon",
  },
  {
    icon: <FaMobileAlt className="text-gray-800 text-3xl" />,
    title: "Mobile Enabled",
    desc: "Access work on the go with modern mobile solutions that blend work and leisure seamlessly.",
    bg: "from-gray-50 to-zinc-50",
    gradient: "from-gray-700 to-gray-900",
    label: "Mobile icon",
  },
];

const imageUrls = [
  "company1.png",
  "company2.png",
  "company3.png",
  "company5.jpg",
  "company4.webp",
  "company6.webp",

];

const HomeDetails3 = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div
        className="w-full h-[200px] bg-fixed bg-center bg-cover flex items-center justify-center relative"
        style={{ backgroundImage: "url('/bgone.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 via-purple-900/70 to-pink-900/80"></div>
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <p className="text-5xl md:text-7xl text-white font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">
            Why Choose Us
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 my-10 bg-gradient-to-br from-gray-50 via-white to-indigo-50">
        {features.map((feature, index) => (
          <article
            key={index}
            data-aos="fade-up"
            className={`text-center p-6 shadow-lg rounded-2xl transition-all duration-300 hover:shadow-2xl hover:scale-105 bg-gradient-to-br ${feature.bg} border border-gray-100`}
          >
            <IconWrapper bg={feature.gradient} label={feature.label}>
              {feature.icon}
            </IconWrapper>
            <h2 className="text-xl font-semibold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600">{feature.title}</h2>
            <p className="text-gray-700 text-sm md:text-base">{feature.desc}</p>
          </article>
        ))}
      </section>

      {/* Scrolling Company Logos */}
      <div className="max-w-6xl mx-auto px-4 py-8 overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl mx-6 mb-8">
        <div className="whitespace-nowrap animate-marquee flex gap-8 py-4">
          {imageUrls.filter(Boolean).map((url, index) => (
            <img
              key={index}
              src={url}
              alt={`Company Logo ${index + 1}`}
              className="w-48 h-32 object-contain rounded-lg shadow-md bg-white/10 backdrop-blur-sm"
            />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default HomeDetails3;

