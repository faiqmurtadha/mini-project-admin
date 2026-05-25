export default function Button({ children, variant = 'primary', className, ...props }) {
    const baseStyles = 'px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';
    const variants = {
        primary: "bg-blue-600 hover:bg-blue-700 text-white",
        secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
        danger: "bg-red-600 hover:bg-red-700 text-white",
        primaryOutline: "bg-transparent border border-blue-600 hover:bg-blue-50 text-blue-600",
        secondaryOutline: "bg-transparent border border-gray-300 hover:bg-gray-100 text-gray-800",
        dangerOutline: "bg-transparent border border-red-600 hover:bg-red-50 text-red-600",
    };

    return (
    <button className={`${baseStyles} ${variants[variant]} ${className || ''}`} {...props}>
      {children}
    </button>
  );
}