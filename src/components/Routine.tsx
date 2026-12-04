import { FaArrowRight } from "react-icons/fa6";
const Routine = () => {
  return (
    <section className="px-10 bg-[#EBEFED]">
      <div className="pb-10">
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
          <div className="p-4 border border-neutral-400 rounded-xl bg-white">
            <h1>Logo</h1>
            <h2 className="font-semibold text-xl">Expense & income tracker</h2>
            <p className="my-3 text-neutral-600 text-sm">
              Log expenses or paycheck in second and search or filter your full
              monthly legder by type.
            </p>
            <hr className="border border-neutral-300 my-2 " />
            <button className="flex gap-2 items-center ">
              Open tracker <FaArrowRight />
            </button>
          </div>

          <div className="p-4 border border-neutral-400 rounded-xl bg-white">
            <h1>Logo</h1>
            <h2 className="font-semibold text-xl">Budget category palnner</h2>
            <p className="my-3 text-neutral-600 text-sm">
              Allocate your monthly income across spending envelopes and adjust
              limits as your month evolves.
            </p>
            <hr className="border border-neutral-300 my-2" />
            <button className="flex items-center gap-2">
              Plan categories <FaArrowRight />
            </button>
          </div>

          <div className="p-4 border border-neutral-400 rounded-xl bg-white">
            <h1>Logo</h1>
            <h2 className="font-semibold text-xl">Savings & cashflow</h2>
            <p className="my-3 text-neutral-600 text-sm">
              Compare siz months of income versus spending and watch your
              emergency and travel goals grow.
            </p>
            <hr className="border border-neutral-300 my-2" />
            <button className="flex items-center gap-2">
              View cashflow <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Routine;
