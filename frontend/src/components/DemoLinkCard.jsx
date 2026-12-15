
import { Link } from "react-router-dom";
import { FiLink2, FiArrowUpRight } from "react-icons/fi";

const DemoLinkCard = () => {

    return (

        <Link
            to="/demo/this-is-an-unnecessarily-long-url-that-nobody-would-ever-want-to-remember"
            className="group block mt-5 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-4 sm:p-5 hover:border-indigo-300 hover:shadow-md hover:shadow-indigo-100/50 transition-all"
        >

            <div className="flex items-center justify-between gap-3 mb-4">

                <span className="text-sm font-semibold tracking-tight text-indigo-600">
                    See it in action
                </span>

                <span className="text-xs text-slate-400">
                    Try it yourself
                </span>

            </div>

            <div className="flex items-center gap-3">

                <div className="shrink-0 w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">

                    <FiLink2 size={22} />

                </div>

                <div className="min-w-0 flex-1">

                    <p className="truncate text-sm sm:text-base font-semibold text-indigo-700">

                        snaplink.example/TryItNow

                    </p>

                    <p className="mt-1 text-xs text-slate-500">

                        Experience the power of a shorter link.

                    </p>

                </div>

                <FiArrowUpRight
                    size={21}
                    className="shrink-0 text-indigo-500 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />

            </div>

        </Link>

    );
};

export default DemoLinkCard;
