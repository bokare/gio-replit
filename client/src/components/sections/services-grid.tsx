import { SERVICES } from "@/lib/constants";
import { GradientText } from "@/components/ui/gradient-text";

export function ServicesGrid() {
  return (
    <section className="py-20 bg-dark-secondary">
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
              className="bg-dark-bg p-6 rounded-2xl card-hover border border-gray-800"
              data-testid={`service-card-${index}`}
            >
              <div className="w-12 h-12 rounded-lg bg-cosmic-primary/20 flex items-center justify-center mb-4">
                <i className={`${service.icon} text-cosmic-primary text-xl`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{service.title}</h3>
              <p className="text-gray-custom">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
