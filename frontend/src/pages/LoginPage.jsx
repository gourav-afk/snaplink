import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { loginUser } from "../service/authService.js";
import * as m from "motion/react-m";

import AuthBranding from "../components/AuthBranding.jsx";
import FormField from "../components/FormField.jsx";

import {
    FiLink2,
    FiUser,
    FiLock,
    FiLogIn,
    FiArrowLeft,
    FiArrowRight,
    FiAlertCircle,
    FiLoader
} from "react-icons/fi";

const LoginPage = () => {

    const navigate = useNavigate();
    const reduceMotion = useReducedMotion();

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting }
    } = useForm({
        mode: "onTouched",
        defaultValues: {
            username: "",
            password: ""
        }
    });

    const onSubmit = async (data) => {
        try {
            const response = await loginUser(data);
            localStorage.setItem("token", response.token);
            navigate("/dashboard");
        } catch (error) {
            console.log(error.response?.status)
            setError("root", {
                type: "server",
                message: error.response?.status === 401
                    ? "Invalid username or password"
                    : "Something went wrong. Please try again later"
            });
        }
    };

    return (
        <main className="min-h-screen grid lg:grid-cols-2 bg-white">

            {/* Shared Branding Panel */}
            <AuthBranding />

            {/* Login Panel */}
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

                    {/* Heading Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
                        <FiLogIn size={27} />
                    </div>

                    {/* Form Heading */}
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                        Welcome back.
                    </h2>

                    <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                        Log in to manage your links and track
                        their performance.
                    </p>

                    {/* Login Form */}
                    <form
                        onSubmit={handleSubmit(onSubmit)}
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

                        {/* Password */}
                        <FormField
                            name="password"
                            label="Password"
                            icon={FiLock}
                            type="password"
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            registration={register("password", {
                                required: "Password is required"
                            })}
                            error={errors.password}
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
                            whileTap={
                                reduceMotion
                                    ? undefined
                                    : { scale: 0.98 }
                            }
                            className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl px-5 py-3.5 shadow-md shadow-indigo-200 transition-colors"
                        >

                            {isSubmitting ? (
                                <>
                                    <FiLoader
                                        size={19}
                                        className="motion-safe:animate-spin"
                                    />

                                    Logging in...
                                </>
                            ) : (
                                <>
                                    Log in
                                    <FiArrowRight size={19} />
                                </>
                            )}

                        </m.button>

                    </form>

                    {/* Registration Navigation */}
                    <p className="mt-7 text-center text-sm text-slate-500">
                        Don't have an account?{" "}

                        <Link
                            to="/register"
                            className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
                        >
                            Register
                        </Link>
                    </p>

                    {/* Copyright */}
                    <div className="mt-10 pt-6 border-t border-slate-100">

                        <p className="text-center text-xs text-slate-400">
                            &copy; {new Date().getFullYear()} SnapLink
                        </p>

                    </div>

                </m.div>

            </section>

        </main>
    );
};

export default LoginPage;
