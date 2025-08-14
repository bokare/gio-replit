import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { GradientText } from "@/components/ui/gradient-text";
import { COMPANY_INFO } from "@/lib/constants";

export function Header() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-dark-bg/90 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary flex items-center justify-center">
              <i className="fas fa-code text-white text-lg"></i>
            </div>
            <span className="text-xl font-bold">
              <GradientText>{COMPANY_INFO.name}</GradientText>
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link 
                key={item.href}
                href={item.href}
                className={`transition-colors duration-300 ${
                  location === item.href 
                    ? 'text-white' 
                    : 'text-gray-300 hover:text-white'
                }`}
                data-testid={`link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" data-testid="link-contact">
              <Button className="btn-primary px-6 py-2 rounded-full text-white font-medium">
                Contact Us
              </Button>
            </Link>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-800 animate-slide-up">
            <div className="flex flex-col space-y-4">
              {navigation.map((item, index) => (
                <Link 
                  key={item.href}
                  href={item.href}
                  className={`transition-all duration-300 transform hover:translate-x-2 ${
                    location === item.href 
                      ? 'text-white' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`mobile-link-${item.label.toLowerCase()}`}
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} data-testid="mobile-link-contact">
                <Button className="btn-primary px-6 py-2 rounded-full text-white font-medium w-full transform hover:scale-105 transition-all duration-300" style={{animationDelay: '0.6s'}}>
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
