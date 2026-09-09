import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { Button } from "../../components/button/button";

function MetricsSection() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`kh-strat-root ${inView ? "is-active" : ""}`}>
      <div className="kh-heading-block">
        <h2 className="kh-main-heading">
          <span className="kh-type-line">Numbers meet</span>{" "}
          <span className="kh-glow-purple">intelligence</span>
        </h2>

        <div className="kh-underline"></div>

        <p className="kh-sub-tag">
          Khadija Mubarik blends deep accounting expertise with AI automation
          to make finance teams faster and smarter.
        </p>
      </div>

      <div className="kh-cta-group">
        <Button className="kh-btn kh-btn-primary1" data-cursor-bg="green">
          Book a demo
        </Button>
      </div>
    </section>
  );
}

export default MetricsSection;