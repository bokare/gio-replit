import { PORTFOLIO_ITEMS } from "@/lib/constants";
import { GradientText } from "@/components/ui/gradient-text";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function PortfolioShowcase() {
  const sectionRef = useScrollAnimation();
  
  return (
    <section ref={sectionRef} className="py-20 bg-dark-secondary animate-on-scroll">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <GradientText>Our Portfolio</GradientText>
          </h2>
          <p className="text-xl text-gray-custom max-w-3xl mx-auto">
            Showcasing our expertise in delivering scalable web and mobile app development services
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <div 
              key={index}
              className="bg-dark-bg rounded-2xl overflow-hidden card-hover border border-gray-800 group"
              data-testid={`portfolio-item-${index}`}
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cosmic-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-cosmic-secondary transition-colors duration-300">{item.title}</h3>
                <p className="text-gray-custom mb-4 group-hover:text-gray-300 transition-colors duration-300">{item.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-3 py-1 bg-cosmic-primary/20 text-cosmic-primary rounded-full text-sm group-hover:bg-cosmic-primary/30 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a 
                  href={item.link} 
                  className="text-cosmic-primary hover:text-cosmic-secondary transition-colors duration-300 inline-flex items-center group-hover:translate-x-2 transition-transform duration-300"
                  data-testid={`portfolio-link-${index}`}
                >
                  View Project <i className="fas fa-arrow-right ml-2"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
