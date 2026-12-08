import Button from "../Button";

type emptyCardProps = {
  icon?: string;
  title: string;
  text: string;
  buttons?: {
    text: string;
    variant?: "primary" | "secondary";
    onClick?: () => void;
  }[];
};
const EmptyCard = ({ icon, title, text, buttons = [] }: emptyCardProps) => {
  return (
    <div className="flex flex-col items-center justify-center bg-white p-12  border border-neutral-300 rounded-2xl ">
      <div className="max-w-lg  text-center space-y-2">
        <span className="bg-gray-400 rounded-full p-2 ">{icon}</span>
        <h1 className="text-2xl font-semibold mt-3">{title}</h1>
        <p className="text-neutral-600">{text}</p>
        <div className="flex  items-center justify-center mt-4 gap-3">
          {buttons.map((button, index) => (
            <Button
              key={index}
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
