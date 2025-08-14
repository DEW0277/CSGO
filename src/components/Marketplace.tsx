import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, ChevronDown, RefreshCw, ShoppingCart, Star } from 'lucide-react';

const Marketplace = () => {
  const [selectedGame, setSelectedGame] = useState('CS2');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('Price');
  const [selectAll, setSelectAll] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const games = ['CS2', 'DOTA 2', 'RUST'];
  const sortOptions = ['Price', 'Name', 'Rarity', 'Float'];

  const skins = [
    {
      id: 1,
      name: '★ Talon Knife | Scorched',
      condition: 'MINIMAL WEAR',
      price: 294.60,
      image: 'https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      unavailable: true
    },
    {
      id: 2,
      name: 'M4A1-S | Hyper Beast',
      condition: 'MINIMAL WEAR',
      price: 53.03,
      image: 'https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      unavailable: true
    },
    {
      id: 3,
      name: 'AK-47 | Wintergreen',
      condition: 'FACTORY NEW',
      price: 22.76,
      image: 'https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      unavailable: true
    },
    {
      id: 4,
      name: 'AWP | Chrome Cannon',
      condition: 'FIELD-TESTED',
      price: 21.02,
      image: 'https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      unavailable: true
    },
    {
      id: 5,
      name: 'Glock-18 | Shinobu',
      condition: 'FIELD-TESTED',
      price: 3.75,
      image: 'https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      unavailable: true
    },
    {
      id: 6,
      name: 'Dreams & Nightmares Case',
      condition: '',
      price: 1.88,
      image: 'https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      unavailable: true
    },
    {
      id: 7,
      name: 'Dreams & Nightmares Case',
      condition: '',
      price: 1.88,
      image: 'https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      unavailable: true
    },
    {
      id: 8,
      name: 'Dreams & Nightmares Case',
      condition: '',
      price: 1.88,
      image: 'https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      unavailable: true
    }
  ];

  const toggleItemSelection = (id: number) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
    } else {
      setSelectedItems(skins.map(skin => skin.id));
    }
    setSelectAll(!selectAll);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-purple-800 border-b border-purple-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-white font-bold text-xl flex items-center">
                <div className="w-8 h-8 bg-white text-purple-800 rounded flex items-center justify-center mr-2 font-bold">
                  S
                </div>
                Skin.Land
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-orange-400 hover:text-orange-300 transition-colors font-semibold">
                SELL SKINS
              </a>
              <a href="#" className="text-orange-400 hover:text-orange-300 transition-colors font-semibold">
                BUY SKINS
              </a>
              <a href="#" className="text-white hover:text-gray-300 transition-colors">
                FAQ
              </a>
              <a href="#" className="text-white hover:text-gray-300 transition-colors">
                REVIEWS
              </a>
              <a href="#" className="text-white hover:text-gray-300 transition-colors">
                BLOG
              </a>
              <div className="flex items-center text-orange-400">
                <span className="mr-2">🎁</span>
                FREE $10
              </div>
            </nav>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-white rounded-lg px-3 py-2">
                <ShoppingCart className="w-5 h-5 text-purple-800 mr-2" />
                <span className="text-purple-800 font-semibold">$0.00</span>
              </div>
              <div className="text-white">$0.00 +</div>
              <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to CS.MONEY
        </Link>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filters */}
            <div className="bg-gray-800 rounded-lg p-4 mb-6">
              <div className="flex flex-wrap items-center gap-4">
                {/* Game Tabs */}
                <div className="flex bg-gray-700 rounded-lg p-1">
                  {games.map((game) => (
                    <button
                      key={game}
                      onClick={() => setSelectedGame(game)}
                      className={`px-4 py-2 rounded-md font-semibold transition-colors ${
                        selectedGame === game
                          ? 'bg-purple-600 text-white'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      {game}
                    </button>
                  ))}
                </div>

                {/* Search */}
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search for skins"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 appearance-none pr-8"
                  >
                    {sortOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                </div>

                {/* Select All */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="selectAll"
                    checked={selectAll}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded focus:ring-purple-500"
                  />
                  <label htmlFor="selectAll" className="ml-2 text-gray-300 text-sm">
                    SELECT ALL ({selectedItems.length})
                  </label>
                </div>

                {/* Refresh */}
                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Skins Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {skins.map((skin) => (
                <div
                  key={skin.id}
                  className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-750 transition-colors cursor-pointer relative"
                  onClick={() => toggleItemSelection(skin.id)}
                >
                  {skin.unavailable && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded z-10">
                      UNAVAILABLE
                    </div>
                  )}
                  
                  <div className="aspect-video bg-gray-700 relative overflow-hidden">
                    <img
                      src={skin.image}
                      alt={skin.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="p-3">
                    <h3 className="text-white font-semibold text-sm mb-1 truncate">
                      {skin.name}
                    </h3>
                    {skin.condition && (
                      <p className="text-blue-400 text-xs mb-2 uppercase tracking-wide">
                        {skin.condition}
                      </p>
                    )}
                    <p className="text-green-400 font-bold">
                      ${skin.price.toFixed(2)}
                    </p>
                  </div>

                  {selectedItems.includes(skin.id) && (
                    <div className="absolute inset-0 bg-purple-600 bg-opacity-20 border-2 border-purple-500 rounded-lg"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Cart Summary */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-white font-semibold mb-4">No skins selected</h3>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-4">
                  $0.00
                </div>
                
                {/* Payment Steps */}
                <div className="space-y-2 text-xs text-gray-400 mb-6">
                  <div className="flex items-center justify-between">
                    <span>PAYMENT METHOD</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>PAYMENT DETAILS</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>CONFIRMATION ON STEAM</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>PAYMENT TRANSFER</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                {/* Country Selector */}
                <div className="mb-4">
                  <div className="flex items-center justify-center bg-gray-700 rounded px-3 py-2">
                    <span className="mr-2">🇺🇿</span>
                    <span className="text-white text-sm">UZBEKISTAN</span>
                    <ChevronDown className="w-4 h-4 ml-2 text-gray-400" />
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <div className="w-8 h-5 bg-gradient-to-r from-orange-500 to-red-500 rounded text-xs text-white flex items-center justify-center font-bold">
                    MC
                  </div>
                  <div className="w-8 h-5 bg-blue-600 rounded text-xs text-white flex items-center justify-center font-bold">
                    V
                  </div>
                  <div className="text-gray-400 text-xs">
                    Skin.Land BALANCE
                  </div>
                </div>

                {/* Crypto Methods */}
                <div className="flex items-center justify-center space-x-1 mb-6">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  <span className="text-xs text-gray-400 ml-2">10+ CRYPTO METHODS</span>
                </div>

                {/* Next Button */}
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition-colors">
                  NEXT
                </button>
              </div>
            </div>

            {/* Trustpilot */}
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-center mb-2">
                <Star className="w-5 h-5 text-green-500 fill-current" />
                <span className="text-white font-bold ml-2">Trustpilot</span>
              </div>
              <div className="flex justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-green-500 fill-current" />
                ))}
              </div>
              <div className="text-center text-sm text-gray-300">
                <div>1936 Reviews</div>
                <div className="text-green-500 font-semibold">4.7 Excellent</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;