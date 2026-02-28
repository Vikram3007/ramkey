import React, { useEffect } from 'react';
import { CheckCircle, Quote } from 'lucide-react';
import AboutDettile2 from './AboutDettile2';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AboutDetail1 = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <div className="flex flex-col md:flex-row items-center gap-8 px-6 py-10 bg-gradient-to-br from-gray-50 via-white to-indigo-50">
        {/* Image Left */}
        <div className="md:w-1/2 w-full">
          <img
            src="/about2.webp"
            alt="Team working on laptops"
            className="rounded-[50%_50%_0_50%] w-full shadow-lg hover:shadow-xl transition-shadow duration-300"
            loading="lazy"
          />
        </div>

        {/* Text Right */}
        <div className="md:w-1/2 w-full" data-aos="fade-up">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-4">Who We are</h2>
          <p className="text-gray-700 mb-4">
            Mind You Infotech Private Limited also known as Mind You Infotech is registered under the Company ACT 2013, Ministry of Corporate Affairs. We are an ISO Certified Tech Company that deals in Software and Mobile Applications development.
          </p>
          <p className="text-gray-700 mb-4">
            We are also a top-notch tech consulting company in India. Our tech company work culture is best suited for both employee satisfaction and client success. We never disappoint our clients or leave any loopholes in the work.
          </p>

          <h3 className="font-semibold text-lg mb-3 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">Why do our clients choose us?</h3>
          <div className="grid grid-cols-2 gap-3 text-sm text-gray-800">
            <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm">
              <CheckCircle className="text-green-500 w-4 h-4" /> Top Notch Consulting
            </div>
            <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm">
              <CheckCircle className="text-green-500 w-4 h-4" /> Best Tech Support
            </div>
            <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm">
              <CheckCircle className="text-green-500 w-4 h-4" /> Project Documentation
            </div>
            <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm">
              <CheckCircle className="text-green-500 w-4 h-4" /> Experienced Team
            </div>
            <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm">
              <CheckCircle className="text-green-500 w-4 h-4" /> Clean Coding
            </div>
          </div>
        </div>
      </div>

      {/* Quote Section */}
      <div className="md:w-1/2 w-full mx-auto" data-aos="fade-up">
        <div className="my-10 px-6">
          <span className="block w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full mb-6"></span>

          <div className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6 md:p-10 shadow-lg border border-indigo-100 rounded-2xl">
            <Quote className="text-indigo-600 w-10 h-10 absolute top-4 left-4" />
            <p className="text-lg font-semibold text-gray-800 pl-14 pr-10">
              To build realistic and real-time tech equipment. We must go with the latest technology and to keep the organization growing — client trust and satisfaction should be our priority.
            </p>
            <p className="mt-4 text-sm italic text-gray-500 pl-14">
              — Mind You Infotech <span className="not-italic text-indigo-500 font-medium">Director</span>
            </p>
            <Quote className="text-indigo-600 w-30 h-10 absolute bottom-4 right-4 rotate-180" />
          </div>

          <span className="block w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full mt-6"></span>
        </div>
      </div>

      {/* Mission Section */}
      <div className="flex flex-col md:flex-row items-center gap-8 px-6 py-10 bg-gradient-to-br from-gray-50 via-white to-indigo-50">
        {/* Text Right */}
        <div className="md:w-1/2 w-full p-5" data-aos="fade-up">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative inline-block mb-4">
            Mission
            <span className="block w-24 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mt-1 rounded-full"></span>
          </h1>
          <p className="text-gray-700">
            Our mission is to build a healthy and trusted organization for clients, employees, and stakeholders by creating a work environment that fulfills all client requirements related to technology and support. We aim to provide a dynamic space for employees to learn, grow, and apply their skills through real-time projects that contribute both to individual development and overall organizational success. Delivering high-quality solutions with dedication and integrity is at the core of everything we do.
          </p>
        </div>

        {/* Image Left */}
        <div className="md:w-1/2 w-full">
          <img
            src="/about4.webp"
            alt="Mission visual"
            className="w-96 h-auto rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            loading="lazy"
          />
        </div>
      </div>

      <AboutDettile2 />
    </>
  );
};

export default AboutDetail1;

