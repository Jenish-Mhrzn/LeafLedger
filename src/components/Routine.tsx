import GridBoxes from "./GridBoxes";
const Routine = () => {
  return (
    <section className=" bg-[#EBEFED]">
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

        {/* grid box for the routinessss */}
        <div className="grid grid-cols-3 gap-6 ">
          <div>
            <GridBoxes
              img="logo"
              title="Expense & income tracker"
              desc=" Log expenses or paycheck in second and search or filter your full
              monthly legder by type."
              text="Open tracker"
              className="flex gap-2 items-center "
            />
          </div>

          <div>
            <GridBoxes
              img="logo"
              title="Budget category planner"
              desc=" Allocate your monthly income across spending envelopes and adjust
              limits as your month evolves."
              text="Plan categories"
              className="flex gap-2 items-center "
            />
          </div>
          <div>
            <GridBoxes
              img="logo"
              title="Savings & cashflow"
              desc=" Compare siz months of income versus spending and watch your
              emergency and travel goals grow."
              text="View cashflow "
              className="flex gap-2 items-center "
            />
          </div>
        </div>
      </div>
      <hr className="text-neutral-300 " />
    </section>
  );
};

export default Routine;
