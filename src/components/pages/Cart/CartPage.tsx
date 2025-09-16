import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Minus, Plus, Trash2, ShoppingBag, Loader2 } from "lucide-react";
import CheckoutModal from "@/components/ui/CheckoutModal";
import { Link } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import {
  removeFromCart,
  updateCartItem,
  fetchCart,
} from "@/components/store/slices/cartSlice";
import { toast } from "sonner";

const CartPage: React.FC = () => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [loadingItems, setLoadingItems] = useState<Set<string>>(new Set());
  const dispatch = useAppDispatch();

  const { cart, isLoading, error } = useAppSelector((state) => state.cart);
  const cartItems = cart?.items ?? [];

  const getImageUrl = (imageName: string) => {
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
    return `${API_URL}/public/img/products/${imageName}`;
  };

  // Helper function to get primary image URL safely.
  const getPrimaryImageUrl = (item: any) => {
    if (item?.product?.images && item.product.images.length > 0) {
      console.log("images", item.product.images);
      return getImageUrl(item.product.images[0]);
    }
    // Return a data URL placeholder to avoid additional network requests
    return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='12' fill='%236b7280' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E";
  };

  // Fetch cart on component mount
  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const setItemLoading = (itemId: string, loading: boolean) => {
    setLoadingItems((prev) => {
      const newSet = new Set(prev);
      if (loading) {
        newSet.add(itemId);
      } else {
        newSet.delete(itemId);
      }
      return newSet;
    });
  };

  const handleIncreaseQuantity = async (itemId: string, currentQty: number) => {
    console.log("item-id", itemId);
    setItemLoading(itemId, true);
    try {
      await dispatch(
        updateCartItem({ itemId, quantity: currentQty + 1 })
      ).unwrap();
      toast.success("Quantity updated");
    } catch (error: any) {
      toast.error("Failed to update quantity", {
        description: error || "Please try again",
      });
    } finally {
      setItemLoading(itemId, false);
    }
  };

  const handleDecreaseQuantity = async (itemId: string, currentQty: number) => {
    console.log("item-id", itemId);
    setItemLoading(itemId, true);
    try {
      if (currentQty > 1) {
        await dispatch(
          updateCartItem({ itemId, quantity: currentQty - 1 })
        ).unwrap();
        toast.success("Quantity updated");
      } else {
        await dispatch(removeFromCart(itemId)).unwrap();
        toast.success("Item removed from cart");
      }
    } catch (error: any) {
      toast.error("Failed to update quantity", {
        description: error || "Please try again",
      });
    } finally {
      setItemLoading(itemId, false);
    }
  };

  const handleDeleteFromCart = async (itemId: string) => {
    // Show confirmation
    const confirmed = window.confirm(
      "Are you sure you want to remove this item from your cart?"
    );
    if (!confirmed) return;

    setItemLoading(itemId, true);
    try {
      await dispatch(removeFromCart(itemId)).unwrap();
      toast.success("Item removed from cart");
    } catch (error: any) {
      toast.error("Failed to remove item", {
        description: error || "Please try again",
      });
    } finally {
      setItemLoading(itemId, false);
    }
  };

  const handleCheckoutComplete = () => {
    // Handle successful checkout
    toast.success("Order placed successfully!");
    setShowCheckout(false);
  };

  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  // Memoized cart calculations to prevent unnecessary recalculations.
  const cartTotal = useMemo(() => {
    return cartItems.reduce(
      (acc, item) => {
        acc.subTotal += item.price * item.quantity;
        acc.totalItems += item.quantity;
        return acc;
      },
      { subTotal: 0, totalItems: 0 }
    );
  }, [cartItems]);

  // Memoized image error handler.
  const handleImageError = useCallback(
    (imageUrl: string, event: React.SyntheticEvent<HTMLImageElement>) => {
      if (!failedImages.has(imageUrl)) {
        setFailedImages((prev) => new Set(prev).add(imageUrl));
        event.currentTarget.src =
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='12' fill='%236b7280' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E";
      }
    },
    [failedImages]
  );

  // Loading state.
  if (isLoading && cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 py-4 sm:py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8">
            Shopping Cart
          </h1>
          <div className="text-center py-8 sm:py-12">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600 mx-auto mb-4 animate-spin" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Loading your cart...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Error state.
  if (error && cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 py-4 sm:py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8">
            Shopping Cart
          </h1>
          <div className="text-center py-8 sm:py-12">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Error Loading Cart
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
              {/* {error}  */}
              Please login to View your cart.
            </p>
            <button
              onClick={() => dispatch(fetchCart())}
              className="inline-block px-4 sm:px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 py-4 sm:py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8">
            Shopping Cart
          </h1>
          <div className="text-center py-8 sm:py-12">
            <ShoppingBag className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl sm:text-2xl leading-tight font-semibold text-gray-900 dark:text-white mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-600 text-lg sm:text-xl leading-relaxed dark:text-gray-400 mb-6 sm:mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link
              to={ROUTES.PRODUCTS_LIST}
              className="inline-block cursor-pointer leading-relaxed px-4 sm:px-6 py-3 bg-blue-600 text-white text-md leading-comfy font-semibold sm:text-md font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-gray-900 py-4 sm:py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8">
            Shopping Cart
          </h1>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            {/* Cart Items */}
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {cartItems.map((item) => {
                const isItemLoading = loadingItems.has(item._id);
                const imageUrl = getPrimaryImageUrl(item);
                const productName = item?.product?.name || "Unknown Product";
                const hasImageFailed = failedImages.has(imageUrl);

                return (
                  <div
                    key={item._id}
                    className={`p-4 sm:p-6 transition-opacity ${
                      isItemLoading ? "opacity-60 pointer-events-none" : ""
                    }`}
                  >
                    {/* Mobile Layout */}
                    <div className="block sm:hidden">
                      <div className="flex items-start space-x-3 mb-3">
                        <img
                          src={
                            hasImageFailed
                              ? "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='12' fill='%236b7280' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E"
                              : imageUrl
                          }
                          alt={productName}
                          className="w-16 h-16 object-cover rounded-lg flex-shrink-0 bg-gray-100"
                          loading="lazy"
                          onError={(e) => handleImageError(imageUrl, e)}
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-semibold text-gray-900 dark:text-white leading-tight">
                            {productName}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            KSh {item.price.toLocaleString()}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteFromCart(item._id)}
                          disabled={isItemLoading}
                          className="p-2 cursor-pointer text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 flex-shrink-0 disabled:opacity-50"
                        >
                          {isItemLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            <Trash2 className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() =>
                              handleDecreaseQuantity(item._id, item.quantity)
                            }
                            disabled={isItemLoading}
                            className="p-2 cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-bold text-gray-900 dark:text-white">
                            {isItemLoading ? (
                              <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                            ) : (
                              item.quantity
                            )}
                          </span>
                          <button
                            onClick={() =>
                              handleIncreaseQuantity(item._id, item.quantity)
                            }
                            disabled={isItemLoading}
                            className="p-2 cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">
                            KSh {(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden sm:flex items-center space-x-4">
                      <img
                        src={
                          hasImageFailed
                            ? "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='12' fill='%236b7280' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E"
                            : imageUrl
                        }
                        alt={productName}
                        className="w-20 h-20 object-cover rounded-lg bg-gray-100"
                        loading="lazy"
                        onError={(e) => handleImageError(imageUrl, e)}
                      />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {productName}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          KSh {item.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() =>
                            handleDecreaseQuantity(item._id, item.quantity)
                          }
                          disabled={isItemLoading}
                          className="p-1 cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-bold text-gray-900 dark:text-white">
                          {isItemLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                          ) : (
                            item.quantity
                          )}
                        </span>
                        <button
                          onClick={() =>
                            handleIncreaseQuantity(item._id, item.quantity)
                          }
                          disabled={isItemLoading}
                          className="p-1 cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          KSh {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteFromCart(item._id)}
                        disabled={isItemLoading}
                        className="p-2 cursor-pointer text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 disabled:opacity-50"
                      >
                        {isItemLoading ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <Trash2 className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart Summary */}
            <div className="bg-gray-50 dark:bg-gray-700 px-4 sm:px-6 py-4 rounded-b-lg">
              {/* Mobile Summary */}
              <div className="block sm:hidden">
                <div className="mb-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Total Items: {cartTotal.totalItems}
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    Total: KSh {cartTotal.subTotal.toLocaleString()}
                  </p>
                </div>
                <div className="space-y-3">
                  <Link
                    to={ROUTES.PRODUCTS_LIST}
                    className="block w-full text-center cursor-pointer px-4 py-3 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white text-md leading-comfy font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                  >
                    Continue Shopping
                  </Link>
                  <button
                    onClick={() => setShowCheckout(true)}
                    disabled={isLoading || cartItems.length === 0}
                    className="w-full px-4 py-3 bg-blue-600 text-white text-md leading-comfy font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? "Processing..." : "Checkout"}
                  </button>
                </div>
              </div>

              {/* Desktop Summary */}
              <div className="hidden sm:flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Total Items: {cartTotal.totalItems}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    Total: KSh {cartTotal.subTotal.toLocaleString()}
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    to={ROUTES.PRODUCTS_LIST}
                    className="cursor-pointer px-6 py-3 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white text-md leading-comfy font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                  >
                    Continue Shopping
                  </Link>
                  <button
                    onClick={() => setShowCheckout(true)}
                    disabled={isLoading || cartItems.length === 0}
                    className="px-8 py-3 bg-blue-600 text-white text-md leading-comfy font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? "Processing..." : "Checkout"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        cartItems={cartItems}
        total={cartTotal.subTotal}
        onCheckoutComplete={handleCheckoutComplete}
      />
    </>
  );
};

export default CartPage;
