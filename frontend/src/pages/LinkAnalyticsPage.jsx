
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    FiArrowLeft,
    FiExternalLink,
    FiMousePointer,
    FiBarChart2,
    FiLoader,
    FiAlertCircle
} from "react-icons/fi";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

import { getLinkAnalytics } from "../service/analyticsService.js";
import api from "../config/axiosConfig.js";


// API date format: yyyy-MM-dd
const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};


// Graph date format: dd-MM-yy
const formatDisplayDate = (date) => {
    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year.slice(-2)}`;
};


// Default range: last seven days
const getDefaultRange = () => {
    const end = new Date();
    const start = new Date(end);

    start.setDate(start.getDate() - 6);

    return {
        startDate: formatDate(start),
        endDate: formatDate(end)
    };
};


// Include dates with zero clicks
const fillMissingDates = (analytics, startDate, endDate) => {

    const clickMap = new Map(
        analytics.map(item => [
            item.clickDate,
            Number(item.clickCount)
        ])
    );

    const result = [];

    const current = new Date(`${startDate}T00:00:00Z`);
    const end = new Date(`${endDate}T00:00:00Z`);

    while (current <= end) {

        const date = current.toISOString().slice(0, 10);

        result.push({
            clickDate: date,
            clickCount: clickMap.get(date) ?? 0
        });

        current.setUTCDate(current.getUTCDate() + 1);
    }

    return result;
};


const LinkAnalyticsPage = () => {

    const { shortUrl } = useParams();

    const today = formatDate(new Date());

    const [range, setRange] = useState(getDefaultRange);
    const [draft, setDraft] = useState(range);

    const [analytics, setAnalytics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [validationError, setValidationError] = useState("");

    const fullShortUrl = new URL(
        `/${encodeURIComponent(shortUrl)}`,
        api.defaults.baseURL
    ).href;


    useEffect(() => {

        let active = true;
        let requestId = 0;

        const fetchAnalytics = async () => {

            const currentRequest = ++requestId;

            setLoading(true);
            setError("");

            try {

                const data = await getLinkAnalytics(
                    shortUrl,
                    range?.startDate,
                    range?.endDate
                );

                if (active && currentRequest === requestId) {
                    setAnalytics(data);
                }

            } catch (error) {

                if (active && currentRequest === requestId) {

                    setError(
                        error.response?.status === 404
                            ? "Short link not found."
                            : "Unable to load analytics. Please try again."
                    );
                }

            } finally {

                if (active && currentRequest === requestId) {
                    setLoading(false);
                }
            }
        };

        fetchAnalytics();

        window.addEventListener("focus", fetchAnalytics);

        return () => {
            active = false;
            window.removeEventListener("focus", fetchAnalytics);
        };

    }, [shortUrl, range]);


    const applyDateRange = (event) => {

        event.preventDefault();

        if (!draft.startDate || !draft.endDate) {
            setValidationError("Please select both dates.");
            return;
        }

        const currentDate = formatDate(new Date());

        if (
            draft.startDate > currentDate ||
            draft.endDate > currentDate
        ) {
            setValidationError("Future dates are not allowed.");
            return;
        }

        if (draft.startDate > draft.endDate) {
            setValidationError(
                "Start date cannot be after end date."
            );
            return;
        }

        const days = (
            Date.parse(draft.endDate) -
            Date.parse(draft.startDate)
        ) / 86400000 + 1;

        if (days > 366) {
            setValidationError(
                "Select a period of up to 366 days."
            );
            return;
        }

        setValidationError("");
        setLoading(true);
        setRange({ ...draft });
    };


    const selectLastSevenDays = () => {

        const defaultRange = getDefaultRange();

        setDraft(defaultRange);
        setLoading(true);
        setRange(defaultRange);
        setValidationError("");
    };


    const selectAllTime = () => {

        if (range !== null) {
            setLoading(true);
            setRange(null);
        }

        setValidationError("");
    };


    const chartData = range

        ? fillMissingDates(
            analytics,
            range.startDate,
            range.endDate
        )

        : [...analytics].sort(
            (a, b) => a.clickDate.localeCompare(b.clickDate)
        );


    const totalClicks = chartData.reduce(
        (sum, item) => sum + Number(item.clickCount),
        0
    );

    const peakClicks = chartData.reduce(
        (peak, item) => Math.max(
            peak,
            Number(item.clickCount)
        ),
        0
    );


    return (

        <div className="max-w-7xl mx-auto px-6 py-10 sm:py-12">

            {/* Back to dashboard */}

            <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors mb-8"
            >
                <FiArrowLeft size={17} />
                Back to dashboard
            </Link>


            {/* Page heading */}

            <section className="mb-8">

                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                    Link analytics
                </h1>

                <p className="text-slate-500 mt-2">
                    Monitor the performance of your shortened link.
                </p>

                <a
                    href={fullShortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-indigo-600 font-medium text-sm mt-4 hover:underline break-all"
                >
                    {fullShortUrl}
                    <FiExternalLink size={15} />
                </a>

            </section>


            {/* Date filters */}

            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm mb-8">

                <div className="flex items-center justify-between flex-wrap gap-3 mb-6">

                    <div>

                        <h2 className="text-lg font-bold text-slate-900">
                            Date range
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Select a period to analyse click activity.
                        </p>

                    </div>

                    <span className="bg-indigo-50 text-indigo-600 rounded-full px-3 py-1.5 text-xs font-medium">

                        {range
                            ? `${formatDisplayDate(range.startDate)} — ${formatDisplayDate(range.endDate)}`
                            : "All time"}

                    </span>

                </div>


                <form
                    onSubmit={applyDateRange}
                    className="flex flex-wrap items-end gap-4"
                >

                    <div>

                        <label
                            htmlFor="link-start-date"
                            className="block text-xs font-medium text-slate-500 mb-2"
                        >
                            Start date
                        </label>

                        <input
                            id="link-start-date"
                            type="date"
                            required
                            max={
                                draft.endDate && draft.endDate < today
                                    ? draft.endDate
                                    : today
                            }
                            value={draft.startDate}
                            onChange={event => {
                                setDraft(previous => ({
                                    ...previous,
                                    startDate: event.target.value
                                }));

                                setValidationError("");
                            }}
                            className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                    </div>


                    <div>

                        <label
                            htmlFor="link-end-date"
                            className="block text-xs font-medium text-slate-500 mb-2"
                        >
                            End date
                        </label>

                        <input
                            id="link-end-date"
                            type="date"
                            required
                            min={draft.startDate || undefined}
                            max={today}
                            value={draft.endDate}
                            onChange={event => {
                                setDraft(previous => ({
                                    ...previous,
                                    endDate: event.target.value
                                }));

                                setValidationError("");
                            }}
                            className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                    </div>


                    <button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
                    >
                        Apply filters
                    </button>


                    <button
                        type="button"
                        onClick={selectLastSevenDays}
                        className="border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
                    >
                        Last 7 days
                    </button>


                    <button
                        type="button"
                        onClick={selectAllTime}
                        className={`border text-sm font-medium px-4 py-2.5 rounded-xl transition-colors ${
                            range === null
                                ? "border-indigo-200 bg-indigo-50 text-indigo-600"
                                : "border-slate-200 hover:bg-slate-50 text-slate-600"
                        }`}
                    >
                        All time
                    </button>

                </form>


                {validationError && (

                    <p className="text-sm text-red-500 mt-4">
                        {validationError}
                    </p>

                )}

            </section>


            {loading ? (

                <div className="bg-white border border-slate-200 rounded-2xl h-80 flex items-center justify-center text-indigo-600">

                    <FiLoader
                        className="animate-spin"
                        size={26}
                    />

                </div>

            ) : error ? (

                <div className="bg-white border border-slate-200 rounded-2xl h-80 flex flex-col items-center justify-center gap-3 text-slate-500">

                    <FiAlertCircle size={28} />

                    <p className="text-sm">
                        {error}
                    </p>

                </div>

            ) : (

                <>

                    {/* Statistics */}

                    <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

                        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

                            <div className="flex items-center justify-between mb-5">

                                <span className="text-sm font-medium text-slate-500">
                                    Total clicks
                                </span>

                                <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">

                                    <FiMousePointer size={21} />

                                </div>

                            </div>

                            <p className="text-3xl font-bold text-slate-900">
                                {totalClicks.toLocaleString()}
                            </p>

                            <p className="text-xs text-slate-400 mt-2">
                                Clicks in selected period
                            </p>

                        </div>


                        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

                            <div className="flex items-center justify-between mb-5">

                                <span className="text-sm font-medium text-slate-500">
                                    Peak daily clicks
                                </span>

                                <div className="w-11 h-11 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">

                                    <FiBarChart2 size={21} />

                                </div>

                            </div>

                            <p className="text-3xl font-bold text-slate-900">
                                {peakClicks.toLocaleString()}
                            </p>

                            <p className="text-xs text-slate-400 mt-2">
                                Highest clicks recorded in a single day
                            </p>

                        </div>

                    </section>


                    {/* Analytics graph */}

                    <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">

                        <h2 className="text-xl font-bold text-slate-900">
                            Click activity
                        </h2>

                        <p className="text-sm text-slate-500 mt-1 mb-8">
                            Daily performance of your shortened link.
                        </p>


                        {chartData.length === 0 ? (

                            <div className="h-72 flex items-center justify-center text-sm text-slate-400">

                                No click activity recorded.

                            </div>

                        ) : (

                            <div className="w-full h-80">

                                <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                >

                                    <BarChart data={chartData}>

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="#e2e8f0"
                                            vertical={false}
                                        />

                                        <XAxis
                                            dataKey="clickDate"
                                            tickFormatter={formatDisplayDate}
                                            tick={{
                                                fontSize: 12,
                                                fill: "#64748b"
                                            }}
                                            tickLine={false}
                                            axisLine={false}
                                            minTickGap={20}
                                        />

                                        <YAxis
                                            allowDecimals={false}
                                            tick={{
                                                fontSize: 12,
                                                fill: "#64748b"
                                            }}
                                            tickLine={false}
                                            axisLine={false}
                                            width={40}
                                        />

                                        <Tooltip
                                            labelFormatter={formatDisplayDate}
                                            cursor={{ fill: "#f8fafc" }}
                                            contentStyle={{
                                                borderRadius: "12px",
                                                border: "1px solid #e2e8f0"
                                            }}
                                        />

                                        <Bar
                                            dataKey="clickCount"
                                            name="Clicks"
                                            fill="#6366f1"
                                            radius={[6, 6, 0, 0]}
                                            maxBarSize={48}
                                        />

                                    </BarChart>

                                </ResponsiveContainer>

                            </div>

                        )}

                        {chartData.length > 0 && totalClicks === 0 && (

                            <p className="text-center text-sm text-slate-400 mt-4">
                                No clicks recorded during this period.
                            </p>

                        )}

                        {range === null && totalClicks > 0 && (

                            <p className="text-center text-xs text-slate-400 mt-4">
                                Showing dates with recorded click activity.
                            </p>

                        )}

                    </section>

                </>

            )}

        </div>

    );
};

export default LinkAnalyticsPage;
