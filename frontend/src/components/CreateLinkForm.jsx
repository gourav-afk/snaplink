import { useState } from "react";
import { createShortLink } from "../service/linkService.js";

import {
    FiLink2,
    FiPlus,
    FiLoader,
    FiAlertCircle,
    FiCheckCircle
} from "react-icons/fi";

const CreateLinkForm = ({ onLinkCreated }) => {

    const [originalUrl, setOriginalUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleCreateLink = async (event) => {

        event.preventDefault();

        setError("");
        setSuccess(false);

        const url = originalUrl.trim();

        if (!/^https?:\/\//i.test(url)) {
            setError("Please enter a valid HTTP or HTTPS URL.");
            return;
        }

        setLoading(true);

        try {

            const newLink = await createShortLink({
                originalUrl: url
            });

            onLinkCreated(newLink);

            setOriginalUrl("");
            setSuccess(true);

        } catch (error) {

            setError(
                "Unable to shorten this URL. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };

    return (
        <section className="relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm mb-8">

            <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-50 rounded-full pointer-events-none" />

            <div className="relative">

                <div className="flex items-center gap-3 mb-4">

                    <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                        <FiLink2 size={23} />
                    </div>

                    <h2 className="text-xl font-bold text-slate-900">
                        Create a short link
                    </h2>

                </div>

                <p className="text-sm text-slate-500 mb-6">
                    Turn a long URL into a short, shareable link.
                </p>

                <form
                    onSubmit={handleCreateLink}
                    className="flex flex-col sm:flex-row gap-3"
                >

                    <div className="relative flex-1 min-w-0">

                        <FiLink2
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="url"
                            aria-label="Original URL"
                            value={originalUrl}
                            onChange={event => {
                                setOriginalUrl(event.target.value);
                                setError("");
                                setSuccess(false);
                            }}
                            placeholder="https://example.com/your-long-url"
                            required
                            disabled={loading}
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all"
                        />

                    </div>

                    <button
                        type="submit"
                        disabled={loading || !originalUrl.trim()}
                        className="flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                    >

                        {loading ? (
                            <>
                                <FiLoader
                                    size={19}
                                    className="motion-safe:animate-spin"
                                />
                                Shortening...
                            </>
                        ) : (
                            <>
                                <FiPlus size={19} />
                                Shorten URL
                            </>
                        )}

                    </button>

                </form>

                {/* Error message */}

                {error && (
                    <div
                        role="alert"
                        className="mt-4 flex items-center gap-2 text-sm text-red-600"
                    >
                        <FiAlertCircle size={18} />
                        {error}
                    </div>
                )}

                {/* Success message */}

                {success && (
                    <div
                        role="status"
                        className="mt-4 flex items-center gap-2 text-sm text-emerald-600"
                    >
                        <FiCheckCircle size={18} />
                        Your short link has been created successfully.
                    </div>
                )}

            </div>

        </section>
    );
};

export default CreateLinkForm;
