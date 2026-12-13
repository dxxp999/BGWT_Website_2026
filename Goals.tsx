import React, { useState, useRef } from "react";
import { services } from "./data";
const cards = [
  [
    "Launch a collection",
    "c2",
    0,
    "Plan a lookbook, teaser reels and a release calendar around your drop.",
    "#3546ff",
  ],
  [
    "Bring people in",
    "k11",
    1,
    "Pair a local offer with targeted ads and track how many visitors redeem it.",
    "#ff6622",
  ],
  [
    "Build a brand identity",
    "concept3",
    3,
    "Set the visual direction for your logo, packaging and social posts.",
    "#f73a65",
  ],
  [
    "Capture more leads",
    "r4",
    2,
    "Connect your enquiry form to a CRM and give each lead a follow-up date.",
    "#1188fb",
  ],
  [
    "Promote an occasion",
    "cafe2",
    0,
    "Build anticipation with seasonal offers, venue previews and a countdown.",
    "#ae35f0",
  ],
  [
    "Sell online",
    "concept2",
    1,
    "Test product ads and landing pages against the cost of each sale.",
    "#08b69c",
  ],
];
export default function Goals() {
  const [current, set] = useState(0),
    touch = useRef(0);
  const [title, , service, copy, tint] = cards[current];
  const change = (d: number) =>
    set((i) => (i + d + cards.length) % cards.length);
  return (
    <section
      className="goals"
      aria-label="Marketing goals"
      style={{ "--tint": tint } as React.CSSProperties}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--light",
          (100 * (e.clientX - b.left)) / b.width + "%",
        );
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") change(-1);
        if (e.key === "ArrowRight") change(1);
      }}
    >
      <h2>What’s your next move?</h2>
      <div
        className="deck"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 46) change(dx < 0 ? 1 : -1);
        }}
      >
        {cards.map(([label, img], i) => {
          const d = ((i - current + 9) % 6) - 3;
          return (
            <button
              key={i}
              data-hidden={d === -3}
              aria-label={String(label)}
              aria-pressed={d === 0}
              tabIndex={d === 0 ? 0 : -1}
              style={
                { "--pos": d, "--depth": Math.abs(d) } as React.CSSProperties
              }
              onClick={() => (d === 0 ? change(1) : set(i))}
            >
              <img loading="lazy" src={"/" + img + ".webp"} alt="" />
              <b>{label}</b>
            </button>
          );
        })}
      </div>
      <div className="dials">
        <button aria-label="Previous goal" onClick={() => change(-1)}>
          ‹
        </button>
        {cards.map(([name], i) => (
          <button
            key={i}
            aria-label={"Select " + name}
            aria-pressed={current === i}
            onClick={() => set(i)}
          >
            <i />
          </button>
        ))}
        <button aria-label="Next goal" onClick={() => change(1)}>
          ›
        </button>
      </div>
      <div aria-live="polite" className="choice">
        <p key={current}>{copy}</p>
        <a href={"/contact#" + services[Number(service)][1]}>
          Discuss {services[Number(service)][0]}
        </a>
      </div>
    </section>
  );
}
