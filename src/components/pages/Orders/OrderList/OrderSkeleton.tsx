import { useTheme } from "@/components/contexts/ThemeContext";

interface OrderSkeletonProps {
  count?: number;
}

export const OrderSkeleton: React.FC<OrderSkeletonProps> = ({ count = 3 }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="space-y-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`${
            isDarkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-white border-gray-200"
          } border rounded-lg shadow-sm overflow-hidden animate-pulse`}
        >
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div
                  className={`h-6 ${
                    isDarkMode ? "bg-gray-700" : "bg-gray-200"
                  } rounded w-48 mb-3`}
                ></div>
                <div className="flex items-center space-x-4">
                  <div
                    className={`h-4 ${
                      isDarkMode ? "bg-gray-700" : "bg-gray-200"
                    } rounded w-24`}
                  ></div>
                  <div
                    className={`h-6 ${
                      isDarkMode ? "bg-gray-700" : "bg-gray-200"
                    } rounded w-20`}
                  ></div>
                </div>
              </div>
              <div
                className={`h-8 ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-200"
                } rounded w-24`}
              ></div>
            </div>

            <div className="border-t pt-4">
              <div
                className={`h-5 ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-200"
                } rounded w-32 mb-3`}
              ></div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div
                    className={`h-4 ${
                      isDarkMode ? "bg-gray-700" : "bg-gray-200"
                    } rounded w-48`}
                  ></div>
                  <div
                    className={`h-4 ${
                      isDarkMode ? "bg-gray-700" : "bg-gray-200"
                    } rounded w-16`}
                  ></div>
                </div>
                <div
                  className={`h-3 ${
                    isDarkMode ? "bg-gray-700" : "bg-gray-200"
                  } rounded w-24`}
                ></div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t">
              <div className="flex space-x-2">
                <div
                  className={`h-9 ${
                    isDarkMode ? "bg-gray-700" : "bg-gray-200"
                  } rounded w-24`}
                ></div>
                <div
                  className={`h-9 ${
                    isDarkMode ? "bg-gray-700" : "bg-gray-200"
                  } rounded w-28`}
                ></div>
              </div>
              <div
                className={`h-9 ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-200"
                } rounded w-20`}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
