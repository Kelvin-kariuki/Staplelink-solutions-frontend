import { useTheme } from "@/components/contexts/ThemeContext";
import { AlertCircle, Wifi } from "lucide-react";

interface OrderErrorProps {
  error: string;
  onRetry?: () => void;
  showRetry?: boolean;
}

export const OrderError: React.FC<OrderErrorProps> = ({
  error,
  onRetry,
  showRetry = true,
}) => {
  const { isDarkMode } = useTheme();

  const isNetworkError =
    error.toLowerCase().includes("network") ||
    error.toLowerCase().includes("fetch");

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-8`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center py-12">
          {isNetworkError ? (
            <Wifi className="mx-auto h-16 w-16 text-red-500 mb-4" />
          ) : (
            <AlertCircle className="mx-auto h-16 w-16 text-red-500 mb-4" />
          )}

          <h3
            className={`text-xl font-semibold ${
              isDarkMode ? "text-white" : "text-gray-900"
            } mb-2`}
          >
            {isNetworkError ? "Connection Problem" : "Something went wrong"}
          </h3>

          <p
            className={`text-lg ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            } mb-2`}
          >
            {isNetworkError
              ? "Unable to connect to the server"
              : "Failed to load orders"}
          </p>

          <p
            className={`text-md ${
              isDarkMode ? "text-gray-500" : "text-gray-500"
            } mb-6`}
          >
            {error}
          </p>

          {showRetry && onRetry && (
            <button
              onClick={onRetry}
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
