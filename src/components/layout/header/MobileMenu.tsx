import React from "react";
import { ShoppingCart, User } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";
import { useAppSelector } from "@/components/store/hooks";
import { selectCartItems } from "@/components/store/selectors/cartSelectors";
import { useAuth } from "@/components/hooks/useAuth";
import { useTheme } from "@/components/contexts/ThemeContext";

interface MobileViewProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
}

const MobileView: React.FC<MobileViewProps> = ({
  isOpen,
  onClose,
  isAuthenticated,
}) => {
  const { isDarkMode } = useTheme();
  // const itemCount = useAppSelector(selectCartItems);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
  };

  const isActive = (path: string) => {
    return window.location.pathname === path;
  };

  const mobileNavLinkClass = (path: string) => {
    return `block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
      isActive(path)
        ? "text-blue-600 bg-blue-50 dark:bg-blue-900/20"
        : `${
            isDarkMode
              ? "text-gray-300 hover:text-white hover:bg-gray-700"
              : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
          }`
    }`;
  };

  return (
    <div className={`md:hidden ${isOpen ? "block" : "hidden"}`}>
      <div
        className={`px-4 pt-4 pb-6 space-y-2 ${
          isDarkMode ? "bg-gray-800" : "bg-white"
        } border-t ${
          isDarkMode ? "border-gray-700" : "border-gray-200"
        } shadow-lg`}
      >
        {/* Navigation Links */}
        <nav className="space-y-1">
          <Link
            to={ROUTES.HOME}
            className={mobileNavLinkClass(ROUTES.HOME)}
            onClick={onClose}
          >
            Home
          </Link>
          <Link
            to={ROUTES.PRODUCTS_LIST}
            className={mobileNavLinkClass(ROUTES.PRODUCTS_LIST)}
            onClick={onClose}
          >
            Products
          </Link>
          <Link
            to={ROUTES.ABOUT}
            className={mobileNavLinkClass(ROUTES.ABOUT)}
            onClick={onClose}
          >
            About
          </Link>
          <Link
            to={ROUTES.CONTACT}
            className={mobileNavLinkClass(ROUTES.CONTACT)}
            onClick={onClose}
          >
            Contact
          </Link>
          {isAuthenticated && (
            <Link
              to={ROUTES.ORDERS_LIST}
              className={mobileNavLinkClass(ROUTES.ORDERS_LIST)}
              onClick={onClose}
            >
              My Orders
            </Link>
          )}
        </nav>

        {/* Cart Section */}
        <div
          className={`pt-4 border-t ${
            isDarkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <Link
            to="/cart"
            className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-base font-medium transition-colors ${
              isDarkMode
                ? "text-gray-300 hover:text-white hover:bg-gray-700"
                : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
            }`}
            onClick={onClose}
          >
            <div className="relative">
              <ShoppingCart className="h-5 w-5" />
              {/* {itemCount.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {itemCount.length}
                </span>
              )} */}
            </div>
            <span>Cart</span>
            {/* {itemCount.length > 0 && (
              <span
                className={`ml-auto text-sm ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {itemCount.length} items
              </span>
            )} */}
          </Link>
        </div>

        {/* User Section */}
        <div
          className={`pt-4 border-t ${
            isDarkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          {isAuthenticated && user ? (
            <div className="space-y-3">
              {/* User Info */}
              <div className="flex items-center space-x-3 px-4 py-2">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {`${user.firstName?.[0] || ""}${
                        user.lastName?.[0] || ""
                      }`}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium truncate ${
                      isDarkMode ? "text-gray-200" : "text-gray-900"
                    }`}
                  >
                    {`${user.firstName || ""} ${user.lastName || ""}`}
                  </p>
                  {user.email && (
                    <p
                      className={`text-xs truncate ${
                        isDarkMode ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {user.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Orders Link */}
              <Link
                to={ROUTES.ORDERS_LIST}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isDarkMode
                    ? "text-gray-300 hover:text-white hover:bg-gray-700"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                }`}
                onClick={onClose}
              >
                Orders
              </Link>

              {/* Sign Out Button */}
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 bg-blue-600 text-white rounded-lg text-base font-medium hover:bg-blue-700 transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            /* Sign In Button */
            <Link
              to={ROUTES.SIGN_IN}
              className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-base font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              onClick={onClose}
            >
              <User className="h-5 w-5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileView;
