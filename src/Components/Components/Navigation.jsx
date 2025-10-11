import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import AgriSetuLogo from './AgriSetuLogo.png';

export const Navigation = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/how-it-works', label: 'How It Works' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-green-600 via-green-500 to-green-600 shadow-lg transition-colors duration-500">
 <div className="flex items-center justify-between h-20 px-4 md:px-8 w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 md:space-x-4 logo-container">
          <img src={AgriSetuLogo} alt="AgriSetu Logo" className="h-12 w-auto logo-img" />
          <span className="text-3xl font-extrabold text-white tracking-wide logo-text">AgriSetu</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`
                relative px-4 py-2 font-medium rounded-md transition-all duration-300
                ${location.pathname === link.path
                  ? 'text-white bg-green-700 shadow-md'
                  : 'text-white hover:text-green-100 hover:bg-green-700/30'}
              `}
            >
              {link.label}
              {location.pathname === link.path && (
                <span className="absolute -bottom-1 left-0 w-full h-1 bg-yellow-400 rounded"></span>
              )}
            </Link>
          ))}
        </div>

        {/* Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            to="/farmer/login"
            className="px-5 py-2 rounded-full bg-yellow-400 text-green-900 font-bold shadow-lg hover:bg-yellow-300 transition-all"
          >
            Farmer Login
          </Link>
          <Link
            to="/wholesaler/login"
            className="px-5 py-2 rounded-full bg-white text-green-700 font-bold shadow-lg hover:bg-green-50 transition-all"
          >
            Wholesaler Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md text-white hover:text-yellow-400 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black bg-opacity-40"
            onClick={() => setIsMenuOpen(false)}
          ></div>
          <div className="ml-auto w-64 bg-white h-full shadow-xl p-6 flex flex-col space-y-6 animate-slide-in-right">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`
                  px-4 py-2 font-medium rounded-md transition-all duration-300
                  ${location.pathname === link.path
                    ? 'text-green-700 bg-green-100 shadow-md'
                    : 'text-gray-700 hover:text-green-700 hover:bg-green-50'}
                `}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col space-y-3 pt-4 border-t border-gray-200">
              <Link
                to="/farmer/login"
                className="px-4 py-2 rounded-full bg-green-600 text-white font-bold shadow hover:bg-green-700 transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Farmer Login
              </Link>
              <Link
                to="/wholesaler/login"
                className="px-4 py-2 rounded-full bg-orange-500 text-white font-bold shadow hover:bg-orange-600 transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Wholesaler Login
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Slide-in animation and logo hover */}
      <style>
        {`
          @keyframes slide-in-right {
            0% { transform: translateX(100%); }
            100% { transform: translateX(0); }
          }
          .animate-slide-in-right {
            animation: slide-in-right 0.3s ease-out forwards;
          }

          /* Logo Hover Animation */
          .logo-container:hover .logo-img {
            transform: rotate(-15deg) scale(1.1);
            transition: transform 0.5s ease;
          }
          .logo-container:hover .logo-text {
            transform: translateY(-3px) scale(1.05);
            text-shadow: 2px 2px 8px rgba(0,0,0,0.2);
            transition: transform 0.5s ease, text-shadow 0.5s ease;
          }
        `}
      </style>
    </nav>
  );
};
