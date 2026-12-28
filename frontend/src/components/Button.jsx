const Button = ({
    label,
    children,
    variant = "primary",
    type = "button",
    onClick,
    disabled = false,
    className = "",
}) => {
    const buttonStyles = {
        primary:
            "bg-blue-700 text-white hover:bg-blue-800",
        secondary:
            "bg-slate-100 text-slate-800 hover:bg-slate-200",
        outline:
            "border border-blue-700 text-blue-700 hover:bg-blue-50",
        danger:
            "bg-red-600 text-white hover:bg-red-700",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
        inline-flex items-center justify-center
        rounded-lg px-5 py-3 text-sm font-semibold
        transition duration-200
        focus:outline-none focus:ring-2 focus:ring-blue-500
        focus:ring-offset-2
        disabled:cursor-not-allowed disabled:opacity-50
        ${buttonStyles[variant] || buttonStyles.primary}
        ${className}
      `}
        >
            {children || label}
        </button>
    );
};

export default Button;