import { useEffect } from "react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { GradientText } from "@/components/ui/gradient-text";
import { STATS, COMPANY_INFO } from "@/lib/constants";

export default function About() {
  useEffect(() => {
    document.title = `About Us - ${COMPANY_INFO.name}`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Learn about Graphics India Online, a leading provider of scalable web and mobile app development services with 5+ years of experience.");
    }
  }, []);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="cosmic-bg py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <GradientText>About Graphics India Online</GradientText>
          </h1>
          <p className="text-xl text-gray-custom max-w-3xl mx-auto">
            Transforming businesses through innovative scalable web and mobile app development services
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-dark-bg">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-slide-up">
              <h2 className="text-4xl font-bold mb-6 text-white">Our Mission</h2>
              <p className="text-xl text-gray-custom mb-6">
                We are a team of passionate developers and designers specializing in 
                scalable web and mobile app development services. With expertise in 
                modern technologies and agile methodologies, we deliver solutions that drive business growth.
              </p>
              <p className="text-lg text-gray-300 mb-8">
                Our mission is to transform businesses through innovative technology solutions, 
                ensuring scalability, performance, and user satisfaction in every project we undertake.
              </p>
              <p className="text-lg text-gray-300">
                From startups to enterprise-level organizations, we provide comprehensive 
                development services that help businesses achieve their digital transformation goals.
              </p>
            </div>
            
            <div className="animate-fade-in">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Modern development team workspace" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {STATS.map((stat, index) => (
              <div key={index} className="text-center">
                <AnimatedCounter value={stat.value} label={stat.label} />
              </div>
            ))}
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-dark-secondary p-8 rounded-2xl card-hover border border-gray-800">
              <div className="w-16 h-16 rounded-xl bg-cosmic-primary/20 flex items-center justify-center mb-6">
                <i className="fas fa-rocket text-cosmic-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Innovation</h3>
              <p className="text-gray-custom">
                We stay at the forefront of technology, constantly exploring new tools 
                and methodologies to deliver cutting-edge solutions.
              </p>
            </div>

            <div className="bg-dark-secondary p-8 rounded-2xl card-hover border border-gray-800">
              <div className="w-16 h-16 rounded-xl bg-cosmic-primary/20 flex items-center justify-center mb-6">
                <i className="fas fa-users text-cosmic-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Collaboration</h3>
              <p className="text-gray-custom">
                We work closely with our clients throughout the development process, 
                ensuring transparency and alignment with business objectives.
              </p>
            </div>

            <div className="bg-dark-secondary p-8 rounded-2xl card-hover border border-gray-800">
              <div className="w-16 h-16 rounded-xl bg-cosmic-primary/20 flex items-center justify-center mb-6">
                <i className="fas fa-award text-cosmic-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Quality</h3>
              <p className="text-gray-custom">
                Every project is built with meticulous attention to detail, 
                following industry best practices and quality standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              <GradientText>Our Expertise</GradientText>
            </h2>
            <p className="text-xl text-gray-custom max-w-3xl mx-auto">
              Our team combines years of experience with cutting-edge technology knowledge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Frontend Development", skills: ["React", "Vue.js", "Angular", "TypeScript"] },
              { title: "Backend Development", skills: ["Node.js", "Python", "PHP", "Java"] },
              { title: "Mobile Development", skills: ["React Native", "Flutter", "iOS", "Android"] },
              { title: "Cloud & DevOps", skills: ["AWS", "Azure", "Docker", "Kubernetes"] }
            ].map((area, index) => (
              <div key={index} className="bg-dark-bg p-6 rounded-2xl border border-gray-800">
                <h3 className="text-lg font-bold mb-4 text-white">{area.title}</h3>
                <div className="space-y-2">
                  {area.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="flex items-center space-x-2">
                      <i className="fas fa-check text-cosmic-primary text-sm"></i>
                      <span className="text-gray-300 text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
