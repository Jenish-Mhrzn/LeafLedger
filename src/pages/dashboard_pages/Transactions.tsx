import { useState, useEffect, useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import GridCard from "../../components/dashboard_components/GridCard";
import type { DashboardOutletContext } from "../../components/dashboard_components/Layout";
import { useAuth } from "../../context/AuthContext";
import type { Transaction } from "../../components/dashboard_components/AddTransactionModal";
import { CiSearch } from "react-icons/ci";
import Button from "../../components/Button";
import { MdDelete } from "react-icons/md";
import {
  deleteTransaction,
  getTransactions,
} from "../../services/transactionService";

const Transactions = () => {
  const { openAddTransaction, selectedMonth } =
    useOutletContext<DashboardOutletContext>();
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"latest" | "oldest">("latest");
  const [currentPage, setCurrentPage] = useState(1);

  // convert a date string to a timestamp for sorting (invalid/missing dates go last)
  const toTime = (date: string) => {
    const time = new Date(date).getTime();
    return Number.isNaN(time) ? 0 : time;
  };

  //filter transactions
  const filteredTransactions = useMemo(() => {
    const q = search.toLowerCase();
    return transactions
      .filter((item) => {
        if (!item.date) return false;

        const [year, month] = item.date.split("-").map(Number);

        return (
          month - 1 === selectedMonth.getMonth() &&
          year === selectedMonth.getFullYear()
        );
      })
      .filter((item) => (type === "All" ? true : item.type === type))
      .filter(
        (item) =>
          (item.category ?? "").toLowerCase().includes(q) ||
          (item.merchant ?? "").toLowerCase().includes(q),
      )
      .sort((a, b) =>
        sort === "latest"
          ? toTime(b.date) - toTime(a.date)
          : toTime(a.date) - toTime(b.date),
      );
  }, [transactions, type, search, sort, selectedMonth]);

  //pagination
  const itemPerPage = 5;
  //calculating total pages
  const totalPage = Math.ceil(filteredTransactions.length / itemPerPage);

  //calculating start and end index
  const startIndex = (currentPage - 1) * itemPerPage;
  const endIndex = startIndex + itemPerPage;

  //getting transaction for current page
  const currentTransaction = filteredTransactions.slice(startIndex, endIndex);

  // pagination go back to page 1 whenever search, filter or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [type, search, selectedMonth, sort]);

  //get transactions
  useEffect(() => {
    if (!user) return;

    const unsubscribe = getTransactions(user.uid, (data) => {
      setTransactions(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  //delete transactions
  const handleDelete = async (id: string) => {
    if (!user) return;
    try {
      deleteTransaction(id);
      console.log("Transaction deleted successfully");
    } catch (err) {
      console.log("unable to delete", err);
    }
  };

  const totalIncome = filteredTransactions
    .filter((trans) => trans.type == "income")
    .reduce((total, trans) => total + trans.amount, 0);

  const totalDeposite = filteredTransactions.filter(
    (trans) => trans.type == "income",
  ).length;

  const totalExpense = filteredTransactions
    .filter((trans) => trans.type == "expense")
    .reduce((total, trans) => total + trans.amount, 0);

  const totalTransc = filteredTransactions.filter(
    (trans) => trans.type == "expense",
  ).length;

  const netCashFlow = totalIncome - totalExpense;

  const netCashFlowDesc =
    totalIncome - totalExpense < totalIncome
      ? "Postivite balance"
      : "Negative balance";

  const totalNetCashFlow =
    totalIncome - totalExpense < totalIncome ? "+$" : "-$";

  const totalTranscation = filteredTransactions.length;

  return (
    <div className="p-10  ">
      <div className="grid grid-cols-3 gap-3 mb-6">
        <GridCard
          title="Total income received"
          money={`+$${totalIncome.toFixed(2)}`}
          desc={`${totalDeposite} deposits`}
          className="text-green-600 text-xl"
        />
        <GridCard
          title="Total expenses"
          money={`${totalExpense == 0 ?`$${totalExpense}.00`:`-$${totalExpense.toFixed(2)}`}`}
          desc={`${totalTransc} transactions`}
          className="text-red-500"
        />
        <GridCard
          title="Net cashflow"
          money={`${netCashFlow == 0 ?`$${netCashFlow}.00`:`${totalNetCashFlow}${netCashFlow.toFixed(2)}`}`}
          desc={`${netCashFlowDesc}`}
        />
      </div>
      {loading ? (
        <p>Loading.....</p>
      ) : (
        <div>
          {transactions.length > 0 ? (
            <div className="bg-white border border-neutral-300 rounded-2xl overflow-hidden shadow-xl">
              <div className="flex justify-between px-3 py-3">
                <div className="flex items-center gap-2 bg-stone-100 p-2 rounded-xl">
                  <CiSearch />
                  <input
                    type="text"
                    placeholder="Search merchant or category"
                    className="w-sm outline-none"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <select
                    name="sort"
                    id=""
                    className=" px-2 py-2 rounded-xl bg-stone-100"
                    value={sort}
                    onChange={(e) =>
                      setSort(e.target.value as "latest" | "oldest")
                    }
                  >
                    <option value="latest">Latest</option>
                    <option value="oldest">Oldest</option>
                  </select>
                  <Button
                    text={`All (${totalTranscation})`}
                    variant="primary"
                    className={` ${type == "All" ? "bg-[#003B1B] text-white" : "bg-stone-100"}`}
                    onClick={() => setType("All")}
                  />
                  <Button
                    text="Expense"
                    variant="primary"
                    className={` ${type == "expense" ? "bg-[#003B1B] text-white" : "bg-stone-100"}`}
                    onClick={() => setType("expense")}
                  />
                  <Button
                    text="Income"
                    variant="primary"
                    className={` ${type == "income" ? "bg-[#003B1B] text-white" : "bg-stone-100"}`}
                    onClick={() => setType("income")}
                  />
                </div>
              </div>
              <table className="w-full text-left ">
                <thead className="bg-stone-100 border-b border-neutral-300">
                  <tr>
                    <th className="px-4 py-3 text-sm font-semibold text-neutral-700">
                      Date
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold text-neutral-700">
                      Merchant/Description
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold text-neutral-700">
                      Category
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold text-neutral-700">
                      Type
                    </th>

                    <th className="px-4 py-3 text-sm font-semibold text-neutral-700">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold text-neutral-700">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {currentTransaction.map((transc, index) => (
                    <tr
                      key={transc.id || index}
                      className="border-b border-neutral-200 last:border-b-0"
                    >
                      <td className="px-4 py-3 text-sm text-neutral-700">
                        {transc.date}
                      </td>
                      <td className="px-4 py-3 text-sm text-neutral-700">
                        {transc.merchant || "-"}
                      </td>
                      <td className="px-4 py-3 text-sm text-neutral-700">
                        {transc.category === "Other" && transc.description
                          ? `${transc.category} - ${transc.description}`
                          : transc.category}
                      </td>
                      <td className="px-4 py-3 text-sm text-neutral-700">
                        {transc.type}
                      </td>
                      {/* <td className="px-4 py-3 text-sm text-neutral-700">
                        Completed
                      </td> */}
                      <td className="px-4 py-3 text-sm text-neutral-700">
                        {transc.type === "expense" ? "-" : "+"}${transc.amount}
                      </td>
                      <td className="px-4 py-3 text-sm text-neutral-700">
                        <button
                          type="button"
                          title="Delete transaction"
                          className="p-2 rounded-lg  hover:bg-red-50 cursor-pointer"
                          onClick={() => handleDelete(transc.id)}
                        >
                          <MdDelete />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredTransactions.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-6 text-center text-sm text-neutral-500"
                      >
                        No matching transactions.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              {filteredTransactions.length > 0 && (
                <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-300">
                  <p className="text-sm text-neutral-600">
                    Showing {startIndex + 1}–
                    {Math.min(endIndex, filteredTransactions.length)} of{" "}
                    {filteredTransactions.length}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="px-3 py-1.5 rounded-xl bg-stone-100 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </button>

                    {Array.from({ length: totalPage }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          type="button"
                          className={`px-3 py-1.5 rounded-xl text-sm ${
                            currentPage === page
                              ? "bg-[#003B1B] text-white"
                              : "bg-stone-100"
                          }`}
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </button>
                      ),
                    )}

                    <button
                      type="button"
                      className="px-3 py-1.5 rounded-xl bg-stone-100 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPage, p + 1))
                      }
                      disabled={currentPage === totalPage}
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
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
          )}
        </div>
      )}
    </div>
  );
};

export default Transactions;
