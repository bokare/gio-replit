import { useEffect } from "react";
import { ContactForm } from "@/components/sections/contact-form";
import { COMPANY_INFO } from "@/lib/constants";

export default function Contact() {
  useEffect(() => {
    document.title = `Contact Us - ${COMPANY_INFO.name}`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Get in touch with Graphics India Online for your scalable web and mobile app development needs. Contact us today to discuss your project requirements.");
    }
  }, []);

  return (
    <main className="pt-20">
      <ContactForm />
    </main>
  );
}
