import React, { useState, useEffect, useMemo } from 'react';
import { Search, Star, ArrowRight, Check, X, Filter, ChevronRight, ShoppingCart, ArrowLeftRight, Info, Menu, Heart, X as CloseIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Fan, Brand, Review } from './types';

// --- Components ---

const Navbar = ({ onNavigate, wishlistCount }: { onNavigate: (page: string) => void, wishlistCount: number }) => (
  <nav className="sticky top-0 z-50 bg-white border-b border-zinc-100 px-4 py-3">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => onNavigate('home')}
      >
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-xl">O</span>
        </div>
        <span className="text-xl font-bold tracking-tight text-zinc-900">onlyfans</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
        <button onClick={() => onNavigate('fans')} className="hover:text-blue-600 transition-colors">Discover</button>
        <button onClick={() => onNavigate('compare')} className="hover:text-blue-600 transition-colors">Compare</button>
        <button 
          onClick={() => {
            onNavigate('home');
            setTimeout(() => {
              document.getElementById('brands')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }} 
          className="hover:text-blue-600 transition-colors"
        >
          Brands
        </button>
        <button 
          onClick={() => onNavigate('wishlist')} 
          className="flex items-center gap-2 hover:text-red-500 transition-colors"
        >
          Wishlist
          {wishlistCount > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {wishlistCount}
            </span>
          )}
        </button>
        <button className="px-4 py-2 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-colors">Sign In</button>
      </div>
      <button className="md:hidden p-2">
        <Menu className="w-6 h-6" />
      </button>
    </div>
  </nav>
);

interface FanCardProps {
  key?: React.Key;
  fan: Fan;
  onDetail: (id: number) => void;
  onCompare: (fan: Fan) => void;
  isComparing: boolean;
  onWishlist: (fan: Fan) => void;
  isWishlisted: boolean;
}

function FanCard({ fan, onDetail, onCompare, isComparing, onWishlist, isWishlisted }: FanCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="group bg-white rounded-3xl border border-zinc-100 overflow-hidden hover:shadow-2xl hover:border-blue-100 transition-all duration-500 flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden bg-zinc-50">
        <img 
          src={fan.image_url} 
          alt={fan.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <div className="bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-xl flex items-center gap-1.5 text-xs font-black text-zinc-900 shadow-sm border border-white/20">
            <Star className="w-3.5 h-3.5 fill-blue-500 text-blue-500" />
            {fan.rating.toFixed(1)}
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onWishlist(fan);
            }}
            className={`p-2 rounded-xl backdrop-blur-md transition-all duration-300 shadow-sm border ${isWishlisted ? 'bg-red-500 text-white border-red-400' : 'bg-white/90 text-zinc-400 border-white/20 hover:text-red-500'}`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
        
        {/* Brand Logo Overlay for prominence */}
        <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-md p-2 rounded-xl border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
          <img src={fan.brand_logo} alt={fan.brand_name} className="h-4 w-auto object-contain" referrerPolicy="no-referrer" />
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2.5 mb-3">
          <img 
            src={fan.brand_logo} 
            alt={fan.brand_name} 
            className="h-5 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100" 
            referrerPolicy="no-referrer" 
          />
          <div className="text-[10px] font-black text-zinc-400 group-hover:text-blue-600 uppercase tracking-[0.15em] transition-colors">
            {fan.brand_name}
          </div>
        </div>

        <h3 className="font-bold text-zinc-900 mb-3 line-clamp-2 text-base leading-tight group-hover:text-blue-600 transition-colors">
          {fan.name}
        </h3>

        <div className="grid grid-cols-2 gap-3 mb-6 p-3 bg-zinc-50 rounded-2xl border border-zinc-100 group-hover:bg-blue-50/30 group-hover:border-blue-100 transition-colors">
          <div className="flex flex-col">
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-0.5">Airflow</span>
            <span className="text-zinc-900 font-black text-xs">{fan.airflow} CMM</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-0.5">Power</span>
            <span className="text-zinc-900 font-black text-xs">{fan.power}W</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Price</span>
            <span className="text-xl font-black text-zinc-900">₹{fan.price.toLocaleString()}</span>
          </div>
          <div className="flex gap-2.5">
            <button 
              onClick={() => onCompare(fan)}
              className={`p-2.5 rounded-2xl border transition-all duration-300 ${isComparing ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200' : 'border-zinc-200 text-zinc-600 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50'}`}
              title="Compare"
            >
              <ArrowLeftRight className="w-4.5 h-4.5" />
            </button>
            <button 
              onClick={() => onDetail(fan.id)}
              className="p-2.5 rounded-2xl bg-zinc-900 text-white hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all duration-300"
              title="View Details"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedFanId, setSelectedFanId] = useState<number | null>(null);
  const [selectedBrandId, setSelectedBrandId] = useState<number | null>(null);
  const [fans, setFans] = useState<Fan[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [compareList, setCompareList] = useState<Fan[]>([]);
  const [wishlist, setWishlist] = useState<Fan[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    brand: '',
    type: '',
    motorType: '',
    maxPrice: 10000
  });

  useEffect(() => {
    fetchBrands();
    fetchFans();
  }, []);

  const fetchBrands = async () => {
    try {
      const res = await fetch('/api/brands');
      const data = await res.json();
      setBrands(data);
    } catch (e) { console.error(e); }
  };

  const fetchFans = async (params = {}) => {
    setLoading(true);
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`/api/fans?${query}`);
      const data = await res.json();
      setFans(data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchFans({ search: searchQuery });
    setCurrentPage('fans');
  };

  const toggleCompare = (fan: Fan) => {
    setCompareList(prev => {
      if (prev.find(f => f.id === fan.id)) {
        return prev.filter(f => f.id !== fan.id);
      }
      if (prev.length >= 3) return prev;
      return [...prev, fan];
    });
  };

  const toggleWishlist = (fan: Fan) => {
    setWishlist(prev => {
      if (prev.find(f => f.id === fan.id)) {
        return prev.filter(f => f.id !== fan.id);
      }
      return [...prev, fan];
    });
  };

  const navigateToDetail = (id: number) => {
    setSelectedFanId(id);
    setCurrentPage('detail');
    window.scrollTo(0, 0);
  };

  const navigateToBrand = (id: number) => {
    setSelectedBrandId(id);
    setCurrentPage('brand');
    window.scrollTo(0, 0);
  };

  // --- Views ---

  const HomeView = () => (
    <div className="space-y-16 pb-20">
      {/* Hero */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-none"
          >
            FIND THE <span className="text-blue-600 italic">PERFECT</span> BREEZE.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-300 text-lg mb-10 max-w-xl mx-auto"
          >
            Discover, compare, and review the best ceiling, table, and wall fans in India. Energy efficient, silent, and smart.
          </motion.p>
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSearch}
            className="relative max-w-2xl mx-auto"
          >
            <input 
              type="text" 
              placeholder="Search by brand, price, or airflow..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-full py-5 px-8 pr-16 text-zinc-900 font-medium focus:outline-none focus:ring-4 focus:ring-blue-600/20 shadow-2xl"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors">
              <Search className="w-6 h-6" />
            </button>
          </motion.form>
        </div>
      </section>

      {/* Popular Brands */}
      <section id="brands" className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-zinc-900">Popular Brands</h2>
          <button className="text-sm font-bold text-blue-600 flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {brands.map(brand => (
            <div 
              key={brand.id} 
              className="bg-white border border-zinc-100 p-8 rounded-2xl flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer group"
              onClick={() => navigateToBrand(brand.id)}
            >
              <img src={brand.logo} alt={brand.name} className="h-8 object-contain mb-4" referrerPolicy="no-referrer" />
              <span className="text-xs font-bold text-zinc-400 group-hover:text-blue-600 transition-colors uppercase tracking-widest">{brand.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-zinc-900 mb-8">Popular Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'BLDC Fans', desc: 'Save up to 60% on electricity bills', color: 'bg-emerald-50 text-emerald-700', filter: { motorType: 'BLDC' } },
            { title: 'Smart Fans', desc: 'Control with your phone or voice', color: 'bg-blue-50 text-blue-700', filter: { type: 'ceiling' } },
            { title: 'High Speed Fans', desc: 'Maximum airflow for large rooms', color: 'bg-blue-50 text-blue-700', filter: { minPrice: 3000 } }
          ].map((cat, i) => (
            <div 
              key={i} 
              className={`${cat.color} p-8 rounded-3xl cursor-pointer hover:scale-[1.02] transition-transform`}
              onClick={() => {
                fetchFans(cat.filter);
                setCurrentPage('fans');
              }}
            >
              <h3 className="text-xl font-black mb-2 uppercase">{cat.title}</h3>
              <p className="text-sm opacity-80 mb-6">{cat.desc}</p>
              <div className="flex items-center gap-2 font-bold text-sm">
                Explore <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Fans */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-zinc-900">Featured Fans</h2>
          <button 
            onClick={() => setCurrentPage('fans')}
            className="text-sm font-bold text-blue-600 flex items-center gap-1 hover:gap-2 transition-all"
          >
            Browse All <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fans.slice(0, 4).map(fan => (
            <FanCard 
              key={fan.id} 
              fan={fan} 
              onDetail={navigateToDetail} 
              onCompare={toggleCompare}
              isComparing={compareList.some(f => f.id === fan.id)}
              onWishlist={toggleWishlist}
              isWishlisted={wishlist.some(f => f.id === fan.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );

  const BrandView = () => {
    const brand = brands.find(b => b.id === selectedBrandId);
    const brandFans = fans.filter(f => f.brand_id === selectedBrandId);

    if (!brand) return null;

    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <button 
          onClick={() => setCurrentPage('home')}
          className="flex items-center gap-2 text-zinc-500 font-bold text-sm mb-12 hover:text-blue-600 transition-colors"
        >
          <ChevronRight className="w-4 h-4 rotate-180" /> Back to Home
        </button>

        <div className="flex flex-col md:flex-row gap-12 items-start mb-20">
          <div className="w-full md:w-1/3 aspect-square bg-white border border-zinc-100 rounded-3xl p-12 flex items-center justify-center shadow-sm">
            <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <div className="flex-1 space-y-6">
            <h1 className="text-5xl font-black tracking-tight text-zinc-900">{brand.name}</h1>
            <p className="text-xl text-zinc-500 leading-relaxed max-w-2xl">
              {brand.description}
            </p>
            <div className="flex gap-4 pt-4">
              <div className="bg-blue-50 text-blue-700 px-6 py-3 rounded-2xl font-bold">
                {brandFans.length} Models Available
              </div>
              <div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-2xl font-bold">
                Top Rated Brand
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-zinc-900">Fans by {brand.name}</h2>
            <div className="text-sm font-medium text-zinc-500">{brandFans.length} results</div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandFans.map(fan => (
              <FanCard 
                key={fan.id} 
                fan={fan} 
                onDetail={navigateToDetail} 
                onCompare={toggleCompare}
                isComparing={compareList.some(f => f.id === fan.id)}
                onWishlist={toggleWishlist}
                isWishlisted={wishlist.some(f => f.id === fan.id)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const FansView = () => (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filters
            </h3>
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block">Brand</label>
                <select 
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2 text-sm"
                  onChange={(e) => fetchFans({ ...filters, brand: e.target.value })}
                >
                  <option value="">All Brands</option>
                  {brands.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block">Type</label>
                <div className="space-y-2">
                  {['ceiling', 'table', 'wall'].map(t => (
                    <label key={t} className="flex items-center gap-2 text-sm cursor-pointer">
                      <input 
                        type="radio" 
                        name="type" 
                        className="accent-blue-600"
                        onChange={() => fetchFans({ ...filters, type: t })}
                      />
                      <span className="capitalize">{t} Fan</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block">Max Price: ₹{filters.maxPrice}</label>
                <input 
                  type="range" 
                  min="1000" 
                  max="15000" 
                  step="500"
                  value={filters.maxPrice}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setFilters(f => ({ ...f, maxPrice: val }));
                    fetchFans({ ...filters, maxPrice: val });
                  }}
                  className="w-full accent-blue-600"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* List */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-zinc-900">{fans.length} Fans Found</h2>
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-500">
              Sort by: 
              <select className="bg-transparent font-bold text-zinc-900 focus:outline-none">
                <option>Popularity</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating</option>
              </select>
            </div>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="bg-zinc-100 rounded-2xl aspect-[3/4] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {fans.map(fan => (
                <FanCard 
                  key={fan.id} 
                  fan={fan} 
                  onDetail={navigateToDetail} 
                  onCompare={toggleCompare}
                  isComparing={compareList.some(f => f.id === fan.id)}
                  onWishlist={toggleWishlist}
                  isWishlisted={wishlist.some(f => f.id === fan.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const DetailView = () => {
    const [fan, setFan] = useState<Fan | null>(null);
    const [newReview, setNewReview] = useState({ user_name: '', rating: 5, comment: '' });

    useEffect(() => {
      if (selectedFanId) {
        fetch(`/api/fans/${selectedFanId}`)
          .then(res => res.json())
          .then(data => setFan(data));
      }
    }, [selectedFanId]);

    if (!fan) return <div className="p-20 text-center">Loading...</div>;

    const pros = JSON.parse(fan.pros);
    const cons = JSON.parse(fan.cons);

    const submitReview = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        await fetch('/api/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...newReview, fan_id: fan.id })
        });
        // Refresh
        const res = await fetch(`/api/fans/${fan.id}`);
        const data = await res.json();
        setFan(data);
        setNewReview({ user_name: '', rating: 5, comment: '' });
      } catch (e) { console.error(e); }
    };

    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <button 
          onClick={() => setCurrentPage('fans')}
          className="mb-8 text-sm font-bold text-zinc-500 flex items-center gap-2 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeftRight className="w-4 h-4 rotate-180" /> Back to Listing
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-zinc-50 border border-zinc-100">
              <img src={fan.image_url} alt={fan.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="aspect-square rounded-xl bg-zinc-100 border border-zinc-200" />
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <img src={fan.brand_logo} alt={fan.brand_name} className="h-6 w-auto object-contain" referrerPolicy="no-referrer" />
                <div className="text-sm font-bold text-blue-600 uppercase tracking-widest">{fan.brand_name}</div>
              </div>
              <h1 className="text-4xl font-black text-zinc-900 mb-4">{fan.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
                  <Star className="w-4 h-4 fill-blue-600" /> {fan.rating.toFixed(1)}
                </div>
                <span className="text-zinc-400 text-sm font-medium">{fan.reviews?.length || 0} User Reviews</span>
              </div>
            </div>

            <div className="text-4xl font-black text-zinc-900">₹{fan.price.toLocaleString()}</div>

            <p className="text-zinc-600 leading-relaxed">{fan.description}</p>

            <div className="flex flex-wrap gap-4">
              <a 
                href={fan.amazon_link} 
                target="_blank" 
                className="flex-1 min-w-[200px] bg-[#FF9900] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Buy on Amazon <ShoppingCart className="w-5 h-5" />
              </a>
              <a 
                href={fan.flipkart_link} 
                target="_blank" 
                className="flex-1 min-w-[200px] bg-[#2874F0] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Buy on Flipkart <ShoppingCart className="w-5 h-5" />
              </a>
              <button 
                onClick={() => toggleWishlist(fan)}
                className={`p-4 rounded-xl border transition-all duration-300 flex items-center justify-center gap-2 font-bold ${wishlist.some(f => f.id === fan.id) ? 'bg-red-500 text-white border-red-500' : 'border-zinc-200 text-zinc-600 hover:border-red-500 hover:text-red-500'}`}
              >
                <Heart className={`w-5 h-5 ${wishlist.some(f => f.id === fan.id) ? 'fill-current' : ''}`} />
                {wishlist.some(f => f.id === fan.id) ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
              {[
                { label: 'Blade Size', value: `${fan.blade_size}mm` },
                { label: 'Power', value: `${fan.power}W` },
                { label: 'Airflow', value: `${fan.airflow} CMM` },
                { label: 'Motor', value: fan.motor_type }
              ].map((spec, i) => (
                <div key={i}>
                  <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{spec.label}</div>
                  <div className="text-sm font-black text-zinc-900">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs / Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            {/* Specs Table */}
            <section>
              <h2 className="text-2xl font-bold text-zinc-900 mb-6">Full Specifications</h2>
              <div className="border border-zinc-100 rounded-2xl overflow-hidden">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-zinc-100">
                    {[
                      ['Brand', fan.brand_name],
                      ['Model', fan.name],
                      ['Type', fan.type],
                      ['Motor Type', fan.motor_type],
                      ['Power Consumption', `${fan.power} Watts`],
                      ['Air Delivery', `${fan.airflow} CMM`],
                      ['Blade Sweep', `${fan.blade_size} mm`],
                      ['Number of Blades', '3'],
                      ['Remote Control', fan.motor_type === 'BLDC' ? 'Yes' : 'No']
                    ].map(([label, value], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-zinc-50'}>
                        <td className="px-6 py-4 font-bold text-zinc-500 w-1/3">{label}</td>
                        <td className="px-6 py-4 font-medium text-zinc-900">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Pros & Cons */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100">
                <h3 className="text-emerald-800 font-bold mb-4 flex items-center gap-2">
                  <Check className="w-5 h-5" /> Pros
                </h3>
                <ul className="space-y-3">
                  {pros.map((p: string, i: number) => (
                    <li key={i} className="text-emerald-700 text-sm font-medium flex gap-2">
                      <span className="opacity-50">•</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 p-8 rounded-3xl border border-red-100">
                <h3 className="text-red-800 font-bold mb-4 flex items-center gap-2">
                  <X className="w-5 h-5" /> Cons
                </h3>
                <ul className="space-y-3">
                  {cons.map((c: string, i: number) => (
                    <li key={i} className="text-red-700 text-sm font-medium flex gap-2">
                      <span className="opacity-50">•</span> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Reviews */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-zinc-900">User Reviews</h2>
                <button className="text-sm font-bold text-blue-600">Write a Review</button>
              </div>
              <div className="space-y-6">
                {fan.reviews?.map(review => (
                  <div key={review.id} className="p-6 bg-white border border-zinc-100 rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center font-bold text-zinc-500">
                          {review.user_name[0]}
                        </div>
                        <div>
                          <div className="font-bold text-zinc-900">{review.user_name}</div>
                          <div className="text-xs text-zinc-400">{new Date(review.date).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-blue-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-blue-400' : 'text-zinc-200'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-zinc-600 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                ))}
                {(!fan.reviews || fan.reviews.length === 0) && (
                  <div className="text-center py-12 bg-zinc-50 rounded-2xl border border-dashed border-zinc-200 text-zinc-400">
                    No reviews yet. Be the first to review!
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Review Form Sidebar */}
          <aside className="space-y-8">
            <div className="bg-zinc-900 text-white p-8 rounded-3xl sticky top-24">
              <h3 className="text-xl font-bold mb-6">Submit a Review</h3>
              <form onSubmit={submitReview} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-zinc-400 uppercase mb-2 block">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={newReview.user_name}
                    onChange={e => setNewReview(r => ({ ...r, user_name: e.target.value }))}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-400 uppercase mb-2 block">Rating</label>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(i => (
                      <button 
                        key={i}
                        type="button"
                        onClick={() => setNewReview(r => ({ ...r, rating: i }))}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${i <= newReview.rating ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-500'}`}
                      >
                        {i}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-400 uppercase mb-2 block">Comment</label>
                  <textarea 
                    rows={4}
                    required
                    value={newReview.comment}
                    onChange={e => setNewReview(r => ({ ...r, comment: e.target.value }))}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors">
                  Post Review
                </button>
              </form>
            </div>
          </aside>
        </div>
      </div>
    );
  };

  const CompareView = () => (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-black text-zinc-900">Compare Fans</h1>
        <button 
          onClick={() => setCompareList([])}
          className="text-sm font-bold text-red-600 hover:text-red-700"
        >
          Clear All
        </button>
      </div>

      {compareList.length === 0 ? (
        <div className="text-center py-32 bg-zinc-50 rounded-3xl border border-dashed border-zinc-200">
          <ArrowLeftRight className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-zinc-900 mb-2">No fans selected for comparison</h3>
          <p className="text-zinc-500 mb-8">Add up to 3 fans from the discover page to compare them side by side.</p>
          <button 
            onClick={() => setCurrentPage('fans')}
            className="bg-zinc-900 text-white px-8 py-3 rounded-full font-bold hover:bg-zinc-800 transition-colors"
          >
            Go to Discover
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="p-6 text-left border-b border-zinc-100 min-w-[200px]">Feature</th>
                {compareList.map(fan => (
                  <th key={fan.id} className="p-6 border-b border-zinc-100 min-w-[250px]">
                    <div className="relative">
                      <button 
                        onClick={() => toggleCompare(fan)}
                        className="absolute -top-2 -right-2 bg-red-100 text-red-600 p-1 rounded-full hover:bg-red-200 transition-colors"
                      >
                        <CloseIcon className="w-4 h-4" />
                      </button>
                      <img src={fan.image_url} alt={fan.name} className="w-32 h-32 object-cover mx-auto rounded-xl mb-4" referrerPolicy="no-referrer" />
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <img src={fan.brand_logo} alt={fan.brand_name} className="h-3 w-auto object-contain grayscale opacity-70" referrerPolicy="no-referrer" />
                        <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{fan.brand_name}</div>
                      </div>
                      <div className="text-lg font-black text-zinc-900">{fan.name}</div>
                    </div>
                  </th>
                ))}
                {compareList.length < 3 && (
                  <th className="p-6 border-b border-zinc-100 min-w-[250px]">
                    <button 
                      onClick={() => setCurrentPage('fans')}
                      className="w-full aspect-square border-2 border-dashed border-zinc-200 rounded-3xl flex flex-col items-center justify-center text-zinc-400 hover:border-blue-600 hover:text-blue-600 transition-all"
                    >
                      <Search className="w-8 h-8 mb-2" />
                      <span className="font-bold">Add Fan</span>
                    </button>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-sm">
              {[
                ['Price', (f: Fan) => `₹${f.price.toLocaleString()}`],
                ['Rating', (f: Fan) => `${f.rating.toFixed(1)} / 5`],
                ['Airflow', (f: Fan) => `${f.airflow} CMM`],
                ['Power', (f: Fan) => `${f.power}W`],
                ['Blade Size', (f: Fan) => `${f.blade_size}mm`],
                ['Motor Type', (f: Fan) => f.motor_type],
                ['Type', (f: Fan) => f.type],
                ['Remote', (f: Fan) => f.motor_type === 'BLDC' ? 'Yes' : 'No'],
                ['Buy', (f: Fan) => (
                  <div className="flex flex-col gap-2">
                    <a href={f.amazon_link} target="_blank" className="bg-[#FF9900] text-white py-2 rounded-lg font-bold text-xs text-center">Amazon</a>
                    <a href={f.flipkart_link} target="_blank" className="bg-[#2874F0] text-white py-2 rounded-lg font-bold text-xs text-center">Flipkart</a>
                  </div>
                )]
              ].map(([label, getValue], i) => (
                <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                  <td className="p-6 font-bold text-zinc-500 uppercase tracking-widest text-[10px]">{label as string}</td>
                  {compareList.map(fan => (
                    <td key={fan.id} className="p-6 text-center font-black text-zinc-900">
                      {(getValue as Function)(fan)}
                    </td>
                  ))}
                  {compareList.length < 3 && <td className="p-6" />}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const WishlistView = () => (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-black text-zinc-900 mb-2">My Wishlist</h1>
          <p className="text-zinc-500 font-medium">Fans you've saved for later</p>
        </div>
        <div className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
          {wishlist.length} Items
        </div>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-32 bg-zinc-50 rounded-3xl border border-dashed border-zinc-200">
          <Heart className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Your wishlist is empty</h3>
          <p className="text-zinc-500 mb-8">Start exploring and save your favorite fans here.</p>
          <button 
            onClick={() => setCurrentPage('fans')}
            className="bg-zinc-900 text-white px-8 py-3 rounded-full font-bold hover:bg-zinc-800 transition-colors"
          >
            Explore Fans
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map(fan => (
            <FanCard 
              key={fan.id} 
              fan={fan} 
              onDetail={navigateToDetail} 
              onCompare={toggleCompare}
              isComparing={compareList.some(f => f.id === fan.id)}
              onWishlist={toggleWishlist}
              isWishlisted={true}
            />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900">
      <Navbar onNavigate={setCurrentPage} wishlistCount={wishlist.length} />
      
      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HomeView />
            </motion.div>
          )}
          {currentPage === 'fans' && (
            <motion.div key="fans" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <FansView />
            </motion.div>
          )}
          {currentPage === 'detail' && (
            <motion.div key="detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <DetailView />
            </motion.div>
          )}
          {currentPage === 'compare' && (
            <motion.div key="compare" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CompareView />
            </motion.div>
          )}
          {currentPage === 'brand' && (
            <motion.div key="brand" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <BrandView />
            </motion.div>
          )}
          {currentPage === 'wishlist' && (
            <motion.div key="wishlist" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <WishlistView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <span className="text-xl font-bold tracking-tight">onlyfans</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              India's leading fan discovery and comparison platform. Helping you find the perfect breeze for your home.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-zinc-500">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium text-zinc-300">
              <li><button onClick={() => setCurrentPage('fans')} className="hover:text-blue-600">Discover Fans</button></li>
              <li><button onClick={() => setCurrentPage('compare')} className="hover:text-blue-600">Compare Tool</button></li>
              <li><button className="hover:text-blue-600">Buying Guides</button></li>
              <li><button className="hover:text-blue-600">Expert Reviews</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-zinc-500">Categories</h4>
            <ul className="space-y-4 text-sm font-medium text-zinc-300">
              <li><button className="hover:text-blue-600">Ceiling Fans</button></li>
              <li><button className="hover:text-blue-600">Table Fans</button></li>
              <li><button className="hover:text-blue-600">Wall Fans</button></li>
              <li><button className="hover:text-blue-600">Pedestal Fans</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-zinc-500">Newsletter</h4>
            <p className="text-zinc-400 text-sm mb-4">Get the latest reviews and deals in your inbox.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-zinc-800 border-none rounded-lg px-4 py-2 text-sm flex-1" />
              <button className="bg-blue-600 px-4 py-2 rounded-lg font-bold text-sm">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500 font-medium">
          <p>© 2026 onlyfans. All rights reserved.</p>
          <div className="flex gap-8">
            <button className="hover:text-white">Privacy Policy</button>
            <button className="hover:text-white">Terms of Service</button>
            <button className="hover:text-white">Contact Us</button>
          </div>
        </div>
      </footer>

      {/* Compare Bar Floating */}
      {compareList.length > 0 && currentPage !== 'compare' && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-zinc-900 text-white px-6 py-4 rounded-3xl shadow-2xl flex items-center gap-6 border border-zinc-800"
        >
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              {compareList.map(f => (
                <img key={f.id} src={f.image_url} className="w-10 h-10 rounded-full border-2 border-zinc-900 object-cover bg-white" referrerPolicy="no-referrer" />
              ))}
            </div>
            <div className="text-sm font-bold">
              {compareList.length} {compareList.length === 1 ? 'Fan' : 'Fans'} Selected
            </div>
          </div>
          <div className="h-8 w-px bg-zinc-800" />
          <button 
            onClick={() => setCurrentPage('compare')}
            className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            Compare Now <ArrowRight className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setCompareList([])}
            className="p-2 hover:bg-zinc-800 rounded-full transition-colors"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </div>
  );
}
