import React, { useEffect, useState, useMemo } from "react";
import "./style.css";

const NAME = "KHADIJA MUBARAK";

const Intro = () => {
  const [show, setShow] = useState(
    () => !sessionStorage.getItem("introPlayed")
  );
  const [closing, setClosing] = useState(false);

  const letters = useMemo(() => NAME.split(""), []);

  useEffect(() => {
    if (!show) return;

    sessionStorage.setItem("introPlayed", "true");

    const closeTimer = setTimeout(() => setClosing(true), 5200);
    const removeTimer = setTimeout(() => setShow(false), 6300);

    return () => {
      clearTimeout(closeTimer);
      clearTimeout(removeTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!show) return null;

  return (
    <div className={`intro ${closing ? "intro--closing" : ""}`}>
      <div className="intro__content">
        <div className="intro__icon">
          <svg viewBox="0 0 60 60" className="intro__icon-svg">
            <circle
              className="intro__icon-ring"
              cx="30"
              cy="30"
              r="24"
              fill="none"
              strokeWidth="1"
            />
            <path
              className="intro__icon-path"
              d="M18 32 L26 40 L42 20"
              fill="none"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className="intro__title" aria-label={NAME}>
          {letters.map((char, i) => (
            <span
              key={i}
              className="intro__letter"
              style={{ animationDelay: `${2.1 + i * 0.07}s` }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        <span className="intro__line"></span>

        <p className="intro__subtitle">
          AI IN ACCOUNTING &amp; AUTOMATION
        </p>
      </div>
    </div>
  );
};

export default Intro;