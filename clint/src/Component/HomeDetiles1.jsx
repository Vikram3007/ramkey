import React, { useEffect } from 'react';
import HomeDetiles2 from './HomeDetiles2';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HomeDetails1 = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <div
        data-aos="fade-up"
        className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-6 p-6 bg-gradient-to-br from-gray-50 via-white to-indigo-50"
      >
        <img
          src="/one.jpg"
          alt="Datayaan Solutions Office"
          className="w-60 h-66 md:w-1/2 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
          data-aos="zoom-in"
        />

        <div className="md:w-1/2" data-aos="fade-left">
          <h2 className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-3xl font-semibold mb-2 p-6">
            About Us
          </h2>
          <p className="text-gray-700 mb-4 p-6 font-medium">
            "Where Innovation Meets Impact, Datayaan Solutions Leads the Way.
            Empowering Digital Progress Worldwide, Serving Communities Globally."
          </p>
          <p className="text-gray-600 p-6">
            Datayaan Solutions Private Limited is a niche IT services and
            products company located in MEPZ-SEZ, Chennai, India. We are
            dedicated to revolutionizing the technology landscape and specialize
            in delivering cutting-edge solutions and services globally. Our
            services span BFSI, Healthcare, Transport and Logistics, Retail,
            Telecom, Education, and Agriculture sectors.
          </p>
        </div>
      </div>

      <HomeDetiles2 />
    </>
  );
};

export default HomeDetails1;
