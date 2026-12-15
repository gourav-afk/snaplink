import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { registerUser } from "../service/authService.js";
import * as m from "motion/react-m";

import FormField from "../components/FormField.jsx";
import AuthBranding from "../components/AuthBranding.jsx";

import {
    FiLink2,
    FiUser,
    FiMail,
    FiLock,
    FiArrowRight,
    FiArrowLeft,
    FiAlertCircle,
    FiLoader
} from "react-icons/fi";

const RegisterPage = () => {

    const navigate = useNavigate();
    const reduceMotion = useReducedMotion();

    const {
        register,
        handleSubmit,
        getValues,
        setError,
        formState: { errors, isSubmitting }
    } = useForm({
        mode: "onTouched",
        defaultValues: {
            username: "",
            email: "",
            password: "",
            confirmPassword: ""
        }
    });

        const submitRegistration = async (data) => {
            const requestData = {
                username: data.username,
                email: data.email,
                password: data.password
            };

            try {
                await registerUser(requestData);

                navigate("/login");

            } catch (error) {
                setError("root", {
                    type: "server",
                    message: error.response?.data?.message
                        || "Registration failed. Please try again."
                });
            }
        };

    return (
        <main className="min-h-screen grid lg:grid-cols-2 bg-white">

            {/* Shared Branding Panel */}
            <AuthBranding />

            {/* Registration Panel */}
            <section className="flex items-center justify-center px-6 py-10 sm:px-12">

                <m.div
                    initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.45,
                        delay: reduceMotion ? 0 : 0.08
                    }}
                    className="w-full max-w-md"
                >

                    {/* Mobile Logo */}
                    <Link
                        to="/"
                        className="lg:hidden flex items-center gap-2.5 mb-10"
                    >
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                            <FiLink2 size={24} />
                        </div>

                        <span className="text-xl font-bold tracking-tight text-slate-900">
                            Snap<span className="text-indigo-600">Link</span>
                        </span>
                    </Link>

                    {/* Back to Home */}
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors mb-8"
                    >
                        <FiArrowLeft size={17} />
                        Back to home
                    </Link>

                    {/* Form Heading */}
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                        Create your account
                    </h2>

                    <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                        Get started with SnapLink and take control
                        of your links.
                    </p>

                    {/* Registration Form */}
                    <form
                        onSubmit={handleSubmit(submitRegistration)}
                        noValidate
                        className="mt-8 space-y-5"
                    >

                        {/* Username */}
                        <FormField
                            name="username"
                            label="Username"
                            icon={FiUser}
                            placeholder="Enter your username"
                            autoComplete="username"
                            registration={register("username", {
                                required: "Username is required",
                                setValueAs: value => value.trim()
                            })}
                            error={errors.username}
                        />

                        {/* Email */}
                        <FormField
                            name="email"
                            label="Email address"
                            icon={FiMail}
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            registration={register("email", {
                                required: "Email is required",
                                setValueAs: value => value.trim(),
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email address"
                                }
                            })}
                            error={errors.email}
                        />

                        {/* Password */}
                        <FormField
                            name="password"
                            label="Password"
                            icon={FiLock}
                            type="password"
                            placeholder="Create a password"
                            autoComplete="new-password"
                            registration={register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 8,
                                    message: "Password must contain at least 8 characters"
                                },
                                deps: ["confirmPassword"]
                            })}
                            error={errors.password}
                        />

                        {/* Confirm Password */}
                        <FormField
                            name="confirmPassword"
                            label="Confirm password"
                            icon={FiLock}
                            type="password"
                            placeholder="Re-enter your password"
                            autoComplete="new-password"
                            registration={register("confirmPassword", {
                                required: "Please confirm your password",
                                validate: value =>
                                    value === getValues("password")
                                    || "Passwords do not match"
                            })}
                            error={errors.confirmPassword}
                        />

                        {/* Submission Error */}
                        {errors.root && (
                            <div
                                role="alert"
                                className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 rounded-xl p-3 text-sm"
                            >
                                <FiAlertCircle className="shrink-0" />

                                {errors.root.message}
                            </div>
                        )}

                        {/* Submit Button */}
                        <m.button
                            type="submit"
                            disabled={isSubmitting}
                            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                            className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl px-5 py-3.5 shadow-md shadow-indigo-200 transition-colors mt-2"
                        >

                            {isSubmitting ? (
                                <>
                                    <FiLoader
                                        size={19}
                                        className="motion-safe:animate-spin"
                                    />

                                    Creating account...
                                </>
                            ) : (
                                <>
                                    Create account
                                    <FiArrowRight size={19} />
                                </>
                            )}

                        </m.button>

                    </form>

                    {/* Login Navigation */}
                    <p className="mt-7 text-center text-sm text-slate-500">
                        Already have an account?{" "}

                        <Link
                            to="/login"
                            className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
                        >
                            Log in
                        </Link>
                    </p>

                    {/* Copyright */}
                    <p className="mt-10 text-center text-xs text-slate-400">
                        &copy; {new Date().getFullYear()} SnapLink
                    </p>

                </m.div>

            </section>

        </main>
    );
};

export default RegisterPage;
