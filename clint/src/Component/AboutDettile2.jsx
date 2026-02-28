import { useState } from "react";
import Footer from './Footer'

const AboutDettile2 = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const companies = [
    {
      question: "1. What does Microsoft do?",
      answer: "Microsoft builds Windows OS, Office Suite, Azure cloud services, and more.",
    },
    {
      question: "2. What is Google known for?",
      answer: "Google offers search engine services, Android OS, Google Cloud, and YouTube.",
    },
    {
      question: "3. What does Apple specialize in?",
      answer: "Apple designs iPhones, iPads, Macs, and iOS software.",
    },
    {
      question: "4. What does Amazon do in tech?",
      answer: "Amazon provides AWS cloud services, e-commerce, and AI tools.",
    },
    {
      question: "5. What is Meta Platforms?",
      answer: "Meta owns Facebook, Instagram, WhatsApp, and focuses on virtual reality.",
    },
    {
      question: "6. What does IBM focus on?",
      answer: "IBM offers enterprise software, AI (Watson), and cloud computing.",
    },
    {
      question: "7. What is Oracle known for?",
      answer: "Oracle provides database solutions, cloud infrastructure, and enterprise software.",
    },
    {
      question: "8. What is Adobe famous for?",
      answer: "Adobe develops creative software like Photoshop, Illustrator, and Acrobat.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
    <div className="w-full mx-auto px-4 py-6 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-indigo-50">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
        Top 8 Software Companies
      </h2>
      <div className="space-y-3">
        {companies.map((item, index) => (
          <div
            key={index}
            className={`border rounded-2xl p-4 sm:p-5 bg-white shadow-md cursor-pointer transition-all duration-300 hover:shadow-xl ${
              openIndex === index 
                ? 'border-indigo-500 bg-gradient-to-r from-indigo-50 to-purple-50' 
                : 'border-gray-200 hover:border-indigo-300'
            }`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-base sm:text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600">
                {item.question}
              </h3>
              <span className={`text-xl w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                openIndex === index 
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white' 
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {openIndex === index ? "−" : "+"}
              </span>
            </div>
            {openIndex === index && (
              <p className="mt-3 text-sm sm:text-base text-gray-700 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                {item.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default AboutDettile2;

