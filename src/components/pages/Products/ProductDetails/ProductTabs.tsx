import React from "react";
import { Star } from "lucide-react";

interface ProductTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  product: any;
  isDarkMode: boolean;
}

export const ProductTabs: React.FC<ProductTabsProps> = ({
  activeTab,
  onTabChange,
  product,
  isDarkMode,
}) => {
  const tabs = ["description", "specifications", "reviews"];

  const specifications = {
    Brand: "Epson",
    Model: "EcoTank L3250",
    Type: "All-in-One Printer",
    Connectivity: "Wi-Fi, USB",
    "Print Speed": "33 ppm (black), 15 ppm (color)",
    "Paper Size": "A4, Letter, Legal",
    Warranty: "2 Years",
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "description":
        return (
          <div className={`text-lg leading-comfy ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
            <p className="mb-4">{product.description}</p>
            <p className="mb-4">
              This high-quality {product.category.toLowerCase()} is perfect for
              businesses looking to improve their operations with reliable
              technology. Built with durability and performance in mind, it
              offers excellent value for money.
            </p>
            <p>
              Ideal for small to medium businesses, this product comes with
              comprehensive support and warranty coverage to ensure your
              business operations run smoothly.
            </p>
          </div>
        );

      case "specifications":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(specifications).map(([key, value]) => (
              <div
                key={key}
                className="flex justify-between text-md leading-comfy  py-2 border-b border-gray-200 dark:border-gray-700"
              >
                <span
                  className={`font-medium ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {key}:
                </span>
                <span
                  className={`${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        );

      case "reviews":
        return (
          <div className="space-y-6">
            {[1, 2, 3].map((review) => (
              <div
                key={review}
                className={`${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                } border rounded-lg p-6`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Reviewer"
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p
                        className={`text-md font-medium ${
                          isDarkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        John Kamau
                      </p>
                      <p
                        className={`text-sm ${
                          isDarkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        Verified Purchase
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${
                          i < 5
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p
                  className={`text-md ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Excellent product! Works perfectly for our business needs. The
                  quality is outstanding and delivery was fast.
                </p>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="mt-16">
      <div className="border-b">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`py-4 px-1 border-b-2 font-semibold text-md leading-comfy capitalize transition-colors ${
                activeTab === tab
                  ? "border-blue-500 text-blue-600"
                  : `border-transparent ${
                      isDarkMode
                        ? "text-gray-400 hover:text-gray-300"
                        : "text-gray-500 hover:text-gray-700"
                    }`
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      <div className="py-8">{renderTabContent()}</div>
    </div>
  );
};
