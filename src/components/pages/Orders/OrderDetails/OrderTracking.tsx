import React from "react";
import { CheckCircle } from "lucide-react";

interface TrackingStep {
  date: string;
  time: string;
  completed: boolean;
}

interface OrderTrackingProps {
  tracking: {
    [key: string]: TrackingStep;
  };
  isDarkMode: boolean;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({
  tracking,
  isDarkMode,
}) => {
  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border rounded-lg shadow-sm p-6`}
    >
      <h2
        className={`text-xl leading-tightest font-bold ${
          isDarkMode ? "text-white" : "text-gray-900"
        } mb-6`}
      >
        Order Tracking
      </h2>
      <div className="space-y-6">
        {Object.entries(tracking).map(([key, value], index) => (
          <div key={key} className="flex items-start space-x-4">
            <div
              className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                value.completed
                  ? "bg-green-500 text-white"
                  : "bg-gray-300 text-gray-600"
              }`}
            >
              {value.completed ? (
                <CheckCircle size={20} />
              ) : (
                <span className="text-md font-bold">{index + 1}</span>
              )}
            </div>
            <div className="flex-1">
              <h3
                className={`text-md font-semibold capitalize ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {key.replace(/([A-Z])/g, " $1").trim()}
              </h3>
              {value.completed && (
                <p
                  className={`text-md leading-comfy ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {value.date} at {value.time}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderTracking;
