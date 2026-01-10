import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger";
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  ...props
}) => {
  const baseStyles =
    "px-6 py-3 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    // Solid Orange for Primary, matching the image's FAB and active states
    primary: "bg-primary text-white hover:bg-orange-500 shadow-primary/30",
    secondary:
      "bg-white text-slate-700 hover:bg-slate-50 dark:bg-dark-surface dark:text-white dark:hover:bg-slate-800",
    outline:
      "border-2 border-primary text-primary hover:bg-primary/10 dark:text-white dark:border-white/20 dark:hover:bg-white/10",
    danger:
      "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
