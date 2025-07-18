import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingCart, User, Moon, Sun } from "lucide-react";
import { ROUTES } from "@/components/routes/routeConstants";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/contexts/ThemeContext";
import { useAuth } from "@/components/contexts/AuthContext";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";
import { useAppSelector } from "@/components/store/hooks";
import { selectCartItems } from "@/components/store/selectors/cartSelectors";

const Header: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const isAuthenticated = false;
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const itemCount = useAppSelector(selectCartItems)

  const navLinkClass = (path: string) => {
    return `px-3 py-2 rounded-md text-md leading-comfy font-semibold transition-colors ${
      isActive(path)
        ? "text-blue-600 bg-blue-50 dark:bg-blue-900/20"
        : `${
            isDarkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-700 hover:text-blue-600"
          }`
    }`;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleSignInClick = () => {
    navigate(ROUTES.SIGN_IN);
  };


  return (
    <>
      <nav
        className={`sticky top-0 z-50 ${
          isDarkMode
            ? "bg-gray-900 border-gray-700"
            : "bg-white border-gray-200"
        } border-b transition-colors duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div
                className={`text-xl font-bold ${
                  isDarkMode ? "text-white" : "text-blue-600"
                } hover:text-blue-500 transition-colors`}
              >
                <Logo />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="flex items-center space-x-6">
              <nav className="hidden md:flex space-x-4">
                <Link to={ROUTES.HOME} className={navLinkClass(ROUTES.HOME)}>
                  Home
                </Link>
                <Link
                  to={ROUTES.PRODUCTS_LIST}
                  className={navLinkClass(ROUTES.PRODUCTS_LIST)}
                >
                  Products
                </Link>
                <Link to={ROUTES.ABOUT} className={navLinkClass(ROUTES.ABOUT)}>
                  About
                </Link>
                <Link
                  to={ROUTES.CONTACT}
                  className={navLinkClass(ROUTES.CONTACT)}
                >
                  Contact
                </Link>
                {isAuthenticated && (
                  <Link
                    to={ROUTES.ORDERS_LIST}
                    className={navLinkClass(ROUTES.ORDERS_LIST)}
                  >
                    My Orders
                  </Link>
                )}
              </nav>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <Button
                onClick={toggleTheme}
                className="hidden md:block p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                aria-label="Toggle theme"
                variant="ghost"
              >
                {isDarkMode ? (
                  <Sun className="h-6 w-6" />
                ) : (
                  <Moon className="h-6 w-6" />
                )}
              </Button>

              {/* Cart - Desktop Only */}
              <Link
                to="/cart"
                className="hidden md:block relative p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount.length}
                  </span>
                )}
              </Link>

              {/* User Auth - Desktop Only */}
              {user ? (
                <div className="hidden md:block relative group">
                  <Button className="flex items-center space-x-2 p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
                    <User className="h-5 w-5" />
                    <span className="hidden sm:inline text-sm">
                      {user.name}
                    </span>
                  </Button>
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Button
                      variant="ghost"
                      onClick={logout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Sign Out
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  onClick={handleSignInClick}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  <User className="h-4 w-4" />
                  <span className="text-sm text-white hidden md:inline">
                    Sign In
                  </span>
                </Button>
              )}

              {/* Mobile menu buttons - Theme toggle + Hamburger */}
              <div className="md:hidden flex items-center space-x-2">
                <Button
                  size="lg"
                  onClick={toggleTheme}
                  className={`p-2 rounded-md ${
                    isDarkMode
                      ? "text-gray-300 hover:text-white"
                      : "text-gray-700 hover:text-blue-600"
                  } transition-colors`}
                  variant="ghost"
                  aria-label="Toggle theme"
                >
                  {isDarkMode ? <Sun size={30} /> : <Moon size={30} />}
                </Button>
                <Button
                  onClick={toggleMobileMenu}
                  className={`p-2 rounded-md ${
                    isDarkMode
                      ? "text-gray-300 hover:text-white"
                      : "text-gray-700 hover:text-blue-600"
                  } transition-colors`}
                  variant="ghost"
                  aria-expanded={isMobileMenuOpen}
                >
                  <span className="sr-only">Open main menu</span>
                  {isMobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
                </Button>
              </div>
            </div>
          </div>
          {/* Mobile Menu Component */}
          <MobileMenu
            isOpen={isMobileMenuOpen}
            onClose={closeMobileMenu}
            isAuthenticated={isAuthenticated}
          />
        </div>
      </nav>
    </>
  );
};

export default Header;
