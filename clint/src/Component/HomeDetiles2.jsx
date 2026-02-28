import React from 'react';
import { AiFillBank } from "react-icons/ai";
import { FaUserDoctor } from "react-icons/fa6";
import { GrDeliver } from "react-icons/gr";
import { RiLeafFill } from "react-icons/ri";
import { TiShoppingCart } from "react-icons/ti";
import { GiNetworkBars } from "react-icons/gi";
import { HiMiniAcademicCap } from "react-icons/hi2";
import HomeDetiles3 from './HomeDetiles3';

// Domain items with colorful gradients
const domainItems = [
  {
    icon: <AiFillBank className="text-white bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl w-16 h-16 p-2 shadow-lg" />,
    title: "BFSI",
    description: "Transforming the financial sector with innovative IT solutions.",
    gradient: "from-blue-50 to-indigo-50"
  },
  {
    icon: <FaUserDoctor className="text-white bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl w-16 h-16 p-2 shadow-lg" />,
    title: "Healthcare",
    description: "Enhancing healthcare through cutting-edge technology.",
    gradient: "from-pink-50 to-rose-50"
  },
  {
    icon: <RiLeafFill className="text-white bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl w-16 h-16 p-2 shadow-lg" />,
    title: "Agriculture",
    description: "Modernizing agriculture with innovative IT solutions.",
    gradient: "from-green-50 to-emerald-50"
  },
  {
    icon: <GrDeliver className="text-white bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl w-16 h-16 p-2 shadow-lg" />,
    title: "Transport & Logistics",
    description: "Revolutionizing transport and logistics with tech-driven solutions.",
    gradient: "from-yellow-50 to-orange-50"
  },
  {
    icon: <HiMiniAcademicCap className="text-white bg-gradient-to-br from-purple-600 to-violet-600 rounded-2xl w-16 h-16 p-2 shadow-lg" />,
    title: "Education",
    description: "Shaping the future of education through technology.",
    gradient: "from-purple-50 to-violet-50"
  },
  {
    icon: <GiNetworkBars className="text-white bg-gradient-to-br from-fuchsia-500 to-pink-500 rounded-2xl w-16 h-16 p-2 shadow-lg" />,
    title: "Telecom",
    description: "Empowering the telecom industry with advanced IT services.",
    gradient: "from-fuchsia-50 to-pink-50"
  },
  {
    icon: <TiShoppingCart className="text-white bg-gradient-to-br from-blue-800 to-indigo-800 rounded-2xl w-16 h-16 p-2 shadow-lg" />,
    title: "Retail",
    description: "Innovating the retail industry with advanced technology solutions.",
    gradient: "from-blue-50 to-indigo-50"
  },
];

// Technology stack items
const techStack = [
  { name: "Frontend", image: "/frontend.jpg" },
  { name: "Backend", image: "/backend.jpg" },
  { name: "Cloud", image: "/cloud.jpg" },
  { name: "ETL & Data Analytics", image: "/data.jpg" },
  { name: "Data Science", image: "/Datasans.jpg" },
  { name: "DevSecOps", image: "/DevOps.jpg" },
  { name: "Mobility", image: "/mobility.jpg" },
  { name: "VR/AR & Others", image: "/VR.jpg" }
];

const HomeDetails2 = () => {
  return (
    <>
      {/* Background Section */}
      <div
        className="w-full h-[200px] bg-fixed bg-center bg-cover flex items-center justify-center relative"
        style={{ backgroundImage: "url('/bgone.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 via-purple-900/70 to-pink-900/80"></div>
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <p className="text-5xl md:text-7xl text-white font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">Domains</p>
        </div>
      </div>

      {/* Domain Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-gradient-to-br from-gray-50 via-white to-indigo-50">
        {domainItems.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col items-center text-center gap-3 bg-gradient-to-br ${item.gradient} p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100`}
          >
            {item.icon}
            <h1 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600">{item.title}</h1>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Technology Stack Header */}
      <div
        className="w-full h-[200px] bg-fixed bg-center bg-cover flex items-center justify-center relative"
        style={{ backgroundImage: "url('/bgone.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 via-purple-900/70 to-pink-900/80"></div>
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <p className="text-5xl md:text-7xl text-white font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">Technology Stack</p>
        </div>
      </div>

      {/* Technology Stack Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 bg-gradient-to-br from-gray-50 via-white to-indigo-50">
        {techStack.map((tech, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            <img
              src={tech.image}
              alt={tech.name}
              className="w-full h-60 object-cover transform transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/90 via-purple-900/70 to-transparent flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition duration-300">
              <p className="text-white text-xl font-semibold px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">{tech.name}</p>
            </div>
          </div>
        ))}
      </div>
      <HomeDetiles3/>
    </>
  );
};

export default HomeDetails2;

