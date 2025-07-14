import React from "react";
import HeroSection from "./HeroSection";
import FeaturedProducts from "./FeaturedProducts";
import TopSellingDevices from "./TopSellingDevices";
import CustomerReviews from "./CustomerReviews";

const Home: React.FC = () => {
  return (
    <div className="space-y-16 py-20 bg-gradient-to-b from-blue-50 to-white dark:bg-gray-900">
      <HeroSection />
      <FeaturedProducts />
      <TopSellingDevices />
      <CustomerReviews />
    </div>
  );
};

export default Home;
