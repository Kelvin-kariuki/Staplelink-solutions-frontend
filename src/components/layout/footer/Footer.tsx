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

const Footer: React.FC = () => {
  const currentDate = new Date();

  const year = currentDate.getFullYear();
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img
                src={StapplelinkLogo}
                alt="Staplelink-logo"
                className="h-35 w-60 text-blue-400"
              />
            </div>
            <p className="text-gray-600 font-semibold  transition-colors duration-200">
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
                  className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/shop"
                  className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200"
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
                <MapPin className="h-5 w-5 hover:text-blue-600 transition-colors duration-200" />
                <span className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200">
                  123 Business St, Nairobi, Kenya
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 hover:text-blue-600 transition-colors duration-200" />
                <span className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200">
                  +254 789232117
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 hover:text-blue-600 transition-colors duration-200" />
                <span className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200">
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
                className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-600 font-semibold hover:text-blue-600 transition-colors duration-200"
              >
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p> @ {year} StapleLink Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
