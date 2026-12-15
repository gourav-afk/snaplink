import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

// A small, reusable entrance animation. Scroll reveals play only once per mount.
const Reveal = ({ children, className = "", delay = 0, onScroll = false }) => {
    const reduced = useReducedMotion();
    const visible = { opacity: 1, y: 0 };

    return (
        <m.div
            className={className}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={onScroll && !reduced ? undefined : visible}
            whileInView={onScroll && !reduced ? visible : undefined}
            viewport={onScroll ? { once: true, amount: 0.15 } : undefined}
            transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </m.div>
    );
};

export default Reveal;
