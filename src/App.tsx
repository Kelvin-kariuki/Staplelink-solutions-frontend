import React from "react";
import { BrowserRouter as Router } from "react-router";
import Header from "./components/layout/header";
import AppRoutes from "./components/routes/AppRoutes";
import Footer from "./components/layout/footer";

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-white shadow-sm">
        <Header />
        <main>
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
