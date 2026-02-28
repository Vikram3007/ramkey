import React, { useState } from 'react'
import Footer from '../Footer'

const Contect = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setResponseMessage('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setResponseMessage('Failed to send message. Please try again.');
      }
    } catch (error) {
      setResponseMessage('Error sending message. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="p-8 max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-2">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600">
            Have a question or want to work with us? Fill out the form or reach us directly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Section */}
          <form onSubmit={handleSubmit} className="space-y-5 bg-gradient-to-br from-white to-indigo-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-indigo-100">
            <div>
              <label className="block mb-2 text-sm font-medium text-indigo-700">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border-2 border-indigo-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-indigo-700">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border-2 border-indigo-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-indigo-700">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full border-2 border-indigo-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                rows="5"
                placeholder="Your message"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-400 hover:via-purple-400 hover:to-pink-400 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {responseMessage && (
              <p className={`text-center mt-4 font-medium ${responseMessage.includes('success') ? 'text-green-600' : 'text-red-500'}`}>
                {responseMessage}
              </p>
            )}
          </form>

          {/* Contact Info Section */}
          <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8 rounded-2xl shadow-lg text-white space-y-6">
            <h2 className="text-2xl font-semibold">Get in Touch</h2>
            <div className="space-y-4">
              <p className="flex items-start gap-3">
                <span className="bg-white/20 p-2 rounded-lg">📍</span>
                <span>
                  <strong>Address:</strong><br />
                  123 Datayaan Street,<br />
                  Kumbakonam, Tamil Nadu 612001
                </span>
              </p>
              <p className="flex items-center gap-3">
                <span className="bg-white/20 p-2 rounded-lg">✉️</span>
                <a href="mailto:contact@datayaan.com" className="hover:text-yellow-300 transition-colors">
                  contact@datayaan.com
                </a>
              </p>
              <p className="flex items-center gap-3">
                <span className="bg-white/20 p-2 rounded-lg">📱</span>
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="bg-white/20 p-2 rounded-lg">🕐</span>
                <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
              </p>
            </div>
            
            {/* Decorative Element */}
            <div className="pt-4 border-t border-white/20">
              <p className="text-sm opacity-80">Follow us on social media</p>
              <div className="flex gap-3 mt-2">
                <a href='#' className="bg-white/20 hover:bg-white/40 p-2 rounded-lg transition-colors">
                  🔵
                </a>
                <a href='#' className="bg-white/20 hover:bg-white/40 p-2 rounded-lg transition-colors">
                  🐦
                </a>
                <a href='#' className="bg-white/20 hover:bg-white/40 p-2 rounded-lg transition-colors">
                  📸
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Contect

