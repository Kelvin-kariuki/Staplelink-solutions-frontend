import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, User, Moon, Sun } from "lucide-react";
import { ROUTES } from "@/components/routes/routeConstants";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/components/contexts/ThemeContext";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";
import { useAuth } from "@/components/hooks/useAuth";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import { fetchCart } from "@/components/store/slices/cartSlice";

const Header: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout, token } = useAuth();

  const location = useLocation();
  const dispatch = useAppDispatch();

  const isActive = (path: string) => location.pathname === path;

  const cart = useAppSelector((state) => state.cart.cart);
  const cartItems = cart?.items ?? [];
  const itemCount = cartItems.length;

  // Fetch cart whenever user logs in
  useEffect(() => {
    if (user && token) {
      console.log("User logged in, fetching cart...");
      dispatch(fetchCart());
    }
  }, [user, token, dispatch]);

  // Log cart changes for debugging
  useEffect(() => {
    // console.log("Header cart data", cart);
  }, [cart]);

  useEffect(() => {
    if (isAuthenticated && cartItems.length === 0) {
      dispatch(fetchCart());
    }
  }, [isAuthenticated, dispatch, cartItems.length]);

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
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>

              {/* User Auth - Desktop Only */}
              <div className="hidden md:block">
                {user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="relative h-10 w-10 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
                      >
                        <span className="text-white font-medium text-sm">
                          {`${user.firstName?.[0] || ""}${
                            user.lastName?.[0] || ""
                          }`}
                        </span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      className="w-56"
                      align="end"
                      forceMount
                    >
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                          <p className="text-md font-semibold leading-comfy">
                            {`${user.firstName || ""} ${user.lastName || ""}`}
                          </p>
                          <p className="text-sm leading-comfy text-muted-foreground">
                            {user.email || ""}
                          </p>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-md leading-comfy"
                        onClick={logout}
                      >
                        Sign Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    to={ROUTES.SIGN_IN}
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <User className="h-4 w-4 text-white" />
                    <span className="text-md text-white">Sign In</span>
                  </Link>
                )}
              </div>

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
