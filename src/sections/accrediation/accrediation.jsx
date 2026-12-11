import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { credentials } from "../../data/data";

const SIDE_OFFSET = 62;   // % translateX per step away from active
const SIDE_SCALE = 0.4;   // scale lost per step away from active
const SIDE_FADE = 0.5;    // opacity lost per step away from active
const MAX_ROTATE = 8;     // deg, peak tilt of the incoming card mid-transition
const PROGRESS_PER_WHEEL_PIXEL = 0.0035; // lower = slower/more scroll needed per card
const VISUAL_SMOOTHING = 0.12;           // lower = smoother/laggier card glide

// shortest circular distance between card index i and the (fractional) active position
function circularDelta(i, position, total) {
  let delta = i - position;
  if (delta > total / 2) delta -= total;
  if (delta < -total / 2) delta += total;
  return delta;
}

function Accreditation() {
  const sectionRef = useRef(null);
  const [position, setPosition] = useState(0); // smoothed, continuous, fractional active index
  const targetProgress = useRef(0);            // raw wheel-driven target (0..total-1)
  const lockedRef = useRef(false);             // true while we're intercepting wheel scroll
  const rafId = useRef(null);
  const total = credentials.length;

  // smooth visual glide toward targetProgress every frame
  useEffect(() => {
    const animate = () => {
      setPosition((prev) => {
        const diff = targetProgress.current - prev;
        if (Math.abs(diff) < 0.0005) return targetProgress.current;
        return prev + diff * VISUAL_SMOOTHING;
      });
      rafId.current = requestAnimationFrame(animate);
    };
    rafId.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId.current);
  }, []);

  // watches normal page scroll and, the moment the section's top reaches
  // the viewport top (from either direction) while the deck still has
  // progress left to give, snaps it flush and engages the wheel lock
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (lockedRef.current) return; // page shouldn't be moving while locked anyway
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;
      lastScrollY = currentScrollY;

      const p = targetProgress.current;
      const deckDone = scrollingDown ? p >= total - 1 : p <= 0;
      if (deckDone) return; // nothing left to show that direction — let page scroll freely

      if (scrollingDown && rect.top <= 0 && rect.bottom > 0) {
        window.scrollTo({ top: currentScrollY + rect.top });
        lockedRef.current = true;
      } else if (!scrollingDown && rect.top >= 0 && rect.top < window.innerHeight) {
        window.scrollTo({ top: currentScrollY + rect.top });
        lockedRef.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [total]);

  // while locked, consumes wheel events to drive the deck instead of the
  // page; releases the lock once the deck runs out in that direction
  useEffect(() => {
    const handleWheel = (e) => {
      if (!lockedRef.current) return;

      const isDown = e.deltaY > 0;
      const p = targetProgress.current;

      const atStartGoingUp = p <= 0 && !isDown;
      const atEndGoingDown = p >= total - 1 && isDown;
      if (atStartGoingUp || atEndGoingDown) {
        lockedRef.current = false;
        return; // hand this event back to normal page scroll
      }

      e.preventDefault();
      targetProgress.current = Math.min(
        Math.max(p + e.deltaY * PROGRESS_PER_WHEEL_PIXEL, 0),
        total - 1
      );
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [total]);

  const activeIndex = Math.min(Math.round(position), total - 1);
  const activeNumber = String(activeIndex + 1).padStart(2, "0");

  return (
    <section id="credentials" className="acc-root" ref={sectionRef}>
      <div className="acc-header-group">
        <p className="acc-eyebrow">Executive Education</p>
        <h2 className="acc-heading">
          World-Class<span className="acc-heading-accent"> Executive Training</span>
        </h2>
      </div>

      <div className="acc-stage-wrap">
        <span className="acc-bg-number" key={activeNumber}>
          {activeNumber}
        </span>

        <div className="acc-card-stage">
          {credentials.map((c, i) => {
            const delta = circularDelta(i, position, total);
            const absDelta = Math.abs(delta);

            const scale = Math.max(1 - absDelta * SIDE_SCALE, 0);
            const opacity = Math.max(1 - absDelta * SIDE_FADE, 0);
            const translateX = delta * SIDE_OFFSET;

            // only the card coming in from the right (not-yet-active) tilts,
            // and only mid-transition — 0 at rest, 0 once fully active
            const clampedDelta = Math.min(Math.max(delta, 0), 1);
            const rotate = Math.sin(clampedDelta * Math.PI) * MAX_ROTATE;

            const zIndex = Math.round(100 - absDelta * 10);
            const isActive = absDelta < 0.02;

            return (
              <div
                className={`acc-card${isActive ? " is-active" : ""}`}
                key={i}
                style={{
                  opacity,
                  zIndex,
                  transform: `translateX(${translateX}%) scale(${scale}) rotate(${rotate}deg)`,
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                <img src={c.logo} alt={c.name} className="acc-card-img" />
                <div className="acc-card-overlay"></div>

                <div className="acc-card-top">
                  <span className="acc-card-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.tag && <span className="acc-card-tag">{c.tag}</span>}
                </div>

                <div className="acc-card-bottom">
                  <h3 className="acc-name">{c.name}</h3>
                  {c.program && <p className="acc-program">{c.program}</p>}
                  <p className="acc-description">{c.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="acc-dots">
          {credentials.map((credential, i) => (
            <button
              type="button"
              key={i}
              className={`acc-dot ${i === activeIndex ? "is-active" : ""}`}
              aria-label={`Show ${credential.name}`}
              aria-pressed={i === activeIndex}
              onClick={() => {
                targetProgress.current = i;
                lockedRef.current = false;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Accreditation;