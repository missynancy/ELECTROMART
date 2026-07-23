import React, { useState, useEffect } from 'react';
import { ShoppingBag, Zap, Menu, X, Search, PhoneCall, Mail } from 'lucide-react';
import { CartProvider, useCart } from '../context/CartContext';

const NavbarContent: React.FC = () => {
  const { getCartCount, config, setCheckoutMode } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState('/');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);
    }
  }, []);

  const cartCount = getCartCount();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop Catalog', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && currentPath === '/') return true;
    if (path !== '/' && currentPath.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 bg-[#0B0F17]/90 backdrop-blur-md">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-purple-950 px-4 py-1.5 text-xs text-slate-300 border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="font-medium text-cyan-300">Fast Dispatch Available</span>
            <span className="hidden md:inline text-slate-400">| Free Shipping on orders over $150</span>
          </div>
          <div className="flex items-center space-x-4">
            {/* Swappable Config Switcher in Header */}
            <div className="flex items-center space-x-1.5 bg-slate-800/80 rounded-full px-2.5 py-0.5 border border-slate-700">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Mode:</span>
              <button
                onClick={() => setCheckoutMode('whatsapp')}
                className={`text-[10px] px-2 py-0.5 rounded-full transition-all flex items-center gap-1 ${
                  config.checkoutMode === 'whatsapp'
                    ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Switch to WhatsApp direct checkout"
              >
                <PhoneCall className="w-2.5 h-2.5" /> WhatsApp
              </button>
              <button
                onClick={() => setCheckoutMode('email')}
                className={`text-[10px] px-2 py-0.5 rounded-full transition-all flex items-center gap-1 ${
                  config.checkoutMode === 'email'
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Switch to Form-to-Email endpoint checkout"
              >
                <Mail className="w-2.5 h-2.5" /> Email Form
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2.5 group">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-glow-cyan transition-transform group-hover:scale-105">
              <Zap className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              ELECTRO<span className="text-cyan-400">MART</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <a
              href="/shop"
              className="p-2 text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 rounded-lg transition-colors"
              title="Search Catalog"
            >
              <Search className="w-5 h-5" />
            </a>

            <a
              href="/cart"
              className="relative p-2 text-slate-200 hover:text-cyan-400 bg-slate-800/70 border border-slate-700/80 rounded-xl transition-all hover:border-cyan-500/40 flex items-center gap-2 group"
            >
              <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline text-xs font-semibold">Cart</span>
              {cartCount > 0 && (
                <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-slate-950 bg-cyan-400 rounded-full shadow-glow-cyan">
                  {cartCount}
                </span>
              )}
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#0B0F17]/95 px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                isActive(link.path)
                  ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-800 flex flex-col space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase px-3">Checkout Mode</span>
            <div className="grid grid-cols-2 gap-2 px-3">
              <button
                onClick={() => {
                  setCheckoutMode('whatsapp');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-bold text-center border ${
                  config.checkoutMode === 'whatsapp'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700'
                }`}
              >
                WhatsApp Direct
              </button>
              <button
                onClick={() => {
                  setCheckoutMode('email');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-bold text-center border ${
                  config.checkoutMode === 'email'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700'
                }`}
              >
                Form-to-Email
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export const Navbar: React.FC = () => {
  return (
    <CartProvider>
      <NavbarContent />
    </CartProvider>
  );
};

export default Navbar;
