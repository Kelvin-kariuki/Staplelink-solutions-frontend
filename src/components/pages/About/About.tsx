import React from "react";
import {
  Award,
  Users,
  MapPin,
  TrendingUp,
  Target,
  Heart,
  Shield,
} from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";
import HeroImage from "../../../assets/accredited-dealers-of-all-kra-tims.png";

const About: React.FC = () => {
  const { isDarkMode } = useTheme();

  const stats = [
    { icon: Users, label: "Happy Customers", value: "1000+" },
    { icon: Award, label: "Years in Business", value: "8+" },
    { icon: MapPin, label: "Locations Served", value: "47+" },
    { icon: TrendingUp, label: "Customer Satisfaction", value: "98%" },
  ];

  const team = [
    {
      name: "Kelvin Kariuki",
      role: "CEO & Founder",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300",
      description: "Tech entrepreneur with 10+ years in business automation",
    },
    {
      name: "Grace Wanjiku",
      role: "Technical Director",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
      description: "Expert in POS systems and business technology solutions",
    },
    {
      name: "James Ochieng",
      role: "Sales Manager",
      image:
        "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=300",
      description: "Specialist in customer relations and business development",
    },
  ];

  const branches = [
    {
      city: "Nairobi",
      address: "Tom Mboya Street, CBD",
      phone: "+254 700 123 456",
    },
    {
      city: "Nairobi",
      address: "Moi Avenue, City Center",
      phone: "+254 700 123 457",
    },
    {
      city: "Nairobi",
      address: "Parliament Road",
      phone: "+254 700 123 458",
    },
  ];

  return (
    <div
      className={`min-h-screen ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}
    >
      {/* Hero Section */}
      <section className={`py-16 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1
              className={`text-4xl leading-tightest md:text-5xl font-bold ${
                isDarkMode ? "text-white" : "text-gray-900"
              } mb-6`}
            >
              About StapleLink Solutions
            </h1>
            <p
              className={`text-xl leading-comfy ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              } max-w-3xl mx-auto`}
            >
              Your trusted partner for business technology solutions across
              Kenya. We provide quality products and exceptional service to help
              your business thrive in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-16 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${
                    isDarkMode ? "bg-blue-900" : "bg-blue-100"
                  } mb-4`}
                >
                  <stat.icon className="text-blue-600" size={24} />
                </div>
                <div
                  className={`text-3xl font-bold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  } mb-2`}
                >
                  {stat.value}
                </div>
                <div
                  className={`text-lg leading-comfy ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className={`py-16 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className={`text-3xl font-bold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                } mb-6`}
              >
                Our Mission
              </h2>
              <p
                className={`text-xl leading-comfy ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                } mb-6`}
              >
                To empower Kenyan businesses with cutting-edge technology
                solutions that drive growth, efficiency, and success. We believe
                every business deserves access to quality tech products and
                expert support.
              </p>
              <p
                className={`text-xl leading-comfy ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                From small shops to large enterprises, we provide tailored
                solutions including printers, POS systems, security cameras, and
                computer accessories that meet your specific needs.
              </p>
            </div>
            <div className="relative">
              <img
                src={HeroImage}
                alt="Tech solutions"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={`py-16 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl font-bold ${
                isDarkMode ? "text-white" : "text-gray-900"
              } mb-4`}
            >
              Our Values
            </h2>
            <p
              className={`text-xl leading-comfy ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className={`${
                isDarkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200"
              } border rounded-lg p-8 text-center`}
            >
              <Target className="mx-auto text-blue-600 mb-4" size={32} />
              <h3
                className={`text-xl font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                } mb-4`}
              >
                Quality First
              </h3>
              <p
                className={`text-lg leading-comfy ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                We source only the best products from trusted brands and ensure
                every item meets our high standards before reaching our
                customers.
              </p>
            </div>

            <div
              className={`${
                isDarkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200"
              } border rounded-lg p-8 text-center`}
            >
              <Heart className="mx-auto text-blue-600 mb-4" size={32} />
              <h3
                className={`text-xl font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                } mb-4`}
              >
                Customer Care
              </h3>
              <p
                className={`text-lg leading-comfy ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Your success is our priority. We provide personalized support,
                expert advice, and after-sales service to ensure your complete
                satisfaction.
              </p>
            </div>

            <div
              className={`${
                isDarkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200"
              } border rounded-lg p-8 text-center`}
            >
              <Shield className="mx-auto text-blue-600 mb-4" size={32} />
              <h3
                className={`text-xl font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                } mb-4`}
              >
                Trust & Reliability
              </h3>
              <p
                className={`text-lg leading-comfy ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Built on trust and reliability, we deliver on our promises with
                transparent pricing, timely delivery, and honest business
                practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={`py-16 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl font-bold ${
                isDarkMode ? "text-white" : "text-gray-900"
              } mb-4`}
            >
              Meet Our Team
            </h2>
            <p
              className={`text-xl leading-comfy ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              The dedicated professionals behind TechSolutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className={`${
                  isDarkMode
                    ? "bg-gray-900 border-gray-700"
                    : "bg-gray-50 border-gray-200"
                } border rounded-lg p-8 text-center`}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />
                <h3
                  className={`text-xl leading-tightest font-semibold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  } mb-2`}
                >
                  {member.name}
                </h3>
                <p className={`text-blue-600 leading-comfy font-medium mb-4`}>
                  {member.role}
                </p>
                <p
                  className={`text-lg leading-comfy ${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className={`py-16 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl font-bold ${
                isDarkMode ? "text-white" : "text-gray-900"
              } mb-4`}
            >
              Our Locations
            </h2>
            <p
              className={`text-xl leading-comfy ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Visit us at any of our convenient locations across Kenya
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {branches.map((branch, index) => (
              <div
                key={index}
                className={`${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                } border rounded-lg p-6`}
              >
                <div className="flex items-center mb-4">
                  <MapPin className="text-blue-600 mr-3" size={24} />
                  <h3
                    className={`text-xl font-semibold ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {branch.city}
                  </h3>
                </div>
                <p
                  className={`text-lg leading-comfy${
                    isDarkMode ? "text-gray-300" : "text-gray-600"
                  } mb-2`}
                >
                  {branch.address}
                </p>
                <p className={`text-md text-blue-600 font-medium`}>{branch.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
