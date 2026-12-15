
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FiArrowRight,
    FiLink2,
    FiBarChart2,
    FiShare2,
    FiShield,
    FiZap,
    FiCheckCircle,
    FiRefreshCw
} from "react-icons/fi";

import Reveal from "../components/Reveal";
import { getPlatformStats } from "../service/platformService.js";
import DemoLinkCard from "../components/DemoLinkCard.jsx";


const steps = [
    {
        number: "01",
        icon: FiLink2,
        title: "Shorten",
        description: "Paste a long URL and transform it into a clean, easy-to-share link."
    },
    {
        number: "02",
        icon: FiShare2,
        title: "Share",
        description: "Share your shortened link across social media, messages, emails or anywhere else."
    },
    {
        number: "03",
        icon: FiBarChart2,
        title: "Track",
        description: "Monitor clicks and understand how your links perform through your personal dashboard."
    }
];


const primaryButton =
    "inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-md shadow-indigo-200 transition duration-200 hover:bg-indigo-700 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98]";

const cardClass =
    "h-full rounded-2xl border border-slate-200 bg-white p-8 transition duration-200 hover:border-indigo-200 motion-safe:hover:-translate-y-1";


// Format large numbers: 1.2K, 1.5M, etc.
const formatCount = (value) => {

    return new Intl.NumberFormat("en-US", {
        notation: "compact",
        maximumFractionDigits: 1
    }).format(value);

};


// Live platform overview
const PlatformOverview = () => {

    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshVersion, setRefreshVersion] = useState(0);


    useEffect(() => {

        let controller;

        const fetchStats = async () => {

            controller?.abort();

            const currentController = new AbortController();
            controller = currentController;

            setLoading(true);
            setError("");

            try {

                const data = await getPlatformStats(
                    currentController.signal
                );

                if (!currentController.signal.aborted) {
                    setStats(data);
                }

            } catch {

                if (!currentController.signal.aborted) {
                    setError(
                        "Platform statistics are temporarily unavailable."
                    );
                }

            } finally {

                if (!currentController.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchStats();

        window.addEventListener("focus", fetchStats);

        return () => {
            controller?.abort();
            window.removeEventListener("focus", fetchStats);
        };

    }, [refreshVersion]);


    const averageClicks = stats && stats.totalLinks > 0
        ? (
            stats.totalClicks / stats.totalLinks
        ).toFixed(1)
        : "0.0";


    return (

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">

            {/* Browser-style header */}

            <div className="flex items-center gap-4 border-b border-slate-100 px-5 py-4">

                <div
                    className="flex gap-1.5"
                    aria-hidden="true"
                >

                    <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-300" />

                </div>

                <div className="flex-1 text-center text-xs font-medium text-slate-500">
                    SnapLink / Platform
                </div>

            </div>


            <div className="p-5 sm:p-7">

                {/* Overview heading */}

                <div className="mb-5 flex items-center justify-between gap-2">

                    <h2 className="font-semibold text-slate-800">
                        Platform overview
                    </h2>

                    <div
                        role="status"
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                            error
                                ? "text-amber-600"
                                : loading
                                    ? "text-slate-400"
                                    : "text-emerald-600"
                        }`}
                    >

                        <span className={`h-2 w-2 rounded-full ${
                            error
                                ? "bg-amber-400"
                                : loading
                                    ? "bg-slate-300 motion-safe:animate-pulse"
                                    : "bg-emerald-500"
                        }`} />

                        {error
                            ? "Unavailable"
                            : loading
                                ? "Updating..."
                                : "Live data"}

                    </div>

                </div>


                {/* Platform statistics */}

                <div className="grid grid-cols-2 gap-4">

                    {/* Total links */}

                    <div className="rounded-2xl bg-slate-50 p-4 sm:p-5">

                        <FiLink2
                            size={21}
                            className="mb-3 text-slate-500"
                        />

                        <p className="text-xs text-slate-600 sm:text-sm">
                            Total links
                        </p>

                        <p
                            title={stats?.totalLinks?.toLocaleString()}
                            className="mt-1 text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl"
                        >

                            {stats
                                ? formatCount(stats.totalLinks)
                                : loading
                                    ? "···"
                                    : "—"}

                        </p>

                        <p className="mt-2 text-xs text-slate-400">
                            Active short links
                        </p>

                    </div>


                    {/* Total clicks */}

                    <div className="rounded-2xl bg-indigo-50 p-4 sm:p-5">

                        <FiBarChart2
                            size={21}
                            className="mb-3 text-indigo-600"
                        />

                        <p className="text-xs text-indigo-600 sm:text-sm">
                            Total clicks
                        </p>

                        <p
                            title={stats?.totalClicks?.toLocaleString()}
                            className="mt-1 text-2xl font-bold tabular-nums text-indigo-700 sm:text-3xl"
                        >

                            {stats
                                ? formatCount(stats.totalClicks)
                                : loading
                                    ? "···"
                                    : "—"}

                        </p>

                        <p className="mt-2 text-xs text-indigo-400">
                            Recorded redirects
                        </p>

                    </div>

                </div>


                {/* Error state */}

                {error && (

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-4 py-3">

                        <p className="text-xs text-slate-500">
                            {error}
                            {stats && " Showing last fetched values."}
                        </p>

                        <button
                            type="button"
                            onClick={() =>
                                setRefreshVersion(previous => previous + 1)
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                        >

                            <FiRefreshCw size={13} />
                            Retry

                        </button>

                    </div>

                )}


                {/* Average activity */}

                <div className="mt-5 rounded-2xl border border-slate-100 p-4 sm:p-5">

                    <div className="flex items-center justify-between gap-3">

                        <div>

                            <p className="text-sm font-medium text-slate-600">
                                Average clicks per link
                            </p>

                            <p className="mt-2 text-3xl font-bold tabular-nums text-slate-900">

                                {stats
                                    ? averageClicks
                                    : loading
                                        ? "···"
                                        : "—"}

                            </p>

                        </div>

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">

                            <FiBarChart2 size={23} />

                        </div>

                    </div>


                    <div className="my-5 border-t border-slate-100" />


                    {/* Product workflow */}

                    <div className="flex items-center justify-between gap-2">

                        {steps.map(({ title, icon: Icon }, index) => (

                            <div
                                key={title}
                                className="contents"
                            >

                                {index > 0 && (

                                    <FiArrowRight
                                        size={16}
                                        className="shrink-0 text-slate-300"
                                        aria-hidden="true"
                                    />

                                )}

                                <div className="flex flex-1 flex-col items-center gap-2">

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors hover:bg-indigo-100 sm:h-14 sm:w-14">

                                        <Icon size={22} />

                                    </div>

                                    <span className="text-xs font-medium text-slate-500">
                                        {title}
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>


                {/* Interactive demo */}
                <DemoLinkCard />

                <Link
                    to="/register"
                    className="group mt-5 flex items-center gap-3 rounded-xl bg-slate-50 p-4 transition-colors hover:bg-indigo-50"
                >

                    <div className="shrink-0 rounded-lg bg-indigo-100 p-2.5 text-indigo-600">

                        <FiZap size={20} />

                    </div>

                    <div className="min-w-0 flex-1">

                        <p className="text-sm font-semibold text-slate-800">
                            Your turn to shorten.
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                            Create your first short link.
                        </p>

                    </div>

                    <FiArrowRight
                        size={19}
                        className="shrink-0 text-indigo-600 transition-transform motion-safe:group-hover:translate-x-1"
                    />

                </Link>

            </div>

        </div>

    );
};


// Landing page
const LandingPage = () => (

    <main className="bg-slate-50">

        {/* Hero section */}

        <section className="bg-gradient-to-br from-indigo-50 via-slate-50 to-slate-50">

            <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:px-14 lg:py-28">

                <div className="text-center lg:text-left">

                    <Reveal>

                        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-xs font-medium text-indigo-700 sm:text-sm">

                            <FiZap />

                            A smarter way to share links

                        </span>

                        <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl xl:text-7xl">

                            Big ideas deserve

                            <span className="block text-indigo-600">
                                shorter links.
                            </span>

                        </h1>

                    </Reveal>


                    <Reveal delay={0.07}>

                        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0">

                            Shorten long URLs, track every click and
                            manage your links effortlessly. Everything
                            you need to make sharing simpler, all in
                            one place.

                        </p>

                    </Reveal>


                    <Reveal delay={0.14}>

                        <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">

                            <Link
                                to="/register"
                                className={primaryButton}
                            >

                                Get started
                                <FiArrowRight size={19} />

                            </Link>

                            <Link
                                to="/about"
                                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-4 font-medium text-slate-700 transition-colors hover:bg-slate-100"
                            >

                                Learn more

                            </Link>

                        </div>


                        <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm text-slate-600 lg:justify-start">

                            {[
                                "Simple to use",
                                "Click analytics",
                                "Secure access"
                            ].map(label => (

                                <span
                                    key={label}
                                    className="flex items-center gap-2"
                                >

                                    <FiCheckCircle className="text-emerald-600" />

                                    {label}

                                </span>

                            ))}

                        </div>

                    </Reveal>

                </div>


                {/* Real platform statistics */}

                <Reveal
                    delay={0.12}
                    className="min-w-0"
                >

                    <PlatformOverview />

                </Reveal>

            </div>

        </section>


        {/* Product highlights */}

        <section
            aria-label="Product highlights"
            className="border-y border-slate-200 bg-white"
        >

            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-8 sm:grid-cols-3 lg:px-14">

                {[
                    {
                        icon: FiZap,
                        text: "Fast URL shortening"
                    },
                    {
                        icon: FiShield,
                        text: "Protected account access"
                    },
                    {
                        icon: FiBarChart2,
                        text: "Built-in click analytics"
                    }
                ].map(({ icon: Icon, text }) => (

                    <div
                        key={text}
                        className="flex items-center justify-center gap-3 font-medium text-slate-600"
                    >

                        <Icon
                            size={23}
                            className="shrink-0 text-indigo-600"
                        />

                        {text}

                    </div>

                ))}

            </div>

        </section>


        {/* How it works */}

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-14 lg:py-28">

            <Reveal
                onScroll
                className="mb-12 text-center"
            >

                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                    How it works
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Simple from start to finish.
                </h2>

                <p className="mt-4 text-slate-600">
                    Three steps. Endless sharing.
                </p>

            </Reveal>


            <div className="grid gap-6 md:grid-cols-3">

                {steps.map(({
                                number,
                                icon: Icon,
                                title,
                                description
                            }, index) => (

                    <Reveal
                        key={number}
                        onScroll
                        delay={index * 0.07}
                    >

                        <div className={`${cardClass} relative`}>

                            <span
                                aria-hidden="true"
                                className="absolute right-6 top-5 text-4xl font-bold text-slate-200"
                            >

                                {number}

                            </span>

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">

                                <Icon size={26} />

                            </div>

                            <h3 className="mt-6 text-xl font-semibold text-slate-900">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                {description}
                            </p>

                        </div>

                    </Reveal>

                ))}

            </div>

        </section>


        {/* Call to action */}

        <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-14 lg:pb-24">

            <Reveal onScroll>

                <div className="relative overflow-hidden rounded-3xl bg-indigo-600 px-6 py-14 text-center sm:py-20">

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border-[50px] border-white/5"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full border-[60px] border-white/5"
                    />

                    <div className="relative">

                        <FiLink2
                            size={36}
                            className="mx-auto mb-6 text-indigo-200"
                        />

                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">

                            Your next great link starts here.

                        </h2>

                        <p className="mt-5 text-base text-indigo-100 sm:text-lg">

                            Less complexity. More clarity.
                            Better sharing.

                        </p>

                        <Link
                            to="/register"
                            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-indigo-700 shadow-sm transition duration-200 hover:bg-indigo-50 motion-safe:active:scale-[0.98]"
                        >

                            Create your first link
                            <FiArrowRight size={19} />

                        </Link>

                    </div>

                </div>

            </Reveal>

        </section>

    </main>

);

export default LandingPage;
