import { useNavigate, useOutletContext } from "react-router-dom";
import { FaWallet } from "react-icons/fa6";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import GridCard from "../../components/dashboard_components/GridCard";
import ProgressBar from "../../components/ProgressBar";
import type { DashboardOutletContext } from "../../components/dashboard_components/Layout";

const Dashboard = () => {
  const navigate = useNavigate();
  const { openAddTransaction } = useOutletContext<DashboardOutletContext>();
  return (
    <div className="p-10 ">
      <div className="bg-white mb-6 rounded-2xl p-5">
        <div className="flex space-y-2 items-center justify-between text-neutral-600">
          <h1>Left to spend in December</h1>
          <span className="bg-neutral-200 px-3 text-sm py-1 rounded-full ">
            No budget set
          </span>
        </div>
        <span className="text-5xl font-semibold">$0.00</span>
        <ProgressBar value={0} label="Monthly budget progress" className="my-5" />
        <hr className="text-neutral-300 " />
        <div className="grid grid-cols-3 gap-6 mt-6">
          <GridCard
            title="Monthly income"
            money={"$0.00"}
            className="bg-neutral-200"
          />
          <GridCard title="Total expenses" money={"$0.00"} />
          <GridCard title="Saving pots" money={"$0.00"} />
        </div>
      </div>
      <div className="w-full ">
        <EmptyCard
          icon={<FaWallet />}
          title="Your December ledger is empty"
          text="Start by logging your monthly income or first expense, or create your first budget category."
          buttons={[
            {
              text: "Log first transaction",
              variant: "secondary",
              onClick: openAddTransaction,
            },
            {
              text: "Create a budget",
              variant: "primary",
              onClick: () => navigate("/dashboard/budgetplanner"),
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Dashboard;
