
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { FiCheck, FiX } from "react-icons/fi";

const SuccessToast = ({ message, setMessage }) => {

    const reduceMotion = useReducedMotion();

    useEffect(() => {

        if (!message) return;

        const timeout = setTimeout(() => {
            setMessage("");
        }, 4000);

        return () => clearTimeout(timeout);

    }, [message, setMessage]);


    return createPortal(

        <div className="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-[350px] z-50 pointer-events-none">

            <AnimatePresence>

                {message && (

                    <m.div
                        key={message}
                        initial={reduceMotion ? false : {
                            opacity: 0,
                            y: 20,
                            scale: 0.96
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1
                        }}
                        exit={{
                            opacity: 0,
                            y: 10,
                            scale: 0.96
                        }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.25
                        }}
                        className="relative overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-xl pointer-events-auto"
                        role="status"
                    >

                        <div className="flex items-center gap-3 p-4">

                            <div className="w-10 h-10 shrink-0 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">

                                <FiCheck size={22} />

                            </div>

                            <div className="flex-1 min-w-0">

                                <h3 className="text-sm font-semibold text-slate-900">
                                    Success
                                </h3>

                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                    {message}
                                </p>

                            </div>

                            <button
                                type="button"
                                onClick={() => setMessage("")}
                                aria-label="Dismiss notification"
                                className="shrink-0 p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                            >

                                <FiX size={17} />

                            </button>

                        </div>

                        {/* Countdown progress bar */}

                        {!reduceMotion && (

                            <div className="h-[3px] bg-emerald-50">

                                <m.div
                                    initial={{ width: "100%" }}
                                    animate={{ width: "0%" }}
                                    transition={{
                                        duration: 4,
                                        ease: "linear"
                                    }}
                                    className="h-full bg-emerald-500"
                                />

                            </div>

                        )}

                    </m.div>

                )}

            </AnimatePresence>

        </div>,

        document.body
    );
};

export default SuccessToast;
