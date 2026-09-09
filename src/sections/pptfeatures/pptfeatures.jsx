import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import "./style.css";
import { images } from "../../assets/images";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const riseIn = {
  hidden: {
    opacity: 0,
    y: 24,
  },

  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Portrait({ src, alt }) {
  const ref = useRef(null);

  const rotateX = useSpring(useMotionValue(0), {
    stiffness: 120,
    damping: 14,
  });

  const rotateY = useSpring(useMotionValue(0), {
    stiffness: 120,
    damping: 14,
  });

  function handleMove(e) {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const px =
      (e.clientX - rect.left) / rect.width - 0.5;

    const py =
      (e.clientY - rect.top) / rect.height - 0.5;

    rotateY.set(px * 14);
    rotateX.set(py * -14);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      className="about-portrait"
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
      }}
    >
      <img src={src} alt={alt} />
    </motion.div>
  );
}

function PPTFeatures() {
  return (
    <section id="about" className="about-root">

      {/* =====================================
          LARGE BACKGROUND OUTLINE
      ====================================== */}
      <div
        className="about-watermark"
        aria-hidden="true"
      >
        ABOUT
      </div>

      {/* =====================================
          HEADING
      ====================================== */}
      <motion.div
        className="about-inner about-heading-area"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.3,
        }}
      >

        {/* ABOUT US */}
        <motion.div
          className="about-eyebrow"
          variants={riseIn}
        >
          <i />
          <span>ABOUT US</span>
          <i />
        </motion.div>

        {/* MAIN HEADING */}
        <motion.h1
          className="about-headline"
          variants={riseIn}
        >
          Leading AI with
          <br className="about-headline-break" />

          <span className="accent">
            governance.
          </span>
        </motion.h1>

      </motion.div>

      {/* =====================================
          PORTRAIT
      ====================================== */}
      <motion.div
        className="about-inner about-portrait-layer"
        initial={{
          opacity: 0,
          y: 90,
          scale: 0.85,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.4,
        }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <div className="about-portrait-wrap">

          <Portrait
            src={images.about}
            alt="Khadija Mubarik"
          />

        </div>

        {/* CAPTION */}
        <motion.p
          className="about-caption"
          initial={{
            opacity: 0,
            y: 16,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.6,
          }}
          transition={{
            duration: 0.6,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          KHADIJA MUBARIK

          <span className="sep">
            —
          </span>

          <span className="role">
            FOUNDER, YESAYA
          </span>
        </motion.p>

      </motion.div>

      {/* =====================================
          BIO
      ====================================== */}
      <motion.div
        className="about-inner about-bio"
        initial={{
          opacity: 0,
          y: 24,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.3,
        }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <p className="about-bio-copy">
          A decade advising CEOs across KSA,
          UAE, USA, and Pakistan on finance,
          compliance, and AI adoption — now
          Co-Founder of{" "}
          <strong>YESAYA</strong>, bridging
          governance with enterprise AI.
        </p>

        <ul className="about-tags">

          <li>
            AI Transformation
          </li>

          <li>
            Governance &amp; Risk
          </li>

          <li>
            Automation
          </li>

          <li>
            Enterprise AI
          </li>

        </ul>

      </motion.div>

    </section>
  );
}

export default PPTFeatures;