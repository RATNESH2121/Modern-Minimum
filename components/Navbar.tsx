import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/Button';
import { NavItem } from '../types';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#stats' },
  { label: 'New Patients', href: '#faq' },
];

const ToothIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M7 2C4 2 2 5 2 9C2 14 5 17 6 22H11V16C11 15.4 11.4 15 12 15C12.6 15 13 15.4 13 16V22H18C19 17 22 14 22 9C22 5 20 2 17 2C15 2 13 4 12 4C11 4 9 2 7 2Z" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/70 py-3 shadow-sm' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
            <ToothIcon className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
            Lumina<span className="font-light text-slate-500">Dental</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-sm font-semibold text-slate-600 hover:text-cyan-600 transition-colors"
            >
              {item.label}
            </a>
          ))}
          
          <div className="h-6 w-px bg-slate-200 mx-2" />
          
          <a href="tel:5551234567" className="flex items-center gap-2 text-slate-700 font-bold hover:text-cyan-600 transition-colors">
            <div className="w-8 h-8 rounded-full bg-cyan-50 flex items-center justify-center text-cyan-600">
                <Phone size={14} />
            </div>
            <span className="text-sm">(555) 123-4567</span>
          </a>

          <Button variant="gradient" size="sm" onClick={onBookClick}>
            Book Visit
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-600 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col gap-4 shadow-xl md:hidden animate-fade-in">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-lg font-medium text-slate-600 py-2 border-b border-slate-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
           <a href="tel:5551234567" className="flex items-center gap-2 text-slate-900 font-bold py-2">
            <Phone size={18} className="text-cyan-600"/>
            (555) 123-4567
          </a>
          <Button variant="gradient" fullWidth onClick={() => {
            setMobileMenuOpen(false);
            onBookClick();
          }}>
            Book Now
          </Button>
        </div>
      )}
    </nav>
  );
};