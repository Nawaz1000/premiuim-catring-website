"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ShoppingCart, Menu as MenuIcon, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-white/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link href="/" className={`text-2xl font-bold font-display ${isScrolled || isMobileMenuOpen ? 'text-primary' : 'text-white'}`}>
          CATERING<span className="text-secondary">PREMIUM</span>
        </Link>
        
        <div className={`hidden md:flex gap-8 font-medium ${isScrolled || isMobileMenuOpen ? 'text-gray-800' : 'text-white'}`}>
          <Link href="#home" className="hover:text-secondary transition">Home</Link>
          <Link href="#menu" className="hover:text-secondary transition">Menu</Link>
          <Link href="#about" className="hover:text-secondary transition">About Us</Link>
          <Link href="#contact" className="hover:text-secondary transition">Contact</Link>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <button 
            onClick={() => setIsCartOpen(true)}
            className={`relative p-2 transition ${isScrolled || isMobileMenuOpen ? 'text-primary' : 'text-white hover:text-secondary'}`}
          >
            <ShoppingCart className="w-6 h-6" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-black text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {cartItems.length}
              </span>
            )}
          </button>
          
          <button className="hidden sm:block bg-secondary text-black px-6 py-2 rounded-full font-bold hover:scale-105 transition shadow-lg">
            Order Now
          </button>

          {/* Hamburger Menu Icon */}
          <button 
            className={`md:hidden p-2 transition ${isScrolled || isMobileMenuOpen ? 'text-primary' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-xl py-6 px-6 flex flex-col gap-6 text-xl font-bold font-display border-t border-gray-100">
          <Link href="#home" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 hover:text-primary transition">Home</Link>
          <Link href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 hover:text-primary transition">Menu</Link>
          <Link href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 hover:text-primary transition">About Us</Link>
          <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 hover:text-primary transition">Contact</Link>
        </div>
      )}
    </nav>
  );
}

