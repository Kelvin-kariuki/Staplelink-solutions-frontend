import React from "react";
import { MapPin, Smartphone, Calendar } from "lucide-react";

interface DeliveryAddress {
  name: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

interface DeliveryInformationProps {
  deliveryAddress: DeliveryAddress;
  status: string;
  estimatedDelivery: string;
  actualDelivery?: string;
  isDarkMode: boolean;
}

const DeliveryInformation: React.FC<DeliveryInformationProps> = ({
  deliveryAddress,
  status,
  estimatedDelivery,
  actualDelivery,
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
        Delivery Information
      </h2>
      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <MapPin
            className={`${isDarkMode ? "text-gray-400" : "text-gray-500"} mt-1`}
            size={16}
          />
          <div>
            <h4
              className={`text-md font-semibold ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Delivery Address
            </h4>
            <p
              className={`text-md leading-comfy ${
                isDarkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              {deliveryAddress.name}
              <br />
              {deliveryAddress.address}
              <br />
              {deliveryAddress.city} {deliveryAddress.postalCode}
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Smartphone
            className={`${isDarkMode ? "text-gray-400" : "text-gray-500"} mt-1`}
            size={16}
          />
          <div>
            <h4
              className={`text-md font-semibold ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Contact Number
            </h4>
            <p
              className={`text-md leading-comfy ${
                isDarkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              {deliveryAddress.phone}
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Calendar
            className={`${isDarkMode ? "text-gray-400" : "text-gray-500"} mt-1`}
            size={16}
          />
          <div>
            <h4
              className={`text-md font-semibold ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Delivery Date
            </h4>
            <p
              className={`text-md leading-comfy ${
                isDarkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              {status === "Delivered" ? "Delivered on" : "Expected"}:{" "}
              {new Date(
                actualDelivery || estimatedDelivery
              ).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryInformation;
