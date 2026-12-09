import type { ReactNode } from "react";
import Button from "../Button";

type EmptyCardButton = {
  text: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
};

type EmptyCardProps = {
  icon?: ReactNode;
  title: string;
  text: string;
  buttons?: EmptyCardButton[];
};
const EmptyCard = ({ icon, title, text, buttons = [] }: EmptyCardProps) => {
  return (
    <div className="flex flex-col items-center justify-center bg-white p-12  border border-neutral-300 rounded-2xl ">
      <div className="max-w-lg  text-center space-y-2">
        {icon ? (
          <span className="bg-gray-200 rounded-full p-2 inline-flex min-w-10 min-h-10 items-center justify-center text-neutral-700">
            {icon}
          </span>
        ) : null}
        <h1 className="text-2xl font-semibold mt-3">{title}</h1>
        <p className="text-neutral-600">{text}</p>
        <div className="flex  items-center justify-center mt-4 gap-3">
          {buttons.map((button) => (
            <Button
              key={button.text}
              text={button.text}
              variant={button.variant}
              onClick={button.onClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmptyCard;
