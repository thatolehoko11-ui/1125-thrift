/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, ShoppingCart, X, Plus, Minus, ArrowRight } from 'lucide-react';
import { PRODUCTS } from './data/products';
import { COLLECTIONS } from './data/collections';
import { Product, CartItem, Category } from './types';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [priceRange, setPriceRange] = useState<number>(500);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  // Scroll to top on category change to feel like a new page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedCategory]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesPrice = p.price <= priceRange;
      const matchesSize = !selectedSize || p.size === selectedSize;
      return matchesSearch && matchesCategory && matchesPrice && matchesSize;
    });
  }, [searchQuery, selectedCategory, priceRange, selectedSize]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  return (
    <div className="min-h-screen bg-brand-cream selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-brand-cream/90 backdrop-blur-xl border-b border-white/5 pt-6 pb-6">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center gap-12">
            <h1 className="text-xl font-bold tracking-tighter uppercase text-white cursor-pointer" onClick={() => setSelectedCategory('all')}>Room Eleven 25 <span className="font-light italic opacity-40 lowercase">thrift</span></h1>
            <div className="hidden md:flex gap-10 text-[10px] font-bold uppercase tracking-[0.3em]">
              <button 
                onClick={() => setSelectedCategory('all')} 
                className={`transition-all duration-300 ${selectedCategory === 'all' ? 'text-white' : 'opacity-40 hover:opacity-100'}`}
              >
                Home
              </button>
              <button 
                onClick={() => setSelectedCategory('hoodies')} 
                className={`transition-all duration-300 ${selectedCategory === 'hoodies' ? 'text-white' : 'opacity-40 hover:opacity-100'}`}
              >
                Hoodies
              </button>
              <button 
                onClick={() => setSelectedCategory('jeans')} 
                className={`transition-all duration-300 ${selectedCategory === 'jeans' ? 'text-white' : 'opacity-40 hover:opacity-100'}`}
              >
                Jeans
              </button>
              <button 
                onClick={() => setSelectedCategory('shirts')} 
                className={`transition-all duration-300 ${selectedCategory === 'shirts' ? 'text-white' : 'opacity-40 hover:opacity-100'}`}
              >
                Shirts
              </button>
              <button 
                onClick={() => setSelectedCategory('pants')} 
                className={`transition-all duration-300 ${selectedCategory === 'pants' ? 'text-white' : 'opacity-40 hover:opacity-100'}`}
              >
                Pants
              </button>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button key="search-btn" className="p-2 hover:text-white transition-colors opacity-60 hover:opacity-100"><Search size={18} /></button>
            <button 
              key="cart-btn"
              onClick={() => setIsCartOpen(true)} 
              className="flex items-center gap-2 p-2 hover:text-white transition-all opacity-60 hover:opacity-100 relative group"
            >
              <span className="text-[10px] uppercase tracking-widest font-bold">Bag ({cartCount.toString().padStart(2, '0')})</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        <AnimatePresence mode="wait">
          {selectedCategory === 'all' ? (
            <motion.div
              key="main-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Hero Section */}
              <section className="px-6 mb-24 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
                    <div id="hero-text-content">
                      <motion.span 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xs uppercase tracking-[0.3em] font-mono mb-4 block opacity-50"
                      >
                        Curated Archive Vol. 11.25
                      </motion.span>
                      <motion.h2 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.8 }}
                        className="leading-[0.82] mb-8 tracking-tighter"
                        style={{ fontFamily: 'Times New Roman, serif', fontStyle: 'normal', fontSize: '122px' }}
                      >
                        Timeless <br /> <span className="italic font-light">Thrift</span>
                      </motion.h2>
                      <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        transition={{ delay: 0.4 }}
                        className="text-lg max-w-sm leading-relaxed mb-8"
                      >
                        A premium collection of authenticated vintage streetwear and archive artifacts. Defined by texture, history, and form.
                      </motion.p>
                      <motion.a 
                        href="#shop"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] font-bold border-b border-white pb-2 group"
                      >
                        Explore Collection <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </motion.a>
                    </div>
                    <motion.div 
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                      className="aspect-[4/5] relative overflow-hidden rounded-sm border border-white/10"
                    >
                      <img 
                        src="https://images.unsplash.com/photo-1445205170230-053b83e2638c?auto=format&fit=crop&q=80&w=1200" 
                        alt="Editorial Fashion" 
                        className="object-cover w-full h-full grayscale-[20%] hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key={`category-${selectedCategory}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <section className="px-6 mb-24">
                <div className="max-w-7xl mx-auto">
                  <div className="relative aspect-[21/9] w-full overflow-hidden rounded-sm border border-white/10 mb-12 group">
                    <img 
                      src={COLLECTIONS[selectedCategory as Exclude<Category, 'all'>].heroImage} 
                      alt={selectedCategory} 
                      className="w-full h-full object-cover grayscale opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-cream" />
                    <div className="absolute bottom-12 left-12 max-w-2xl bg-brand-cream/10 backdrop-blur-sm p-8 rounded-sm border border-white/5">
                      <motion.span 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 mb-4 block text-white"
                      >
                        {COLLECTIONS[selectedCategory as Exclude<Category, 'all'>].subtitle}
                      </motion.span>
                      <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-6xl md:text-[6rem] font-serif italic mb-6 tracking-tighter text-white"
                        style={{ fontFamily: 'Times New Roman, serif' }}
                      >
                        {COLLECTIONS[selectedCategory as Exclude<Category, 'all'>].title}
                      </motion.h2>
                      <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        transition={{ delay: 0.5 }}
                        className="text-lg leading-relaxed max-w-lg text-white"
                      >
                        {COLLECTIONS[selectedCategory as Exclude<Category, 'all'>].description}
                      </motion.p>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Shop Section */}
        <section className="px-6 mb-24" id="shop">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 border-b border-white/10 pb-12">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 mb-2 block">Curation</span>
                <h3 className="text-5xl font-light text-white">Store Inventory <span className="italic opacity-20 font-serif lowercase">/ items</span></h3>
              </div>
              
              <div className="flex flex-wrap gap-8 items-center w-full md:w-auto">
                <div className="relative flex-grow md:flex-grow-0 min-w-[240px] group">
                  <input 
                    type="text" 
                    placeholder="SEARCH ARCHIVE..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 px-6 py-3 text-[10px] tracking-widest uppercase rounded-sm focus:outline-none focus:border-white/30 transition-all"
                  />
                  <Search size={14} className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:opacity-50" />
                </div>

                <div id="price-filter" className="flex flex-col gap-2 min-w-[150px]">
                  <span className="text-[9px] uppercase tracking-widest font-bold opacity-30">Max Price: ${priceRange}</span>
                  <input 
                    type="range" 
                    min="20" 
                    max="500" 
                    step="5" 
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="accent-white w-full cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
                  />
                </div>

                <div className="flex gap-2">
                  {['S', 'M', 'L', 'XL'].map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                      className={`w-10 h-10 flex items-center justify-center text-[10px] font-bold tracking-tighter transition-all border ${
                        selectedSize === size 
                          ? 'bg-white text-black border-white' 
                          : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredProducts.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.5 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-sm bg-white/5 border border-white/5 relative mb-6">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105 grayscale-[30%] group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
                    
                    {product.isNewArrival && (
                      <span className="absolute top-4 right-4 bg-white text-black text-[8px] px-3 py-1 font-bold uppercase tracking-widest shadow-xl">New Drop</span>
                    )}
                    {product.isPastCollection && (
                      <span className="absolute top-4 left-4 bg-zinc-800 text-white text-[8px] px-3 py-1 font-bold uppercase tracking-widest opacity-90 shadow-xl border border-white/10">Archive</span>
                    )}
                    
                    <button 
                      onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                      className="absolute bottom-0 w-full bg-white text-black py-4 text-[10px] font-bold tracking-[0.3em] uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-500 hover:bg-zinc-200"
                    >
                      Quick Add +
                    </button>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs text-white uppercase tracking-wider font-sans group-hover:text-white/80 transition-colors">{product.name}</h4>
                      <span className="text-xs font-mono font-medium opacity-60">${product.price.toFixed(2)}</span>
                    </div>
                    <p className="text-[10px] opacity-30 italic font-serif">
                      {product.category} / size {product.size}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-32 text-center flex flex-col items-center gap-6">
                <p className="text-2xl font-serif italic opacity-40">The archive appears to be empty for these parameters.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setPriceRange(500);
                    setSelectedSize(null);
                  }} 
                  className="text-[10px] uppercase tracking-[0.3em] font-bold py-3 px-8 border border-brand-ink/20 rounded-full hover:bg-brand-ink hover:text-white transition-all"
                >
                  Reset Curation
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Brand Story / Past Collections */}
        <section className="px-6 mb-24">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white/5 border border-white/5 rounded-[3rem] p-12 md:p-24 flex flex-col items-center text-center backdrop-blur-3xl">
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-20 mb-8">Archive Heritage</span>
              <h3 className="text-5xl md:text-8xl font-serif mb-12 italic text-white tracking-tighter">Past Collections</h3>
              <p className="text-lg md:text-xl max-w-2xl leading-relaxed opacity-40 mb-16 font-light">
                Room Eleven 25 was founded on the belief that clothing should tell a story. 
                Our past collections showcase the evolution of street-wear silhouettes.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                {[
                  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=600',
                  'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=600',
                  'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=600',
                  'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=600'
                ].map((img, i) => (
                  <div key={i} className="aspect-square rounded-sm overflow-hidden border border-white/10 group">
                    <img src={img} className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="px-6 py-32 bg-[#0d0d0d] text-white border-t border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-32">
            <div className="flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-30 mb-6">Direct channel</span>
              <h3 className="text-7xl font-light mb-10 tracking-tighter">Studio Inquiry <span className="italic opacity-30 font-serif lowercase">/ contact</span></h3>
              <p className="text-lg text-white/40 mb-16 max-w-md leading-relaxed font-light">
                Our specialists provide detailed provenance and authentication reports for every archive acquisition. 
              </p>
              <div className="space-y-10">
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-widest font-bold text-white/20 mb-3">Email Access</span>
                  <a href="mailto:studio@room1125.com" className="text-2xl font-light hover:text-white transition-all inline-block hover:translate-x-2">studio@room1125.com</a>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-widest font-bold text-white/20 mb-3">Community Hub</span>
                  <div className="flex gap-10 mt-2">
                    <a href="#" className="text-[10px] uppercase tracking-[0.2em] hover:text-white opacity-40 transition-opacity underline underline-offset-4 decoration-white/10">Instagram</a>
                    <a href="#" className="text-[10px] uppercase tracking-[0.2em] hover:text-white opacity-40 transition-opacity underline underline-offset-4 decoration-white/10">Discord</a>
                  </div>
                </div>
              </div>
            </div>
            <form className="space-y-12 bg-white/[0.02] p-16 rounded-sm border border-white/10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-12">
                <div className="flex flex-col gap-3 group">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-30 group-focus-within:opacity-100 transition-opacity">Full Identity</label>
                  <input type="text" className="bg-transparent border-b border-white/10 py-3 focus:border-white outline-none transition-all text-lg font-light placeholder:opacity-10 text-white" placeholder="COLLECTOR NAME" />
                </div>
                <div className="flex flex-col gap-3 group">
                  <label className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-30 group-focus-within:opacity-100 transition-opacity">Electronic Mail</label>
                  <input type="email" className="bg-transparent border-b border-white/10 py-3 focus:border-white outline-none transition-all text-lg font-light placeholder:opacity-10 text-white" placeholder="EMAIL@PROVIDER.COM" />
                </div>
              </div>
              <div className="flex flex-col gap-3 group">
                <label className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-30 group-focus-within:opacity-100 transition-opacity">Archive Message</label>
                <textarea rows={3} className="bg-transparent border-b border-white/10 py-3 focus:border-white outline-none transition-all resize-none text-lg font-light placeholder:opacity-10 text-white" placeholder="HOW CAN WE ASSIST?" />
              </div>
              <button className="bg-white text-black w-full py-5 rounded-sm uppercase tracking-[0.3em] font-bold text-[10px] hover:bg-zinc-200 transition-all transform hover:-translate-y-1 shadow-2xl flex items-center justify-center gap-4 group">
                Dispatch <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="px-8 py-24 bg-brand-cream border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="flex flex-col items-center md:items-start gap-4">
            <h1 className="text-xl font-bold tracking-tighter uppercase text-white">Room Eleven 25</h1>
            <p className="text-[9px] uppercase tracking-[0.3em] opacity-20 font-bold max-w-[240px] text-center md:text-left leading-relaxed">
              Timeless artifacts for discrete collectors and archivists.
            </p>
          </div>
          
          <div className="hidden md:flex flex-wrap justify-center gap-10 text-[9px] uppercase tracking-[0.3em] font-bold opacity-30">
            <a href="#" className="hover:opacity-100 transition-opacity">Dispatch</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Provenance</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Archives</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Legal</a>
          </div>

          <div className="text-[9px] uppercase tracking-[0.3em] font-bold opacity-20 font-mono">
            © 2024 ARCHIVE.11.25
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-brand-ink/60 backdrop-blur-md z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 40, stiffness: 300, mass: 1 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-[#0d0d0d] z-70 shadow-full flex flex-col border-l border-white/10"
            >
              <div className="px-16 py-12 border-b border-white/5 flex justify-between items-start">
                <div>
                  <h3 className="text-5xl font-light text-white tracking-tighter mb-2">Curated Bag</h3>
                  <span className="text-[9px] uppercase tracking-[0.4em] font-bold opacity-30 italic">Vol. 11.25 / Archive Review</span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)} 
                  className="p-4 hover:bg-white hover:text-black rounded-sm transition-all group border border-white/10"
                >
                  <X size={20} className="group-hover:rotate-90 transition-transform duration-500" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto px-16 py-12 space-y-12 custom-scrollbar">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center opacity-10 gap-8 text-center">
                    <div className="w-32 h-32 border border-white rounded-full flex items-center justify-center animate-pulse">
                      <ShoppingBag size={48} strokeWidth={0.5} />
                    </div>
                    <div className="space-y-4">
                      <p className="font-light italic text-4xl tracking-tighter">Archive is vacant.</p>
                      <p className="text-[9px] uppercase tracking-[0.4em] font-bold">Discover artifacts in our collection.</p>
                    </div>
                  </div>
                ) : (
                  cart.map(item => (
                    <motion.div 
                      layout
                      key={item.id} 
                      className="flex gap-10 group"
                    >
                      <div className="w-32 aspect-[3/4] bg-white/5 border border-white/10 rounded-sm overflow-hidden shrink-0 group-hover:scale-[1.02] transition-transform duration-700">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000" />
                      </div>
                      <div className="flex-grow flex flex-col justify-between py-1">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <h4 className="text-xl font-light text-white tracking-tight">{item.name}</h4>
                            <span className="text-sm font-mono font-medium opacity-40">${item.price.toFixed(2)}</span>
                          </div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-20">
                             {item.category} / size {item.size}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-6">
                          <div className="flex items-center bg-white/5 rounded-sm p-1 border border-white/10">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-2 hover:bg-white hover:text-black rounded-sm transition-all"><Minus size={12} /></button>
                            <span className="w-12 text-center text-[10px] font-mono font-bold text-white">{item.quantity.toString().padStart(2, '0')}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-2 hover:bg-white hover:text-black rounded-sm transition-all"><Plus size={12} /></button>
                          </div>
                          <button 
                            onClick={() => updateQuantity(item.id, -item.quantity)} 
                            className="text-[9px] uppercase tracking-[0.3em] font-bold opacity-20 hover:opacity-100 transition-all hover:text-red-400 flex items-center gap-2"
                          >
                            Purge <X size={10} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              <div className="px-16 py-12 bg-white/[0.01] border-t border-white/10 space-y-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-20">Total Value</span>
                    <span className="text-5xl font-light tracking-tighter text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-[9px] uppercase tracking-[0.4em] font-bold opacity-10 border-t border-white/5 pt-6">
                    <span>Provenance Check</span>
                    <span>Verified</span>
                  </div>
                </div>
                
                <button 
                  disabled={cart.length === 0}
                  className="w-full bg-white text-black py-6 rounded-sm uppercase tracking-[0.4em] font-bold text-[10px] disabled:opacity-5 disabled:cursor-not-allowed hover:bg-zinc-200 transition-all transform hover:-translate-y-1 shadow-2xl flex items-center justify-center gap-4 group"
                  onClick={() => alert('Checkout functionality is coming soon.')}
                >
                  Secure Acquisition <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
