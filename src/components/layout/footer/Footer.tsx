import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import StapplelinkLogo from "../../../assets/staplelink-solution.png";
import { useTheme } from "@/components/contexts/ThemeContext";

const Footer: React.FC = () => {
  const { isDarkMode } = useTheme();
  const currentDate = new Date();

  const year = currentDate.getFullYear();
  return (
    <footer
      className={`${
        isDarkMode ? "bg-gray-900" : "bg-gray-800"
      } text-white py-12`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img
                src={StapplelinkLogo}
                alt="Staplelink-logo"
                className="h-35 w-60 text-xl font-bold mb-4 text-blue-400"
              />
            </div>
            <p className="text-gray-300 mb-4 text-lg leading-comfy transition-colors duration-200">
              Business automation solutions provider for homes and businesses
              across Africa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="text-gray-300 text-lg leading-comfy hover:text-blue-400 transition-colors transition-colors duration-200"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/products-list"
                  className="text-gray-300 text-lg leading-comfy hover:text-blue-400 transition-colors"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-300 text-lg leading-comfy hover:text-blue-400 transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-300 text-lg leading-comfy hover:text-blue-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-gray-300 text-lg hover:text-blue-400 transition-colors" />
                <span className="text-gray-300 text-lg leading-comfy hover:text-blue-400 transition-colors">
                  123 Business St, Nairobi, Kenya
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-gray-300 text-lg hover:text-blue-400 transition-colors" />
                <span className="text-gray-300 text-lg leading-comfy hover:text-blue-400 transition-colors">
                  +254 789232117
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-gray-300 text-lg hover:text-blue-400 transition-colors" />
                <span className="text-gray-300 text-lg leading-comfy hover:text-blue-400 transition-colors">
                  info@staplelinkssolutions.com
                </span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-300 text-lg hover:text-blue-400 transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-300 text-lg hover:text-blue-400 transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-300 text-lg hover:text-blue-400 transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-300 text-lg hover:text-blue-400 transition-colors"
              >
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            {" "}
            @ {year} StapleLink Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
