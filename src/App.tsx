import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, MapPin, Search, ChevronRight, Instagram, Twitter, Youtube, Facebook, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { Link, Routes, Route, useLocation, useParams } from 'react-router-dom';
import { cn } from './lib/utils';
import { PRODUCTS, type Product } from './constants';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', path: '/products' },
    { name: 'Flavors', path: '/flavors' },
    { name: 'Campaigns', path: '/campaigns' },
    { name: 'Store Locator', path: '/stores' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-dr-dark/90 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-dr-maroon rounded-full flex items-center justify-center font-display font-black text-xl italic tracking-tighter">
            DP
          </div>
          <span className="font-display text-2xl tracking-tighter uppercase hidden sm:block">Dr Pepper</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-sm font-medium uppercase tracking-widest hover:text-dr-red transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Search size={20} />
          </button>
          <Link to="/merch" className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
            <ShoppingBag size={20} />
            <span className="absolute top-0 right-0 w-4 h-4 bg-dr-red text-[10px] flex items-center justify-center rounded-full">2</span>
          </Link>
          <button 
            className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link 
            to="/stores" 
            className="hidden lg:flex items-center gap-2 bg-dr-maroon hover:bg-dr-red px-5 py-2 rounded-full text-sm font-bold uppercase transition-all transform hover:scale-105"
          >
            <MapPin size={16} />
            Find Near You
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-dr-dark border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="text-xl font-display uppercase tracking-tighter"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/stores" 
              className="flex items-center justify-center gap-2 bg-dr-maroon p-4 rounded-xl text-lg font-bold uppercase"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <MapPin size={20} />
              Find Near You
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dr-dark border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-dr-maroon rounded-full flex items-center justify-center font-display font-black text-2xl italic tracking-tighter">
              DP
            </div>
            <span className="font-display text-3xl tracking-tighter uppercase">Dr Pepper</span>
          </div>
          <p className="text-white/60 leading-relaxed">
            The unique blend of 23 flavors that has been refreshing the world since 1885. Bold, mysterious, and always original.
          </p>
          <div className="flex gap-4">
            {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-dr-maroon hover:border-dr-maroon transition-all">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-lg mb-6">Explore</h4>
          <ul className="space-y-4 text-white/60">
            <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link to="/flavors" className="hover:text-white transition-colors">The 23 Flavors</Link></li>
            <li><Link to="/campaigns" className="hover:text-white transition-colors">Campaigns</Link></li>
            <li><Link to="/merch" className="hover:text-white transition-colors">Merch Shop</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg mb-6">Company</h4>
          <ul className="space-y-4 text-white/60">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg">Join the Pack</h4>
          <p className="text-white/60">Get exclusive drops, flavor news, and special offers delivered to your inbox.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white/5 border border-white/10 rounded-full px-4 py-2 flex-1 focus:outline-none focus:border-dr-red"
            />
            <button className="bg-dr-maroon hover:bg-dr-red p-2 rounded-full transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/40">
        <p>© 2026 Dr Pepper/Seven Up, Inc. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Terms of Use</a>
          <a href="#" className="hover:text-white">Accessibility</a>
          <a href="#" className="hover:text-white">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-dr-dark/20 via-dr-dark/60 to-dr-dark z-10" />
          <img 
            src="https://images.unsplash.com/photo-1543253687-c931c8e01820?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-40"
            alt="Hero Background"
          />
          {/* Animated Fizz Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: '100%', x: `${Math.random() * 100}%`, opacity: 0 }}
                animate={{ 
                  y: '-10%', 
                  opacity: [0, 1, 0],
                  scale: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 3 + Math.random() * 5, 
                  repeat: Infinity, 
                  delay: Math.random() * 5 
                }}
                className="absolute w-2 h-2 bg-white/20 rounded-full blur-[1px]"
              />
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-dr-maroon/20 border border-dr-maroon/50 px-4 py-1 rounded-full text-dr-red font-bold text-xs uppercase tracking-widest">
              <Star size={12} fill="currentColor" />
              Est. 1885 | The Original
            </div>
            <h1 className="text-6xl md:text-8xl leading-[0.9] tracking-tighter">
              The One You <br />
              <span className="text-gradient">Deserve.</span>
            </h1>
            <p className="text-xl text-white/70 max-w-lg leading-relaxed">
              23 mysterious flavors blended into one legendary sip. It's not just a soda, it's a personality. Are you a Pepper?
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/products" 
                className="bg-dr-maroon hover:bg-dr-red text-white px-8 py-4 rounded-full text-lg font-bold uppercase tracking-tighter transition-all transform hover:scale-105 flex items-center gap-2"
              >
                Explore Flavors
                <ChevronRight size={20} />
              </Link>
              <Link 
                to="/stores" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full text-lg font-bold uppercase tracking-tighter transition-all border border-white/10"
              >
                Find Near You
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-dr-maroon/20 blur-[120px] rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800" 
              alt="Dr Pepper Can" 
              className="relative z-10 w-full max-w-md mx-auto drop-shadow-[0_35px_35px_rgba(113,31,37,0.5)]"
            />
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-dr-dark relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Years of Flavor', value: '140+' },
              { label: 'Unique Flavors', value: '23' },
              { label: 'Global Fans', value: '100M+' },
              { label: 'Countries', value: '50+' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-2"
              >
                <div className="text-4xl md:text-5xl font-display text-dr-red">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-white/40 font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl tracking-tighter">Choose Your <br />Character.</h2>
              <p className="text-white/60 max-w-md">From the original classic to smooth cream soda, there's a Dr Pepper for every mood.</p>
            </div>
            <Link to="/products" className="text-dr-red font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
              View All Products <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-dr-gray rounded-3xl overflow-hidden border border-white/5 hover:border-dr-maroon/50 transition-all"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dr-dark via-transparent to-transparent opacity-60" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-2xl tracking-tighter">{product.name}</h3>
                    <p className="text-xs text-white/60 uppercase tracking-widest font-bold">{product.tagline}</p>
                  </div>
                  <Link 
                    to={`/product/${product.id}`} 
                    className="w-full bg-white text-dr-dark py-3 rounded-full text-sm font-bold uppercase tracking-tighter flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0"
                  >
                    Try It Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Quiz Teaser */}
      <section className="py-32 px-6 bg-dr-maroon relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <h2 className="text-5xl md:text-7xl tracking-tighter">Which Flavor <br />Are You?</h2>
          <p className="text-xl text-white/80 leading-relaxed">
            Our 23 flavors are as unique as you are. Take the quiz to find your perfect match and unlock a special discount.
          </p>
          <Link 
            to="/quiz" 
            className="inline-flex bg-white text-dr-maroon px-10 py-5 rounded-full text-xl font-bold uppercase tracking-tighter hover:bg-dr-dark hover:text-white transition-all transform hover:scale-105"
          >
            Start the Quiz
          </Link>
        </div>
      </section>

      {/* Campaign Highlight */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto bg-dr-gray rounded-[40px] overflow-hidden grid lg:grid-cols-2 items-center border border-white/5">
          <div className="p-12 md:p-20 space-y-8">
            <div className="inline-block bg-dr-red px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em]">Limited Edition</div>
            <h2 className="text-5xl md:text-7xl tracking-tighter leading-none">Dark Berry <br />Is Back.</h2>
            <p className="text-lg text-white/60 leading-relaxed">
              The fan favorite has returned for a limited time. A mysterious blend of dark berries meets the classic 23 flavors. Get it before it's gone.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-3xl font-display">04:12:55</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Time Remaining</span>
              </div>
              <button className="bg-white text-dr-dark px-8 py-4 rounded-full font-bold uppercase tracking-tighter hover:bg-dr-red hover:text-white transition-all">
                Shop Now
              </button>
            </div>
          </div>
          <div className="h-full min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&q=80&w=1200" 
              alt="Limited Edition" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Social Feed */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl tracking-tighter">#DrPepperPack</h2>
            <p className="text-white/60">Show us how you Pepper. Tag us for a chance to be featured.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 0.98 }}
                className="aspect-square bg-dr-gray rounded-2xl overflow-hidden relative group cursor-pointer"
              >
                <img 
                  src={`https://picsum.photos/seed/drpepper${i}/600/600`} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  alt="Social Post"
                />
                <div className="absolute inset-0 bg-dr-maroon/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram size={32} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ProductsPage = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl tracking-tighter">The Lineup.</h1>
          <p className="text-xl text-white/60 max-w-2xl">Every flavor tells a story. Find the one that speaks to you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="bg-dr-gray rounded-[32px] p-8 border border-white/5 space-y-8 group hover:border-dr-maroon/50 transition-all">
              <div className="aspect-square rounded-2xl overflow-hidden bg-dr-dark/50 flex items-center justify-center p-8">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl tracking-tighter">{product.name}</h3>
                    <p className="text-dr-red font-bold text-xs uppercase tracking-widest">{product.tagline}</p>
                  </div>
                  <div className="bg-white/5 px-3 py-1 rounded-full text-xs font-bold">{product.nutrition.calories} Cal</div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{product.description}</p>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.slice(0, 3).map(f => (
                    <span key={f} className="text-[10px] bg-white/5 px-2 py-1 rounded-md uppercase tracking-widest">{f}</span>
                  ))}
                </div>
                <div className="pt-4 flex gap-4">
                  <button className="flex-1 bg-dr-maroon hover:bg-dr-red py-3 rounded-full font-bold uppercase tracking-tighter transition-all">
                    Find Near You
                  </button>
                  <button className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/5 transition-all">
                    <ShoppingBag size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const StoreLocator = () => {
  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 h-[700px]">
        <div className="space-y-8 overflow-y-auto pr-4 custom-scrollbar">
          <div className="space-y-4">
            <h1 className="text-5xl tracking-tighter">Find Your <br />Flavor.</h1>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
              <input 
                type="text" 
                placeholder="Enter Zip Code or City" 
                className="w-full bg-dr-gray border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-dr-red"
              />
            </div>
          </div>

          <div className="space-y-4">
            {[
              { name: 'Target Supercenter', address: '123 Flavor Ave, Dallas, TX', dist: '0.8 mi', open: true },
              { name: '7-Eleven', address: '456 Pepper St, Dallas, TX', dist: '1.2 mi', open: true },
              { name: 'Walmart Neighborhood Market', address: '789 Soda Blvd, Dallas, TX', dist: '2.5 mi', open: false },
              { name: 'Kroger', address: '101 Fizz Rd, Dallas, TX', dist: '3.1 mi', open: true },
            ].map((store, i) => (
              <div key={i} className="bg-dr-gray p-6 rounded-2xl border border-white/5 hover:border-dr-maroon transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl tracking-tighter group-hover:text-dr-red transition-colors">{store.name}</h3>
                  <span className="text-xs font-bold text-white/40">{store.dist}</span>
                </div>
                <p className="text-sm text-white/60 mb-4">{store.address}</p>
                <div className="flex justify-between items-center">
                  <span className={cn("text-[10px] font-bold uppercase tracking-widest flex items-center gap-1", store.open ? "text-green-500" : "text-red-500")}>
                    <CheckCircle2 size={12} />
                    {store.open ? 'Open Now' : 'Closed'}
                  </span>
                  <button className="text-xs font-bold uppercase tracking-widest text-dr-red hover:underline">Directions</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-dr-gray rounded-[40px] overflow-hidden border border-white/10 relative">
          <div className="absolute inset-0 bg-[url('https://api.maptiler.com/maps/darkmatter/static/-96.797,32.776,12/800x800.png?key=get_your_own_key')] bg-cover bg-center opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-12 h-12 bg-dr-maroon rounded-full flex items-center justify-center animate-pulse shadow-[0_0_30px_rgba(113,31,37,0.8)]">
                <div className="w-4 h-4 bg-white rounded-full" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const QuizPage = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<Product | null>(null);

  const questions = [
    {
      q: "How do you start your day?",
      options: [
        { text: "With a bold kick", value: "original" },
        { text: "Something smooth and sweet", value: "cream-soda" },
        { text: "Refreshing and light", value: "zero-sugar" },
        { text: "A burst of fruit", value: "cherry" }
      ]
    },
    {
      q: "What's your ideal weekend vibe?",
      options: [
        { text: "Gaming with the squad", value: "zero-sugar" },
        { text: "Chilling at a music fest", value: "original" },
        { text: "Movie marathon with snacks", value: "cream-soda" },
        { text: "Outdoor adventure", value: "cherry" }
      ]
    },
    {
      q: "Pick a flavor profile:",
      options: [
        { text: "Complex & Spicy", value: "original" },
        { text: "Rich & Velvety", value: "cream-soda" },
        { text: "Crisp & Clean", value: "zero-sugar" },
        { text: "Sweet & Tangy", value: "cherry" }
      ]
    }
  ];

  const handleAnswer = (val: string) => {
    const newAnswers = [...answers, val];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Simple logic: most frequent answer
      const counts: Record<string, number> = {};
      newAnswers.forEach(a => counts[a] = (counts[a] || 0) + 1);
      const winner = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
      setResult(PRODUCTS.find(p => p.id === winner) || PRODUCTS[0]);
    }
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen flex items-center justify-center">
      <div className="max-w-2xl w-full bg-dr-gray rounded-[40px] p-8 md:p-12 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
          <motion.div 
            className="h-full bg-dr-red" 
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-dr-red font-bold uppercase tracking-widest text-xs">Question {step + 1} of {questions.length}</span>
                <h2 className="text-4xl tracking-tighter">{questions[step].q}</h2>
              </div>
              <div className="grid gap-4">
                {questions[step].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(opt.value)}
                    className="w-full text-left p-6 rounded-2xl bg-dr-dark border border-white/5 hover:border-dr-maroon hover:bg-dr-maroon/10 transition-all group flex justify-between items-center"
                  >
                    <span className="text-lg font-medium">{opt.text}</span>
                    <ChevronRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8"
            >
              <div className="space-y-2">
                <span className="text-dr-red font-bold uppercase tracking-widest text-xs">Your Match Found!</span>
                <h2 className="text-5xl tracking-tighter">You're a {result.name} Pepper.</h2>
              </div>
              <div className="aspect-square max-w-[250px] mx-auto rounded-3xl overflow-hidden bg-dr-dark p-6">
                <img src={result.image} alt={result.name} className="w-full h-full object-contain" />
              </div>
              <p className="text-white/60 leading-relaxed">{result.description}</p>
              <div className="flex gap-4">
                <Link to="/stores" className="flex-1 bg-dr-maroon hover:bg-dr-red py-4 rounded-full font-bold uppercase tracking-tighter">Find Near Me</Link>
                <button onClick={() => { setStep(0); setAnswers([]); setResult(null); }} className="px-8 border border-white/10 rounded-full hover:bg-white/5 transition-all">Retry</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const FlavorsPage = () => {
  const flavors = [
    "Cherry", "Vanilla", "Licorice", "Amaretto", "Almond", "Molasses", "Blackberry", "Apricot", "Caramel", "Pepper", "Anise", "Sarsaparilla", "Ginger", "Lemon", "Plum", "Orange", "Nutmeg", "Cardamom", "Allspice", "Coriander", "Juniper", "Birch", "Prune"
  ];

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <h1 className="text-6xl md:text-9xl tracking-tighter">23 Flavors.</h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">A mysterious blend that has kept the world guessing since 1885. Can you taste them all?</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {flavors.map((flavor, i) => (
            <motion.div
              key={flavor}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="aspect-square bg-dr-gray rounded-3xl border border-white/5 flex flex-col items-center justify-center p-6 text-center group cursor-help relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-dr-maroon opacity-0 group-hover:opacity-10 transition-opacity" />
              <div className="w-12 h-12 rounded-full bg-dr-maroon/20 flex items-center justify-center mb-4 group-hover:bg-dr-maroon transition-colors">
                <span className="font-display text-lg">{i + 1}</span>
              </div>
              <span className="font-bold uppercase tracking-tighter text-sm group-hover:text-dr-red transition-colors">{flavor}</span>
            </motion.div>
          ))}
        </div>

        <div className="bg-dr-maroon/20 border border-dr-maroon/50 rounded-[40px] p-12 md:p-20 text-center space-y-8">
          <h2 className="text-4xl md:text-6xl tracking-tighter">The Secret Formula.</h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto leading-relaxed">
            The exact recipe for Dr Pepper is kept in a vault at our headquarters in Plano, Texas. It's so secret, it's split into two halves, each kept in a separate safe deposit box in different banks.
          </p>
          <div className="flex justify-center gap-12">
            <div className="text-center">
              <div className="text-3xl font-display mb-1">2</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Safes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display mb-1">1</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Formula</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display mb-1">∞</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Mystery</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-dr-maroon/20 blur-[120px] rounded-full" />
          <img src={product.image} alt={product.name} className="relative z-10 w-full rounded-[40px] shadow-2xl" />
        </motion.div>

        <div className="space-y-10">
          <div className="space-y-4">
            <div className="inline-block bg-dr-red px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Featured Product</div>
            <h1 className="text-6xl md:text-8xl tracking-tighter leading-none">{product.name}</h1>
            <p className="text-2xl text-dr-red font-display italic tracking-tighter">{product.tagline}</p>
          </div>

          <p className="text-xl text-white/60 leading-relaxed">{product.description}</p>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-dr-gray p-6 rounded-2xl border border-white/5 text-center">
              <div className="text-2xl font-display mb-1">{product.nutrition.calories}</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Calories</div>
            </div>
            <div className="bg-dr-gray p-6 rounded-2xl border border-white/5 text-center">
              <div className="text-2xl font-display mb-1">{product.nutrition.sugar}</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Sugar</div>
            </div>
            <div className="bg-dr-gray p-6 rounded-2xl border border-white/5 text-center">
              <div className="text-2xl font-display mb-1">{product.nutrition.sodium}</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Sodium</div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest">Key Flavors</h4>
            <div className="flex flex-wrap gap-2">
              {product.flavors.map(f => (
                <span key={f} className="bg-dr-maroon/20 border border-dr-maroon/50 px-4 py-2 rounded-full text-sm">{f}</span>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-wrap gap-4">
            <Link to="/stores" className="bg-dr-maroon hover:bg-dr-red px-10 py-5 rounded-full text-xl font-bold uppercase tracking-tighter transition-all transform hover:scale-105">
              Find Near You
            </Link>
            <button className="bg-white/10 hover:bg-white/20 px-10 py-5 rounded-full text-xl font-bold uppercase tracking-tighter transition-all border border-white/10">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CampaignsPage = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl tracking-tighter">Campaigns.</h1>
          <p className="text-xl text-white/60 max-w-2xl">Join the movement. From college football to limited drops, see what's happening in the world of Pepper.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Fansville Season 7",
              desc: "The drama returns. Step into the town where everyone is a fan.",
              image: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&q=80&w=1200",
              cta: "Watch Now"
            },
            {
              title: "Turo x Dr Pepper",
              desc: "Hit the road with the ultimate flavor-mobile. Book your ride today.",
              image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200",
              cta: "Learn More"
            }
          ].map((camp, i) => (
            <div key={i} className="group relative rounded-[40px] overflow-hidden aspect-video border border-white/10">
              <img src={camp.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={camp.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-dr-dark via-dr-dark/20 to-transparent p-12 flex flex-col justify-end space-y-4">
                <h3 className="text-4xl tracking-tighter">{camp.title}</h3>
                <p className="text-white/70 max-w-md">{camp.desc}</p>
                <button className="w-fit bg-white text-dr-dark px-6 py-3 rounded-full font-bold uppercase tracking-tighter hover:bg-dr-red hover:text-white transition-all">
                  {camp.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h1 className="text-6xl md:text-8xl tracking-tighter leading-none">Since <br /><span className="text-dr-red">1885.</span></h1>
            <p className="text-xl text-white/60 leading-relaxed">
              Dr Pepper is the oldest major soft drink in the United States. It was first sold in Morrison's Old Corner Drug Store in Waco, Texas, by Charles Alderton.
            </p>
            <p className="text-lg text-white/50 leading-relaxed">
              Alderton wanted to create a drink that smelled like a drug store—a blend of all the fruit syrups and scents that filled the air. After numerous experiments, he hit upon the perfect blend of 23 flavors.
            </p>
            <div className="pt-4">
              <Link to="/flavors" className="bg-dr-maroon hover:bg-dr-red px-8 py-4 rounded-full font-bold uppercase tracking-tighter transition-all">Explore the History</Link>
            </div>
          </div>
          <div className="rounded-[40px] overflow-hidden border border-white/10 aspect-square">
            <img src="https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="History" />
          </div>
        </div>
      </div>
    </div>
  );
};

const MerchPage = () => {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl tracking-tighter">The Shop.</h1>
            <p className="text-xl text-white/60">Wear the flavor. Limited edition apparel and accessories.</p>
          </div>
          <div className="hidden md:flex gap-4">
            <button className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all uppercase text-xs font-bold tracking-widest">Apparel</button>
            <button className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all uppercase text-xs font-bold tracking-widest">Accessories</button>
            <button className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all uppercase text-xs font-bold tracking-widest">Collectibles</button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Vintage Logo Hoodie", price: "$55", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600" },
            { name: "23 Flavors Tee", price: "$28", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600" },
            { name: "Retro Cooler", price: "$85", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600" },
            { name: "Pepper Pack Cap", price: "$24", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=600" }
          ].map((item, i) => (
            <div key={i} className="group space-y-4">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-dr-gray border border-white/5 relative">
                <img src={item.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={item.name} />
                <button className="absolute bottom-4 left-4 right-4 bg-white text-dr-dark py-3 rounded-full font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  Add to Cart
                </button>
              </div>
              <div className="flex justify-between items-start px-2">
                <h3 className="font-bold tracking-tighter">{item.name}</h3>
                <span className="text-dr-red font-display">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const location = useLocation();
  const [showExitPopup, setShowExitPopup] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Show exit popup after 30 seconds for demo
    const timer = setTimeout(() => setShowExitPopup(true), 30000);
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <div className="min-h-screen bg-dr-dark selection:bg-dr-maroon selection:text-white">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/flavors" element={<FlavorsPage />} />
          <Route path="/campaigns" element={<CampaignsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/merch" element={<MerchPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/stores" element={<StoreLocator />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      
      <AnimatePresence>
        {showExitPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-dr-dark/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-dr-gray max-w-lg w-full rounded-[40px] p-12 relative border border-white/10 text-center space-y-8"
            >
              <button 
                className="absolute top-6 right-6 text-white/40 hover:text-white"
                onClick={() => setShowExitPopup(false)}
              >
                <X size={24} />
              </button>
              <div className="w-20 h-20 bg-dr-maroon rounded-full flex items-center justify-center mx-auto font-display font-black text-3xl italic tracking-tighter">
                DP
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl tracking-tighter">Don't Miss Out.</h2>
                <p className="text-white/60">Join the Pepper Pack and get 15% off your first merch order + exclusive flavor drops.</p>
              </div>
              <div className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-dr-dark border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-dr-red"
                />
                <button 
                  className="w-full bg-dr-maroon hover:bg-dr-red py-4 rounded-full font-bold uppercase tracking-tighter transition-all"
                  onClick={() => setShowExitPopup(false)}
                >
                  Get My Discount
                </button>
              </div>
              <p className="text-[10px] text-white/30 uppercase tracking-widest">By signing up you agree to our terms and privacy policy.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
