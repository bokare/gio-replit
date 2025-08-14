import { useEffect } from "react";
import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";
import { Testimonials } from "@/components/sections/testimonials";
import { BlogPreview } from "@/components/sections/blog-preview";
import { ContactForm } from "@/components/sections/contact-form";
import { COMPANY_INFO } from "@/lib/constants";

export default function Home() {
  useEffect(() => {
    document.title = `${COMPANY_INFO.name} - ${COMPANY_INFO.tagline}`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", COMPANY_INFO.description);
    }
  }, []);

  return (
    <main>
      <Hero />
      <ServicesGrid />
      <div className="bg-dark-bg">
        <div className="container mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">About Graphics India Online</h2>
              <p className="text-xl text-gray-custom mb-6">
                We are a team of passionate developers and designers specializing in 
                scalable web and mobile app development services. With expertise in 
                modern technologies and agile methodologies, we deliver solutions that drive business growth.
              </p>
              <p className="text-lg text-gray-custom mb-8">
                Our mission is to transform businesses through innovative technology solutions, 
                ensuring scalability, performance, and user satisfaction in every project we undertake.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cosmic-primary mb-2">150+</div>
                  <div className="text-gray-custom">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cosmic-primary mb-2">50+</div>
                  <div className="text-gray-custom">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cosmic-primary mb-2">5+</div>
                  <div className="text-gray-custom">Years Experience</div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-in">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Modern development team workspace" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
      <PortfolioShowcase />
      <Testimonials />
      <BlogPreview />
      <ContactForm />
    </main>
  );
}
