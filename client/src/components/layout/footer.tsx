import { Link } from "wouter";
import { GradientText } from "@/components/ui/gradient-text";
import { COMPANY_INFO } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-dark-secondary border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary flex items-center justify-center">
                <i className="fas fa-code text-white text-lg"></i>
              </div>
              <span className="text-xl font-bold">
                <GradientText>{COMPANY_INFO.name}</GradientText>
              </span>
            </div>
            <p className="text-gray-custom mb-6">
              Delivering scalable web and mobile app development services 
              that transform businesses worldwide.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-cosmic-primary/20 flex items-center justify-center text-cosmic-primary hover:bg-cosmic-primary hover:text-white transition-all duration-300"
                data-testid="link-facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-cosmic-primary/20 flex items-center justify-center text-cosmic-primary hover:bg-cosmic-primary hover:text-white transition-all duration-300"
                data-testid="link-twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-cosmic-primary/20 flex items-center justify-center text-cosmic-primary hover:bg-cosmic-primary hover:text-white transition-all duration-300"
                data-testid="link-linkedin"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-cosmic-primary/20 flex items-center justify-center text-cosmic-primary hover:bg-cosmic-primary hover:text-white transition-all duration-300"
                data-testid="link-github"
              >
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-website">Website Creation</Link></li>
              <li><Link href="/services" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-software">Custom Software</Link></li>
              <li><Link href="/services" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-fullstack">Full Stack Solutions</Link></li>
              <li><Link href="/services" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-erp">ERP Solutions</Link></li>
              <li><Link href="/services" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-mobile">Mobile Apps</Link></li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-about">About Us</Link></li>
              <li><Link href="/portfolio" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-portfolio">Portfolio</Link></li>
              <li><Link href="/blog" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-blog">Blog</Link></li>
              <li><a href="#" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-careers">Careers</a></li>
              <li><Link href="/contact" className="text-gray-custom hover:text-white transition-colors duration-300" data-testid="footer-link-contact">Contact</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-3">
              <li className="text-gray-custom">{COMPANY_INFO.contact.email}</li>
              <li className="text-gray-custom">{COMPANY_INFO.contact.phone}</li>
              <li className="text-gray-custom">{COMPANY_INFO.contact.location}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-custom">
            © 2024 {COMPANY_INFO.name}. All rights reserved. | 
            Scalable Web and Mobile App Development Services
          </p>
        </div>
      </div>
    </footer>
  );
}
