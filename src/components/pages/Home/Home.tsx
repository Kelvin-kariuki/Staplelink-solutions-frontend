import React from "react";
import HeroSection from "./HeroSection";
import FeaturedProducts from "./FeaturedProducts";
import TopSellingDevices from "./TopSellingDevices";
import CustomerReviews from "./CustomerReviews";

const Home: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedProducts />
      <TopSellingDevices />
      <CustomerReviews />
    </div>
  );
};

export default Home;
