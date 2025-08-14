import { SERVICES } from "@/lib/constants";
import { GradientText } from "@/components/ui/gradient-text";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function ServicesGrid() {
  const sectionRef = useScrollAnimation();
  
  return (
    <section ref={sectionRef} className="py-20 bg-dark-secondary animate-on-scroll">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <GradientText>Our Services</GradientText>
          </h2>
          <p className="text-xl text-gray-custom max-w-3xl mx-auto">
            Comprehensive scalable web and mobile app development services 
            tailored to meet your business objectives
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <div 
              key={index}
              className="bg-dark-bg p-6 rounded-2xl card-hover border border-gray-800 group relative overflow-hidden"
              data-testid={`service-card-${index}`}
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cosmic-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-cosmic-primary/20 flex items-center justify-center mb-4 group-hover:bg-cosmic-primary/30 transition-colors duration-300">
                  <i className={`${service.icon} text-cosmic-primary text-xl group-hover:scale-110 transition-transform duration-300`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-cosmic-secondary transition-colors duration-300">{service.title}</h3>
                <p className="text-gray-custom group-hover:text-gray-300 transition-colors duration-300">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
