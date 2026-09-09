import React, { useState } from "react";
import "./style.css";
import { Button } from "../../components/button/button";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you! Our team will reach out to you shortly.");
  };

  return (
    <div id="faq">
      <section id="contact" className="contact-root">

        {/* ===== TOP HEADING ===== */}
        <div className="contact-heading-block">
          <span className="contact-tag">
            <span className="contact-tag-dash"></span> CONTACT
          </span>

          <h2 className="contact-main-heading">
            <span className="heading-line">Tell us about</span>
            <br />
            <span className="heading-gradient">your numbers</span>
          </h2>

          <p className="contact-main-sub">
            The more you share about your books, the more useful the first
            call is. Rough answers are fine.
          </p>
        </div>

        {/* ===== TWO COLUMN CARD ===== */}
        <div className="contact-container">

          {/* LEFT INFO PANEL */}
          <div className="contact-info-panel">
            <span className="info-eyebrow">
              <span className="eyebrow-dash"></span> WHAT HAPPENS NEXT
            </span>

            <div className="steps-list">
              <div className="step-item">
                <div className="step-number">01</div>
                <div className="step-line"></div>
                <div className="step-content">
                  <h4>We reply within one business day</h4>
                  <p>A real person reads it, not a ticket queue.</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">02</div>
                <div className="step-line"></div>
                <div className="step-content">
                  <h4>A 30-minute walkthrough</h4>
                  <p>We look at your books against your own setup.</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">03</div>
                <div className="step-content">
                  <h4>A plan and a quote</h4>
                  <p>What moves, how long it takes, and the exact figure.</p>
                </div>
              </div>
            </div>

            <div className="info-stats">
              <div className="stat">
                <h3>4h 12m</h3>
                <p>average first reply</p>
              </div>
              <div className="stat">
                <h3>50+</h3>
                <p>clients served</p>
              </div>
            </div>

            <div className="contact-details-list">
              <div className="contact-item">
                <span className="contact-icon">✉</span>
                <div className="contact-item-text">
                  <a href="mailto:Km@khadijaMubarik.com" className="contact-item-value">
                    Km@khadijaMubarik.com
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div className="contact-item-text">
                  <a href="tel:+923216420575" className="contact-item-value">
                    +92 321 6420575
                  </a>
                 
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="contact-form-panel">
            <h3 className="form-title">Book a walkthrough</h3>
            <p className="form-subtitle">Takes about a minute</p>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="input-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Khadija Mubarik"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Company / Organization</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="e.g. Strgis Hotel"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="@khadijamubarik.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Tell us about your requirements</label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Books live in one tool, payments in another..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <Button
                variant="submit"
                type="submit"
                className="form-submit-btn"
                icon={<span className="btn-arrow">→</span>}
              >
                Send it over
              </Button>

              <p className="form-note">
                No newsletter, no drip sequence. We reply once and wait for you.
              </p>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Contact;