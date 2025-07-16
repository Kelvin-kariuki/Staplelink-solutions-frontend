import React from "react";
import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";

const WhatsAppButton: React.FC = () => {
  const location = useLocation();

  const authRoutes: string[] = [
    ROUTES.SIGN_IN,
    ROUTES.SIGN_UP,
    ROUTES.FORGOT_PASSWORD,
    ROUTES.VALIDATE_TOKEN,
    ROUTES.RESET_PASSWORD,
  ];

  const handleWhatsAppClick = () => {
    const phoneNumber = "254789232117";
    const message = "Hello! I need help with your tech solutions.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  // Don't render on auth pages
  if (authRoutes.includes(location.pathname)) {
    return null;
  }

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={24} />
    </button>
  );
};

export default WhatsAppButton;
