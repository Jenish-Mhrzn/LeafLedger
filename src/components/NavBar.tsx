import { Link } from "react-router-dom";
import Button from "./Button";
import logo from "../assets/Background.png";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";

const NavBar = () => {
  const { user } = useAuth();
  const handleLogout = async () => {
    try {
      await logoutUser();
      console.log("Logged out successfully");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };
  return (
    <nav className="flex  flex-row items-center justify-between sm:px-10 lg:px-15 py-4 border-b border-neutral-400 bg-white">
      <Link to="/" className="flex flex-row items-center gap-2">
        <img src={logo} alt="LeafLedger logo" />
        <h1 className="font-semibold">LeafLedger</h1>
      </Link>
      <ul className="flex flex-row gap-8 text-neutral-700 ">
        <li>
          <a href="#features" className="cursor-pointer hover:text-green-800">
            Features
          </a>
        </li>
        <li>
          <Link
            to="/dashboard/transactions"
            className="cursor-pointer hover:text-green-800"
          >
            Transactions
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/budgetplanner"
            className="cursor-pointer hover:text-green-800"
          >
            Budget Planner
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/cashflow"
            className="cursor-pointer hover:text-green-800"
          >
            Cashflow & Savings
          </Link>
        </li>
      </ul>
      <div className="flex flex-row gap-6">
        {user ? (
          <Button onClick={handleLogout} variant="primary" text="Log out" />
        ) : (
          <Link to={"/login"}>
            <Button variant="primary" text="Log in" />
          </Link>
        )}

        <Link to={"/dashboard"}>
          <Button variant="secondary" text="Open dashboard" />
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
