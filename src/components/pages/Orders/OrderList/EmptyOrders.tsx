import { useTheme } from "@/components/contexts/ThemeContext";
import { Package } from "lucide-react";

interface EmptyOrdersProps {
  title?: string;
  message?: string;
  showShopButton?: boolean;
  onShopNow?: () => void;
}

export const EmptyOrders: React.FC<EmptyOrdersProps> = ({
  title = "No orders found",
  message = "Start shopping to see your orders here!",
  showShopButton = true,
  onShopNow,
}) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="text-center py-12">
      <Package
        className={`mx-auto h-16 w-16 ${
          isDarkMode ? "text-gray-400" : "text-gray-400"
        } mb-4`}
      />
      <h3
        className={`text-xl font-semibold ${
          isDarkMode ? "text-white" : "text-gray-900"
        } mb-2`}
      >
        {title}
      </h3>
      <p
        className={`text-lg leading-comfy ${
          isDarkMode ? "text-gray-400" : "text-gray-600"
        } mb-6`}
      >
        {message}
      </p>
      {showShopButton && onShopNow && (
        <button
          onClick={onShopNow}
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
        >
          Start Shopping
        </button>
      )}
    </div>
  );
};
