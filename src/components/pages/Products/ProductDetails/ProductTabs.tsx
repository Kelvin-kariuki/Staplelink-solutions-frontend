import React from "react";
import { Star } from "lucide-react";

interface ProductTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  product: {
    id: string;
    name: string;
    description?: string;
    summary?: string;
    category?: string;
    dimensions?: {
      length: number;
      width: number;
      height: number;
    };
    warranty?: string;
    specifications?: Record<string, string>;
    reviews?: Array<{
      id: string;
      rating: number;
      comment: string;
      reviewer: string;
      verified: boolean;
      date: string;
      avatar?: string;
    }>;
  };
  isDarkMode: boolean;
}

export const ProductTabs: React.FC<ProductTabsProps> = ({
  activeTab,
  onTabChange,
  product,
  isDarkMode,
}) => {
  const tabs = ["description", "specifications", "reviews"];

  const {
    description = "No description available for this product.",
    summary = "",
    //category = "product",
    dimensions,
    warranty = "1 year",
    specifications = {},
    reviews = [],
  } = product || {};

  // Build specifications from API data and hardcoded defaults
  const buildSpecifications = () => {
    const specs: Record<string, string> = {};

    // Add API specifications if available
    if (Object.keys(specifications).length > 0) {
      Object.assign(specs, specifications);
    }

    // Add dimensions.
    if (dimensions) {
      specs[
        "Dimensions (L*W*H)"
      ] = `${dimensions.length}cm x ${dimensions.width}cm x ${dimensions.height}cm`;
    }

    // Add warranty.
    if (warranty) {
      specs["Warranty"] = warranty;
    }

    // Add hardcoded specifications as fallbacks/defaults
    const defaultSpecs = {
      Brand: "Epson",
      Model: "EcoTank L3250",
      Type: "All-in-One Printer",
      Connectivity: "Wi-Fi, USB",
      "Print Speed": "33 ppm (black), 15 ppm (color)",
      "Paper Size": "A4, Letter, Legal",
    };

    // Only add default specs if we don't have many specifications from API
    if (Object.keys(specs).length < 3) {
      Object.assign(specs, defaultSpecs);
    }

    return specs;
  };

  const displaySpecifications = buildSpecifications();

  // Mock reviews if none provided from API
  const mockReviews = [
    {
      id: "1",
      rating: 5,
      comment:
        "Excellent product! Works perfectly for our business needs. The quality is outstanding and delivery was fast.",
      reviewer: "John Kamau",
      verified: true,
      date: "2024-01-15",
      avatar:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100",
    },
    {
      id: "2",
      rating: 4,
      comment:
        "Very good value for money. Setup was easy and it's been working reliably for months now.",
      reviewer: "Mary Wanjiku",
      verified: true,
      date: "2024-01-10",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100",
    },
    {
      id: "3",
      rating: 5,
      comment:
        "Highly recommended! Great customer service and the product exceeded my expectations.",
      reviewer: "David Ochieng",
      verified: true,
      date: "2024-01-05",
      avatar:
        "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100",
    },
  ];

  // Use product reviews if available, otherwise use mock reviews
  const displayReviews = reviews.length > 0 ? reviews : mockReviews;

  const renderTabContent = () => {
    switch (activeTab) {
      case "description":
        return (
          <div
            className={`text-lg leading-comfy ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            {summary && (
              <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                <h3
                  className={`text-lg font-semibold mb-2 ${
                    isDarkMode ? "text-blue-300" : "text-blue-700"
                  }`}
                >
                  Product Summary
                </h3>
                <p>{summary}</p>
              </div>
            )}

            {description && (
              <div className="space-y-4">
                <h3
                  className={`text-lg font-semibold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Detailed Description
                </h3>
                <div className="whitespace-pre-line">{description}</div>
              </div>
            )}

            {!description && !summary && (
              <p>No description available for this product.</p>
            )}
          </div>
        );

      case "specifications":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(displaySpecifications).map(([key, value]) => (
              <div
                key={key}
                className={`flex justify-between text-md leading-comfy py-2 border-b ${
                  isDarkMode ? "border-gray-700" : "border-gray-200"
                }`}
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
            {displayReviews.length === 0 ? (
              <div
                className={`text-center py-8 ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                <p className="text-lg mb-2">No reviews yet</p>
                <p>Be the first to review this product!</p>
              </div>
            ) : (
              displayReviews.map((review) => (
                <div
                  key={review.id}
                  className={`${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  } border rounded-lg p-6`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={
                          review.avatar ||
                          "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100"
                        }
                        alt={`${review.reviewer} avatar`}
                        className="w-10 h-10 rounded-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100";
                        }}
                      />
                      <div>
                        <p
                          className={`text-md font-medium ${
                            isDarkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {review.reviewer}
                        </p>
                        <p
                          className={`text-sm ${
                            isDarkMode ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          {review.verified ? "Verified Purchase" : "Review"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={`${
                            i < (review.rating || 0)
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
                    {review.comment}
                  </p>
                  {review.date && (
                    <p
                      className={`text-sm mt-2 ${
                        isDarkMode ? "text-gray-500" : "text-gray-500"
                      }`}
                    >
                      {new Date(review.date).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (!product) {
    return null;
  }

  return (
    <div className="mt-16">
      <div
        className={`border-b ${
          isDarkMode ? "border-gray-700" : "border-gray-200"
        }`}
      >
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
