import React from 'react';
import AboutDetile1 from './AboutDetile1';

const AboutBackground = () => {
    const items = [
        {
            img: '/abouticon.webp',
            title: 'Google',
            rating: '5.0',
            info: 'Based on 200+ Ratings'
        },
        {
            img: '/abouticon3l.webp',
            title: 'Justdial',
            rating: '4.8',
            info: 'Based on 250+ Ratings'
        },
        {
            img: '/abouticon2.webp',
            title: 'Facebook',
            rating: '4.8',
            info: 'Based on 20+ Ratings'
        },
        {
            img: '/abouicon1.webp',
            title: 'Clutch',
            rating: '4.8',
            info: 'Based on 10+ Ratings'
        }
    ];

    return (
        <>
        <section className="w-full px-5 py-10 bg-gradient-to-br from-gray-50 via-white to-indigo-50">
            {/* Background Image */}
            <div className="w-full mb-8">
                <img
                    src="/aboutbg .webp"
                    alt="About section background"
                    className="w-full h-auto object-cover rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                />
            </div>

            {/* Heading */}
            <div className="mb-4 px-2">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative inline-block">
                    ABOUT US
                    <span className="block w-24 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mt-1 rounded-full"></span>
                </h1>
            </div>

            {/* Flex Layout for Image and Content */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8 px-2">
                {/* Left Side Image */}
                <div className="md:w-1/2 w-full">
                    <img src="/about1.webp" alt="About us visual" className="w-full h-auto rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]" />
                </div>

                {/* Right Side Content */}
                <div className="md:w-1/2 w-full">
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                        Our Technology and Your Trust made us a Top Tech Company in Software and App development.
                        Our dynamic nature of adopting the latest tech helps to solve the current problem and create
                        futuristic solutions in technology. We always look forward to finding new tech solutions and
                        development.
                    </p>

                    <div className="grid grid-cols-2 gap-6">
                        {items.map((item, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center text-center bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-indigo-200"
                            >
                                <img src={item.img} alt={item.title} className="w-14 h-14 mb-3 rounded-lg" />
                                <h3 className="font-semibold text-lg text-gray-800">{item.title}</h3>
                                <p className="text-indigo-600 font-bold text-lg">⭐ ⭐ ⭐ ⭐ ⭐ {item.rating}</p>
                                <p className="text-sm text-gray-500 mt-1">{item.info}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
        <AboutDetile1/>
        </>
        
    );
};

export default AboutBackground;
