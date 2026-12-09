import type { ReactNode } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

type GridBoxesProps = {
  title: string;
  desc: string;
  icon: ReactNode;
  text: string;
  to: string;
};

const GridBoxes = ({ icon, title, desc, text, to }: GridBoxesProps) => {
  return (
    <div className="p-4 border border-neutral-400 rounded-xl bg-white">
      <div className="text-green-800 text-2xl">{icon}</div>
      <h2 className="font-semibold text-xl">{title}</h2>
      <p className="my-3 text-neutral-600 text-sm">{desc}</p>
      <hr className="border border-neutral-300 my-2 " />
      <Link to={to} className="flex items-center gap-2 w-fit cursor-pointer">
        <span className="px-4 py-2 rounded-lg">{text}</span>
        <FaArrowRight />
      </Link>
    </div>
  );
};

export default GridBoxes;
