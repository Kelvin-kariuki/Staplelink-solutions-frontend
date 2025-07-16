import React from "react";
import { Star, Quote } from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";

const CustomerReviews: React.FC = () => {
  const { isDarkMode } = useTheme();
  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      company: "Tech Solutions Ltd",
      rating: 5,
      comment:
        "Outstanding service! The POS system has streamlined our operations significantly. The team was professional and the setup was seamless.",
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      id: 2,
      name: "Michael Chen",
      company: "Retail Plus",
      rating: 5,
      comment:
        "The CCTV system quality is exceptional. Crystal clear footage and the mobile app makes monitoring so convenient. Highly recommend!",
      avatar:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      id: 3,
      name: "Emma Williams",
      company: "Coffee Corner",
      rating: 5,
      comment:
        "The Epson EcoTank printer has been a game-changer. Low running costs and excellent print quality. Great investment for our business.",
      avatar:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      id: 4,
      name: "David Brown",
      company: "Office Supplies Co",
      rating: 5,
      comment:
        "Fantastic customer support and competitive prices. The delivery was prompt and the installation service was top-notch. Will definitely order again.",
      avatar:
        "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
  ];

  return (
    <section className={`py-16 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl leading-comfy text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Real feedback from businesses that trust our solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold leading-tightest text-gray-900 dark:text-white">
                    {review.name}
                  </h4>
                  <p className="text-sm leading-comfy text-gray-500 dark:text-gray-400">
                    {review.company}
                  </p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              <div className="relative">
                <Quote className="absolute -top-2 -left-2 h-8 w-8 text-gray-300 dark:text-gray-600" />
                <p className="text-gray-700 leading-comfy dark:text-gray-300 pl-6 italic">
                  "{review.comment}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
