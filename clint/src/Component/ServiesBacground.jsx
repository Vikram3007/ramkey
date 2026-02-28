import React from 'react';
import { CheckCircle } from 'lucide-react';
import Footer from './Footer';

const ServicesBackground = () => {
  const services = [
    {
      heading: "E-commerce Strategy Consulting",
      content: `Maximize your online store's potential with our tailored e-commerce consulting. We help you optimize user journeys, payment solutions, and inventory management to boost conversions and customer satisfaction.`,
      color: "from-pink-500 to-rose-500"
    },
    {
      heading: "SEO & Digital Marketing Consulting",
      content: `Improve your search rankings and online visibility through expert SEO analysis, content strategies, and digital marketing campaigns crafted specifically for your target audience.`,
      color: "from-indigo-500 to-blue-500"
    },
    {
      heading: "UI/UX Design Consulting",
      content: `Enhance your website or app usability and aesthetics with our UI/UX consulting. We focus on user-centered design to increase engagement and retention.`,
      color: "from-purple-500 to-violet-500"
    },
    {
      heading: "Performance Optimization Consulting",
      content: `Ensure your website loads fast and runs smoothly with our performance optimization services, including code auditing, caching strategies, and server configurations.`,
      color: "from-green-500 to-emerald-500"
    },
    {
      heading: "Security Consulting",
      content: `Protect your digital assets with our security consulting services, from vulnerability assessments to implementing best practices for data protection and compliance.`,
      color: "from-red-500 to-orange-500"
    },
    {
      heading: "Scalable Web Architecture Consulting",
      content: `Plan and build scalable web solutions that grow with your business needs, using cloud services, microservices, and modern development methodologies.`,
      color: "from-cyan-500 to-teal-500"
    },
  ];

  return (
    <>
      {/* Hero Section with Background Image */}
      <section className="relative w-full">
        <img
          src="/homebg.jpg"
          alt="Team working on web consulting project"
          className="w-full h-64 sm:h-80 md:h-96 pt-4 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 via-purple-900/70 to-pink-900/80"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-center">
            Our <span className="text-pink-400">Services</span>
          </h1>
        </div>
      </section>

      {/* Main Info Section */}
      <section className="bg-gradient-to-br from-gray-50 via-white to-indigo-50 py-10">
        <div className="px-4 sm:px-10 w-full md:w-3/4 lg:w-2/3 mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Web Consulting Company
          </h1>
          <span className="block w-40 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full mb-4"></span>

          <p className="text-gray-700 leading-relaxed mb-6">
            At PixelEdge Web Consulting, we help businesses establish a powerful and effective online presence. Our team of experienced web developers, designers, and digital strategists work closely with clients to build websites and web applications that are fast, secure, and user-friendly. Whether you're a small startup or a growing enterprise, we offer customized services including website development, e-commerce solutions, UI/UX design, SEO, and digital marketing. We believe in creating tailored solutions that match each client's goals, industry, and audience. With a strong focus on innovation, transparency, and measurable results, we're not just service providers — we're your digital growth partners.
          </p>

          {/* Quick Services List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-800 mb-10">
            {[
              { name: "Ideation and Improvement", icon: "🧠" },
              { name: "Design Strategy", icon: "🎨" },
              { name: "Tech Stack Planning", icon: "💻" },
              { name: "Cost Planning", icon: "💰" },
              { name: "UI/UX Design", icon: "✨" },
              { name: "Monetization", icon: "📈" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <span className="text-xl">{item.icon}</span>
                <CheckCircle className="text-green-500 w-5 h-5" />
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Details Section */}
      <section className="bg-gray-50 py-10">
        <div className="px-4 sm:px-10 w-full md:w-3/4 lg:w-2/3 mx-auto space-y-6">
          <div>
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">Web Consulting Services</h2>
            <p className="text-gray-700 mt-2">
              Our Web Consulting Services are designed to help businesses navigate the complex world of digital technology and make strategic decisions that drive growth. From choosing the right platform and designing user-friendly interfaces to optimizing website performance and implementing secure, scalable solutions — we provide expert guidance at every stage. Whether you're building a new website, improving an existing one, or launching a full-fledged web application, our consultants work closely with you to understand your business goals and tailor solutions that deliver real results.
            </p>
          </div>

          {/* Individual Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map(({ heading, content, color }, index) => (
              <article
                key={index}
                className="p-5 border rounded-xl shadow-md transition-all duration-300 transform hover:scale-105 hover:shadow-2xl bg-white group overflow-hidden relative"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${color}`}></div>
                <h3 className="text-lg font-semibold mb-2 bg-clip-text text-transparent bg-gradient-to-r ${color}">{heading}</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors">{content}</p>
              </article>
            ))}
          </div>

          {/* Optional CTA */}
          <div className="text-center mt-10 p-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl">
            <p className="text-lg font-medium p-4 text-white text-xl">Ready to elevate your web presence?</p>
            <a href='#' className="mt-4 px-8 py-3 bg-white text-indigo-600 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 inline-block">
              Contact Us
            </a>
          </div>
        </div>
      </section>
      <Footer/>
    </>
  );
};

export default ServicesBackground;

