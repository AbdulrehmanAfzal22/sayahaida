import React, { useEffect, useRef } from "react";
import "./style.css";
import { journeyStages } from "../../data/data";

const stages = journeyStages;

function StageMedia({ stage }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  return (
    <div className="journey-media">
      <video
        ref={videoRef}
        className="journey-video"
        src={stage.video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="journey-root">
      <div className="journey-header">
    

        <h2 className="journey-heading">
          <span className="journey-heading-green">From the ledger</span>{" "}
          <span className="journey-heading-gold">to the boardroom</span>
        </h2>

        <span className="journey-rule" aria-hidden="true" />

        <p className="journey-subtitle">
          Five stages, one throughline: turning financial discipline into
          strategic and technological leadership.
        </p>
      </div>

      <div className="journey-list">
        {stages.map((stage, i) => (
          <div
            className={`journey-stage${i % 2 === 1 ? " journey-stage-reverse" : ""}${
              stage.current ? " journey-stage-current" : ""
            }`}
            key={stage.number}
          >
            <StageMedia stage={stage} />

            <div className="journey-body">
              <span className="journey-number-circle">{stage.number}</span>

              <h3 className="journey-title">{stage.title}</h3>

              {stage.tags && (
                <p className="journey-eyebrow">{stage.tags.join(" · ")}</p>
              )}

              <p className="journey-desc">{stage.description}</p>

              <span className="journey-pill">{stage.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}