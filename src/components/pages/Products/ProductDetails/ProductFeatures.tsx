import React from "react";
import { CheckCircle } from "lucide-react";

interface ProductFeaturesProps {
  features: string[];
  isDarkMode: boolean;
}

export const ProductFeatures: React.FC<ProductFeaturesProps> = ({
  features,
  isDarkMode,
}) => {
  return (
    <div className="mb-8">
      <h3
        className={`text-lg leading-tightest font-semibold ${
          isDarkMode ? "text-white" : "text-gray-900"
        } mb-4`}
      >
        Key Features
      </h3>
      <ul className="space-y-2">
        {features?.map((feature, index) => (
          <li
            key={index}
            className={`flex text-md items-center ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            <CheckCircle size={16} className="text-green-500 mr-2" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};
