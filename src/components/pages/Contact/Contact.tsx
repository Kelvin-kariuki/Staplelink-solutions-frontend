import React from "react";
import { useTheme } from "@/components/contexts/ThemeContext";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact: React.FC = () => {
  const { isDarkMode } = useTheme();

  const handleFormSubmit = (formData: any) => {
    // Custom form submission logic will be handled here
    console.log("Form submitted:", formData);
  };

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-8`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1
            className={`text-4xl leading-tightest font-bold ${
              isDarkMode ? "text-white" : "text-gray-900"
            } mb-4`}
          >
            Contact Us
          </h1>
          <p
            className={`text-xl leading-comfy ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Get in touch with our team for support, quotes, or any questions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <ContactInfo />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm onSubmit={handleFormSubmit} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
