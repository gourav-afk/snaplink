
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

import {
    FiLink2,
    FiBarChart2,
    FiLayers
} from "react-icons/fi";

const highlights = [
    {
        icon: FiLink2,
        text: "Create clean, shareable links"
    },
    {
        icon: FiBarChart2,
        text: "Track your link performance"
    },
    {
        icon: FiLayers,
        text: "Manage everything in one place"
    }
];

const AuthBranding = () => {

    const reduceMotion = useReducedMotion();

    return (
        <section className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-950 p-12 xl:p-16 relative overflow-hidden">

            {/* Decorative Background */}
            <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full border-[60px] border-white/5 pointer-events-none" />

            <div className="absolute -bottom-48 -left-40 w-[500px] h-[500px] rounded-full border-[70px] border-white/5 pointer-events-none" />

            {/* Brand Logo */}
            <Link
                to="/"
                className="relative inline-flex items-center gap-3 self-start"
            >
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-white">
                    <FiLink2 size={26} />
                </div>

                <span className="text-2xl font-bold tracking-tight text-white">
                    SnapLink
                </span>
            </Link>

            {/* Branding Content */}
            <m.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.5 }}
                className="relative max-w-lg py-12"
            >

                <span className="inline-block bg-white/10 border border-white/15 text-indigo-100 rounded-full px-4 py-2 text-xs font-medium">
                    WELCOME TO SNAPLINK
                </span>

                <h1 className="mt-6 text-5xl xl:text-6xl font-bold tracking-tight text-white leading-tight">
                    Your links.

                    <span className="block text-indigo-200">
                        Your control.
                    </span>
                </h1>

                <p className="mt-6 text-lg text-indigo-100 leading-relaxed">
                    A smarter way to shorten, share and understand
                    your links. Everything you need, all in one place.
                </p>

                <div className="mt-10 space-y-5">

                    {highlights.map(({ icon: Icon, text }) => (
                        <div
                            key={text}
                            className="flex items-center gap-4"
                        >
                            <div className="w-11 h-11 shrink-0 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-indigo-100">
                                <Icon size={22} />
                            </div>

                            <span className="text-sm font-medium text-indigo-50">
                                {text}
                            </span>
                        </div>
                    ))}

                </div>

            </m.div>

            <p className="relative text-sm text-indigo-200">
                Shorten. Share. Understand.
            </p>

        </section>
    );
};

export default AuthBranding;
