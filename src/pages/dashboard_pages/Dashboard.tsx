import EmptyCard from "../../components/dashboard_componets/EmptyCard";
import GridCard from "../../components/dashboard_componets/GridCard";

const Dashboard = () => {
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
        <progress value={0} className="w-full my-5" />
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
          icon="icon"
          title="Your December legder is empty"
          text="Start by logging your monthly income of first expense, or create your first budget category."
          buttons={[
            { text: "Log first transaction", variant: "secondary" },
            { text: "Create a budget", variant: "primary" },
          ]}
        />
      </div>
    </div>
  );
};

export default Dashboard;
