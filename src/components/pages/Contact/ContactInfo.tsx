import React from "react";
import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";
import type { ContactInfoProps } from "./contact.types";

const ContactInfo: React.FC<ContactInfoProps> = ({
  contactInfo = [
    {
      icon: Mail,
      title: "Email",
      details: "info@staplelinkssolutions.com",
      action: "mailto:info@staplelinkssolutions.com",
    },
    {
      icon: Phone,
      title: "Phone",
      details: "+254 789 232 117",
      action: "tel:+254789232117",
    },
    {
      icon: MapPin,
      title: "Main Office",
      details: "Tom Mboya Street, Nairobi CBD",
      action: "#",
    },
  ],
  whatsappNumber = "254789232117",
  whatsappMessage = "Hello! I need help with your tech solutions.",
}) => {
  const { isDarkMode } = useTheme();

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
    window.open(url, "_blank");
  };

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border rounded-lg shadow-sm p-8`}
    >
      <h2
        className={`text-2xl leading-tightest font-bold ${
          isDarkMode ? "text-white" : "text-gray-900"
        } mb-6`}
      >
        Get in Touch
      </h2>
      <div className="space-y-6">
        {contactInfo.map((info, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div
              className={`p-3 rounded-full ${
                isDarkMode ? "bg-blue-900" : "bg-blue-100"
              }`}
            >
              <info.icon className="text-blue-600" size={20} />
            </div>
            <div>
              <h3
                className={`text-lg leading-comfy font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {info.title}
              </h3>
              <a
                href={info.action}
                className={`text-md leading-comfy ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                } hover:text-blue-600 transition-colors`}
              >
                {info.details}
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
        <h3
          className={`text-lg font-semibold ${
            isDarkMode ? "text-white" : "text-gray-900"
          } mb-4 flex items-center`}
        >
          <Clock className="mr-2" size={20} />
          Business Hours
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span
              className={`text-md leading-comfy ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
            >
              Monday - Friday
            </span>
            <span
              className={`text-md leading-comfy ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
            >
              8:00 AM - 6:00 PM
            </span>
          </div>
          <div className="flex justify-between text-md leading-comfy">
            <span
              className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
            >
              Saturday
            </span>
            <span
              className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
            >
              9:00 AM - 4:00 PM
            </span>
          </div>
          <div className="flex justify-between">
            <span
              className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
            >
              Sunday
            </span>
            <span
              className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
            >
              Closed
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <button
          onClick={handleWhatsAppClick}
          className="w-full bg-green-600 text-white text-lg leading-comfy font-semibold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
        >
          <MessageCircle size={20} />
          <span>Chat on WhatsApp</span>
        </button>
      </div>
    </div>
  );
};

export default ContactInfo;
