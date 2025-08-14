import { TESTIMONIALS } from "@/lib/constants";
import { GradientText } from "@/components/ui/gradient-text";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function Testimonials() {
  const sectionRef = useScrollAnimation();
  
  return (
    <section ref={sectionRef} className="py-20 bg-dark-bg animate-on-scroll">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <GradientText>What Our Clients Say</GradientText>
          </h2>
          <p className="text-xl text-gray-custom max-w-3xl mx-auto">
            Trusted by businesses worldwide for our scalable web and mobile app development services
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-dark-secondary p-8 rounded-2xl card-hover border border-gray-800 group relative overflow-hidden"
              data-testid={`testimonial-${index}`}
              style={{animationDelay: `${index * 0.15}s`}}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cosmic-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.image} 
                    alt={`Client testimonial - ${testimonial.name}`}
                    className="w-16 h-16 rounded-full object-cover mr-4 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div>
                    <h4 className="text-white font-semibold group-hover:text-cosmic-secondary transition-colors duration-300">{testimonial.name}</h4>
                    <p className="text-gray-custom text-sm group-hover:text-gray-300 transition-colors duration-300">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic mb-4 group-hover:text-white transition-colors duration-300">"{testimonial.testimonial}"</p>
                <div className="flex text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="fas fa-star hover:scale-110 transition-transform duration-200" style={{animationDelay: `${i * 0.1}s`}}></i>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
