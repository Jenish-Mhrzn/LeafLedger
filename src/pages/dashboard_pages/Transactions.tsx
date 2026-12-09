import { useOutletContext } from "react-router-dom";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import GridCard from "../../components/dashboard_components/GridCard";
import type { DashboardOutletContext } from "../../components/dashboard_components/Layout";

const Transactions = () => {
  const { openAddTransaction } = useOutletContext<DashboardOutletContext>();

  return (
    <div className="p-10  ">
      <div className="grid grid-cols-3 gap-3 mb-6">
        <GridCard
          title="Total income received"
          money="$0.00"
          desc="No income logged yet"
        />
        <GridCard
          title="Total expenses"
          money="$0.00"
          desc="No expenses logged yet"
        />
        <GridCard
          title="Net cashflow"
          money="$0.00"
          desc="Waiting for your first entry"
        />
      </div>
      <div className="w-full ">
        <EmptyCard
          icon={<FaArrowRightArrowLeft />}
          title="No transactions yet"
          text="Every paycheck or purchase you add will appear here with search, sorting, and category filters."
          buttons={[
            {
              text: "Add first transaction",
              variant: "secondary",
              onClick: openAddTransaction,
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Transactions;
