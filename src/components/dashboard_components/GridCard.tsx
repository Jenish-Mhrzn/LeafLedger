import type { ReactNode } from "react";

type cardProps = {
  title: string;
  money: ReactNode;
  desc?: string;
  className?: string;
};
const GridCard = ({ title, money, desc, className = "" }: cardProps) => {
  return (
    <div
      className={`p-4 border border-neutral-300 rounded-xl shadow-xl bg-white space-y-1 ${className}`}
    >
      <h1 className="text-neutral-600">{title}</h1>
      <h2 className="font-semibold text-2xl">{money}</h2>
      <p className=" text-neutral-600 text-sm">{desc}</p> 
    </div>
  );
};

export default GridCard;
