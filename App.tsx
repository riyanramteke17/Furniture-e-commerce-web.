
import React, { useState, useMemo } from 'react';
import { ShoppingBag, Search, Menu, X, Filter, Truck, Star, Info, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from './data';
import { Product, Category, CartItem } from './types';

// Sub-components
const Navbar = ({ cartCount, onOpenCart, onSearch }: { cartCount: number; onOpenCart: () => void; onSearch: (val: string) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="text-3xl font-serif font-black tracking-tighter text-amber-950">LUX<span className="text-amber-600">DECOR</span></div>
          </div>

          <div className="hidden lg:flex items-center gap-10 text-sm font-bold uppercase tracking-widest text-gray-500">
            <a href="#shop" className="hover:text-amber-600 transition-colors border-b-2 border-transparent hover:border-amber-600 py-1">Collection</a>
            <a href="#" className="hover:text-amber-600 transition-colors border-b-2 border-transparent hover:border-amber-600 py-1">Philosophy</a>
            <a href="#custom" className="hover:text-amber-600 transition-colors border-b-2 border-transparent hover:border-amber-600 py-1">Custom Orders</a>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Find your masterpiece..."
                className="pl-12 pr-6 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-amber-500 w-72 transition-all shadow-inner"
                onChange={(e) => onSearch(e.target.value)}
              />
              <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
            </div>
            <button
              className="relative p-3 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-2xl transition-all group shadow-sm active:scale-95"
              onClick={onOpenCart}
            >
              <ShoppingBag size={22} className="group-hover:rotate-12 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[11px] font-black px-2 py-0.5 rounded-full ring-4 ring-white shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-10 space-y-6 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-500">
          <a href="#shop" onClick={() => setIsMenuOpen(false)} className="block text-2xl font-serif font-bold text-gray-900">The Collection</a>
          <a href="#custom" onClick={() => setIsMenuOpen(false)} className="block text-2xl font-serif font-bold text-gray-900">Bespoke Design</a>
          <a href="#" className="block text-2xl font-serif font-bold text-gray-900">Showrooms</a>
          <div className="relative pt-4">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-12 pr-6 py-4 bg-gray-50 border-none rounded-2xl text-lg"
              onChange={(e) => onSearch(e.target.value)}
            />
            <Search className="absolute left-4 top-8 text-gray-400" size={20} />
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-[90vh] overflow-hidden">
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80"
        className="w-full h-full object-cover scale-105 animate-slow-zoom"
        alt="Premium Interior"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent"></div>
    </div>
    <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-start text-white">
      <div className="inline-flex items-center gap-3 px-4 py-2 bg-amber-500/20 backdrop-blur-md rounded-full border border-amber-500/30 text-amber-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-8 animate-in fade-in slide-in-from-left duration-700">
        <Star size={14} /> Established 1984
      </div>
      <h1 className="text-6xl md:text-8xl font-serif font-black max-w-4xl leading-[1.1] mb-8 drop-shadow-2xl animate-in fade-in slide-in-from-bottom duration-1000">
        Living Room <br /> <span className="text-amber-500">Revitalized.</span>
      </h1>
      <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mb-12 font-light leading-relaxed animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
        Curated branded furniture that transcends trends. Experience the pinnacle of craftsmanship in every stitch and grain.
      </p>
      <div className="flex flex-wrap gap-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
        <a href="#shop" className="bg-amber-600 hover:bg-white hover:text-amber-900 text-white px-10 py-5 rounded-2xl font-black transition-all shadow-2xl flex items-center gap-3 active:scale-95">
          Shop The Collection <ChevronRight size={20} />
        </a>
        <a href="#shop" className="bg-black/40 hover:bg-black/60 backdrop-blur-xl text-white border border-white/20 px-10 py-5 rounded-2xl font-black transition-all active:scale-95 flex items-center justify-center">
          View Lookbook
        </a>
      </div>
    </div>
  </section>
);

const ProductCard = ({ product, onAddToCart, onClick }: { product: Product; onAddToCart: (p: Product) => void; onClick: (p: Product) => void }) => (
  <div className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] transition-all duration-700 active:scale-[0.98]">
    <div className="aspect-[4/5] overflow-hidden cursor-pointer relative" onClick={() => onClick(product)}>
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute top-6 left-6 flex flex-col gap-2">
        <span className="bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-amber-900 shadow-xl border border-amber-100">
          {product.brand}
        </span>
        <span className="bg-amber-900/90 backdrop-blur px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest text-white shadow-xl">
          {product.subCategory}
        </span>
      </div>
    </div>
    <div className="p-8">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-serif font-black text-gray-900 line-clamp-1 group-hover:text-amber-900 transition-colors">{product.name}</h3>
      </div>
      <div className="flex items-center gap-2 mb-6">
        <div className="flex text-amber-500">
          {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
        </div>
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Premium Collection</span>
      </div>
      <div className="flex justify-between items-center mt-auto">
        <p className="text-2xl font-black text-amber-950">${product.price.toLocaleString()}</p>
        <button
          onClick={() => onAddToCart(product)}
          className="p-4 bg-gray-950 text-white rounded-2xl hover:bg-amber-800 transition-all shadow-lg active:scale-90"
        >
          <ShoppingBag size={20} />
        </button>
      </div>
    </div>
  </div>
);

const ProductModal = ({ product, onClose, onAddToCart }: { product: Product | null; onClose: () => void; onAddToCart: (p: Product) => void }) => {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  if (!product) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-6xl h-full max-h-[90vh] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row animate-in zoom-in-95 duration-500">
        <button className="absolute top-8 right-8 p-3 bg-white rounded-full shadow-2xl z-20 hover:bg-gray-100 transition-all hover:rotate-90" onClick={onClose}>
          <X size={24} />
        </button>
        <div className="lg:w-3/5 h-[40vh] lg:h-auto overflow-hidden">
          <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
        </div>
        <div className="lg:w-2/5 p-8 sm:p-12 overflow-y-auto bg-white flex flex-col">
          <div className="mb-10">
            <span className="text-amber-600 font-black text-xs tracking-[0.3em] uppercase mb-4 block">{product.brand}</span>
            <h2 className="text-4xl sm:text-5xl font-serif font-black text-gray-900 mb-6 leading-tight">{product.name}</h2>
            <p className="text-4xl font-black text-amber-950 mb-4">${product.price.toLocaleString()}</p>
          </div>

          <div className="space-y-10 mb-12">
            {/* Color Selection */}
            <div>
              <h4 className="font-bold text-gray-950 mb-4 uppercase tracking-widest text-[10px]">Select Palette</h4>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(c => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-6 py-2 rounded-full text-xs font-bold border-2 transition-all ${selectedColor === c ? 'border-amber-600 bg-amber-50 text-amber-900' : 'border-gray-100 text-gray-500 hover:border-gray-300'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h4 className="font-bold text-gray-950 mb-4 uppercase tracking-widest text-[10px]">Variation / Size</h4>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-6 py-2 rounded-full text-xs font-bold border-2 transition-all ${selectedSize === s ? 'border-amber-600 bg-amber-50 text-amber-900' : 'border-gray-100 text-gray-500 hover:border-gray-300'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-950 mb-3 uppercase tracking-widest text-[10px]">Description</h4>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 italic">"{product.description}"</p>

              <h4 className="font-bold text-gray-950 mb-3 uppercase tracking-widest text-[10px]">Details & Materials</h4>
              <ul className="grid grid-cols-1 gap-2">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs font-medium text-gray-600">
                    <div className="w-1 h-1 rounded-full bg-amber-500"></div> {f}
                  </li>
                ))}
                {product.materials.map((m, i) => (
                  <li key={'m' + i} className="flex items-center gap-3 text-xs font-medium text-amber-800">
                    <div className="w-1 h-1 rounded-full bg-amber-950"></div> {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-auto pt-8 border-t border-gray-100 flex gap-4">
            <button
              onClick={() => { onAddToCart(product); onClose(); }}
              disabled={!selectedColor || !selectedSize}
              className="flex-1 bg-gray-950 disabled:bg-gray-200 text-white py-6 rounded-[2rem] font-black text-lg hover:bg-amber-800 transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3"
            >
              <ShoppingBag size={20} /> {!selectedColor || !selectedSize ? 'Select Options' : 'Reserve Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartDrawer = ({ isOpen, onClose, items, onUpdateQty, onRemove }: { isOpen: boolean; onClose: () => void; items: CartItem[]; onUpdateQty: (id: string, delta: number) => void; onRemove: (id: string) => void }) => {
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110]">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}></div>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-xl bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-amber-100 p-3 rounded-2xl text-amber-900">
              <ShoppingBag size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-serif font-black">Your Gallery</h2>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{items.length} Masterpieces selected</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-gray-100 rounded-full transition-colors"><X size={24} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-8 space-y-10">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag size={48} className="text-gray-200" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Your gallery is empty</h3>
              <p className="text-gray-400 max-w-xs text-sm">Every great home starts with a single piece of art.</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-8 group">
                <div className="w-32 h-32 flex-shrink-0 overflow-hidden rounded-[2rem] border border-gray-100 shadow-xl">
                  <img src={item.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                </div>
                <div className="flex-1 py-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-lg font-serif font-bold text-gray-950">{item.name}</h4>
                      <p className="text-[10px] font-black uppercase tracking-widest text-amber-600 mb-1">{item.brand}</p>
                    </div>
                    <button onClick={() => onRemove(item.id)} className="text-gray-300 hover:text-red-500 transition-colors p-1"><X size={18} /></button>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-4 bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
                      <button onClick={() => onUpdateQty(item.id, -1)} className="w-10 h-10 flex items-center justify-center font-bold hover:bg-white rounded-xl transition-all">-</button>
                      <span className="text-sm font-black w-4 text-center">{item.quantity}</span>
                      <button onClick={() => onUpdateQty(item.id, 1)} className="w-10 h-10 flex items-center justify-center font-bold hover:bg-white rounded-xl transition-all">+</button>
                    </div>
                    <p className="text-xl font-black text-amber-950">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="p-8 border-t border-gray-100 bg-amber-50/30 backdrop-blur">
            <div className="flex justify-between items-center mb-8">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-xs">Total Investment</span>
              <span className="text-4xl font-serif font-black text-amber-950">${total.toLocaleString()}</span>
            </div>
            <button className="w-full bg-amber-900 text-white py-6 rounded-[2rem] font-black text-lg hover:bg-black transition-all shadow-2xl active:scale-95">
              Secure Checkout
            </button>
            <p className="text-center text-[10px] font-bold text-gray-400 mt-6 uppercase tracking-widest flex items-center justify-center gap-2">
              <Star size={12} className="text-amber-500" /> Complimentary White Glove Delivery Included
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Derive available types based on selected category
  const availableTypes = useMemo(() => {
    if (selectedCategory === 'All') return [];
    const types = new Set(PRODUCTS.filter(p => p.category === selectedCategory).map(p => p.subCategory));
    return Array.from(types);
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const categoryMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const typeMatch = selectedType === 'All' || p.subCategory === selectedType;
      const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && typeMatch && searchMatch;
    });
  }, [selectedCategory, selectedType, searchQuery]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    if (!selectedProduct) setIsCartOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onSearch={setSearchQuery}
      />

      <main className="flex-1">
        <Hero />

        <section id="shop" className="max-w-7xl mx-auto px-6 py-24 scroll-mt-20">
          <div className="flex flex-col gap-16 mb-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-xl">
                <span className="text-amber-600 font-black text-xs tracking-[0.4em] uppercase mb-4 block">Shop By Curated List</span>
                <h2 className="text-5xl md:text-6xl font-serif font-black text-gray-950 mb-6 leading-tight">Elite Furniture <br /> Collections</h2>
                <p className="text-gray-400 font-medium leading-relaxed">
                  Filter by category and style to find the perfect piece for your architectural vision.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 p-2 bg-gray-50 rounded-[2rem] border border-gray-100 shadow-inner overflow-x-auto no-scrollbar">
                {(['All', 'Beds', 'Sofas'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setSelectedType('All'); }}
                    className={`px-10 py-4 rounded-2xl text-xs font-black tracking-widest uppercase transition-all whitespace-nowrap ${selectedCategory === cat
                      ? 'bg-amber-900 text-white shadow-xl scale-105'
                      : 'text-gray-400 hover:text-amber-900 hover:bg-white'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Sub-Category Sliders */}
            {selectedCategory !== 'All' && (
              <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom duration-500">
                <div className="flex items-center gap-3">
                  <SlidersHorizontal size={16} className="text-amber-600" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Refine by Style</span>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-4 -mx-2 px-2">
                  <button
                    onClick={() => setSelectedType('All')}
                    className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border whitespace-nowrap ${selectedType === 'All'
                      ? 'bg-amber-950 border-amber-950 text-white shadow-lg'
                      : 'bg-white border-gray-100 text-gray-500 hover:border-amber-600 hover:text-amber-600'
                      }`}
                  >
                    View All {selectedCategory}
                  </button>
                  {availableTypes.map(type => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border whitespace-nowrap ${selectedType === type
                        ? 'bg-amber-950 border-amber-950 text-white shadow-lg'
                        : 'bg-white border-gray-100 text-gray-500 hover:border-amber-600 hover:text-amber-600'
                        }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-12 sm:gap-16">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onClick={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="py-40 text-center bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-100">
              <div className="inline-block p-10 bg-white rounded-full mb-10 shadow-xl">
                <Search size={64} className="text-gray-100 stroke-[1]" />
              </div>
              <h3 className="text-3xl font-serif font-black text-gray-900 mb-4">No matching masterpieces</h3>
              <p className="text-gray-400 max-w-sm mx-auto font-medium">We couldn't find any results for your current filters. Try refining your selection or search.</p>
              <button
                onClick={() => { setSelectedCategory('All'); setSelectedType('All'); setSearchQuery(''); }}
                className="mt-10 px-10 py-5 bg-amber-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all active:scale-95 shadow-xl"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </section>

        <section id="custom" className="bg-amber-950 py-32 px-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-900/20 rounded-full blur-[120px] -mr-40 -mt-40"></div>
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 relative z-10">
            <div className="group">
              <div className="w-20 h-20 bg-amber-900/30 backdrop-blur rounded-[2rem] flex items-center justify-center text-amber-500 mb-8 border border-amber-800 transition-all group-hover:scale-110 group-hover:bg-amber-800 group-hover:text-white">
                <Truck size={36} />
              </div>
              <h4 className="text-2xl font-serif font-bold text-white mb-4">Artisan Logistic</h4>
              <p className="text-amber-200/60 font-medium leading-relaxed">Our dedicated white-glove team ensures every masterpiece arrives in pristine condition, professionally installed in your sanctuary.</p>
            </div>
            <div className="group">
              <div className="w-20 h-20 bg-amber-900/30 backdrop-blur rounded-[2rem] flex items-center justify-center text-amber-500 mb-8 border border-amber-800 transition-all group-hover:scale-110 group-hover:bg-amber-800 group-hover:text-white">
                <Star size={36} />
              </div>
              <h4 className="text-2xl font-serif font-bold text-white mb-4">Legacy Warranty</h4>
              <p className="text-amber-200/60 font-medium leading-relaxed">Each creation is numbered and accompanied by a certificate of authenticity, backed by a lifetime structurally-sound guarantee.</p>
            </div>
            <div className="group">
              <div className="w-20 h-20 bg-amber-900/30 backdrop-blur rounded-[2rem] flex items-center justify-center text-amber-500 mb-8 border border-amber-800 transition-all group-hover:scale-110 group-hover:bg-amber-800 group-hover:text-white">
                <Info size={36} />
              </div>
              <h4 className="text-2xl font-serif font-bold text-white mb-4">Design Concierge</h4>
              <p className="text-amber-200/60 font-medium leading-relaxed">Unlock complimentary access to our interior architectural consultants for bespoke spatial planning and material coordination.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white text-gray-950 py-32 px-6 border-t border-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-2">
              <div className="text-4xl font-serif font-black mb-10 tracking-tighter text-amber-900">LUX<span className="text-gray-950">DECOR</span></div>
              <p className="text-gray-400 max-w-md leading-relaxed mb-12 font-medium">
                The global benchmark for architectural furniture. We curate the intersection of structural integrity and aesthetic purity for the world's most distinguished interiors.
              </p>
              <div className="flex gap-6">
                {['Instagram', 'Pinterest', 'Vogue', 'ArchDigest'].map(social => (
                  <span key={social} className="text-[10px] font-black uppercase tracking-widest text-amber-900 border-b border-amber-200 pb-1 cursor-pointer hover:border-amber-900 transition-all">{social}</span>
                ))}
              </div>
            </div>
            <div>
              <h5 className="text-xs font-black uppercase tracking-[0.3em] text-gray-900 mb-10">Collections</h5>
              <ul className="space-y-6 text-gray-400 font-bold text-sm">
                <li><a href="#" className="hover:text-amber-900 transition-colors uppercase tracking-widest">Master Bed Suites</a></li>
                <li><a href="#" className="hover:text-amber-900 transition-colors uppercase tracking-widest">Grand Living Areas</a></li>
                <li><a href="#" className="hover:text-amber-900 transition-colors uppercase tracking-widest">Executive Recliners</a></li>
                <li><a href="#" className="hover:text-amber-900 transition-colors uppercase tracking-widest">Lounge Systems</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-black uppercase tracking-[0.3em] text-gray-900 mb-10">Heritage</h5>
              <ul className="space-y-6 text-gray-400 font-bold text-sm">
                <li><a href="#" className="hover:text-amber-900 transition-colors uppercase tracking-widest">The Atelier</a></li>
                <li><a href="#" className="hover:text-amber-900 transition-colors uppercase tracking-widest">Global Showrooms</a></li>
                <li><a href="#" className="hover:text-amber-900 transition-colors uppercase tracking-widest">Sustainability</a></li>
                <li><a href="#" className="hover:text-amber-900 transition-colors uppercase tracking-widest">Contact Support</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              &copy; {new Date().getFullYear()} LUXDECOR Premium Furnishings. Defined by Excellence.
            </p>
            <div className="flex gap-10">
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest cursor-pointer hover:text-gray-900 transition-colors">Privacy Policy</span>
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest cursor-pointer hover:text-gray-900 transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
      />
    </div>
  );
}
