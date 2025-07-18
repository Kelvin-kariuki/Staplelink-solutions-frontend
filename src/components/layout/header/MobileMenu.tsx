import React from "react";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";
import { useAppSelector } from "@/components/store/hooks";
import { selectCartItems } from "@/components/store/selectors/cartSelectors";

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
  // Mock hooks - replace with actual implementations
  const isDark = false;
  const itemCount = useAppSelector(selectCartItems);

  const handleLogout = () => {
    console.log("Log Out!");
    onClose();
  };

  const isActive = (path: string) => {
    return window.location.pathname === path;
  };

  const mobileNavLinkClass = (path: string) => {
    return `block w-full text-left px-3 py-2 rounded-md text-base leading-comfy font-medium transition-colors ${
      isActive(path)
        ? "text-blue-600 bg-blue-50 dark:bg-blue-900/20"
        : "text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-blue-50 dark:hover:text-white"
    }`;
  };

  return (
    <div className={`md:hidden ${isOpen ? "block" : "hidden"}`}>
      <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        {/* Navigation Links */}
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

        {/* Cart Button */}
        <div className="flex items-center justify-between px-3 py-2">
          <Link
            to="/cart"
            className={`relative p-2 rounded-md ${
              isDark
                ? "text-gray-300 hover:text-white"
                : "text-gray-700 hover:text-blue-600"
            } transition-colors`}
            onClick={onClose}
          >
            <ShoppingCart size={20} />
            {itemCount.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount.length}
              </span>
            )}
          </Link>
        </div>

        {/* Authentication Section */}
        {isAuthenticated ? (
          <div className="px-3 py-2">
            <p
              className={`text-sm ${
                isDark ? "text-gray-300" : "text-gray-700"
              } mb-2`}
            >
              User Name
            </p>
            <Link
              to={ROUTES.ORDERS_LIST}
              className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                isDark
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-blue-600"
              } transition-colors`}
              onClick={onClose}
            >
              Orders
            </Link>
            <button
              onClick={handleLogout}
              className="block w-full text-left px-3 py-2 bg-blue-600 text-white rounded-md text-base font-medium hover:bg-blue-700 transition-colors mt-2"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <Link
            to="/signin"
            className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors`}
            onClick={onClose}
          >
            Sign In
          </Link>
        )}
      </div>
    </div>
  );
};

export default MobileView;
