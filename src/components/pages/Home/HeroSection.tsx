import React from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import HeroImage from "../../../assets/accredited-dealers-of-all-kra-tims.png";
import { useTheme } from "@/components/contexts/ThemeContext";

const HeroSection: React.FC = () => {
  const { isDarkMode } = useTheme();

  return (
    <section
      className={`${
        isDarkMode
          ? "bg-gradient-to-r from-gray-900 to-blue-900"
          : "bg-gradient-to-r from-blue-50 to-white"
      } py-20`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1
              className={`text-4xl leading-tightest md:text-5xl font-bold ${
                isDarkMode ? "text-white" : "text-gray-900"
              } mb-6`}
            >
              Business
              <span className="text-blue-600"> Automation</span>
              Provider
            </h1>
            <p
              className={`text-xl leading-comfy ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              } mb-8`}
            >
              We are your gateway to a world of innovative technology solutions
              for homes and businesses across Africa. With over a decade of
              experience in managing cutting-edge technology, we've built strong
              certified partnerships with leading global manufacturers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                to={"/products-list"}
                className="bg-blue-600 text-white px-8 py-3 rounded-sm hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <span className="font-bold">Shop Now</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                to={"/contact"}
                className={`border px-8 py-3 "font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                  isDarkMode
                    ? "bg-gray-800 text-white border-gray-600"
                    : "bg-white text-gray-900 border-gray-300"
                } `}
              >
                Get Quote
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={20} />
                <span
                  className={`text-lg leading-comfy ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Free Delivery
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={20} />
                <span
                  className={`text-lg leading-comfy ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Expert Support
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={20} />
                <span
                  className={`text-lg leading-comfy ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Quality Guarantee
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-500" size={20} />
                <span
                  className={`text-lg leading-comfy ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Best Prices
                </span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src={HeroImage}
              alt="Tech solutions"
              className="rounded-lg shadow-2xl"
            />
            <div
              className={`absolute -bottom-6 -left-6 ${
                isDarkMode ? "bg-gray-800" : "bg-white"
              } p-6 rounded-lg shadow-lg`}
            >
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">1000+</div>
                  <div
                    className={`text-md leading-comfy ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Happy Customers
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">24/7</div>
                  <div
                    className={`text-md leading-comfy ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Support
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
