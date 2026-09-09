"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./style.css";
import { products } from "../../data/data";
import { Button, MotionButton } from "../../components/button/button";

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   PRODUCT MANAGEMENT LINES
========================================================= */

const ENGINE_LINES = {
  ORBITAL: "What's really driving the result.",
  MAGNUS: "Where risk hides in the detail.",
  SIMFORE: "See what happens next.",
};

/* =========================================================
   SHORT DESCRIPTION
========================================================= */

function shortLine(text, maxLen = 58) {
  if (!text) return text;

  if (text.length <= maxLen) {
    return text;
  }

  const cut = text.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");

  const trimmed = (
    lastSpace > 20 ? cut.slice(0, lastSpace) : cut
  ).trim();

  return /[.!?]$/.test(trimmed)
    ? trimmed
    : `${trimmed}.`;
}

/* =========================================================
   SHORT TITLE
========================================================= */

function shortTitle(text, maxLen = 20) {
  if (!text) return text;

  if (text.length <= maxLen) {
    return text;
  }

  const cut = text.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");

  return (
    lastSpace > 6 ? cut.slice(0, lastSpace) : cut
  ).trim();
}

/* =========================================================
   PRODUCTS COMPONENT
========================================================= */

function Coast() {
  const [activeProduct, setActiveProduct] = useState(
    products[0] ?? null
  );

  const sectionRef = useRef(null);
  const videoWrapRef = useRef(null);
  const panelGlowRef = useRef(null);
  const panelRef = useRef(null);

  /* =========================================================
     OPEN PRODUCT
  ========================================================= */

  const openProduct = (product) => {
    setActiveProduct(product);
  };

  /* =========================================================
     CLOSE PRODUCT
  ========================================================= */

  const closeProduct = () => {
    setActiveProduct(null);
  };

  const handlePanelMove = (event) => {
    const panel = panelRef.current;

    if (!panel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const bounds = panel.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    gsap.to(panel, {
      rotateX: y * -4,
      rotateY: x * 5,
      "--spot-x": `${(x + 0.5) * 100}%`,
      "--spot-y": `${(y + 0.5) * 100}%`,
      duration: 0.45,
      ease: "power3.out",
      overwrite: true,
    });
  };

  const handlePanelLeave = () => {
    if (!panelRef.current) return;

    gsap.to(panelRef.current, {
      rotateX: 0,
      rotateY: 0,
      "--spot-x": "50%",
      "--spot-y": "50%",
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
    });
  };

  /* =========================================================
     ENTRANCE REVEAL
  ========================================================= */

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelector(
        ".products-heading"
      );

      const selectors = section.querySelectorAll(
        ".product-selector"
      );

      const detail = section.querySelector(
        ".products-detail"
      );

      gsap.set([heading, detail], {
        opacity: 0,
        y: 20,
      });

      gsap.set(selectors, {
        opacity: 0,
        y: 14,
        rotateX: 6,
      });

      const tl = gsap.timeline({
        paused: true,
        defaults: {
          ease: "power3.out",
        },
      });

      tl.to(heading, {
        opacity: 1,
        y: 0,
        duration: 0.5,
      })
        .to(
          selectors,
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.35,
            stagger: 0.06,
          },
          "-=0.2"
        )
        .to(
          detail,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
          },
          "-=0.2"
        );

      ScrollTrigger.create({
        trigger: section,
        start: "top 78%",

        onEnter: () => tl.restart(),

        onEnterBack: () => tl.restart(),

        onLeaveBack: () => tl.pause(0),
      });
    }, section);

    return () => ctx.revert();
  }, []);

  /* =========================================================
     VIDEO FLOATING ANIMATION
  ========================================================= */

  useLayoutEffect(() => {
    const wrap = videoWrapRef.current;

    if (!wrap) return;

    const tween = gsap.to(wrap, {
      y: -8,
      rotateZ: 0.4,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      tween.kill();
    };
  }, [activeProduct]);

  /* =========================================================
     PANEL AMBIENT GLOW
  ========================================================= */

  useLayoutEffect(() => {
    const glow = panelGlowRef.current;

    if (!glow) return;

    const tween = gsap.to(glow, {
      x: 24,
      y: -14,
      scale: 1.08,
      duration: 4.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      tween.kill();
    };
  }, [activeProduct]);

  /* =========================================================
     RETURN
  ========================================================= */

  return (
    <section
      ref={sectionRef}
      className="products-section"
    >
      <div className="products-container">

        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <aside className="products-sidebar">

          {/* =================================================
              HEADING
          ================================================= */}

          <div className="products-heading">

            <span className="heading-eyebrow">
              Products
            </span>

            <h2 className="main-products-title">
              <span>What we</span>
              <em>build.</em>
            </h2>

            <div className="heading-rule" />

            <p className="heading-description">
              Intelligence designed to reveal what matters.
            </p>

          </div>

          {/* =================================================
              PRODUCT LIST
          ================================================= */}

          <div className="product-list">

            {products.map((product) => (
              <MotionButton
                key={product.id}
                type="button"
                className={`product-selector ${
                  activeProduct?.id === product.id
                    ? "selected"
                    : ""
                }`}
                onClick={() => openProduct(product)}

                whileHover={{
                  x: 6,
                  rotateX: -2,
                  scale: 1.01,
                }}

                whileTap={{
                  scale: 0.98,
                }}

                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 28,
                }}
              >

                {/* =================================================
                    PRODUCT CONTENT
                    NO 01 / 02 / 03
                ================================================= */}

                <span className="product-selector-content">

                  <strong>
                    {product.name}
                  </strong>

                  <small>
                    {product.type}
                  </small>

                </span>

                {/* =================================================
                    GLOW DOT
                ================================================= */}

                <span
                  className="selector-glow-dot"
                  aria-hidden="true"
                />

                {/* =================================================
                    ARROW
                ================================================= */}

                <motion.span
                  className="product-arrow"
                  animate={{
                    rotate:
                      activeProduct?.id === product.id
                        ? 45
                        : 0,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  →
                </motion.span>

              </MotionButton>
            ))}

          </div>

        </aside>

        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <div className="products-detail">

          <AnimatePresence mode="wait">

            {activeProduct ? (

              <motion.div
                key={activeProduct.id}
                className="product-panel"
                ref={panelRef}
                onPointerMove={handlePanelMove}
                onPointerLeave={handlePanelLeave}

                initial={{
                  opacity: 0,
                  y: 18,
                  rotateX: 4,
                  scale: 0.98,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                }}

                exit={{
                  opacity: 0,
                  y: -12,
                  scale: 0.98,
                }}

                transition={{
                  duration: 0.35,
                  ease: [
                    0.22,
                    1,
                    0.36,
                    1,
                  ],
                }}
              >

                <div className="panel-topbar" aria-hidden="true">
                  <span className="panel-system">COAST / INTELLIGENCE ENGINE</span>
                  <span className="panel-live"><i /> LIVE SYSTEM</span>
                </div>

                <div className="panel-orbit panel-orbit-one" aria-hidden="true" />
                <div className="panel-orbit panel-orbit-two" aria-hidden="true" />
                <span className="panel-coordinate" aria-hidden="true">00 / 03</span>

                {/* =================================================
                    AMBIENT GLOW
                ================================================= */}

                <div
                  className="panel-ambient-glow"
                  ref={panelGlowRef}
                />

                {/* =================================================
                    CLOSE
                ================================================= */}

                <Button
                  type="button"
                  className="product-close"
                  onClick={closeProduct}
                  aria-label="Close"
                >
                  <span />
                  <span />
                </Button>

                {/* =================================================
                    PANEL GRID
                ================================================= */}

                <div className="product-panel-grid">

                  {/* =================================================
                      INFORMATION
                  ================================================= */}

                  <motion.div
                    className="product-information"

                    initial={{
                      opacity: 0,
                      x: -16,
                    }}

                    animate={{
                      opacity: 1,
                      x: 0,
                    }}

                    transition={{
                      duration: 0.3,
                      delay: 0.05,
                    }}
                  >

                    <span className="detail-label">

                      <span
                        className="label-glow-dot"
                        aria-hidden="true"
                      />

                      {activeProduct.type}

                    </span>

                    <h3 className="detail-product-name">
                      {activeProduct.name}
                    </h3>

                    <p className="detail-line">
                      {
                        ENGINE_LINES[
                          activeProduct.name?.toUpperCase()
                        ] ||
                        activeProduct.tagline
                      }
                    </p>

                    {/* =================================================
                        FUNCTIONS
                    ================================================= */}

                    <div className="functions-list">

                      {activeProduct.functions.map(
                        (item, index) => (

                          <motion.div
                            className="function-item"
                            key={item.title}

                            initial={{
                              opacity: 0,
                              x: -10,
                            }}

                            animate={{
                              opacity: 1,
                              x: 0,
                            }}

                            transition={{
                              duration: 0.25,
                              delay:
                                0.12 +
                                index * 0.05,
                            }}
                          >

                            <h4>
                              {shortTitle(
                                item.title
                              )}
                            </h4>

                            {item.text && (
                              <p>
                                {shortLine(
                                  item.text
                                )}
                              </p>
                            )}

                          </motion.div>

                        )
                      )}

                    </div>

                  </motion.div>

                  {/* =================================================
                      VIDEO
                  ================================================= */}

                  <motion.div
                    className="product-video-side"

                    initial={{
                      opacity: 0,
                      x: 16,
                    }}

                    animate={{
                      opacity: 1,
                      x: 0,
                    }}

                    transition={{
                      duration: 0.3,
                      delay: 0.1,
                    }}
                  >

                    <div
                      className="video-3d-wrapper"
                      ref={videoWrapRef}
                    >

                      <div className="video-glow" />

                      <motion.div
                        className="video-frame"

                        whileHover={{
                          rotateY: 0,
                          rotateX: 0,
                          scale: 1.015,
                        }}

                        initial={{
                          rotateY: -3,
                          rotateX: 1.5,
                        }}

                        transition={{
                          duration: 0.3,
                        }}
                      >

                        <div className="video-container">

                          <video
                            key={activeProduct.id}
                            src={activeProduct.video}
                            controls
                            playsInline
                            preload="metadata"
                          />

                        </div>

                      </motion.div>

                    </div>

                  </motion.div>

                </div>

              </motion.div>

            ) : (

              <motion.div
                key="placeholder"
                className="products-placeholder"

                initial={{
                  opacity: 0,
                }}

                animate={{
                  opacity: 1,
                }}

                exit={{
                  opacity: 0,
                }}

                transition={{
                  duration: 0.2,
                }}
              >

                <span>
                  Select one
                </span>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}

export default Coast;