import { useEffect } from "react";
import { SERVICES, COMPANY_INFO } from "@/lib/constants";
import { GradientText } from "@/components/ui/gradient-text";

export default function Services() {
  useEffect(() => {
    document.title = `Services - ${COMPANY_INFO.name}`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Comprehensive scalable web and mobile app development services including custom software, full-stack solutions, ERP systems, and more.");
    }
  }, []);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="cosmic-bg py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <GradientText>Our Services</GradientText>
          </h1>
          <p className="text-xl text-gray-custom max-w-3xl mx-auto">
            Comprehensive scalable web and mobile app development services 
            designed to transform your business and drive growth
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-dark-bg">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {SERVICES.map((service, index) => (
              <div 
                key={index}
                className="bg-dark-secondary p-8 rounded-2xl card-hover border border-gray-800"
                data-testid={`detailed-service-${index}`}
              >
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 rounded-xl bg-cosmic-primary/20 flex items-center justify-center flex-shrink-0">
                    <i className={`${service.icon} text-cosmic-primary text-2xl`}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                    <p className="text-gray-custom mb-6 text-lg leading-relaxed">
                      {service.description}
                    </p>
                    <div className="space-y-2">
                      {getServiceFeatures(service.title).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <i className="fas fa-check text-cosmic-primary"></i>
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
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
            <GradientText>Ready to Get Started?</GradientText>
          </h2>
          <p className="text-xl text-gray-custom mb-8 max-w-2xl mx-auto">
            Let's discuss how our scalable web and mobile app development services 
            can transform your business
          </p>
          <a 
            href="/contact"
            className="btn-primary px-8 py-4 rounded-full text-white font-semibold text-lg inline-block"
            data-testid="button-get-started"
          >
            Get Started Today
          </a>
        </div>
      </section>
    </main>
  );
}

function getServiceFeatures(serviceTitle: string): string[] {
  const features: Record<string, string[]> = {
    "Website Creation": [
      "Responsive design for all devices",
      "SEO optimization",
      "Fast loading performance",
      "Modern UI/UX design"
    ],
    "Custom Software Development": [
      "Tailored to your business needs",
      "Scalable architecture",
      "Integration capabilities",
      "Ongoing support and maintenance"
    ],
    "Full Stack Solutions": [
      "MERN stack expertise",
      "End-to-end development",
      "Database design and optimization",
      "API development and integration"
    ],
    "Custom ERP Solutions": [
      "Business process automation",
      "Real-time reporting",
      "User role management",
      "Data security and backup"
    ],
    "UI/UX Design": [
      "User-centered design approach",
      "Wireframing and prototyping",
      "Interactive design systems",
      "Usability testing"
    ],
    "Cloud Infrastructure": [
      "AWS, Azure, GCP expertise",
      "Auto-scaling capabilities",
      "Security best practices",
      "Cost optimization"
    ],
    "REST API Development": [
      "RESTful architecture",
      "Authentication and authorization",
      "Documentation and testing",
      "Version control and updates"
    ],
    "React Native Apps": [
      "Cross-platform compatibility",
      "Native performance",
      "App store deployment",
      "Push notifications and analytics"
    ]
  };

  return features[serviceTitle] || [];
}
