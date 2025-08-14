import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${
      isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4 pointer-events-none'
    }`}>
      <Button
        onClick={scrollToTop}
        className="w-12 h-12 rounded-full bg-cosmic-primary hover:bg-cosmic-secondary text-white shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
        data-testid="button-scroll-to-top"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cosmic-primary to-cosmic-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <i className="fas fa-arrow-up relative z-10 group-hover:scale-110 transition-transform duration-300"></i>
      </Button>
    </div>
  );
}