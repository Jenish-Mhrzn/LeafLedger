import { Route, Routes } from "react-router-dom";
import Login from "../pages/Login";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Routine from "../components/Routine";
import Layout from "../components/dashboard_components/Layout";
import Dashboard from "../pages/dashboard_pages/Dashboard";
import Transactions from "../pages/dashboard_pages/Transactions";
import BudgetPlanner from "../pages/dashboard_pages/BudgetPlanner";
import Cashflow from "../pages/dashboard_pages/Cashflow";
import Bills from "../pages/dashboard_pages/Bills";
import ProtectedRoutes from "./ProtectedRoutes";
import PublicRoutes from "./PublicRoutes";

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <NavBar />
            <Hero />
            <Routine />
            <Footer />
          </>
        }
      />

      {/* public routes */}
      <Route element={<PublicRoutes />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* protected route */}
      <Route element={<ProtectedRoutes />}>
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="budgetplanner" element={<BudgetPlanner />} />
          <Route path="cashflow" element={<Cashflow />} />
          <Route path="bills" element={<Bills />} />
        </Route>
      </Route>
    </Routes> 
  );
};

export default AppRoutes;
