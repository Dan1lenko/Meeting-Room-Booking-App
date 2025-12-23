interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  isTextArea?: boolean;
}

export const Input = ({
  label,
  isTextArea,
  className,
  ...props
}: InputProps) => {
  const baseClass =
    "w-full p-3 border-2 border-gray-100 rounded-xl text-black font-bold outline-none focus:border-blue-500 transition-all";

  return (
    <div>
      {label && (
        <label className="block text-xs font-black text-gray-400 uppercase mb-1">
          {label}
        </label>
      )}
      {isTextArea ? (
        <textarea
          className={`${baseClass} h-24 ${className}`}
          {...(props as any)}
        />
      ) : (
        <input className={`${baseClass} ${className}`} {...props} />
      )}
    </div>
  );
};
