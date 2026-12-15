import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiLink2, FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const reduceMotion = useReducedMotion();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" }
    ];

    return (
        <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4 }}
            className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200"
        >

            <nav className="max-w-7xl mx-auto px-6 lg:px-14">

                <div className="h-[72px] flex items-center justify-between gap-6">

                    {/* Brand Logo */}
                    <Link
                        to="/"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5"
                    >
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-200">
                            <FiLink2 size={24} />
                        </div>

                        <span className="text-xl font-bold tracking-tight text-slate-900">
                            Snap<span className="text-indigo-600">Link</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-2">

                        {navLinks.map(({ name, path }) => (
                            <NavLink
                                key={path}
                                to={path}
                                end={path === "/"}
                                className={({ isActive }) =>
                                    `relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        isActive
                                            ? "text-indigo-600"
                                            : "text-slate-500 hover:text-indigo-600"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && (
                                            <motion.span
                                                layoutId="activeNav"
                                                className="absolute inset-0 rounded-lg bg-indigo-50"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 380,
                                                    damping: 30,
                                                    ...(reduceMotion && { type: "tween", duration: 0 })
                                                }}
                                            />
                                        )}

                                        <span className="relative z-10">
                                            {name}
                                        </span>
                                    </>
                                )}
                            </NavLink>
                        ))}

                    </div>

                    {/* Desktop Authentication */}
                    <div className="hidden md:flex items-center gap-5">

                        <Link
                            to="/login"
                            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
                        >
                            Log in
                        </Link>

                        <motion.div
                            whileHover={reduceMotion ? {} : { scale: 1.03 }}
                            whileTap={reduceMotion ? {} : { scale: 0.96 }}
                        >
                            <Link
                                to="/register"
                                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl shadow-md shadow-indigo-200 transition-colors"
                            >
                                Register
                            </Link>
                        </motion.div>

                    </div>

                    {/* Mobile Menu Toggle */}
                    <motion.button
                        type="button"
                        whileTap={reduceMotion ? {} : { scale: 0.9 }}
                        onClick={() => setMenuOpen(prev => !prev)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        className="md:hidden p-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                        {menuOpen
                            ? <FiX size={25} />
                            : <FiMenu size={25} />
                        }
                    </motion.button>

                </div>

                {/* Animated Mobile Navigation */}
                <AnimatePresence initial={false}>

                    {menuOpen && (
                        <motion.div
                            key="mobile-menu"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.25,
                                ease: "easeInOut"
                            }}
                            className="md:hidden overflow-hidden"
                        >

                            <div className="border-t border-slate-100 py-4 flex flex-col gap-2">

                                {navLinks.map(({ name, path }) => (
                                    <NavLink
                                        key={path}
                                        to={path}
                                        end={path === "/"}
                                        onClick={() => setMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                                isActive
                                                    ? "bg-indigo-50 text-indigo-600"
                                                    : "text-slate-500 hover:bg-slate-50"
                                            }`
                                        }
                                    >
                                        {name}
                                    </NavLink>
                                ))}

                                <div className="border-t border-slate-100 mt-2 pt-4 flex flex-col gap-3">

                                    <Link
                                        to="/login"
                                        onClick={() => setMenuOpen(false)}
                                        className="text-center text-sm font-medium text-slate-600 border border-slate-200 rounded-xl px-4 py-3 hover:bg-slate-50 transition-colors"
                                    >
                                        Log in
                                    </Link>

                                    <Link
                                        to="/register"
                                        onClick={() => setMenuOpen(false)}
                                        className="text-center bg-indigo-600 text-white text-sm font-medium rounded-xl px-4 py-3 hover:bg-indigo-700 transition-colors"
                                    >
                                        Register
                                    </Link>

                                </div>

                            </div>

                        </motion.div>
                    )}

                </AnimatePresence>

            </nav>

        </motion.header>
    );
};

export default Navbar;
