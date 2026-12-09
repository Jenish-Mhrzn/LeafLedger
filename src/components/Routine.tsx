import { FaArrowTrendUp, FaChartPie, FaWallet } from "react-icons/fa6";
import GridBoxes from "./GridBoxes";

const Routine = () => {
  return (
    <section id="features" className=" bg-[#EBEFED]">
      <div className="pb-10 px-10">
        <div className="py-10">
          <h1 className="text-xl font-semibold">
            Everything you need for your monthly routine
          </h1>
          <p className="text-neutral-700 ">
            Jump straight into any workspace view to log spending, tune limits,
            or review savings progress.
          </p>
        </div>

        {/* grid box for the routines */}
        <div className="grid grid-cols-3 gap-6 ">
          <div>
            <GridBoxes
              icon={<FaWallet />}
              title="Expense & income tracker"
              desc="Log expenses or paychecks in seconds and search or filter your full monthly ledger by type."
              text="Open tracker"
              to="/dashboard/transactions"
            />
          </div>

          <div>
            <GridBoxes
              icon={<FaChartPie />}
              title="Budget category planner"
              desc="Allocate your monthly income across spending envelopes and adjust limits as your month evolves."
              text="Plan categories"
              to="/dashboard/budgetplanner"
            />
          </div>
          <div>
            <GridBoxes
              icon={<FaArrowTrendUp />}
              title="Savings & cashflow"
              desc="Compare six months of income versus spending and watch your emergency and travel goals grow."
              text="View cashflow"
              to="/dashboard/cashflow"
            />
          </div>
        </div>
      </div>
      <hr className="text-neutral-300 " />
    </section>
  );
};

export default Routine;
