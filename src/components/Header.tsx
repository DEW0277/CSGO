import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Users } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-white font-bold text-xl">
              cs<span className="text-orange-500">money</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              Обмен
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              Маркет
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          {/* Quick Sell Button */}
          <div className="hidden lg:block">
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors">
              ⚡ БЫСТРАЯ ПРОДАЖА
            </button>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Language/Currency Selector */}
            <div className="hidden sm:flex items-center space-x-2">
              <button className="flex items-center text-gray-300 hover:text-white transition-colors">
                <span className="mr-1">🇷🇺</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center text-gray-300 hover:text-white transition-colors">
                <span className="mr-1">$ USD</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Steam Login Button */}
            <Link 
              to="/steam-login"
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center"
            >
              <Users className="w-4 h-4 mr-2" />
              Войти через Steam
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;