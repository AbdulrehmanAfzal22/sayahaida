"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import {
  ShieldCheck,
  BrainCircuit,
  Clock,
  Users,
  Globe2,
} from "lucide-react";
import "./style.css";

const nodes = [
  { id: 1, title: "Governance", icon: ShieldCheck, delay: 0, className: "faq-node-1" },
  { id: 2, title: "AI Strategy", icon: BrainCircuit, delay: 0.15, className: "faq-node-2" },
  { id: 3, title: "Timelines", icon: Clock, delay: 0.3, className: "faq-node-3" },
  { id: 4, title: "Board Fit", icon: Users, delay: 0.45, className: "faq-node-4" },
  { id: 5, title: "Global Reach", icon: Globe2, delay: 0.6, className: "faq-node-5" },
];

// SVG lines ke liye positions (percentage ko SIZE ke hisab se px mein convert kiya)
const SIZE = 520;
const CENTER = SIZE / 2;
const linePositions = [
  { x: (43 / 100) * SIZE, y: (9.2692 / 100) * SIZE },
  { x: (75.1778 / 100) * SIZE, y: (32.1947 / 100) * SIZE },
  { x: (64.6509 / 100) * SIZE, y: (73.6707 / 100) * SIZE },
  { x: (22.3491 / 100) * SIZE, y: (73.6707 / 100) * SIZE },
  { x: (12.8222 / 100) * SIZE, y: (32.1947 / 100) * SIZE },
];

function FAQPage() {
  const haloRef = useRef(null);
  const lineRefs = useRef([]);

  useEffect(() => {
    if (haloRef.current) {
      gsap.to(haloRef.current, {
        scale: 1.15,
        opacity: 0.55,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    lineRefs.current.forEach((line, i) => {
      if (!line) return;
      const length = line.getTotalLength();
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(line, {
        strokeDashoffset: 0,
        duration: 0.9,
        delay: 0.2 + i * 0.15,
        ease: "power2.out",
      });
    });
  }, []);

  return (
    <section id="faq" className="faq-wrapper">
      <div className="faq-grid-container">

        <div className="faq-side-panel">
          <span className="faq-eyebrow-tag">
            <span className="faq-eyebrow-dash"></span> ANSWERS
          </span>
          <h2 className="faq-main-title">
            <span className="faq-title-dark">Questions we get</span>{" "}
            <span className="faq-title-gradient">before you decide</span>
          </h2>

          <div className="faq-underline"></div>

          <p className="faq-desc-text">
            A few key details about my workflow, advisory structure, and what to expect when we partner.
          </p>
        </div>

        <div className="faq-hub-panel">
          <div className="faq-hub-stage">
            <svg className="faq-hub-lines" viewBox={`0 0 ${SIZE} ${SIZE}`}>
              {linePositions.map((pos, i) => {
                const dotX = CENTER + (pos.x - CENTER) * 0.42;
                const dotY = CENTER + (pos.y - CENTER) * 0.42;
                return (
                  <g key={i}>
                    <line
                      ref={(el) => (lineRefs.current[i] = el)}
                      x1={CENTER}
                      y1={CENTER}
                      x2={pos.x}
                      y2={pos.y}
                      className="faq-hub-line"
                    />
                    <circle cx={dotX} cy={dotY} r="4" className="faq-hub-dot" />
                  </g>
                );
              })}
            </svg>

            <span ref={haloRef} className="faq-hub-halo"></span>
            <div className="faq-hub-core">Advisory</div>

            {nodes.map((node) => {
              const Icon = node.icon;
              return (
                <motion.div
                  key={node.id}
                  className={`faq-hub-node ${node.className}`}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.5,
                    delay: node.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ scale: 1.08, zIndex: 20 }}
                >
                  <span className="faq-hub-node-icon">
                    <Icon size={16} strokeWidth={2.2} />
                  </span>
                </motion.div>
              );
            })}
          </div>

          <p className="faq-hub-caption">Every decision, one connected advisor.</p>
        </div>

      </div>
    </section>
  );
}

export default FAQPage;