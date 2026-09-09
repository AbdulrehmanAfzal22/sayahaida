import React, { useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    value: 10,
    suffix: "+",
    label: "Years Experience",
  },
  {
    value: 50,
    suffix: "+",
    label: "Organizations Advised",
  },
  {
    value: 4,
    suffix: "",
    label: "Countries Reached",
  },
  {
    value: 3,
    suffix: "",
    label: "AI Products Built",
  },
];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function StatItem({ value, suffix, label, index }) {
  const colRef = useRef(null);
  const numberRef = useRef(null);
  const ghostRef = useRef(null);
  const underlineRef = useRef(null);
  const tiltRef = useRef(null);

  // Pointer-driven 3D tilt (Framer Motion)
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-40, 40], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(px, [-60, 60], [-9, 9]), {
    stiffness: 200,
    damping: 20,
  });
  const liftY = useSpring(useTransform(py, [-40, 40], [-4, 4]), {
    stiffness: 200,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion()) return;
    const rect = tiltRef.current.getBoundingClientRect();
    px.set(e.clientX - rect.left - rect.width / 2);
    py.set(e.clientY - rect.top - rect.height / 2);
    tiltRef.current.style.setProperty(
      "--mx",
      `${((e.clientX - rect.left) / rect.width) * 100}%`
    );
    tiltRef.current.style.setProperty(
      "--my",
      `${((e.clientY - rect.top) / rect.height) * 100}%`
    );
  };

  const handleMouseLeave = () => {
    px.set(0);
    py.set(0);
  };

  useLayoutEffect(() => {
    const col = colRef.current;
    const number = numberRef.current;
    if (!col || !number) return;

    const reduced = prefersReducedMotion();
    const fromLeft = index % 2 === 0;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([col, number, ghostRef.current], {
          opacity: 1,
          clearProps: "all",
        });
        number.textContent = `${value}`;
        return;
      }

      gsap.set(col, {
        opacity: 0,
        y: 46,
        z: -120,
        rotateY: fromLeft ? -68 : 68,
        transformOrigin: fromLeft ? "left center" : "right center",
      });

      gsap.set(number, { opacity: 0, y: 16 });
      gsap.set(ghostRef.current, { opacity: 0, scale: 0.85 });
      gsap.set(underlineRef.current, { scaleX: 0, transformOrigin: "left" });

      const counter = { value: 0 };

      // Entrance plays once when the column comes into view.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: col,
          start: "top 88%",
          once: true,
        },
        delay: index * 0.12,
      });

      tl.to(col, {
        opacity: 1,
        y: 0,
        z: 0,
        rotateY: 0,
        duration: 0.95,
        ease: "power4.out",
      })
        .to(
          ghostRef.current,
          { opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" },
          "-=0.75"
        )
        .to(
          number,
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
          "-=0.55"
        )
        .to(
          underlineRef.current,
          { scaleX: 1, duration: 0.5, ease: "power3.out" },
          "-=0.2"
        )
        .add(() => {
          // Counter keeps looping (count up, hold, count up again),
          // paced slowly rather than racing to the final value.
          gsap.to(counter, {
            value,
            duration: 2.8,
            ease: "power1.inOut",
            repeat: -1,
            repeatDelay: 2.2,
            onUpdate: () => {
              number.textContent = Math.floor(counter.value);
            },
          });
        }, "-=0.1");
    }, colRef);

    return () => ctx.revert();
  }, [value, index]);

  return (
    <div className="stat-col" ref={colRef}>
      <span className="stat-ghost" ref={ghostRef} aria-hidden="true">
        {value}
        {suffix}
      </span>

      <motion.div
        className="stat-tilt"
        ref={tiltRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, y: liftY }}
        whileTap={{ scale: 0.97 }}
      >
        <div className="stat-number-row">
          <span ref={numberRef} className="stat-number">
            0
          </span>
          <span className="stat-suffix">{suffix}</span>
        </div>

        <p className="stat-label">{label}</p>

        <span className="stat-underline" ref={underlineRef} />
      </motion.div>
    </div>
  );
}

export function Counters() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(titleRef.current, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(titleRef.current, { opacity: 0, y: 22 });

      gsap.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="stats" className="stat-root" data-cursor-bg="golden" ref={sectionRef}>
      <div className="stat-grain" />

      <div className="stat-container">
        <div className="stat-heading" ref={titleRef}>
          <div className="stat-eyebrow">
            <span className="stat-eyebrow-line" />
            <span>Impact &amp; Experience</span>
            <span className="stat-eyebrow-line" />
          </div>

          <h2>
            The impact, <span>in numbers.</span>
          </h2>
        </div>

        <div className="stat-grid">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Counters;