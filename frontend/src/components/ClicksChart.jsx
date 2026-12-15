import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

const ClicksChart = ({ data }) => {

    const formatDate = (date) => {
        return new Date(`${date}T00:00:00`).toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "2-digit"
            }
        );
    };

    return (
        <div className="w-full h-80 min-w-0">

            <ResponsiveContainer width="100%" height="100%">

                <BarChart
                    data={data}
                    margin={{
                        top: 15,
                        right: 10,
                        left: -15,
                        bottom: 5
                    }}
                >

                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#e2e8f0"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="clickDate"
                        tickFormatter={formatDate}
                        tick={{ fontSize: 12, fill: "#64748b" }}
                        tickLine={false}
                        axisLine={false}
                        minTickGap={24}
                    />

                    <YAxis
                        allowDecimals={false}
                        tick={{ fontSize: 12, fill: "#64748b" }}
                        tickLine={false}
                        axisLine={false}
                    />

                    <Tooltip
                        labelFormatter={formatDate}
                        cursor={{ fill: "#eef2ff" }}
                        contentStyle={{
                            borderRadius: "12px",
                            border: "1px solid #e2e8f0",
                            fontSize: "13px"
                        }}
                    />

                    <Bar
                        dataKey="clickCount"
                        name="Clicks"
                        fill="#6366f1"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={45}
                        isAnimationActive={false}
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>
    );
};

export default ClicksChart;
