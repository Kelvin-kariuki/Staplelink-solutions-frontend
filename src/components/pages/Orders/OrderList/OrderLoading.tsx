import { useTheme } from "@/components/contexts/ThemeContext";
import { RefreshCw } from "lucide-react";

interface OrderLoadingProps {
  message?: string;
}

export const OrderLoading: React.FC<OrderLoadingProps> = ({
  message = "Loading your orders...",
}) => {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-8`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center py-12">
          <RefreshCw
            className={`mx-auto h-8 w-8 ${
              isDarkMode ? "text-blue-400" : "text-blue-600"
            } mb-4 animate-spin`}
          />
          <p
            className={`text-lg ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {message}
          </p>
        </div>
      </div>
    </div>
  );
};
