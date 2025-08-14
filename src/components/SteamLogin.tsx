import React, { useState } from 'react';
import { ArrowLeft, QrCode } from 'lucide-react';
import { Link } from 'react-router-dom';

const SteamLogin = () => {
  const [accountName, setAccountName] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
      ></div>
      
      {/* Header */}
      <header className="relative z-10 bg-gray-800/90 backdrop-blur-sm border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Steam Logo */}
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center mr-3">
                <div className="w-6 h-6 bg-white rounded-full"></div>
              </div>
              <span className="text-white text-2xl font-bold">STEAM</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-300 hover:text-white transition-colors font-semibold">
                STORE
              </a>
              <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors font-semibold border-b-2 border-blue-400">
                COMMUNITY
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors font-semibold">
                ABOUT
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors font-semibold">
                SUPPORT
              </a>
            </nav>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold transition-colors">
                Install Steam
              </button>
              <span className="text-gray-300">login</span>
              <span className="text-gray-500">|</span>
              <span className="text-gray-300">language ▼</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
        <div className="w-full max-w-4xl">
          {/* Back Button */}
          <Link 
            to="/" 
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Назад к CS.MONEY
          </Link>

          {/* Login Container */}
          <div className="bg-gray-800/90 backdrop-blur-sm rounded-lg p-8 shadow-2xl">
            <h1 className="text-white text-3xl font-bold text-center mb-8">Sign in</h1>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Side - Login Form */}
              <div className="space-y-6">
                <div>
                  <label className="block text-blue-400 text-sm font-semibold mb-2 uppercase tracking-wide">
                    Sign in with account name
                  </label>
                  <input
                    type="text"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Account name"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2 uppercase tracking-wide">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Password"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <label htmlFor="remember" className="ml-2 text-gray-300 text-sm">
                    Remember me
                  </label>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded font-semibold transition-colors">
                  <Link to="/marketplace" className="block w-full h-full">
                    Sign in
                  </Link>
                </button>

                <div className="text-center">
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                    Help, I can't sign in
                  </a>
                </div>
              </div>

              {/* Right Side - QR Code */}
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="text-center mb-4">
                  <h3 className="text-blue-400 text-sm font-semibold mb-2 uppercase tracking-wide">
                    Or sign in with QR
                  </h3>
                </div>

                {/* QR Code */}
                <div className="bg-white p-4 rounded-lg">
                  <div className="w-48 h-48 bg-white flex items-center justify-center">
                    {/* QR Code Pattern */}
                    <div className="grid grid-cols-8 gap-1 w-full h-full p-2">
                      {Array.from({ length: 64 }, (_, i) => (
                        <div
                          key={i}
                          className={`${
                            Math.random() > 0.5 ? 'bg-black' : 'bg-white'
                          } rounded-sm`}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 text-sm text-center max-w-xs">
                  Use the <span className="text-blue-400">Steam Mobile App</span> to sign in via QR code
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SteamLogin;