"use client";

import React, { useLayoutEffect, useRef, useEffect, useState } from "react";
import "./style.css";
import km2 from "../../assets/km2.jpeg";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MotionButton } from "../../components/button/button";

gsap.registerPlugin(ScrollTrigger);

// Yahan jitni heading lines chahiye add kar sakti hain — video wala effect
// pehli line type hogi, ruk k delete hogi, phir agli type hogi, loop chalega.
const HEADING_PHRASES = [
  "Leading into AI's era",
  "AI, made strategic",
];

function AIFeatures() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const imageRef = useRef(null);
  const blobRef = useRef(null);
  const sparksRef = useRef(null);
  const wrapRef = useRef(null);

  /* =========================================
     TYPEWRITER (types -> pauses -> deletes -> next phrase -> loop)
  ========================================= */
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = HEADING_PHRASES[phraseIndex];
    const typingSpeed = isDeleting ? 40 : 65;
    const pauseAfterTyping = 1600;
    const pauseAfterDeleting = 350;

    let timeout;

    if (!isDeleting && displayText === currentPhrase) {
      // Poori phrase type ho chuki -> thora ruk k delete start karo
      timeout = setTimeout(() => setIsDeleting(true), pauseAfterTyping);
    } else if (isDeleting && displayText === "") {
      // Poori phrase delete ho chuki -> agli phrase pe switch karo
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % HEADING_PHRASES.length);
      }, pauseAfterDeleting);
    } else {
      timeout = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentPhrase.slice(0, prev.length - 1)
            : currentPhrase.slice(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex]);

  /* =========================================
     3D TILT (Framer Motion motion values)
  ========================================= */
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springX = useSpring(tiltX, { stiffness: 150, damping: 18 });
  const springY = useSpring(tiltY, { stiffness: 150, damping: 18 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-14, 14]);

  const handlePointerMove = (e) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(px);
    tiltY.set(py);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      /* =========================================
         MAIN ENTRANCE TIMELINE — unified "flow":
         same direction (y up), same easing, no
         rotate/blur mismatch between elements so
         everything reads as one continuous motion.
      ========================================= */
     const tl = gsap.timeline({
  scrollTrigger: {
    trigger: section,
    start: "top 72%",
    end: "bottom 28%",
    toggleActions: "play reverse play reverse",
  },
});
tl.fromTo(
  headingRef.current,
  { opacity: 0, y: 46 },
  { opacity: 1, y: 0, duration: 1.75, ease: "power3.out" }
)
  .fromTo(
    textRef.current,
    { opacity: 0, y: 34 },
    { opacity: 1, y: 0, duration: 1.55, ease: "power3.out" },
    "+=0.3"   // pehle "-=1.0" tha (overlap) — ab heading khatam hone ke 0.3s baad shuru hoga
  )
  .fromTo(
    buttonRef.current,
    { opacity: 0, y: 26 },
    { opacity: 1, y: 0, duration: 1.35, ease: "power3.out" },
    "-=0.9"
  )
  .fromTo(
    imageRef.current,
    { opacity: 0, y: 46, scale: 0.94 },
    { opacity: 1, y: 0, scale: 1, duration: 1.75, ease: "power3.out" },
    "-=1.2"
  );

      /* IMAGE FLOAT (idle, after entrance) */
      gsap.to(imageRef.current, {
        y: -14,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      /* GLOW PULSE */
      gsap.to(blobRef.current, {
        scale: 1.12,
        opacity: 0.72,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      /* SPARKS FLOAT / ROTATE */
      const sparks = sparksRef.current?.querySelectorAll(".kh-spark");
      if (sparks) {
        sparks.forEach((spark, index) => {
          gsap.to(spark, {
            y: index % 2 === 0 ? -10 : 10,
            x: index === 0 ? 5 : -4,
            rotation: index % 2 === 0 ? 12 : -12,
            duration: 2.2 + index * 0.45,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.2,
          });
        });
      }

      /* IMAGE PARALLAX */
      gsap.to(imageRef.current, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      /* BACKGROUND GRID PARALLAX */
      gsap.to(section, {
        "--grid-y": "42px",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div id="ai" className="khadija-hero-root" ref={sectionRef}>
      <section className="kh-hero">
        <div className="kh-ambient-glow" />

        {/* LEFT CONTENT */}
        <div className="kh-main">
          <div className="kh-eyebrow">
            <span className="kh-eyebrow-dot" />
            AI &amp; Digital Transformation
          </div>

          <h1 ref={headingRef} className="kh-heading">
            {displayText}
            <span className="kh-cursor">|</span>
          </h1>

          <p ref={textRef} className="kh-lede">
            Hello, I am Khadija Mubarak. AI &amp; Digital Transformation
            Advisor. I help CEOs and organizations turn AI ambition into
            responsible, high-impact strategy. Let's explore.
          </p>

          <MotionButton
            ref={buttonRef}
            className="kh-btn-primary"
            data-cursor-bg="golden"
            onClick={() => window.location.assign("/contact")}
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <span className="kh-btn-icon">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3v12" />
                <path d="M7 10l5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
            </span>
            Get your plans
            <span className="kh-btn-arrow">→</span>
          </MotionButton>
        </div>

        {/* RIGHT IMAGE */}
        <div ref={imageRef} className="kh-image">
          <motion.div
            ref={wrapRef}
            className="kh-portrait-wrap"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX, rotateY }}
          >
            <div className="kh-ring kh-ring-one" />
            <div className="kh-ring kh-ring-two" />

            <div ref={blobRef} className="kh-blob" />

            <motion.img
              src={km2}
              alt="Khadija Mubarak"
              className="kh-portrait"
              style={{ transform: "translateZ(30px)" }}
              whileHover={{ scale: 1.025 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />

            <div ref={sparksRef} className="kh-sparks">
              <svg className="kh-spark kh-spark-big" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0 L14 9 L24 12 L14 15 L12 24 L10 15 L0 12 L10 9 Z" />
              </svg>
              <svg className="kh-spark kh-spark-mid" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0 L14 9 L24 12 L14 15 L12 24 L10 15 L0 12 L10 9 Z" />
              </svg>
              <svg className="kh-spark kh-spark-small" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0 L14 9 L24 12 L14 15 L12 24 L10 15 L0 12 L10 9 Z" />
              </svg>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default AIFeatures;