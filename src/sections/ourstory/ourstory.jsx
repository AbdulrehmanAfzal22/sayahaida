import React from "react";
import { motion } from "framer-motion";
import "./style.css";

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.16, delayChildren: 0.05 } },
};

const riseIn = {
    hidden: { opacity: 0, y: 22 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
};

const floatCard = (delay) => ({
    animate: {
        y: [0, -10, 0],
        transition: { duration: 5, delay, repeat: Infinity, ease: "easeInOut" },
    },
});

/* small inline icons — no external icon library needed */
const IconGlobe = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.6 2.6 4 5.8 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.8-4-9s1.4-6.4 4-9z" />
    </svg>
);

const IconCap = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M2 8l10-5 10 5-10 5-10-5z" />
        <path d="M6 10.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5.5" />
    </svg>
);

const IconShield = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
    </svg>
);

function OurStory() {
    return (
        <section className="story-root">
            <motion.div
                className="story-inner"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
            >
                {/* ---------- left ---------- */}
                <div className="story-left">
                    <motion.div className="story-badge" variants={riseIn}>
                        <span className="dot" />
                        <span>OUR STORY</span>
                    </motion.div>

                    <motion.h2 className="story-heading" variants={riseIn}>
                        About <span className="accent">YESAYA</span>
                    </motion.h2>

                    <motion.p className="story-copy" variants={riseIn}>
                        YESAYA is built on a simple belief: AI adoption only works
                        when it's grounded in governance, not guesswork. With
                        executive education from Oxford, Harvard, London Business
                        School, and Cambridge, we combine deep financial and risk
                        expertise with responsible, high-impact AI strategy. After a decade
                        advising CEOs and organizations across KSA, UAE, USA, and
                        Pakistan on audit, compliance, and enterprise transformation,
                        we now build enterprise-grade AI solutions for financial institutions,
                        healthcare providers, and educational organizations — strengthening
                        compliance and unlocking value through intelligent automation.
                    </motion.p>
                </div>

                {/* ---------- right: cascading credential cards ---------- */}
                <div className="story-visual">
                    <svg className="story-line" viewBox="0 0 400 460" preserveAspectRatio="none">
                        <path
                            d="M 300 60 L 90 210 L 320 400"
                            fill="none"
                            stroke="rgba(201,147,47,0.4)"
                            strokeWidth="1.5"
                            strokeDasharray="4 6"
                        />
                    </svg>

                    <motion.div
                        className="story-card story-card-1"
                        variants={riseIn}
                        {...floatCard(0)}
                    >
                        <div className="icon"><IconGlobe /></div>
                        <p className="stat">4 Countries</p>
                        <p className="label">KSA • UAE • USA • Pakistan</p>
                    </motion.div>

                    <motion.div
                        className="story-card story-card-2"
                        variants={riseIn}
                        {...floatCard(0.6)}
                    >
                        <div className="icon"><IconCap /></div>
                        <p className="stat">Executive Ed.</p>
                        <p className="label">Oxford • Harvard • LBS • Cambridge</p>
                    </motion.div>

                    <motion.div
                        className="story-card story-card-3"
                        variants={riseIn}
                        {...floatCard(1.2)}
                    >
                        <div className="icon"><IconShield /></div>
                        <p className="stat">10+ Years</p>
                        <p className="label">Governance, audit &amp; AI advisory</p>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}

export default OurStory;