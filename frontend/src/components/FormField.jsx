
import { useState } from "react";
import {
    FiEye,
    FiEyeOff,
    FiAlertCircle
} from "react-icons/fi";

const FormField = ({
                       name,
                       label,
                       icon: Icon,
                       type = "text",
                       placeholder,
                       autoComplete,
                       registration,
                       error
                   }) => {

    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";

    return (
        <div>
            <label
                htmlFor={name}
                className="block text-sm font-medium text-slate-700 mb-2"
            >
                {label}
            </label>

            <div className="relative">

                <Icon
                    aria-hidden="true"
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />

                <input
                    id={name}
                    type={isPassword && showPassword ? "text" : type}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${name}-error` : undefined}
                    {...registration}
                    className={`w-full bg-white border rounded-xl
                        pl-12 ${isPassword ? "pr-12" : "pr-4"} py-3.5
                        text-sm text-slate-800 placeholder:text-slate-400
                        outline-none transition-colors
                        focus:ring-2 ${
                        error
                            ? "border-red-400 focus:ring-red-100"
                            : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-100"
                    }`}
                />

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(prev => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
                    >
                        {showPassword
                            ? <FiEyeOff size={19} />
                            : <FiEye size={19} />
                        }
                    </button>
                )}

            </div>

            {error && (
                <p
                    id={`${name}-error`}
                    role="alert"
                    className="flex items-center gap-1.5 mt-2 text-xs text-red-500"
                >
                    <FiAlertCircle size={13} />
                    {error.message}
                </p>
            )}
        </div>
    );
};

export default FormField;
