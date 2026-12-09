import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
  text?: string;
  variant?: "primary" | "secondary";
};

const Button = ({
  children,
  text,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) => {
  const variants = {
    primary: "",
    secondary: "bg-[#003B1B] text-white",
  };

  return (
    <button
      type={type}
      className={`border border-neutral-400 px-4 py-2 rounded-lg cursor-pointer ${variants[variant]} ${className}`}
      {...props}
    >
      {text}
      {children}
    </button>
  );
};

export default Button;
