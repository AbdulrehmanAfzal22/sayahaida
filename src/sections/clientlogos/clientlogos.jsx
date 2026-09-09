"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import { gsap } from "gsap";

import "./style.css";
import { programs } from "../../data/data";
import { MotionButton } from "../../components/button/button";


/* =========================================================
   IMAGE ANIMATION
========================================================= */

const imageVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.94,
  },

  visible: (custom) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: custom.rotate,

    transition: {
      duration: 0.7,
      delay: custom.delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};


/* =========================================================
   CLIENT LOGOS / SERVICES
========================================================= */

const ClientLogos = () => {

  /* =======================================================
     REFS
  ======================================================= */

  const containerRef = useRef(null);

  // GSAP magnetic wrapper
  const buttonMagnetRef = useRef(null);

  // GSAP cursor glow
  const buttonGlowRef = useRef(null);


  /* =======================================================
     SOFT MOUSE 3D MOVEMENT
  ======================================================= */

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);


  const rotateX = useSpring(
    useTransform(
      mouseY,
      [-0.5, 0.5],
      [4, -4]
    ),
    {
      stiffness: 120,
      damping: 22,
    }
  );


  const rotateY = useSpring(
    useTransform(
      mouseX,
      [-0.5, 0.5],
      [-4, 4]
    ),
    {
      stiffness: 120,
      damping: 22,
    }
  );


  /* =======================================================
     COLLAGE MOUSE MOVE
  ======================================================= */

  const handleMouseMove = (e) => {

    if (!containerRef.current) return;

    const rect =
      containerRef.current.getBoundingClientRect();


    mouseX.set(
      (e.clientX - rect.left) / rect.width - 0.5
    );


    mouseY.set(
      (e.clientY - rect.top) / rect.height - 0.5
    );
  };


  /* =======================================================
     COLLAGE MOUSE LEAVE
  ======================================================= */

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };


  /* =======================================================
     GSAP BUTTON MOVE
  ======================================================= */

  const handleButtonMove = (e) => {

    if (
      !buttonMagnetRef.current ||
      !buttonGlowRef.current
    ) {
      return;
    }


    const wrapper =
      buttonMagnetRef.current;

    const glow =
      buttonGlowRef.current;


    const rect =
      wrapper.getBoundingClientRect();


    /* -----------------------------------------------
       Cursor position
    ------------------------------------------------ */

    const x =
      e.clientX - rect.left;

    const y =
      e.clientY - rect.top;


    /* -----------------------------------------------
       Percentage
    ------------------------------------------------ */

    const percentX =
      (x / rect.width) * 100;

    const percentY =
      (y / rect.height) * 100;


    /* -----------------------------------------------
       Cursor glow follows mouse
    ------------------------------------------------ */

    gsap.to(glow, {
      left: `${percentX}%`,
      top: `${percentY}%`,

      opacity: 1,
      scale: 1,

      duration: 0.35,

      ease: "power3.out",

      overwrite: true,
    });


    /* -----------------------------------------------
       Magnetic movement

       IMPORTANT:
       GSAP wrapper ko move karta hai.
       Framer Motion button ko animate karta hai.
    ------------------------------------------------ */

    const moveX =
      (x - rect.width / 2) * 0.08;

    const moveY =
      (y - rect.height / 2) * 0.08;


    gsap.to(wrapper, {
      x: moveX,
      y: moveY,

      duration: 0.35,

      ease: "power3.out",

      overwrite: true,
    });
  };


  /* =======================================================
     BUTTON ENTER
  ======================================================= */

  const handleButtonEnter = () => {

    if (!buttonGlowRef.current) return;


    gsap.to(buttonGlowRef.current, {
      opacity: 1,
      scale: 1,

      duration: 0.35,

      ease: "power2.out",
    });
  };


  /* =======================================================
     BUTTON LEAVE
  ======================================================= */

  const handleButtonLeave = () => {

    if (
      !buttonMagnetRef.current ||
      !buttonGlowRef.current
    ) {
      return;
    }


    /* -----------------------------------------------
       Reset magnetic movement
    ------------------------------------------------ */

    gsap.to(buttonMagnetRef.current, {
      x: 0,
      y: 0,

      duration: 0.55,

      ease: "elastic.out(1, 0.5)",
    });


    /* -----------------------------------------------
       Hide glow
    ------------------------------------------------ */

    gsap.to(buttonGlowRef.current, {
      opacity: 0,
      scale: 0.5,

      duration: 0.3,

      ease: "power2.out",
    });
  };


  /* =======================================================
     COLLAGE ITEMS
  ======================================================= */

  const collageItems = [
    {
      key: "collage1",
      item: programs[0],
      rotate: -2,
      delay: 0,
    },

    {
      key: "collage2",
      item: programs[1],
      rotate: 1,
      delay: 0.12,
    },

    {
      key: "collage5",
      item: programs[2],
      rotate: -1,
      delay: 0.48,
    },

    {
      key: "collage4",
      item: programs[3],
      rotate: 2,
      delay: 0.36,
    },

    {
      key: "collage3",
      item: programs[4],
      rotate: -1,
      delay: 0.24,
    },
  ];


  /* =======================================================
     RETURN
  ======================================================= */

  return (
    <section
      id="services"
      className="section"
    >

      <div className="heroWrapper">


        {/* =================================================
            LEFT CONTENT
        ================================================= */}

        <div className="heroLeft">


          {/* -----------------------------------------------
              TAG
          ------------------------------------------------ */}

          <div className="heroTag">
            <span className="heroTagDash"></span> WHAT I OFFER
          </div>


          {/* -----------------------------------------------
              MAIN HEADING
          ------------------------------------------------ */}

          <h2 className="heroTitle">
            <span className="heroTitleDark">Everything Your</span>{" "}
            <span className="heroTitleGradient">Business Needs</span>
          </h2>


          {/* -----------------------------------------------
              DESCRIPTION
          ------------------------------------------------ */}

          <p className="heroSubtitle">
            One partner for strategy, governance, tax, and
            AI-driven transformation across finance, risk,
            and leadership.
          </p>


          {/* =================================================
              PREMIUM BUTTON
          ================================================= */}

          <div className="heroButtons">

            <div
              ref={buttonMagnetRef}
              className="buttonMagnet"
            >

              <MotionButton
                type="button"
                className="btnPrimary"
                data-cursor-bg="green"

                /* =========================================
                   GSAP EVENTS
                ========================================== */

                onMouseMove={handleButtonMove}
                onMouseEnter={handleButtonEnter}
                onMouseLeave={handleButtonLeave}


                /* =========================================
                   FRAMER MOTION HOVER
                ========================================== */

                whileHover={{
                  scale: 1.035,
                  rotateX: 4,
                  rotateY: -4,
                  y: -4,

                  transition: {
                    type: "spring",
                    stiffness: 350,
                    damping: 18,
                    mass: 0.7,
                  },
                }}


                /* =========================================
                   FRAMER MOTION TAP
                ========================================== */

                whileTap={{
                  scale: 0.96,
                  y: 1,

                  transition: {
                    type: "spring",
                    stiffness: 500,
                    damping: 25,
                  },
                }}


                style={{
                  transformStyle: "preserve-3d",
                }}
              >

                {/* -----------------------------------------
                    CURSOR GLOW
                ------------------------------------------ */}

                <span
                  ref={buttonGlowRef}
                  className="buttonGlow"
                />


                {/* -----------------------------------------
                    TOP HIGHLIGHT
                ------------------------------------------ */}

                <span className="buttonTopEdge" />


                {/* -----------------------------------------
                    BUTTON TEXT ONLY
                ------------------------------------------ */}

                <span className="buttonText">
                  View Pricing
                </span>

              </MotionButton>

            </div>

          </div>

        </div>


        {/* =================================================
            RIGHT COLLAGE
        ================================================= */}

        <div
          className="heroRight"
          ref={containerRef}

          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >

          <motion.div
            className="collageStage"

            style={{
              rotateX,
              rotateY,
            }}
          >

            {collageItems.map(
              ({
                key,
                item,
                rotate,
                delay,
              }) => (

                <motion.div
                  key={key}

                  className={`collageImg ${key}`}

                  custom={{
                    rotate,
                    delay,
                  }}

                  variants={imageVariants}

                  initial="hidden"

                  whileInView="visible"

                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}


                  /* =======================================
                     CURRENT CARD HOVER ONLY
                  ======================================== */

                  whileHover={{
                    scale: 1.07,
                    y: -12,
                    rotate: 0,
                    zIndex: 100,

                    transition: {
                      duration: 0.3,

                      ease: [
                        0.22,
                        1,
                        0.36,
                        1,
                      ],
                    },
                  }}
                >

                  <img
                    src={item.img}
                    alt={item.title}
                    draggable="false"
                  />

                </motion.div>

              )
            )}

          </motion.div>

        </div>

      </div>

    </section>
  );
};


export default ClientLogos;