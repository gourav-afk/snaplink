
import { useEffect, useState } from "react";
import { FiActivity, FiLoader, FiAlertCircle } from "react-icons/fi";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

import { getTotalClicksAnalytics } from "../service/analyticsService.js";


// API date format: yyyy-MM-dd
const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};


// Display date format: dd-MM-yy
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


const AggregateAnalytics = ({ refreshVersion = 0 }) => {

    const today = formatDate(new Date());

    const [range, setRange] = useState(getDefaultRange);
    const [draft, setDraft] = useState(range);

    const [analytics, setAnalytics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [validationError, setValidationError] = useState("");


    useEffect(() => {

        let controller;

        const fetchAnalytics = async () => {

            controller?.abort();

            const currentController = new AbortController();
            controller = currentController;

            setLoading(true);
            setError("");

            try {

                const data = await getTotalClicksAnalytics(
                    range.startDate,
                    range.endDate,
                    currentController.signal
                );

                if (!currentController.signal.aborted) {
                    setAnalytics(data);
                }

            } catch (error) {

                if (!currentController.signal.aborted) {
                    setError(
                        "Unable to load click analytics. Please try again."
                    );
                }

            } finally {

                if (!currentController.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchAnalytics();

        window.addEventListener("focus", fetchAnalytics);

        return () => {
            controller?.abort();
            window.removeEventListener("focus", fetchAnalytics);
        };

    }, [range, refreshVersion]);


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


    const chartData = fillMissingDates(
        analytics,
        range.startDate,
        range.endDate
    );

    const totalClicks = chartData.reduce(
        (sum, item) => sum + item.clickCount,
        0
    );

    const dailyAverage = chartData.length
        ? (totalClicks / chartData.length).toFixed(1)
        : "0";


    return (

        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm mb-8">

            {/* Heading */}

            <div className="flex items-center gap-3 mb-6">

                <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <FiActivity size={23} />
                </div>

                <div>

                    <h2 className="text-xl font-bold text-slate-900">
                        Click activity
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Track performance across all your shortened links.
                    </p>

                </div>

            </div>


            {/* Date filters */}

            <form
                onSubmit={applyDateRange}
                className="flex flex-wrap items-end gap-4 mb-3"
            >

                <div>

                    <label
                        htmlFor="aggregate-start"
                        className="block text-xs font-medium text-slate-500 mb-2"
                    >
                        Start date
                    </label>

                    <input
                        id="aggregate-start"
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
                        htmlFor="aggregate-end"
                        className="block text-xs font-medium text-slate-500 mb-2"
                    >
                        End date
                    </label>

                    <input
                        id="aggregate-end"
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

            </form>


            {validationError && (

                <p className="text-sm text-red-500 mb-4">
                    {validationError}
                </p>

            )}


            {/* Content */}

            {loading ? (

                <div className="h-72 flex items-center justify-center text-indigo-600">
                    <FiLoader className="animate-spin" size={25} />
                </div>

            ) : error ? (

                <div className="h-72 flex flex-col items-center justify-center gap-3 text-slate-500">

                    <FiAlertCircle size={26} />

                    <p className="text-sm">{error}</p>

                    <button
                        type="button"
                        onClick={() => setRange(previous => ({
                            ...previous
                        }))}
                        className="text-sm font-medium text-indigo-600"
                    >
                        Try again
                    </button>

                </div>

            ) : (

                <>

                    {/* Period statistics */}

                    <div className="grid grid-cols-2 gap-4 my-6">

                        <div className="bg-slate-50 rounded-xl p-5">

                            <p className="text-sm text-slate-500">
                                Clicks in selected period
                            </p>

                            <p className="text-3xl font-bold text-slate-900 mt-2">
                                {totalClicks.toLocaleString()}
                            </p>

                        </div>

                        <div className="bg-slate-50 rounded-xl p-5">

                            <p className="text-sm text-slate-500">
                                Daily average
                            </p>

                            <p className="text-3xl font-bold text-slate-900 mt-2">
                                {dailyAverage}
                            </p>

                        </div>

                    </div>


                    {/* Analytics chart */}

                    <div className="w-full h-72">

                        <ResponsiveContainer width="100%" height="100%">

                            <LineChart data={chartData}>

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
                                    contentStyle={{
                                        borderRadius: "12px",
                                        border: "1px solid #e2e8f0"
                                    }}
                                />

                                <Line
                                    type="linear"
                                    dataKey="clickCount"
                                    name="Clicks"
                                    stroke="#6366f1"
                                    strokeWidth={3}
                                    dot={chartData.length <= 31
                                        ? { r: 3, fill: "#6366f1" }
                                        : false}
                                    activeDot={{ r: 5 }}
                                    isAnimationActive={false}
                                />

                            </LineChart>

                        </ResponsiveContainer>

                    </div>

                    {totalClicks === 0 && (

                        <p className="text-center text-sm text-slate-400 mt-4">
                            No clicks recorded during this period.
                        </p>

                    )}

                </>

            )}

        </section>

    );
};

export default AggregateAnalytics;
