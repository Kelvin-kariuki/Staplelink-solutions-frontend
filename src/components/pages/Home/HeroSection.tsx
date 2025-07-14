import React from "react";
import { ArrowRight, Zap, Shield, Headphones } from "lucide-react";
import { Link } from "react-router-dom";
import HeroImage from "../../../assets/accredited-dealers-of-all-kra-tims.png";

const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-900 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Business Automation
                <span className="text-red-400"> Provider</span>
              </h1>
              <p className="text-xl text-blue-100 max-w-2xl">
                We are your gateway to a world of innovative technology
                solutions for homes and businesses across Africa. With over a
                decade of experience in managing cutting-edge technology, we've
                built strong certified partnerships with leading global
                manufacturers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                className="inline-flex items-center px-8 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors duration-200"
                to={"/products-list"}
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                className="inline-flex items-center px-8 py-3 border-2 border-blue-300 text-blue-300 font-semibold rounded-lg hover:bg-blue-300 hover:text-blue-900 transition-colors duration-200"
                to={"/about"}
              >
                Learn More
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <Zap className="h-8 w-8 text-red-400" />
                <div>
                  <h3 className="font-semibold">Fast Setup</h3>
                  <p className="text-sm text-blue-200">Quick installation</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-blue-400" />
                <div>
                  <h3 className="font-semibold">Secure</h3>
                  <p className="text-sm text-blue-200">
                    Enterprise-grade security
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Headphones className="h-8 w-8 text-red-400" />
                <div>
                  <h3 className="font-semibold">24/7 Support</h3>
                  <p className="text-sm text-blue-200">Always here to help</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Enhanced Hero Image */}
          <div className="relative">
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl">
              {/* The actual image container */}
              <div className="relative">
                <img
                  src={HeroImage}
                  alt="eTIMS - Accredited dealers of all KRA TIMS Ready machines"
                  className="w-full h-auto"
                />

                {/* Subtle Blue Overlay (10-15% opacity) */}
                <div className="absolute inset-0 bg-blue-600 opacity-10"></div>

                {/* Blue-to-transparent gradient on left edge */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-blue-600/5 to-transparent"></div>
              </div>
            </div>

            {/* Background decoration with softer blue-red gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-red-500/20 rounded-lg transform rotate-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
