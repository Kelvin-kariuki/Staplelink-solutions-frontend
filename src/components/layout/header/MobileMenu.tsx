import React from "react";
import { ShoppingCart, User, Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";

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
  const itemCount = 3;

  const toggleTheme = () => {
    console.log("Toggle theme");
    onClose();
  };

  const handleLogout = () => {
    console.log("Log Out!");
    onClose();
  };

  const isActive = (path: string) => {
    return window.location.pathname === path;
  };

  const mobileNavLinkClass = (path: string) => {
    return `block px-3 py-2 rounded-md text-base font-medium transition-colors ${
      isActive(path)
        ? "bg-blue-600 text-white"
        : "text-gray-700 dark:text-gray-300 hover:bg-blue-50 hover:text-blue-600"
    }`;
  };

  return (
    <div className={`md:hidden ${isOpen ? "block" : "hidden"}`}>
      <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        {/* Navigation Links */}
        <Link to={ROUTES.HOME} className={mobileNavLinkClass(ROUTES.HOME)}>
          Home
        </Link>
        <Link
          to={ROUTES.PRODUCTS_LIST}
          className={mobileNavLinkClass(ROUTES.PRODUCTS_LIST)}
        >
          Products
        </Link>
        <Link to={ROUTES.ABOUT} className={mobileNavLinkClass(ROUTES.ABOUT)}>
          About
        </Link>
        <Link to={ROUTES.CONTACT} className={mobileNavLinkClass(ROUTES.CONTACT)}>
          Contact
        </Link>
        {isAuthenticated && (
          <Link
            to={ROUTES.ORDERS_LIST}
            className={mobileNavLinkClass(ROUTES.ORDERS_LIST)}
          >
            My Orders
          </Link>
        )}

        {/* Mobile Actions */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
          {/* Cart */}
          <a
            href="/cart"
            className="flex items-center justify-between px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
            onClick={onClose}
          >
            <div className="flex items-center space-x-3">
              <ShoppingCart className="h-5 w-5" />
              <span>Cart</span>
            </div>
            {itemCount > 0 && (
              <span className="bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </a>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex items-center space-x-3 w-full px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
          >
            {isDark ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
          </button>

          {/* Authentication */}
          {!isAuthenticated ? (
            <a
              href="/signin"
              className="block px-3 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-md transition-colors"
              onClick={onClose}
            >
              Sign In
            </a>
          ) : (
            <div className="space-y-1">
              <button
                onClick={handleLogout}
                className="flex items-center space-x-3 w-full px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
              >
                <User className="h-5 w-5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileView;
