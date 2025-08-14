import { TESTIMONIALS } from "@/lib/constants";
import { GradientText } from "@/components/ui/gradient-text";

export function Testimonials() {
  return (
    <section className="py-20 bg-dark-bg">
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
              className="bg-dark-secondary p-8 rounded-2xl card-hover border border-gray-800"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image} 
                  alt={`Client testimonial - ${testimonial.name}`}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-custom text-sm">{testimonial.position}</p>
                </div>
              </div>
              <p className="text-gray-300 italic mb-4">"{testimonial.testimonial}"</p>
              <div className="flex text-yellow-400">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="fas fa-star"></i>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
