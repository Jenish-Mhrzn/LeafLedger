import type { ReactNode } from "react";
type ButtonProps = {
  children?: ReactNode;
  text?: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
};

const Button = ({
  children,
  text,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
}: ButtonProps) => {
  const variants = {
    primary: "",
    secondary: "bg-[#003B1B] text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`border border-neutral-400 px-4 py-2 rounded-lg cursor-pointer ${variants[variant]} ${className}`}
    >
      {text}
      {children}
    </button>
  );
};

export default Button;
