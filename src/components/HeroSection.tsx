import React from 'react';

const HeroSection = () => {
  return (
    <section className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#1c1a24' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.1),transparent_70%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-4rem)]">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Обменивайте
                <br />
                лучшие скины
              </h1>
              <p className="text-xl text-gray-300 mt-6 max-w-lg">
                CS.MONEY помогает гибко работать с вашим инвентарем в Steam: от обмена до продажи
              </p>
            </div>

            <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              ПОПРОБОВАТЬ
            </button>
          </div>

          {/* Right Content - Weapon Showcase */}
          <div className="relative">
            {/* AK-47 Neon Revolution - Real Image */}
            <div className="absolute top-0 right-0 animate-float">
              <div className="relative">
                <div className="relative transform rotate-12 hover:rotate-6 transition-transform duration-500">
                  <img 
                    src="/c59611db439530c56a5b16773590c606_large_preview.webp" 
                    alt="AK-47 Neon Revolution"
                    className="w-96 h-auto drop-shadow-2xl"
                  />
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-sm opacity-75 drop-shadow-lg">AK-47</div>
                    <div className="text-lg font-bold drop-shadow-lg">Неоновая революция</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Karambit Gradient - Real Image */}
            <div className="absolute bottom-12 left-0 animate-float-delayed">
              <div className="relative">
                <div className="relative transform -rotate-12 hover:-rotate-6 transition-transform duration-500">
                  <img 
                    src="/576767b43b829c5d1f5e09fd245baa45_large_preview.webp" 
                    alt="Karambit Gradient"
                    className="w-80 h-auto drop-shadow-2xl"
                  />
                  <div className="absolute bottom-4 right-4 text-white text-right">
                    <div className="text-sm opacity-75 drop-shadow-lg">Керамбит</div>
                    <div className="text-lg font-bold drop-shadow-lg">Градиент</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="rgba(17, 24, 39, 0.8)"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;