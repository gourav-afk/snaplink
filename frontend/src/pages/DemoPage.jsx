
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

import {
    FiArrowRight,
    FiArrowLeft,
    FiLink2,
    FiCheckCircle,
    FiScissors,
    FiMinimize2,
    FiFeather,
    FiShare2
} from "react-icons/fi";


const benefits = [
    {
        icon: FiMinimize2,
        title: "Shorter",
        description: "Less visual clutter"
    },
    {
        icon: FiFeather,
        title: "Cleaner",
        description: "Better presentation"
    },
    {
        icon: FiShare2,
        title: "Shareable",
        description: "Looks good anywhere"
    }
];


const DemoPage = () => {

    const reduceMotion = useReducedMotion();

    const destinationUrl =
        window.location.origin + window.location.pathname;

    const shortUrl = "https://snaplink.example/TryItNow";


    return (

        <main className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-slate-50 to-white min-h-[80vh] flex items-center justify-center px-6 py-16 sm:py-20">

            {/* Decorative background */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full border-[70px] border-indigo-100/50"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-48 -left-48 w-[500px] h-[500px] rounded-full border-[70px] border-indigo-100/50"
            />


            <m.section
                initial={reduceMotion ? false : {
                    opacity: 0,
                    y: 24
                }}
                animate={{
                    opacity: 1,
                    y: 0
                }}
                transition={{
                    duration: reduceMotion ? 0 : 0.5
                }}
                className="relative w-full max-w-5xl text-center"
            >

                {/* Animated header icon */}

                <m.div
                    initial={reduceMotion ? false : {
                        scale: 0.5,
                        rotate: -20
                    }}
                    animate={{
                        scale: 1,
                        rotate: 0
                    }}
                    transition={reduceMotion ? {
                        duration: 0
                    } : {
                        type: "spring",
                        stiffness: 180,
                        damping: 14
                    }}
                    className="relative mx-auto mb-7 w-20 h-20 bg-white border border-indigo-100 rounded-3xl shadow-xl shadow-indigo-100 flex items-center justify-center"
                >

                    <FiScissors
                        size={36}
                        className="text-indigo-600"
                    />

                    <div className="absolute -bottom-2 -right-2 w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white border-4 border-white">

                        <FiCheckCircle size={19} />

                    </div>

                </m.div>


                {/* Experience indicator */}

                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-full px-4 py-2 text-xs font-semibold">

                    <FiCheckCircle size={15} />

                    The SnapLink experience

                </div>


                {/* Main headline */}

                <h1 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900">

                    Oh! How did you remember

                    <span className="block text-indigo-600 mt-1">
        that long URL?
    </span>

                </h1>

                <p className="mt-5 max-w-xl mx-auto text-base sm:text-lg text-slate-500 leading-relaxed">

                    Cleaner links. Easier sharing. Same destination.

                </p>


                <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-slate-500 leading-relaxed">

                    Links should be worth sharing, not a mess of
                    characters. SnapLink turns complicated URLs
                    into clean, compact links that look good
                    wherever you share them.

                </p>


                {/* URL comparison card */}

                <m.div
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 15
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.4,
                        delay: reduceMotion ? 0 : 0.2
                    }}
                    className="w-full max-w-4xl mx-auto mt-10 text-left rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 shadow-lg shadow-slate-200/60"
                >

                    {/* Original URL */}

                    <div className="flex items-center justify-between gap-3 mb-3">

                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">

                            <FiLink2 size={17} />

                            Original URL

                        </div>

                        <span className="shrink-0 text-xs text-slate-400">

                            {destinationUrl.length} characters

                        </span>

                    </div>


                    <div className="bg-slate-50 rounded-xl border border-slate-100 px-5 py-4 sm:py-5">

                        <p className="text-sm sm:text-base text-slate-500 leading-relaxed [overflow-wrap:anywhere]">

                            {destinationUrl}

                        </p>

                    </div>


                    {/* Shortening separator */}

                    <div className="flex items-center justify-center gap-4 py-5">

                        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-indigo-100" />

                        <m.div
                            initial={reduceMotion ? false : {
                                scale: 0.7,
                                rotate: -25
                            }}
                            animate={{
                                scale: 1,
                                rotate: 0
                            }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.4,
                                delay: reduceMotion ? 0 : 0.5
                            }}
                            className="w-11 h-11 shrink-0 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"
                        >

                            <FiScissors size={22} />

                        </m.div>

                        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-indigo-100" />

                    </div>


                    {/* Shortened URL */}

                    <m.div
                        initial={reduceMotion ? false : {
                            opacity: 0,
                            y: 8
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.4,
                            delay: reduceMotion ? 0 : 0.7
                        }}
                    >

                        <div className="flex items-center justify-between gap-3 mb-3">

                            <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600">

                                <FiLink2 size={17} />

                                Shortened URL

                            </div>

                            <span className="shrink-0 text-xs text-slate-400">

                                {shortUrl.length} characters

                            </span>

                        </div>


                        <div className="rounded-xl bg-indigo-50 border border-indigo-100 px-5 py-4 flex items-center gap-4">

                            <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">

                                <FiLink2 size={22} />

                            </div>

                            <div className="min-w-0 flex-1">

                                <p className="text-base sm:text-lg font-semibold text-indigo-700 [overflow-wrap:anywhere]">

                                    {shortUrl}

                                </p>

                                <p className="text-xs text-indigo-400 mt-1">

                                    Example short link

                                </p>

                            </div>

                        </div>

                    </m.div>


                    {/* Product benefits */}

                    <div className="mt-7 pt-7 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-3">

                        {benefits.map(({
                                           icon: Icon,
                                           title,
                                           description
                                       }, index) => (

                            <m.div
                                key={title}
                                initial={reduceMotion ? false : {
                                    opacity: 0,
                                    y: 10
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}
                                transition={{
                                    duration: reduceMotion ? 0 : 0.3,
                                    delay: reduceMotion
                                        ? 0
                                        : 0.8 + index * 0.12
                                }}
                                className="flex sm:flex-col items-center gap-3 sm:text-center"
                            >

                                <div className="w-11 h-11 shrink-0 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">

                                    <Icon size={21} />

                                </div>

                                <div>

                                    <p className="text-base font-semibold text-slate-900">

                                        {title}

                                    </p>

                                    <p className="text-sm text-slate-500 mt-1">

                                        {description}

                                    </p>

                                </div>

                            </m.div>

                        ))}

                    </div>

                </m.div>


                {/* Primary action */}

                <div className="mt-9">

                    <Link
                        to="/register"
                        className="inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition duration-200 motion-safe:hover:-translate-y-1"
                    >

                        Create your own short link

                        <FiArrowRight size={19} />

                    </Link>

                </div>


                {/* Back to home */}

                <div className="mt-6 flex justify-center">

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
                    >

                        <FiArrowLeft size={16} />

                        Back to home

                    </Link>

                </div>

            </m.section>

        </main>

    );
};

export default DemoPage;
