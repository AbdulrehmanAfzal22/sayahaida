import { useState, useMemo } from "react";
import { Plus, X } from "lucide-react";
import "./style.css";
import { Button } from "../../components/button/button";
import { faq, faqCategories } from "../../data/data";

const KhaldunFaq = () => {
  const [activeCategory, setActiveCategory] = useState("All questions");
  const [openQuestion, setOpenQuestion] = useState(faq[0].question);

  const filtered = useMemo(() => {
    if (activeCategory === "All questions") return faq;
    return faq.filter((f) => f.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const c = { "All questions": faq.length };
    faq.forEach((f) => {
      c[f.category] = (c[f.category] || 0) + 1;
    });
    return c;
  }, []);

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    const first = cat === "All questions" ? faq[0] : faq.find((f) => f.category === cat);
    if (first) setOpenQuestion(first.question);
  };

  return (
    <div className="faq-page">
      <div className="faq-container">
        <aside>
          <h1 className="faq-heading">
            Browse <span className="faq-heading-accent">by topic</span>
          </h1>
          <span className="faq-underline" />

          <nav className="faq-nav">
            { ["All questions", ...faqCategories].map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <Button
                  type="button"
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`faq-nav-item${isActive ? " active" : ""}`}
                >
                  <span className="faq-nav-label">{cat}</span>
                  <span className="faq-nav-count">{counts[cat] ?? 0}</span>
                </Button>
              );
            })}
          </nav>

          <div className="faq-footer">
            <p className="faq-footer-label">Still not sure?</p>
            <a href="mailto:info@khaldun.systems?subject=Question" className="faq-talk-btn">
              Talk to us
            </a>
          </div>
        </aside>

        <div className="faq-list">
          {filtered.length === 0 && <p className="faq-empty">No questions in this topic yet.</p>}
          {filtered.map((f) => {
            const isOpen = f.question === openQuestion;
            return (
              <div key={f.question} className={`faq-card${isOpen ? " open" : ""}`}>
                <div className="faq-card-header">
                  <h3 className="faq-question">{f.question}</h3>
                  <Button
                    type="button"
                    onClick={() => setOpenQuestion(isOpen ? null : f.question)}
                    className={`faq-toggle-btn${isOpen ? " open" : ""}`}
                    aria-label={isOpen ? "Close answer" : "Show answer"}
                  >
                    {isOpen ? <X size={16} /> : <Plus size={16} />}
                  </Button>
                </div>
                {isOpen && (
                  <>
                    <div className="faq-divider" />
                    <p className="faq-answer">{f.answer}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default KhaldunFaq;