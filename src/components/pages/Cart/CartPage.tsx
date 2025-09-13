import React, { useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import CheckoutModal from "@/components/ui/CheckoutModal";
import { Link } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import {
  removeFromCart,
  updateCartItem,
} from "@/components/store/slices/cartSlice";

const CartPage: React.FC = () => {
  const [showCheckout, setShowCheckout] = useState(false);
  const dispatch = useAppDispatch();

  const cart = useAppSelector((state) => state.cart.cart);
  const cartItems = cart?.items ?? [];

  const handleIncreaseQuantity = (itemId: string, currentQty: number) => {
    dispatch(updateCartItem({ itemId, quantity: currentQty + 1 }));
  };

  const handleDecreaseQuantity = (itemId: string, currentQty: number) => {
    if (currentQty > 1) {
      dispatch(updateCartItem({ itemId, quantity: currentQty - 1 }));
    } else {
      // Optionally remove item if quantity reaches 0
      dispatch(removeFromCart(itemId));
    }
  };

  const handleDeleteFromCart = (id: string) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckoutComplete = () => {
    // Handle successful checkout
    alert("Order placed successfully!");
  };

  const cartTotal = cartItems.reduce(
    (acc, item) => {
      acc.subTotal += item.price * item.quantity;
      acc.totalItems += item.quantity;
      return acc;
    },
    { subTotal: 0, totalItems: 0 }
  );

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
    <div className="min-h-screen bg-white dark:bg-gray-900 py-4 sm:py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8">
          Shopping Cart
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          {/* Cart Items */}
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {cartItems.map((item) => (
              <div key={item.id} className="p-4 sm:p-6">
                {/* Mobile Layout */}
                <div className="block sm:hidden">
                  <div className="flex items-start space-x-3 mb-3">
                    <img
                      src={item.product.images?.[0]}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white leading-tight">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        KSh {item.price.toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteFromCart(item.id)}
                      className="p-2 cursor-pointer text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 flex-shrink-0"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() =>
                          handleDecreaseQuantity(item.id, item.quantity)
                        }
                        className="p-2 cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium text-gray-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleIncreaseQuantity(item.id, item.quantity)
                        }
                        className="p-2 cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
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
                    src={item.product.images?.[0]}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {item.product.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      KSh {item.price.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() =>
                        handleDecreaseQuantity(item.id, item.quantity)
                      }
                      className="p-1 cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-medium text-gray-900 dark:text-white">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        handleIncreaseQuantity(item.id, item.quantity)
                      }
                      className="p-1 cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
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
                    onClick={() => handleDeleteFromCart(item.id)}
                    className="p-2 cursor-pointer text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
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
                  className="w-full px-4 py-3 bg-blue-600 text-white text-md leading-comfy font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Checkout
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
                  className="px-8 py-3 bg-blue-600 text-white text-md leading-comfy font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Checkout
                </button>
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
      </div>
    </div>
  );
};

export default CartPage;
