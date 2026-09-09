'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import './style.css';
import { holdings } from '../../data/data';

function HoldingCard({ index, number, category, title, meta, description, founded, extra, accent, accentDeep, sigil }) {
  const cardRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 220, damping: 22 });
  const sigilX = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 20 });
  const sigilY = useSpring(useTransform(my, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 20 });

  function handleMouseMove(e) {
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      className="entry"
      style={{ '--accent': accent, '--accent-deep': accentDeep, rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40, rotateX: -18 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="entryNo">
        {number}
        <span>{category}</span>
      </div>

      <div className="body">
        <motion.div className="sigil" style={{ x: sigilX, y: sigilY }}>
          {sigil}
        </motion.div>
        <h2 className="title1">{title}</h2>
        <div className="meta">{meta}</div>
        <p className="desc">{description}</p>
      </div>

      <div className="figures">
        <div>FOUNDED — {founded}</div>
        {extra && <div>{extra}</div>}
      </div>
    </motion.div>
  );
}

const HoldingsRegister = () => {
  return (
    <main className="page">
      <div className="wrap">
        <motion.div
          className="masthead"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h1 className="wordmark">
              Holdings <span className="wordmarkGold">register</span>
            </h1>
            <p className="subhead">
              Three ventures, three trades — software, accountancy, and finance — kept on one page for the record.
            </p>
          </div>
          <div className="tally">
            <div>ENTRIES 03</div>
            <div>FIRST OPENED 1986</div>
            <div>LAST OPENED 2024</div>
          </div>
        </motion.div>

        <div className="register">
          {holdings.map((holding, i) => (
            <HoldingCard key={holding.title} index={i} {...holding} />
          ))}
        </div>

        <div className="foot">held privately — updated quarterly</div>
      </div>
    </main>
  );
};

export default HoldingsRegister;