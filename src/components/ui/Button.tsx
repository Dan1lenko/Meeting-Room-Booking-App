interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "danger" | "success" | "secondary";
  fullWidth?: boolean;
}

export const Button = ({
  variant = "primary",
  fullWidth,
  className,
  ...props
}: ButtonProps) => {
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    danger: "bg-red-100 text-red-600 hover:bg-red-200",
    success: "bg-green-600 text-white hover:bg-green-700",
    secondary: "bg-gray-200 text-gray-700 hover:bg-gray-300",
  };

  return (
    <button
      className={`px-5 py-2 rounded-xl font-black transition-all active:scale-95 disabled:opacity-50 
      ${styles[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    />
  );
};
