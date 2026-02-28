import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import UserLoginModal from './UserLoginModal';
import UserRegisterModal from './UserRegisterModal';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const openLoginModal = () => {
    setShowLoginModal(true);
    setShowRegisterModal(false);
    setIsOpen(false);
  };

  const openRegisterModal = () => {
    setShowRegisterModal(true);
    setShowLoginModal(false);
    setIsOpen(false);
  };

  const switchToRegister = () => {
    setShowLoginModal(false);
    setShowRegisterModal(true);
  };

  const switchToLogin = () => {
    setShowRegisterModal(false);
    setShowLoginModal(true);
  };

  const closeModals = () => {
    setShowLoginModal(false);
    setShowRegisterModal(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 w-full z-50 shadow-lg transition-all duration-300
          ${scrolled ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 py-2' : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-400 py-4'}
        `}
      >
        <div className="flex items-center justify-between">
          <div className="text-center">
            <img
              src="/Datayaanlogo.png"
              alt="Datayaan Logo"
              className={`mx-auto h-auto transition-all p-5 duration-300 ${
                scrolled ? 'w-30 mt-2' : 'w-32 mt-4'
              }`}
            />
          </div>

          {/* Hamburger icon (mobile only) */}
          <button onClick={toggleMenu} className="md:hidden focus:outline-none text-white">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 text-lg font-medium">
            <Link to="/" className="text-white hover:text-yellow-300 transition-colors duration-200">
              Home
            </Link>
            <Link to="/about" className="text-white hover:text-yellow-300 transition-colors duration-200">
              About
            </Link>
            <Link to="/servies" className="text-white hover:text-yellow-300 transition-colors duration-200">
              Service
            </Link>
            <Link to="/contect" className="text-white hover:text-yellow-300 transition-colors duration-200">
              Contact
            </Link>
            <button onClick={openLoginModal} className="bg-yellow-400 hover:bg-yellow-300 text-indigo-900 px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
              User Login
            </button>
            <Link to="/admin-login" className="bg-pink-500 hover:bg-pink-400 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
              Admin
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="flex flex-col gap-4 mt-4 md:hidden text-lg font-medium bg-indigo-600/95 backdrop-blur-sm p-4 rounded-b-xl">
            <Link to="/" onClick={toggleMenu} className="text-white hover:text-yellow-300 transition-colors duration-200">
              Home
            </Link>
            <Link to="/about" onClick={toggleMenu} className="text-white hover:text-yellow-300 transition-colors duration-200">
              About
            </Link>
            <Link to="/servies" onClick={toggleMenu} className="text-white hover:text-yellow-300 transition-colors duration-200">
              Services
            </Link>
            <Link to="/contect" onClick={toggleMenu} className="text-white hover:text-yellow-300 transition-colors duration-200">
              Contact
            </Link>
            <button onClick={openLoginModal} className="bg-yellow-400 text-indigo-900 px-4 py-2 rounded-lg font-semibold text-center">
              User Login
            </button>
            <Link to="/admin-login" onClick={toggleMenu} className="bg-pink-500 text-white px-4 py-2 rounded-lg font-semibold text-center">
              Admin
            </Link>
          </div>
        )}
      </nav>

      {/* User Login Modal */}
      <UserLoginModal 
        isOpen={showLoginModal} 
        onClose={closeModals} 
        onSwitchToRegister={switchToRegister}
      />

      {/* User Register Modal */}
      <UserRegisterModal 
        isOpen={showRegisterModal} 
        onClose={closeModals} 
        onSwitchToLogin={switchToLogin}
      />

      {/* Main content wrapper to avoid navbar overlap */}
      <div className={scrolled ? 'pt-16' : 'pt-24'}>
        {/* Your page content */}
      </div>
    </>
  );
};

export default Nav;
