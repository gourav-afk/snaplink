
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

import CreateLinkForm from "../components/CreateLinkForm.jsx";
import AggregateAnalytics from "../components/AggregateAnalytics.jsx";

import { getAllLinks } from "../service/analyticsService.js";
import {
    updateShortLink,
    deleteShortLink
} from "../service/linkService.js";

import api from "../config/axiosConfig.js";

import {
    FiLink,
    FiLink2,
    FiMousePointer,
    FiBarChart2,
    FiCopy,
    FiCheck,
    FiExternalLink,
    FiSearch,
    FiLoader,
    FiAlertCircle,
    FiLayers,
    FiEdit2,
    FiTrash2,
    FiX,
    FiInfo
} from "react-icons/fi";
import SuccessToast from "../components/SuccessToast.jsx";


// Shared modal component
const LinkModal = ({
                       title,
                       description,
                       shortUrl,
                       destructive = false,
                       busy,
                       onClose,
                       children
                   }) => {

    const dialogRef = useRef(null);
    const reduceMotion = useReducedMotion();

    useEffect(() => {

        const dialog = dialogRef.current;

        dialog.showModal();

        dialog.querySelector("[data-initial-focus]")?.focus();

        return () => {
            if (dialog.open) {
                dialog.close();
            }
        };

    }, []);

    const ModalIcon = destructive ? FiTrash2 : FiEdit2;

    return (

        <dialog
            ref={dialogRef}
            aria-labelledby="link-modal-title"
            onCancel={event => {
                event.preventDefault();

                if (!busy) {
                    onClose();
                }
            }}
            className="fixed inset-0 m-auto w-[92vw] max-w-md max-h-[90vh] overflow-y-auto rounded-3xl border-0 p-0 bg-white shadow-2xl outline-none backdrop:bg-slate-900/40 backdrop:backdrop-blur-sm"
        >

            <m.div
                initial={reduceMotion ? false : {
                    opacity: 0,
                    scale: 0.96,
                    y: 10
                }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0
                }}
                transition={{
                    duration: reduceMotion ? 0 : 0.22
                }}
                className="p-6 sm:p-8"
            >

                <div className="flex items-center justify-between mb-5">

                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        destructive
                            ? "bg-red-50 text-red-600"
                            : "bg-indigo-50 text-indigo-600"
                    }`}>
                        <ModalIcon size={22} />
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={busy}
                        aria-label="Close dialog"
                        className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-50 transition-colors"
                    >
                        <FiX size={21} />
                    </button>

                </div>

                <h2
                    id="link-modal-title"
                    className="text-2xl font-bold tracking-tight text-slate-900"
                >
                    {title}
                </h2>

                <p className="text-sm text-slate-500 mt-2">
                    {description}
                </p>

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mt-6">

                    <p className="text-xs font-medium text-slate-400 mb-1">
                        Short link
                    </p>

                    <p className="text-sm font-medium text-indigo-600 break-all">
                        {shortUrl}
                    </p>

                </div>

                {children}

            </m.div>

        </dialog>

    );
};


// Shared modal error message
const ModalError = ({ error }) => {

    if (!error) return null;

    return (

        <div
            role="alert"
            className="flex items-start gap-2 mt-4 p-3 bg-red-50 rounded-xl text-sm text-red-600"
        >
            <FiAlertCircle
                size={17}
                className="shrink-0 mt-0.5"
            />
            <span className="break-words">{error}</span>
        </div>

    );
};


// Dashboard page
const DashboardPage = () => {

    const reduceMotion = useReducedMotion();

    const [links, setLinks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [copiedId, setCopiedId] = useState(null);
    const [copyError, setCopyError] = useState("");

    // Modal state
    const [modal, setModal] = useState(null);
    const [editedUrl, setEditedUrl] = useState("");
    const [busy, setBusy] = useState(false);
    const [modalError, setModalError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // Refresh state
    const requestId = useRef(0);
    const [refreshVersion, setRefreshVersion] = useState(0);
    const [analyticsVersion, setAnalyticsVersion] = useState(0);


    // Fetch and refresh links
    useEffect(() => {

        let active = true;

        const fetchLinks = async () => {

            const currentRequest = ++requestId.current;

            try {

                const data = await getAllLinks();

                if (active && currentRequest === requestId.current) {
                    setLinks(data);
                    setError("");
                }

            } catch (error) {

                if (active && currentRequest === requestId.current) {
                    setError(
                        "Unable to load your links. Please try again."
                    );
                }

            } finally {

                if (active && currentRequest === requestId.current) {
                    setLoading(false);
                }
            }
        };

        fetchLinks();

        window.addEventListener("focus", fetchLinks);

        return () => {
            active = false;
            window.removeEventListener("focus", fetchLinks);
        };

    }, [refreshVersion]);


    // Dashboard statistics
    const totalLinks = links.length;

    const totalClicks = links.reduce(
        (sum, link) => sum + Number(link.totalClicks ?? 0),
        0
    );

    const averageClicks = totalLinks === 0
        ? 0
        : (totalClicks / totalLinks).toFixed(1);

    const statistics = [
        {
            label: "Total links",
            value: totalLinks,
            description: "Active short links",
            icon: FiLink,
            color: "bg-indigo-50 text-indigo-600"
        },
        {
            label: "Total clicks",
            value: totalClicks,
            description: "Clicks across active links",
            icon: FiMousePointer,
            color: "bg-emerald-50 text-emerald-600"
        },
        {
            label: "Average clicks",
            value: averageClicks,
            description: "Clicks per link",
            icon: FiBarChart2,
            color: "bg-violet-50 text-violet-600"
        }
    ];


    // Search
    const filteredLinks = links.filter(link =>
        link.originalUrl.toLowerCase().includes(search.toLowerCase()) ||
        link.shortenUrl.toLowerCase().includes(search.toLowerCase())
    );


    // Generate complete shortened URL
    const getShortUrl = (shortenUrl) => {

        if (/^https?:\/\//i.test(shortenUrl)) {
            return shortenUrl;
        }

        return new URL(
            shortenUrl,
            `${api.defaults.baseURL.replace(/\/+$/, "")}/`
        ).href;
    };


    // Extract short code
    const getShortCode = (shortenUrl) => {

        const url = new URL(getShortUrl(shortenUrl));

        return url.pathname.split("/").filter(Boolean).pop();
    };


    // Display date in dd-MM-yy format
    const formatDisplayDate = (value) => {

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "—";
        }

        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit"
        }).replaceAll("/", "-");
    };


    // Copy shortened URL
    const copyLink = async (link) => {

        try {

            await navigator.clipboard.writeText(
                getShortUrl(link.shortenUrl)
            );

            setCopiedId(link.id);
            setCopyError("");

        } catch {

            setCopyError(
                "Could not copy the link. Please try again."
            );
        }
    };


    // Refresh links after mutation
    const refreshLinks = () => {

        requestId.current++;

        setRefreshVersion(previous => previous + 1);
    };


    // Handle newly created link
    const handleLinkCreated = (newLink) => {

        setLinks(previousLinks => {

            const existingLink = previousLinks.find(
                link => link.id === newLink.id
            );

            return [
                {
                    ...newLink,
                    totalClicks: newLink.totalClicks
                        ?? existingLink?.totalClicks
                        ?? 0
                },
                ...previousLinks.filter(
                    link => link.id !== newLink.id
                )
            ];
        });

        setSearch("");
        setSuccessMessage("");

        refreshLinks();
    };


    // Open edit modal
    const startEditing = (link) => {

        if (busy) return;

        setModal({
            type: "edit",
            link
        });

        setEditedUrl(link.originalUrl);
        setModalError("");
        setSuccessMessage("");
    };


    // Open delete modal
    const startDeleting = (link) => {

        if (busy) return;

        setModal({
            type: "delete",
            link
        });

        setModalError("");
        setSuccessMessage("");
    };


    // Close modal
    const closeModal = () => {

        if (busy) return;

        setModal(null);
        setEditedUrl("");
        setModalError("");
    };


    // Save updated destination
    const saveEditedLink = async (event) => {

        event.preventDefault();

        if (modal?.type !== "edit" || busy) return;

        const originalUrl = editedUrl.trim();
        const link = modal.link;

        setModalError("");

        if (!/^https?:\/\//i.test(originalUrl)) {

            setModalError(
                "Please enter a valid HTTP or HTTPS URL."
            );

            return;
        }

        try {

            const parsedUrl = new URL(originalUrl);

            if (!parsedUrl.hostname) {
                throw new Error("Invalid URL");
            }

        } catch {

            setModalError("Please enter a valid URL.");
            return;
        }

        if (originalUrl.length > 2048) {

            setModalError(
                "The URL must not exceed 2048 characters."
            );

            return;
        }

        if (originalUrl === link.originalUrl) {

            closeModal();
            return;
        }

        setBusy(true);

        try {

            const updatedLink = await updateShortLink(
                getShortCode(link.shortenUrl),
                originalUrl
            );

            setLinks(previousLinks =>
                previousLinks.map(item =>
                    item.id === link.id
                        ? { ...item, ...updatedLink }
                        : item
                )
            );

            setModal(null);
            setEditedUrl("");
            setSearch("");

            setSuccessMessage(
                "Destination URL updated successfully."
            );

            refreshLinks();

        } catch (error) {

            setModalError(
                error.response?.data?.fieldErrors?.originalUrl?.[0]
                || error.response?.data?.message
                || "Unable to update the link. Please try again."
            );

        } finally {

            setBusy(false);
        }
    };


    // Delete shortened link
    const confirmDelete = async () => {

        if (modal?.type !== "delete" || busy) return;

        const link = modal.link;

        setBusy(true);
        setModalError("");

        try {

            await deleteShortLink(
                getShortCode(link.shortenUrl)
            );

            // Remove the deleted link from the dashboard
            setLinks(previousLinks =>
                previousLinks.filter(
                    item => item.id !== link.id
                )
            );

            if (copiedId === link.id) {
                setCopiedId(null);
            }

            setModal(null);

            setSuccessMessage(
                "Short link deleted successfully."
            );

            // Refresh link statistics
            refreshLinks();

            // Refresh aggregate analytics
            setAnalyticsVersion(previous => previous + 1);

        } catch (error) {

            setModalError(
                error.response?.data?.message
                || "Unable to delete the link. Please try again."
            );

        } finally {

            setBusy(false);
        }
    };


    return (

        <m.div
            initial={reduceMotion ? false : {
                opacity: 0,
                y: 12
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: reduceMotion ? 0 : 0.4
            }}
            className="max-w-7xl mx-auto px-6 py-10 sm:py-12"
        >

            {/* Page heading */}

            <section className="mb-9">

                <div className="flex items-center gap-2 text-indigo-600 text-sm font-semibold mb-3">
                    <FiLayers size={16} />
                    Your workspace
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                    Dashboard
                </h1>

                <p className="mt-2 text-slate-500">
                    Create, manage and track your shortened links,
                    all in one place.
                </p>

            </section>


            {/* Statistics */}

            <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

                {statistics.map(stat => (

                    <div
                        key={stat.label}
                        className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                    >

                        <div className="flex items-center justify-between mb-5">

                            <span className="text-sm font-medium text-slate-500">
                                {stat.label}
                            </span>

                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                                <stat.icon size={21} />
                            </div>

                        </div>

                        <p className="text-3xl font-bold text-slate-900">
                            {loading || error ? "—" : stat.value}
                        </p>

                        <p className="mt-2 text-xs text-slate-400">
                            {stat.description}
                        </p>

                    </div>

                ))}

            </section>


            {/* Create short link */}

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

                    <CreateLinkForm
                        onLinkCreated={handleLinkCreated}
                    />

                </div>

            </section>


            {/* Aggregate analytics */}

            <AggregateAnalytics
                refreshVersion={analyticsVersion}
            />


            {/* User links */}

            <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                <div className="p-6 sm:p-8 border-b border-slate-100">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                        <div>

                            <h2 className="text-xl font-bold text-slate-900">
                                Your links
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Manage your shortened links and view their analytics.
                            </p>

                        </div>

                        <div className="relative">

                            <FiSearch
                                size={17}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="search"
                                value={search}
                                onChange={event =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Search links..."
                                className="w-full sm:w-60 bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                            />

                        </div>

                    </div>

                </div>


                {/* Success notification */}

                <SuccessToast
                    message={successMessage}
                    setMessage={setSuccessMessage}
                />


                {/* Loading state */}

                {loading && (

                    <div className="flex items-center justify-center gap-3 py-20 text-slate-500">
                        <FiLoader
                            className="motion-safe:animate-spin"
                            size={22}
                        />
                        Loading your links...
                    </div>

                )}


                {/* Error state */}

                {!loading && error && (

                    <div
                        role="alert"
                        className="flex items-center justify-center gap-2 px-6 py-16 text-red-600 text-sm"
                    >
                        <FiAlertCircle size={20} />
                        {error}
                    </div>

                )}


                {copyError && (

                    <p
                        role="alert"
                        className="px-6 py-3 text-sm text-red-600"
                    >
                        {copyError}
                    </p>

                )}


                {/* Empty state */}

                {!loading && !error && filteredLinks.length === 0 && (

                    <div className="flex flex-col items-center justify-center px-6 py-20 text-center">

                        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center mb-5">
                            <FiLink2 size={30} />
                        </div>

                        <h3 className="text-lg font-semibold text-slate-800">
                            {search
                                ? "No matching links"
                                : "No shortened links yet"}
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            {search
                                ? "Try a different search."
                                : "Your shortened links will appear here."}
                        </p>

                    </div>

                )}


                {/* Links list */}

                {!loading && !error && filteredLinks.length > 0 && (

                    <div className="divide-y divide-slate-100">

                        {filteredLinks.map(link => (

                            <div
                                key={link.id}
                                className="flex flex-col sm:flex-row sm:items-center gap-4 px-6 sm:px-8 py-6 hover:bg-slate-50 transition-colors"
                            >

                                <div className="hidden sm:flex shrink-0 w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 items-center justify-center">
                                    <FiLink2 size={23} />
                                </div>


                                {/* Link information */}

                                <div className="flex-1 min-w-0">

                                    <Link
                                        to={`/dashboard/analytics/${encodeURIComponent(getShortCode(link.shortenUrl))}`}
                                        title="View link analytics"
                                        className="block truncate text-indigo-600 font-semibold hover:underline"
                                    >
                                        {getShortUrl(link.shortenUrl)}
                                    </Link>

                                    <p
                                        title={link.originalUrl}
                                        className="mt-1 text-sm text-slate-500 truncate"
                                    >
                                        {link.originalUrl}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-3 mt-2">

                                        <span className="text-xs text-slate-400">
                                            Created {formatDisplayDate(link.createdAt)}
                                        </span>

                                        <Link
                                            to={`/dashboard/analytics/${encodeURIComponent(getShortCode(link.shortenUrl))}`}
                                            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-500 hover:text-indigo-700"
                                        >
                                            <FiBarChart2 size={13} />
                                            View analytics
                                        </Link>

                                    </div>

                                </div>


                                {/* Click count */}

                                <div className="sm:w-24 sm:text-center">

                                    <p className="text-xl font-bold text-slate-900">
                                        {link.totalClicks ?? 0}
                                    </p>

                                    <span className="text-xs text-slate-400">
                                        Total clicks
                                    </span>

                                </div>


                                {/* Link actions */}

                                <div className="flex items-center gap-2 shrink-0">

                                    <button
                                        type="button"
                                        title="Edit destination URL"
                                        aria-label="Edit destination URL"
                                        disabled={busy}
                                        onClick={() => startEditing(link)}
                                        className="p-3 rounded-xl border border-slate-200 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-50 transition-colors"
                                    >
                                        <FiEdit2 size={18} />
                                    </button>

                                    <button
                                        type="button"
                                        title="Copy shortened URL"
                                        aria-label="Copy shortened URL"
                                        onClick={() => copyLink(link)}
                                        className="p-3 rounded-xl border border-slate-200 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                                    >
                                        {copiedId === link.id
                                            ? <FiCheck
                                                size={18}
                                                className="text-emerald-600"
                                            />
                                            : <FiCopy size={18} />}
                                    </button>

                                    <a
                                        href={getShortUrl(link.shortenUrl)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Visit shortened URL"
                                        aria-label="Visit shortened URL"
                                        className="p-3 rounded-xl border border-slate-200 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                                    >
                                        <FiExternalLink size={18} />
                                    </a>

                                    <button
                                        type="button"
                                        title="Delete shortened URL"
                                        aria-label="Delete shortened URL"
                                        disabled={busy}
                                        onClick={() => startDeleting(link)}
                                        className="p-3 rounded-xl border border-slate-200 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 transition-colors"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </section>


            {/* Edit destination modal */}

            {modal?.type === "edit" && (

                <LinkModal
                    title="Edit destination"
                    description="Update where your short link redirects."
                    shortUrl={getShortUrl(modal.link.shortenUrl)}
                    busy={busy}
                    onClose={closeModal}
                >

                    <form
                        onSubmit={saveEditedLink}
                        className="mt-6"
                    >

                        <label
                            htmlFor="edited-url"
                            className="block text-sm font-semibold text-slate-700 mb-2"
                        >
                            Destination URL
                        </label>

                        <input
                            data-initial-focus
                            id="edited-url"
                            type="url"
                            value={editedUrl}
                            onChange={event => {
                                setEditedUrl(event.target.value);
                                setModalError("");
                            }}
                            disabled={busy}
                            required
                            maxLength={2048}
                            placeholder="https://example.com"
                            className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 disabled:opacity-60 transition-all"
                        />

                        <div className="flex items-start gap-2 mt-3 text-slate-400">

                            <FiInfo
                                size={15}
                                className="shrink-0 mt-0.5"
                            />

                            <p className="text-xs leading-relaxed">
                                Your short link and existing click
                                history will remain unchanged.
                            </p>

                        </div>

                        <ModalError error={modalError} />

                        <div className="grid grid-cols-2 gap-3 mt-7 pt-5 border-t border-slate-100">

                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={busy}
                                className="px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={
                                    busy ||
                                    !editedUrl.trim() ||
                                    editedUrl.trim() === modal.link.originalUrl
                                }
                                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >

                                {busy ? (
                                    <>
                                        <FiLoader
                                            size={16}
                                            className="animate-spin"
                                        />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <FiCheck size={17} />
                                        Save changes
                                    </>
                                )}

                            </button>

                        </div>

                    </form>

                </LinkModal>

            )}


            {/* Delete confirmation modal */}

            {modal?.type === "delete" && (

                <LinkModal
                    title="Delete short link?"
                    description="This short link will stop working immediately."
                    shortUrl={getShortUrl(modal.link.shortenUrl)}
                    destructive
                    busy={busy}
                    onClose={closeModal}
                >

                    <div className="mt-5 p-4 bg-red-50 border border-red-100 rounded-xl">

                        <div className="flex items-start gap-2.5">

                            <FiAlertCircle
                                size={19}
                                className="text-red-500 shrink-0 mt-0.5"
                            />

                            <div>

                                <p className="text-sm font-semibold text-red-700">
                                    Permanent deletion
                                </p>

                                <p className="text-xs text-red-600 leading-relaxed mt-1">
                                    All associated click history will
                                    be permanently deleted. This action
                                    cannot be undone.
                                </p>

                            </div>

                        </div>

                    </div>

                    <ModalError error={modalError} />

                    <div className="grid grid-cols-2 gap-3 mt-7 pt-5 border-t border-slate-100">

                        <button
                            data-initial-focus
                            type="button"
                            onClick={closeModal}
                            disabled={busy}
                            className="px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={confirmDelete}
                            disabled={busy}
                            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >

                            {busy ? (
                                <>
                                    <FiLoader
                                        size={16}
                                        className="animate-spin"
                                    />
                                    Deleting...
                                </>
                            ) : (
                                <>
                                    <FiTrash2 size={17} />
                                    Delete link
                                </>
                            )}

                        </button>

                    </div>

                </LinkModal>

            )}

        </m.div>

    );
};

export default DashboardPage;
