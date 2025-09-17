import React from "react";
import { AlertCircle, CheckCircle, Clock, Smartphone } from "lucide-react";

interface PaymentInformationProps {
  paymentMethod: string;
  paymentStatus?: string;
  isDarkMode: boolean;
}

const PaymentInformation: React.FC<PaymentInformationProps> = ({
  paymentMethod,
  paymentStatus = "completed",
  isDarkMode,
}) => {
  const getPaymentStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "paid":
        return <CheckCircle className="text-green-600" size={20} />;
      case "pending":
        return <Clock className="text-yellow-600" size={20} />;
      case "failed":
        return <AlertCircle className="text-red-600" size={20} />;
      default:
        return <Smartphone className="text-green-600" size={20} />;
    }
  };

  const getPaymentStatusText = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "paid":
        return "Payment completed";
      case "pending":
        return "Payment pending";
      case "failed":
        return "Payment failed";
      default:
        return "Payment completed";
    }
  };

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
        {getPaymentStatusIcon(paymentStatus)}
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
            {getPaymentStatusText(paymentStatus)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentInformation;
