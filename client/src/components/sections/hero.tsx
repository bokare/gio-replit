import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { GradientText } from "@/components/ui/gradient-text";
import { COMPANY_INFO } from "@/lib/constants";
import earthImageUrl from "@assets/Frame 1216401802_1755193914423.png";

export function Hero() {
  return (
    <section className="cosmic-bg min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Earth Background Image */}
      <div className="absolute inset-0 opacity-30">
        <img 
          src={earthImageUrl} 
          alt="Earth from space showing technological connectivity" 
          className="w-full h-full object-cover animate-pulse-slow"
        />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-slide-up">
            <GradientText>Scalable Web and Mobile</GradientText><br />
            <span className="text-white">App Development Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-custom mb-8 max-w-3xl mx-auto animate-fade-in" style={{animationDelay: '0.3s'}}>
            Transforming businesses through cutting-edge technology solutions. 
            We build scalable, innovative applications that drive growth and success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{animationDelay: '0.6s'}}>
            <Link href="/services" data-testid="button-explore-services">
              <Button className="btn-primary magnetic-btn px-8 py-4 rounded-full text-white font-semibold text-lg transform hover:scale-105 transition-all duration-300">
                Explore Our Services
              </Button>
            </Link>
            <Link href="/portfolio" data-testid="button-view-work">
              <Button 
                variant="outline" 
                className="border border-cosmic-primary text-cosmic-primary magnetic-btn px-8 py-4 rounded-full font-semibold text-lg hover:bg-cosmic-primary hover:text-white hover:scale-105 transition-all duration-300"
              >
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Cosmic Particles */}
      <div className="cosmic-particles absolute inset-0 z-0"></div>
      
      {/* Enhanced Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-cosmic-primary/20 animate-float animate-pulse-slow border-morph"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 rounded-full bg-cosmic-secondary/20 animate-float float-delayed" style={{animationDelay: '-2s'}}></div>
      <div className="absolute top-1/3 right-20 w-12 h-12 rounded-full bg-cosmic-primary/10 animate-bounce-gentle subtle-rotate" style={{animationDelay: '-4s'}}></div>
      <div className="absolute top-2/3 left-1/4 w-14 h-14 rounded-full bg-gradient-to-r from-cosmic-primary to-cosmic-secondary gradient-shift opacity-30"></div>
      <div className="absolute bottom-1/3 left-20 w-8 h-8 rounded-full bg-cosmic-secondary/15 animate-float" style={{animationDelay: '-6s'}}></div>
    </section>
  );
}
