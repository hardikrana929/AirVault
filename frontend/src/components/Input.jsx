
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const Input = ({
    label,
    name,
    type = "text",
    placeholder,
    value,
    onChange,
    required = false,
    disabled = false,
    error,
    className = "",
}) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    const inputType =
        isPassword && showPassword ? "text" : type;

    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label
                    htmlFor={name}
                    className="mb-2 block text-sm font-medium text-slate-700"
                >
                    {label}
                </label>
            )}

            <div className="relative">
                <input
                    id={name}
                    name={name}
                    type={inputType}
                    placeholder={placeholder}
                    value={value ?? ""}
                    onChange={onChange}
                    required={required}
                    disabled={disabled}
                    className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition
            focus:border-blue-500 focus:ring-2 focus:ring-blue-100
            disabled:cursor-not-allowed disabled:bg-slate-100
            ${isPassword ? "pr-12" : ""}
            ${error ? "border-red-500" : "border-slate-300"}
          `}
                />

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        disabled={disabled}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-600"
                    >
                        {showPassword ? (
                            <FiEyeOff size={20} />
                        ) : (
                            <FiEye size={20} />
                        )}
                    </button>
                )}
            </div>

            {error && (
                <p className="mt-1 text-sm text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
