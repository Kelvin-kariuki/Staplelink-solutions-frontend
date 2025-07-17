import React from "react";
import { Smartphone } from "lucide-react";

interface PaymentInformationProps {
  paymentMethod: string;
  isDarkMode: boolean;
}

const PaymentInformation: React.FC<PaymentInformationProps> = ({
  paymentMethod,
  isDarkMode,
}) => {
  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border rounded-lg shadow-sm p-6`}
    >
      <h2
        className={`text-xl font-bold ${
          isDarkMode ? "text-white" : "text-gray-900"
        } mb-4`}
      >
        Payment Information
      </h2>
      <div className="flex items-center space-x-3">
        <Smartphone className="text-green-600" size={20} />
        <div>
          <p
            className={`text-md font-semibold ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            {paymentMethod}
          </p>
          <p
            className={`text-md leading-comfy ${
              isDarkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Payment completed
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentInformation;
