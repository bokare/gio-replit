import { useEffect } from "react";
import { PORTFOLIO_ITEMS, COMPANY_INFO } from "@/lib/constants";
import { GradientText } from "@/components/ui/gradient-text";

export default function Portfolio() {
  useEffect(() => {
    document.title = `Portfolio - ${COMPANY_INFO.name}`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "View our portfolio of successful scalable web and mobile app development projects including e-commerce platforms, ERP systems, and mobile applications.");
    }
  }, []);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="cosmic-bg py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <GradientText>Our Portfolio</GradientText>
          </h1>
          <p className="text-xl text-gray-custom max-w-3xl mx-auto">
            Showcasing our expertise in delivering scalable web and mobile app development services
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-dark-bg">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {PORTFOLIO_ITEMS.map((item, index) => (
              <div 
                key={index}
                className="bg-dark-secondary rounded-2xl overflow-hidden card-hover border border-gray-800"
                data-testid={`portfolio-detail-${index}`}
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-4 text-white">{item.title}</h3>
                  <p className="text-gray-custom mb-6 text-lg leading-relaxed">{item.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-3 text-white">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-4 py-2 bg-cosmic-primary/20 text-cosmic-primary rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <h4 className="text-lg font-semibold text-white">Key Features:</h4>
                    {getProjectFeatures(item.title).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <i className="fas fa-check text-cosmic-primary mt-1"></i>
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <a 
                    href={item.link} 
                    className="inline-flex items-center space-x-2 text-cosmic-primary hover:text-cosmic-secondary transition-colors duration-300 font-semibold"
                    data-testid={`portfolio-detail-link-${index}`}
                  >
                    <span>View Project</span>
                    <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            <GradientText>Ready to Start Your Project?</GradientText>
          </h2>
          <p className="text-xl text-gray-custom mb-8 max-w-2xl mx-auto">
            Let's create something amazing together. Contact us to discuss your 
            scalable web and mobile app development needs.
          </p>
          <a 
            href="/contact"
            className="btn-primary px-8 py-4 rounded-full text-white font-semibold text-lg inline-block"
            data-testid="button-start-project"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </main>
  );
}

function getProjectFeatures(projectTitle: string): string[] {
  const features: Record<string, string[]> = {
    "TrendyThreads": [
      "User authentication and profile management",
      "Product catalog with search and filtering",
      "Shopping cart and checkout process",
      "Payment gateway integration",
      "Order tracking and management",
      "Admin dashboard for inventory management"
    ],
    "BusinessPro ERP": [
      "Multi-module business management",
      "Real-time analytics and reporting",
      "User role and permission management",
      "Integration with third-party services",
      "Automated workflow processes",
      "Data backup and security features"
    ],
    "HealthTracker App": [
      "Health metrics tracking and monitoring",
      "Secure data synchronization",
      "Personalized health insights",
      "Integration with wearable devices",
      "Push notifications and reminders",
      "Healthcare provider connectivity"
    ]
  };

  return features[projectTitle] || [];
}
