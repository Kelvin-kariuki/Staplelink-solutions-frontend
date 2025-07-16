import React from "react";
import { Truck, Shield, RefreshCw } from "lucide-react";

interface ServiceInfoProps {
  isDarkMode: boolean;
}

export const ServiceInfo: React.FC<ServiceInfoProps> = ({ isDarkMode }) => {
  const services = [
    {
      icon: Truck,
      title: "Free Delivery",
      subtitle: "Within Nairobi",
    },
    {
      icon: Shield,
      title: "2 Year Warranty",
      subtitle: "Full coverage",
    },
    {
      icon: RefreshCw,
      title: "30 Day Returns",
      subtitle: "Easy returns",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {services.map((service, index) => (
        <div key={index} className="flex items-center space-x-3">
          <service.icon className="text-blue-600" size={24} />
          <div>
            <p
              className={`text-lg leading-tightest font-medium ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              {service.title}
            </p>
            <p
              className={`text-md leading-comfy ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {service.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
