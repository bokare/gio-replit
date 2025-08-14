import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { COMPANY_INFO } from "@/lib/constants";
import { GradientText } from "@/components/ui/gradient-text";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function ContactForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const sectionRef = useScrollAnimation();

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you as soon as possible.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/contact-submissions'] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to send message",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    contactMutation.mutate(data);
  };

  return (
    <section ref={sectionRef} className="py-20 bg-dark-bg animate-on-scroll">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <GradientText>Get In Touch</GradientText>
          </h2>
          <p className="text-xl text-gray-custom max-w-3xl mx-auto">
            Ready to transform your business with our scalable web and mobile app development services?
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-slide-in-left">
            <h3 className="text-2xl font-semibold mb-6 text-white">Let's Discuss Your Project</h3>
            <p className="text-gray-custom mb-8">
              We're here to help you build scalable, innovative solutions that drive your business forward. 
              Contact us today to discuss your requirements.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-cosmic-primary/20 flex items-center justify-center">
                  <i className="fas fa-envelope text-cosmic-primary"></i>
                </div>
                <div>
                  <div className="text-white font-medium">{COMPANY_INFO.contact.email}</div>
                  <div className="text-gray-custom text-sm">Email us anytime</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-cosmic-primary/20 flex items-center justify-center">
                  <i className="fas fa-phone text-cosmic-primary"></i>
                </div>
                <div>
                  <div className="text-white font-medium">{COMPANY_INFO.contact.phone}</div>
                  <div className="text-gray-custom text-sm">Call us for immediate assistance</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-cosmic-primary/20 flex items-center justify-center">
                  <i className="fas fa-map-marker-alt text-cosmic-primary"></i>
                </div>
                <div>
                  <div className="text-white font-medium">{COMPANY_INFO.contact.location}</div>
                  <div className="text-gray-custom text-sm">Visit our office</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-dark-secondary p-8 rounded-2xl border border-gray-800 animate-slide-in-right relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-cosmic-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <Input
                    placeholder="Your Name"
                    {...form.register("name")}
                    className="w-full px-4 py-3 bg-dark-bg border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-cosmic-primary focus:outline-none focus:ring-2 focus:ring-cosmic-primary/20 transition-all duration-300 hover:border-gray-600"
                    data-testid="input-name"
                  />
                  {form.formState.errors.name && (
                    <p className="text-red-400 text-sm mt-1 animate-slide-up">{form.formState.errors.name.message}</p>
                  )}
                </div>

                <div>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    {...form.register("email")}
                    className="w-full px-4 py-3 bg-dark-bg border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-cosmic-primary focus:outline-none focus:ring-2 focus:ring-cosmic-primary/20 transition-all duration-300 hover:border-gray-600"
                    data-testid="input-email"
                  />
                  {form.formState.errors.email && (
                    <p className="text-red-400 text-sm mt-1 animate-slide-up">{form.formState.errors.email.message}</p>
                  )}
                </div>

                <div>
                  <Input
                    placeholder="Subject"
                    {...form.register("subject")}
                    className="w-full px-4 py-3 bg-dark-bg border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-cosmic-primary focus:outline-none focus:ring-2 focus:ring-cosmic-primary/20 transition-all duration-300 hover:border-gray-600"
                    data-testid="input-subject"
                  />
                  {form.formState.errors.subject && (
                    <p className="text-red-400 text-sm mt-1 animate-slide-up">{form.formState.errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <Textarea
                    rows={5}
                    placeholder="Your Message"
                    {...form.register("message")}
                    className="w-full px-4 py-3 bg-dark-bg border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-cosmic-primary focus:outline-none focus:ring-2 focus:ring-cosmic-primary/20 transition-all duration-300 resize-none hover:border-gray-600"
                    data-testid="textarea-message"
                  />
                  {form.formState.errors.message && (
                    <p className="text-red-400 text-sm mt-1 animate-slide-up">{form.formState.errors.message.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full btn-primary py-3 rounded-lg text-white font-semibold relative overflow-hidden group/btn"
                  disabled={contactMutation.isPending}
                  data-testid="button-submit-form"
                >
                  <span className="relative z-10">
                    {contactMutation.isPending ? (
                      <div className="flex items-center justify-center">
                        <i className="fas fa-spinner animate-spin mr-2"></i>
                        Sending...
                      </div>
                    ) : (
                      "Send Message"
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cosmic-primary to-cosmic-secondary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
