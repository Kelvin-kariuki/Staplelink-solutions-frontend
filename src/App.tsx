import React from "react";
import { BrowserRouter as Router } from "react-router";
import Header from "./components/layout/header";
import AppRoutes from "./components/routes/AppRoutes";
import Footer from "./components/layout/footer";
import { ThemeProvider } from "./components/contexts/ThemeContext";
import WhatsAppButton from "./components/pages/Contact/WhatsAppButton";
import { Toaster } from "sonner";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
          <Toaster richColors position="top-right" />
          <Header />
          <main>
            <AppRoutes />
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;
