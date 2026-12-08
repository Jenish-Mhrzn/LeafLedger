import EmptyCard from "../../components/dashboard_componets/EmptyCard";

const Cashflow = () => {
  return (
    <div className="p-10 ">
      <div className="w-full ">
        <EmptyCard
          icon="icon"
          title="Create your first saving pot"
          text="Set a target for an emergency fund, upcoming trip, or big purchase and add or withdraw money anytime."
          buttons={[{ text: "Create saving pot", variant: "secondary" }]}
        />
      </div>
    </div>
  );
};

export default Cashflow;
