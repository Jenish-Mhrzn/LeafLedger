import { FaArrowRight } from "react-icons/fa6";
import Button from "./Button";

type boxProps = {
  title: string;
  desc: string;
  img: string;
  text: string;
  className: any;
};

const GridBoxes = ({ img, title, desc, text }: boxProps) => {
  return (
    <div>
      <div className="p-4 border border-neutral-400 rounded-xl bg-white">
        <h1>{img}</h1>
        <h2 className="font-semibold text-xl">{title}</h2>
        <p className="my-3 text-neutral-600 text-sm">{desc}</p>
        <hr className="border border-neutral-300 my-2 " />
        <div className="flex items-center gap-2">
          <Button variant="primary" text={text} className="border-none" />
          <FaArrowRight />
        </div>
      </div>
    </div>
  );
};

export default GridBoxes;
