import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { GradientText } from "@/components/ui/gradient-text";
import { COMPANY_INFO } from "@/lib/constants";

export function Hero() {
  return (
    <section className="cosmic-bg min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Earth Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Earth from space showing technological connectivity" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <GradientText>Scalable Web and Mobile</GradientText><br />
            <span className="text-white">App Development Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-custom mb-8 max-w-3xl mx-auto">
            Transforming businesses through cutting-edge technology solutions. 
            We build scalable, innovative applications that drive growth and success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/services" data-testid="button-explore-services">
              <Button className="btn-primary px-8 py-4 rounded-full text-white font-semibold text-lg">
                Explore Our Services
              </Button>
            </Link>
            <Link href="/portfolio" data-testid="button-view-work">
              <Button 
                variant="outline" 
                className="border border-cosmic-primary text-cosmic-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-cosmic-primary hover:text-white transition-all duration-300"
              >
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-cosmic-primary/20 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 rounded-full bg-cosmic-secondary/20 animate-float" style={{animationDelay: '-2s'}}></div>
    </section>
  );
}
