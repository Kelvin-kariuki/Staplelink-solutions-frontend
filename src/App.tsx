import React from "react";
import { BrowserRouter as Router } from "react-router";
import Header from "./components/layout/header";
import AppRoutes from "./components/routes/AppRoutes";
import Footer from "./components/layout/footer";
import { ThemeProvider } from "./components/contexts/ThemeContext";
import { AuthProvider } from "./components/contexts/AuthContext";
import { CartProvider } from "./components/contexts/CartContext";
import WhatsAppButton from "./components/pages/Contact/WhatsAppButton";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
              <Header />
              <main>
                <AppRoutes />
              </main>
              <Footer />
              <WhatsAppButton />
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
