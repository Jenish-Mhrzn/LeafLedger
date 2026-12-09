import { FaArrowRight } from "react-icons/fa6";
import { CiCircleCheck } from "react-icons/ci";
import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar";

const Hero = () => {
  return (
    <section className="bg-[#F7FAF8]">
      <div className="grid grid-cols-2 px-10 gap-8 pb-20">
        {/* left side */}
        <aside className="mt-25">
          <div>
            <h2 className="text-5xl font-semibold">Calm clarity for every</h2>
            <h2 className="text-5xl font-semibold leading-16">
              dollar you earn and spend.
            </h2>
            <p className="text-neutral-700 my-5">
              LeafLedger helps you track income, plan monthly budgets, and stay
              on top of savings goals with a clear, simple view of your money.
            </p>
            <div className="flex items-center gap-5 mb-5">
              <Link
                to="/dashboard/budgetplanner"
                className="bg-[#003B1B] text-white px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2"
              >
                <FaArrowRight />
                Open monthly budget
              </Link>
              <Link
                to="/dashboard/transactions"
                className="bg-white border border-neutral-400 px-4 py-2 rounded-lg cursor-pointer"
              >
                View expense tracker
              </Link>
            </div>
            <hr className="text-neutral-400" />
          </div>

          <div className="flex justify-between items-center my-5">
            <div>
              <div className="flex flex-row gap-4 font-bold text-2xl">
                <h1>30</h1>
                <p>sec</p>
              </div>
              <p className="text-neutral-600">To log an entry</p>
            </div>

            <div>
              <div className="flex flex-row gap-4 font-bold text-2xl">
                <h1>8</h1>
                <p>categories</p>
              </div>
              <p className="text-neutral-600">Monthly envelopes</p>
            </div>

            <div>
              <h1 className="text-green-600 font-bold text-2xl">100%</h1>
              <p className="text-neutral-600">Clear cashflow view</p>
            </div>
          </div>
        </aside>

        {/* right side */}
        <aside className="border  p-6 mt-13 rounded-3xl bg-white border-neutral-400">
          <div className="flex items-center justify-between">
            <div>
              <span>December 2026 preview</span>
              <h2 className="text-xl font-semibold">Left to spend</h2>
            </div>
            <p className="bg-green-100 px-3 py-1 rounded-full flex items-center gap-2 text-green-900">
              <CiCircleCheck color="green" /> On track . 47%
            </p>
          </div>

          <hr className="text-neutral-300 mt-5" />

          <div className="my-6">
            <h1 className="font-semibold text-4xl">$2,465.60</h1>
            <ProgressBar
              value={47}
              label="Budget spent progress"
              className="my-3"
            />
            <div className="flex flex-row justify-between items-center">
              <span>$2,184.40 spent</span>
              <span>$4,650.00 budgeted</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#EBEFED] p-4 rounded-2xl">
              <p>Monthly income</p>
              <span className="text-2xl font-semibold text-green-600">
                $6,450.00
              </span>
            </div>
            <div className="bg-[#EBEFED] p-4 rounded-2xl">
              <p>Planned savings</p>
              <span className="text-2xl font-semibold ">$1,800.00</span>
            </div>
          </div>

          <hr className="text-neutral-300  mt-8" />

          <div>
            <div className="flex justify-between my-3">
              <h2 className="font-semibold">Groceries</h2>
              <span>$248.40 / $650.00</span>
            </div>
            <ProgressBar value={38} label="Groceries budget progress" />
          </div>
        </aside>
      </div>
      <hr className="text-neutral-300 " />
    </section>
  );
};

export default Hero;
