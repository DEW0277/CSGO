import React from 'react';
import { 
  Apple, 
  Smartphone, 
  Chrome, 
  Shield, 
  Youtube, 
  Facebook, 
  Twitter, 
  MessageCircle,
  Instagram
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-8">
          {/* Обмен */}
          <div>
            <h3 className="text-white font-semibold mb-4">Обмен</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Обмен</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Продажа</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">История</a></li>
            </ul>
          </div>

          {/* Маркет */}
          <div>
            <h3 className="text-white font-semibold mb-4">Маркет</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Купить</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Быстрая продажа</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Продажа</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Вывод средств</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">История</a></li>
            </ul>
          </div>

          {/* Дополнительно */}
          <div>
            <h3 className="text-white font-semibold mb-4">Дополнительно</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Личный кабинет</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Визуальные настройки</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Статус предмета</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Список ботов</a></li>
            </ul>
          </div>

          {/* Информация */}
          <div>
            <h3 className="text-white font-semibold mb-4">Информация</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Политика приватности</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Условия использования</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Политика возврата</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Политика Cookie</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Bug bounty</a></li>
            </ul>
          </div>

          {/* Наши проекты */}
          <div>
            <h3 className="text-white font-semibold mb-4">Наши проекты</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">WIKI</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">3D Skin Viewer</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Antiscam</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Блог</a></li>
            </ul>
          </div>

          {/* Приложение */}
          <div>
            <h3 className="text-white font-semibold mb-4">Приложение</h3>
            <div className="space-y-3">
              <a href="#" className="flex items-center text-gray-400 hover:text-white transition-colors">
                <Apple className="w-5 h-5 mr-2" />
                <div>
                  <div className="text-xs">Загрузите в</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </a>
              <a href="#" className="flex items-center text-gray-400 hover:text-white transition-colors">
                <Smartphone className="w-5 h-5 mr-2" />
                <div>
                  <div className="text-xs">Доступно в</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </a>
            </div>
          </div>

          {/* Расширения */}
          <div>
            <h3 className="text-white font-semibold mb-4">Расширения</h3>
            <div className="space-y-3">
              <a href="#" className="flex items-center text-gray-400 hover:text-white transition-colors">
                <div className="w-5 h-5 mr-2 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">M</span>
                </div>
                <div>
                  <div className="text-xs">Chrome Web Store</div>
                  <div className="text-sm font-semibold">Маркет</div>
                </div>
              </a>
              <a href="#" className="flex items-center text-gray-400 hover:text-white transition-colors">
                <Shield className="w-5 h-5 mr-2 text-blue-500" />
                <div>
                  <div className="text-xs">Chrome Web Store</div>
                  <div className="text-sm font-semibold">Antiscam</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0">
            {/* Company Info */}
            <div className="flex-1 space-y-2 text-xs text-gray-500">
              <p>
                CS Virtual Trade Ltd., reg. no. HE 389299. Фактический и юридический адрес: 
                705, Spyrou Araouzou & Koumantarias, Fayza House, 3036, Limassol, Cyprus
              </p>
              <p>
                G2G Marketplace Limited, reg. no. 3064044. Фактический и юридический адрес: 
                8F, 30 Hollywood Road, Central, Hong Kong
              </p>
            </div>

            {/* Social Media & Payment */}
            <div className="flex flex-col items-end space-y-4">
              {/* Social Icons */}
              <div className="flex items-center space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-white">VK</span>
                  </div>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <div className="w-5 h-5 bg-orange-500 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-white">R</span>
                  </div>
                </a>
              </div>

              {/* Payment Methods & Copyright */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-5 bg-gradient-to-r from-orange-500 to-red-500 rounded text-xs text-white flex items-center justify-center font-bold">
                    MC
                  </div>
                  <div className="w-8 h-5 bg-blue-600 rounded text-xs text-white flex items-center justify-center font-bold">
                    V
                  </div>
                </div>
                <span className="text-xs text-gray-500">
                  Copyright © 2025 CS.MONEY. Все права защищены.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;