import React, { useState } from "react";
import { Send } from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";
import { useToast } from "../../ui/Toaster";
import type { ContactFormProps, FormData } from "./contact.types";

const ContactForm: React.FC<ContactFormProps> = ({
  onSubmit,
  title = "Send us a Message",
}) => {
  const { isDarkMode } = useTheme();
  const addToast = (type: string, message: string) => useToast(type, message);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (onSubmit) {
      onSubmit(formData);
    } else {
      // Default behavior
      addToast(
        "success",
        "Message sent successfully! We'll get back to you soon."
      );
    }

    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border rounded-lg shadow-sm p-8`}
    >
      <h2
        className={`text-2xl font-bold ${
          isDarkMode ? "text-white" : "text-gray-900"
        } mb-6`}
      >
        {title}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              className={`block text-lg leading-comfy font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              } mb-2`}
            >
              Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-900"
              }`}
              placeholder="Your full name"
            />
          </div>
          <div>
            <label
              className={`block text-lg leading-comfy font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              } mb-2`}
            >
              Email *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-900"
              }`}
              placeholder="your.email@example.com"
            />
          </div>
        </div>

        <div>
          <label
            className={`block text-lg leading-comfy font-medium ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            } mb-2`}
          >
            Subject *
          </label>
          <input
            type="text"
            required
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isDarkMode
                ? "bg-gray-700 border-gray-600 text-white"
                : "bg-white border-gray-300 text-gray-900"
            }`}
            placeholder="What can we help you with?"
          />
        </div>

        <div>
          <label
            className={`block text-lg leading-comfy font-medium ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            } mb-2`}
          >
            Message *
          </label>
          <textarea
            required
            rows={6}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              isDarkMode
                ? "bg-gray-700 border-gray-600 text-white"
                : "bg-white border-gray-300 text-gray-900"
            }`}
            placeholder="Tell us more about your requirements..."
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white text-lg leading-comfy font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
        >
          <Send size={18} />
          <span>Send Message</span>
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
