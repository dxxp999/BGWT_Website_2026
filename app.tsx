import { CaseIndex, CasePage } from "./Cases";
import { portfolio } from "./portfolio";
import Goals from "./Goals";
import wordmark from "./wordmark";
import React, { useState, useEffect, useRef } from "react";
import { Contact, Quiz } from "./forms";
import { testimonials, concepts } from "./data";
import {
  services,
  nav,
  routes,
  path,
  journey,
  processSteps,
  faq,
  email,
  phone,
  track,
  work,
} from "./data";
function Arrow({ angle = 0 }) {
  return (
    <svg
      aria-hidden="true"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      style={{
        display: "inline-block",
        verticalAlign: "middle",
        transform: "rotate(" + angle + "deg)",
      }}
    >
      <path
        d="M4 12H20M13 5L20 12L13 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
const Logo = () => (
  <a href="/">
    <img className="logo" src="/logo.png" alt="BGWT Marketing" />
  </a>
);
const intro =
  "We bring design, content, advertising and technology together to help brands reach more of the right people.";
const Start = () => (
  <a className="line" href="/contact">
    Start a Project
  </a>
);
function Header({ url }: any) {
  const [open, set] = useState(false),
    [compact, scroll] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => scroll(scrollY > 65);
    update();
    addEventListener("scroll", update);
    return () => removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    document
      .querySelectorAll<HTMLElement>("main, footer")
      .forEach((e) => (e.inert = open));
    document.body.style.overflow = open ? "hidden" : "";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        set(false);
        menu.current?.focus();
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open]);
  return (
    <header
      className={
        open
          ? "expanded"
          : compact
            ? "compact"
            : url === "/"
              ? "overlay"
              : "plain"
      }
    >
      <Logo />
      <button
        className="toggleMenu"
        ref={menu}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => set(!open)}
      >
        <i />
        <i />
      </button>
      {open && <p>{intro}</p>}
      <nav>
        {[
          ["Home", "/"],
          ["Clients", "/#clients"],
          ["About", "/about"],
          ["Projects", "/projects"],
          ["Case studies", "/case-studies"],
          ["Services", url === "/" ? "#services" : "/services"],
          ...(open ? [["Approach", "/approach"]] : []),
          ...(open ? [["Contact", "/contact"]] : []),
        ].map(([name, href]) => (
          <a
            aria-label={name}
            key={name}
            href={href}
            onClick={() => set(false)}
          >
            <span data-copy={name}>{name}</span>
          </a>
        ))}
      </nav>
      <aside>
        <a href="/contact">
          Let’s talk <Arrow angle={-45} />
        </a>
      </aside>
      {open && (
        <a
          className="bottomLink"
          onClick={() => set(false)}
          href="/#diagnostic"
        >
          Marketing diagnostic →
        </a>
      )}
    </header>
  );
}
const accounts = [
  ["RR Construction", "rrconstruction04", "r4", "r0"],
  ["KUNO’s Cafe", "kunos.cafe", "k11", "k5"],
  ["CULTEES", "cultees.in", "c0", "c2"],
  ["NYX Lounge", "nyx_lounge", "n0", "n5"],
  ["BGWT Marketing", "bgwt.in", "b0", "b3"],
];
const fan = [
  [1, 0],
  [2, 0],
  [5, 0],
  [0, 0],
  [5, 3],
  [0, 5],
  [1, 7],
];
function Hero() {
  const [selected, set] = useState(-1);
  const dialog = useRef<HTMLDialogElement>(null);
  const [id, pic] = fan[selected < 0 ? 3 : selected];
  const account = portfolio[id];
  return (
    <>
      <section className="stage">
        <h1>
          We make brands
          <br />
          hard to <em>ignore.</em>
        </h1>
        <div
          className="fan"
          onPointerMove={(e) =>
            e.currentTarget.style.setProperty(
              "--x",
              String(e.clientX / window.innerWidth - 0.5),
            )
          }
          onPointerLeave={(e) => e.currentTarget.style.setProperty("--x", "0")}
        >
          {fan.map(([j, k], i) => (
            <button
              key={i}
              style={
                { "--i": i - 3, "--a": Math.abs(i - 3) } as React.CSSProperties
              }
              onClick={() => {
                set(i);
                dialog.current?.showModal();
              }}
              aria-label={"View " + portfolio[j].name + " image " + (i + 1)}
            >
              <img alt="" src={"/" + portfolio[j].images[k] + ".webp"} />
            </button>
          ))}
          <span>Strategy</span>
          <span>Creative</span>
        </div>
        <p>
          Independent marketing agency in Guwahati.
          <br />
          Brand strategy, content, ads and technology.
        </p>
        <div className="actions">
          <a href="/contact">
            Start a project <Arrow angle={-45} />
          </a>
          <a href="#work">
            Explore work <Arrow angle={90} />
          </a>
        </div>
      </section>
      <dialog
        className="viewer"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") set((selected + 1) % 7);
          if (e.key === "ArrowLeft") set((selected + 6) % 7);
        }}
      >
        <button aria-label="Close" onClick={() => dialog.current?.close()}>
          ×
        </button>
        <img src={"/" + account.images[pic] + ".webp"} alt={account.name} />
        <div>
          <button aria-label="Previous" onClick={() => set((selected + 6) % 7)}>
            <Arrow angle={180} />
          </button>
          <a href={"/projects/" + account.slug}>
            {account.name} <Arrow angle={-45} />
          </a>
          <button aria-label="Next" onClick={() => set((selected + 1) % 7)}>
            <Arrow />
          </button>
        </div>
      </dialog>
    </>
  );
}
const decks = [
  ["Architecture & construction", "r4", "r1", "r0", "r5", "r2"],
  ["Coffee & food", "k11", "k14", "k5", "k3", "k13"],
  ["Streetwear", "c0", "c2", "c1", "c3", "c4"],
  ["Nightlife & events", "n5", "n10", "n2", "n9", "n4"],
  ["Inside the studio", "b0", "b1", "b3", "b2", "b10"],
];
function Work() {
  const [active, select] = useState(2),
    [offset, move] = useState(0);
  const [name, handle] = accounts[active],
    [category, ...photos] = decks[active];
  const [focus, zoom] = useState(0),
    pop = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  const step = (i: number) => move((x) => (x + i + 5) % 5);
  return (
    <>
      <section id="work">
        <h2>
          Social gallery<span>.</span>
        </h2>
        <div className="switches">
          {[2, 1, 0, 3, 4].map((i) => (
            <button
              key={i}
              aria-pressed={active === i}
              onClick={() => {
                select(i);
                move(0);
              }}
            >
              {accounts[i][0]}
            </button>
          ))}
        </div>
        <div
          className="prints"
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            let dx = e.changedTouches[0].clientX - start.current;
            if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
          }}
        >
          {[0, 1, 2].map((i) => {
            const j = (offset + i) % 5;
            return (
              <button
                key={photos[j] + "-" + i}
                aria-label={"Enlarge " + name + " photo " + (j + 1)}
                onClick={() => {
                  zoom(j);
                  pop.current?.showModal();
                }}
              >
                <img
                  loading="lazy"
                  src={"/" + photos[j] + ".webp"}
                  alt={name + " " + category}
                />
                <span>+</span>
              </button>
            );
          })}
        </div>
        <div className="controls">
          <div>
            <a
              target="_blank"
              rel="noopener"
              href={"https://www.instagram.com/" + handle + "/"}
            >
              {name} <Arrow angle={-45} />
            </a>
            <p>{category}</p>
          </div>
          <small>0{offset + 1} / 05</small>
          <button aria-label="Previous photo" onClick={() => step(-1)}>
            <Arrow angle={180} />
          </button>
          <button aria-label="Next photo" onClick={() => step(1)}>
            <Arrow />
          </button>
        </div>
        <dialog
          className="viewer"
          ref={pop}
          onClick={(e) => {
            if (e.target === pop.current) pop.current.close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") zoom((focus + 1) % 5);
            if (e.key === "ArrowLeft") zoom((focus + 4) % 5);
          }}
        >
          <button aria-label="Close" onClick={() => pop.current?.close()}>
            ×
          </button>
          <img loading="lazy" alt={name} src={"/" + photos[focus] + ".webp"} />
          <div>
            <button aria-label="Previous" onClick={() => zoom((focus + 4) % 5)}>
              <Arrow angle={180} />
            </button>
            {name}
            <button aria-label="Next" onClick={() => zoom((focus + 1) % 5)}>
              <Arrow />
            </button>
          </div>
        </dialog>
      </section>
      <Reels />
    </>
  );
}
function Reels() {
  const [clip, play] = useState(""),
    pop = useRef<HTMLDialogElement>(null);
  return (
    <section className="reels">
      <h2>
        In motion<span>.</span>
      </h2>
      <div>
        {[1, 2, 4, 0].map((i) => {
          const key = decks[i][1][0];
          return (
            <button
              key={i}
              onClick={() => {
                play(key);
                pop.current?.showModal();
              }}
              aria-label={"Play " + accounts[i][0] + " reel"}
            >
              <img loading="lazy" src={"/poster" + key + ".webp"} alt="" />
              <b>{accounts[i][0]}</b>
              <i />
            </button>
          );
        })}
      </div>
      <dialog
        className="screen"
        aria-label="Reel player"
        ref={pop}
        onClose={() => play("")}
        onClick={(e) => {
          if (e.target === pop.current) pop.current.close();
        }}
      >
        <button aria-label="Close video" onClick={() => pop.current?.close()}>
          ×
        </button>
        {clip && (
          <video controls autoPlay playsInline src={"/" + clip + ".mp4"} />
        )}
      </dialog>
    </section>
  );
}
function ResultNumber({ value, suffix }: { value: number; suffix: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !window.IntersectionObserver) return;
    let frame = 0;
    node.textContent = "0";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        function update(now: number) {
          const t = Math.min(1, Math.max(0, (now - start) / 1500));
          node.textContent = String(Math.round(value * (1 - (1 - t) ** 2)));
          if (t < 1) frame = requestAnimationFrame(update);
        }
        frame = requestAnimationFrame(update);
      },
      { threshold: 0.45 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = String(value);
    };
  }, [value]);
  return (
    <strong>
      <span aria-hidden="true">
        <span ref={el}>{value}</span>
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </strong>
  );
}
function Clients() {
  const [paused, pause] = useState(false);
  return (
    <>
      <section className="flare">
        <div aria-hidden="true">
          {Array.from({ length: 19 }, (_, i) => (
            <i key={i} style={{ "--j": i } as React.CSSProperties} />
          ))}
        </div>
        <h2>Campaign results</h2>
        <article>
          <p>
            <ResultNumber value={10} suffix="×" />
            Blended return on ad spend for CULTEES
          </p>
          <p>
            <ResultNumber value={50} suffix="+" />
            Daily leads for Poptales
          </p>
        </article>
      </section>
      <section id="clients">
        <h2>Our clientele</h2>
        <button className="pause" onClick={() => pause(!paused)}>
          {paused ? "Play" : "Pause"} logos
        </button>
        <div className="belt" data-paused={paused}>
          {[0, 1].map((copy) => (
            <article aria-hidden={!!copy} key={copy}>
              {[
                "KUNO’s Cafe",
                "Sunrise Pure",
                "Space Matrix",
                "Abacus",
                "Hotel Palacio",
                "Supreem Super Foods",
                "Client brand mark",
                "boAt",
                "Tezpur University",
                "Avaan",
                "Naga Relish",
                "NYX Lounge",
                "Morphiaas",
                "Cygnett Hotels",
                "Bongchie",
                "RR Construction",
              ].map((name, i) =>
                i === 11 ? null : (
                  <div key={name}>
                    <img alt={name} src={"/l" + (47 + i) + ".png"} />
                  </div>
                ),
              )}
              {[0, 3, 5].map((j) => (
                <div key={portfolio[j].slug}>
                  <a
                    className="clientName"
                    href={"/projects/" + portfolio[j].slug}
                  >
                    {portfolio[j].name}
                  </a>
                </div>
              ))}
            </article>
          ))}
        </div>
        <div className="clientPhotos">
          {[0, 1, 2, 3, 5].map((i) => (
            <a key={i} href={"/projects/" + portfolio[i].slug}>
              {i === 3 ? (
                <span className="popArt">Poptales</span>
              ) : (
                <img
                  loading="lazy"
                  src={"/" + portfolio[i].images[1] + ".webp"}
                  alt=""
                />
              )}
              <b>{portfolio[i].name}</b>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
function Intro() {
  return (
    <section className="intro">
      <div>
        <small>About Us</small>
        <img
          loading="lazy"
          src="/concept3.webp"
          alt="Concept identity printed on textured paper"
        />
      </div>
      <div>
        <h2>
          We’re an independent marketing agency in Guwahati. We build brands
          people remember and track what turns that attention into enquiries and
          sales.
        </h2>
        <a className="line" href="/about">
          Read Our Story
        </a>
      </div>
      <div className="counts">
        {[
          ["04", "Service areas", "#services"],
          ["06", "Steps in our process", "#process"],
          ["01", "Connected strategy", "/approach"],
        ].map(([v, name, href]) => (
          <a key={v} href={href}>
            <strong aria-label={v}>
              <span aria-hidden>
                00
                <br />
                01
                <br />
                {v}
              </span>
            </strong>
            {name}
          </a>
        ))}
      </div>
    </section>
  );
}
function Gallery() {
  return (
    <section className="gallery">
      <small>Projects</small>
      <h2>Selected concepts</h2>
      <p>
        Original studies in campaign photography, digital design and brand
        identity.
      </p>
      <div className="tiles">
        {concepts.map(([name, slug], i) => (
          <a key={slug} href={"/projects/" + slug}>
            <figure>
              <img loading="lazy" src={"/concept" + i + ".webp"} alt={name} />
            </figure>
            <div>
              <span data-copy={services[i][0]}>{name}</span>
              <span>0{i + 1}</span>
            </div>
          </a>
        ))}
      </div>
      <a className="line" href="/services">
        Explore all services
      </a>
    </section>
  );
}
function Project({ i }: any) {
  const [name, slug, brief, idea] = concepts[i],
    next = concepts[(i + 1) % concepts.length];
  return (
    <>
      <section className="split">
        <div>
          <small>Concept study / 0{i + 1}</small>
          <h1>{name}</h1>
          <h3>{brief}</h3>
          <p>{idea}</p>
          <a className="line" href={"/services/" + services[i][1]}>
            {services[i][0]}
          </a>
        </div>
        <img src={"/concept" + i + ".webp"} alt={name} />
      </section>
      <section className="next">
        <a href="/projects">← All concepts</a>
        <a href={"/projects/" + next[1]}>Next / {next[0]} →</a>
      </section>
    </>
  );
}
function Services() {
  return (
    <section id="services" className="columns">
      <div>
        <small>Services</small>
        <h2>What we do</h2>
        <p>
          Start with one service or bring all four together around a shared
          business goal.
        </p>
        <a className="line" href="/approach">
          Our approach
        </a>
      </div>
      <div>
        {services.map(([name, slug, title, desc, list], i) => (
          <a
            className="stack"
            key={slug}
            onClick={() => track("service_explore")}
            href={"/services/" + slug}
          >
            <div>
              /0{i + 1}
              <h3>{name}</h3>
              <p>{desc}</p>
              <div>{list.split("|").slice(0, 3).join(" · ")}</div>
            </div>
            <figure>
              <img loading="lazy" src={"/thumb" + i + ".webp"} alt="" />
            </figure>
          </a>
        ))}
      </div>
    </section>
  );
}
function Process() {
  return (
    <section id="process" className="columns">
      <div>
        <small>Process</small>
        <h2>How we work</h2>
        <p>
          From the first conversation to the next campaign, we plan and review
          each step with you.
        </p>
        <Start />
      </div>
      <div>
        {processSteps.map((s, i) => (
          <article key={i} className="row">
            /0{i + 1}
            <h3>{s.split("|")[0]}</h3>
            <p>{s.split("|")[1]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
function Testimonials() {
  return (
    <section className="voices" id="testimonials">
      <h2>
        Client stories<span>.</span>
      </h2>
      <div>
        {testimonials.map(({ client, quote, author }) => (
          <article key={client}>
            <span aria-hidden="true">“</span>
            <h3>{client}</h3>
            {quote ? (
              <>
                <blockquote>{quote}</blockquote>
                {author && <p>{author}</p>}
              </>
            ) : (
              <p>Testimonial coming soon</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
const nodes = [
  "Website|Captures campaign enquiries and sends them to the CRM.",
  "CRM|Records the source and triggers a follow-up.",
  "Campaigns|Bring interested visitors to a dedicated landing page.",
  "Analytics|Links website actions back to the campaign.",
  "Automation|Routes a new CRM record to the right teammate.",
];
const engine = [
  "Strategy|Define the audience, the opportunity and the brief for creative.",
  "Creativity|Turn the brief into messages and visuals for campaign testing.",
  "Performance|Test distribution and pass conversion signals to analytics.",
  "Technology|Connect reporting and customer records to guide the next strategy.",
];
function Network({ items }: any) {
  const [active, set] = useState(0);
  const points = items.map((_: any, i: number) => [
    50 + 34 * Math.cos((i * 6.283) / items.length - 0.78),
    50 + 32 * Math.sin((i * 6.283) / items.length - 0.78),
  ]);
  return (
    <div>
      <div className="network">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {points.map(([x, y], i) => (
            <path
              key={i}
              className={i === active ? "on" : ""}
              d={"M50 50 Q" + x + " 50 " + x + " " + y}
            />
          ))}
        </svg>
        <img src="/mark.svg" alt="BGWT" />
        {items.map((item, i) => (
          <button
            key={i}
            style={{ left: points[i][0] + "%", top: points[i][1] + "%" }}
            aria-pressed={active === i}
            onClick={() => set(i)}
            onFocus={() => set(i)}
            onPointerEnter={() => set(i)}
          >
            {item.split("|")[0]}
          </button>
        ))}
      </div>
      <p aria-live="polite">{items[active].split("|")[1]}</p>
    </div>
  );
}
function Art({ i }: any) {
  const [on, set] = useState(false);
  if (i === 2) return <Network items={nodes} />;
  return (
    <button
      aria-label={
        ["Rearrange concept posters", "Focus funnel", "", "Assemble identity"][
          i
        ]
      }
      aria-pressed={on}
      className={"art a" + i}
      onClick={() => set(!on)}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--x",
          ((e.clientX - b.left) / b.width) * 20 - 10 + "deg",
        );
      }}
    >
      {i === 0 ? (
        <>
          <strong>
            THE
            <br />
            CUT.
          </strong>
          <strong>✳</strong>
          <strong>
            ON
            <br />
            AIR
          </strong>
          <small>Concept series</small>
        </>
      ) : i === 1 ? (
        <>
          <svg viewBox="0 0 400 230">
            {Array.from({ length: 80 }, (_, j) => (
              <path
                key={j}
                d={
                  "M0 " +
                  ((j * 71) % 230) +
                  " Q150 " +
                  ((j * 29) % 230) +
                  " 240 " +
                  (100 + (j % 32)) +
                  " T400 115"
                }
                style={{ animationDelay: -j * 0.04 + "s" }}
              />
            ))}
          </svg>
          <small>Attention → Leads → Conversion</small>
        </>
      ) : (
        <>
          <strong>Aa</strong>
          <strong>✳</strong>
          <strong>
            <img src="/mark.svg" alt="b." />
          </strong>
        </>
      )}
    </button>
  );
}
function Engine() {
  return (
    <section className="split blue">
      <div>
        <small>04 / The BGWT Growth Engine</small>
        <h2>Not four services. One connected system.</h2>
      </div>
      <Network items={engine} />
    </section>
  );
}
function Timeline({ process = false }) {
  return (
    <section className={process ? "process" : "journey split"}>
      <div>
        <small>{process ? "Our process" : "05 / How we think"}</small>
        <h2>
          {process
            ? "Good work isn’t an accident."
            : "Attention is only the beginning."}
        </h2>
      </div>
      <div className="steps">
        {(process ? processSteps : journey).map((s, i) => (
          <article key={i}>
            <small>0{i + 1}</small>
            <h3>{s.split("|")[0]}</h3>
            <p>{s.split("|")[1]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <section className="blue aboutIntro">
        <small>BGWT Marketing / Guwahati, Assam</small>
        <h1>
          Helping local businesses
          <br />
          become recognised brands.
        </h1>
        <div>
          <p>
            We started BGWT Marketing in Guwahati to help local businesses get
            discovered, earn trust and turn enquiries into sales. We work with
            founders finding their voice and established businesses looking for
            their next customers.
          </p>
          <p>
            Our team shapes the identity customers recognise, produces the
            content they see and runs the campaigns that bring them in. We also
            help teams follow up on leads, so we can see which conversations
            lead to business.
          </p>
        </div>
        <a className="cta" href="/case-studies">
          Read our case studies →
        </a>
      </section>
      <section className="partners">
        <h2>The people behind BGWT</h2>
        <div>
          <article>
            <small>Managing Partner</small>
            <h3>Akib Ahmed</h3>
            <p>
              Akib trained in civil engineering and brings over two years of
              experience across construction, marketing, sales and business
              management. He leads client relationships and growth strategy,
              starting with the practical challenges a business faces and
              deciding how to measure progress.
            </p>
          </article>
          <article>
            <small>CMO & Creative Director</small>
            <h3>Deepjyoti</h3>
            <p>
              Deepjyoti brings over five years of experience in marketing,
              design and performance advertising. He leads brand positioning,
              visual storytelling and paid campaigns, connecting the way a brand
              looks and sounds with how people discover it and decide to buy.
            </p>
          </article>
        </div>
      </section>
      <section className="split story">
        <img src="/b0.webp" alt="A café shoot in progress" loading="lazy" />
        <div>
          <small>What we stand for</small>
          <h2>What happens after the first view?</h2>
          <p>
            For a builder, progress might mean a conversation about a new home.
            For a clothing label, it might be the first orders for a collection.
            We agree on that outcome with you, then use it to guide our creative
            work and advertising decisions.
          </p>
          <a className="line" href="/contact">
            Tell us about your business
          </a>
        </div>
      </section>
    </>
  );
}
function FAQ({ items = faq }: any) {
  return (
    <section className="split">
      <h2>
        Good questions.
        <br />
        Straight answers.
      </h2>
      <div>
        {items.map((x) => (
          <details key={x} className="row" name="faq">
            <summary>{x.split("|")[0]}</summary>
            <p>{x.split("|")[1]}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
const serviceNotes = [
  [
    "Camera and lenses on a dark studio surface",
    "One shoot, a month of stories",
    "For a collection launch, we plan the shots around the questions buyers ask about fit, fabric and styling. One shoot can give you a launch reel, close-up product photos and short answers for your Stories.",
    "You get a shot list before filming and a publishing calendar with captions and formats. After launch, we use saves, replies and product enquiries to choose the next topics.",
  ],
  [
    "Campaign dashboard with audience and conversion charts",
    "Which leads turn into customers?",
    "Before spending on ads, we agree on what makes a useful enquiry. For a builder, that might mean a buyer in the right location with a realistic budget and a date in mind.",
    "We connect campaign tracking to your enquiry form and review lead quality with your team. Your report shows which ads led to conversations, where costs changed and what we recommend testing next.",
  ],
  [
    "Close-up of a computer circuit board",
    "Follow an enquiry from start to finish",
    "We map what happens after someone fills out your form. A new enquiry can create a customer record, notify the right person and schedule a reminder if nobody follows up.",
    "Before handover, we test the journey on mobile and desktop, including duplicate entries and failed submissions. We show your team how to review records and when to step in manually.",
  ],
  [
    "Colour palettes and printed visual identity studies",
    "A visual identity your team can use",
    "We start by laying out the places customers meet your brand, from an Instagram profile to a shop sign. We test the design at those sizes before settling on a direction.",
    "Depending on the brief, we deliver logo files, colour and type specifications, templates and examples of real layouts. Your team can use the guide to make the next post or print piece feel familiar.",
  ],
];
function ServicesIntro() {
  return (
    <section className="split serviceHero">
      <div>
        <small>BGWT Marketing / Services</small>
        <h1>Where do you want to start?</h1>
        <p>
          Launching a brand, filling tables or bringing in better enquiries? We
          help you choose the mix of design, content, advertising and technology
          that fits the job.
        </p>
        <p>
          Bring us a single brief or work with us month to month. We’ll agree on
          deliverables, timelines and how to measure progress before work
          begins.
        </p>
        <a href="#services" className="cta">
          Explore the four services ↓
        </a>
      </div>
      <img
        src="/header-services.webp"
        alt="A photo being edited on a laptop"
        fetchPriority="high"
      />
    </section>
  );
}
function Detail({ i }: any) {
  const [name, slug, title, desc, list, issue, execution, q, a] = services[i];
  return (
    <>
      <section className="split serviceHero">
        <div>
          <small>{name}</small>
          <h1>{title}</h1>
          <p>{desc}</p>
          <a className="cta" href={"/contact#" + slug}>
            Start a project →
          </a>
        </div>
        <img
          src={"/header-" + slug + ".webp"}
          alt={serviceNotes[i][0]}
          fetchPriority="high"
        />
      </section>
      <section className="blue split">
        <div>
          <h2>{issue}</h2>
          <p>{execution}</p>
        </div>
        <div>
          {list.split("|").map((x) => (
            <h3 key={x} className="row">
              {x}
            </h3>
          ))}
        </div>
      </section>
      <section className="split serviceNotes">
        <div>
          <small>In practice</small>
          <h2>{serviceNotes[i][1]}</h2>
        </div>
        <div>
          <p>{serviceNotes[i][2]}</p>
          <p>{serviceNotes[i][3]}</p>
        </div>
      </section>
      <FAQ items={[q + "|" + a, faq[1], faq[6]]} />
      <Services />
    </>
  );
}
function Closing() {
  return (
    <section className="endShot">
      <h2>Let’s make some noise.</h2>
      <p>Tell us what you’re building.</p>
      <Start />
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <div className="flex flex-wrap justify-between gap-8">
        <div>
          Guwahati, Assam, India<a href={"mailto:" + email}>{email}</a>
          <a href="tel:+919282989699">{phone}</a>
        </div>
        <div>
          {routes.slice(1, 6).map(([url, n]) => (
            <a href={url} key={url}>
              {n}
            </a>
          ))}
        </div>
        <div>
          {routes.slice(6, 10).map(([url, n]) => (
            <a href={url} key={url}>
              {n}
            </a>
          ))}
        </div>
        <a href="#top">Back to top ↑</a>
      </div>
      <a href="#top" aria-label="BGWT Marketing, back to top" className="trace">
        <svg viewBox="132 303 461 111" aria-hidden="true">
          <path
            className="solid"
            transform="matrix(720 0 0 -720 0 720)"
            d={wordmark}
          />
          <path
            pathLength="1"
            transform="matrix(720 0 0 -720 0 720)"
            d={wordmark}
          />
        </svg>
      </a>
      © {new Date().getFullYear()} BGWT Marketing
    </footer>
  );
}
export function App({ url }: any) {
  const home = url === "/",
    idx = routes.findIndex((r) => r[0] === url);
  useEffect(() => {
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    const fan = document.querySelector<HTMLElement>(".fan");
    const trackScroll = () => {
      if (fan && scrollY < innerHeight * 1.5)
        fan.style.setProperty(
          "--fold",
          String(Math.min(1, scrollY / (innerHeight * 0.72))),
        );
    };
    trackScroll();
    addEventListener("scroll", trackScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("seen");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -4% 0px" },
    );
    document
      .querySelectorAll(
        "section h2,.tiles a,.counts,.intro img,#process article,.trace,.reels>div,.flare article",
      )
      .forEach((el) => {
        if (!el.classList.contains("trace")) el.classList.add("enter");
        io.observe(el);
      });
    return () => {
      io.disconnect();
      removeEventListener("scroll", trackScroll);
    };
  }, []);
  return (
    <div id="top">
      <Header url={url} />
      <main>
        {home && (
          <>
            <Hero />
            <CaseIndex mode="home" />
            <Reels />
            <Clients />
            <Goals />
            <Services />
            <Process />
            <Testimonials />
          </>
        )}
        {idx === 10 && (
          <>
            <CaseIndex mode="projects" />
            <Work />
            <details className="studies">
              <summary>Explore studio concepts</summary>
              <Gallery />
            </details>
          </>
        )}
        {idx > 10 && idx < 15 && <Project i={idx - 11} />}
        {url === "/case-studies" && <CaseIndex mode="cases" />}
        {idx >= 16 && <CasePage i={idx - 16} />}
        {idx === 2 && <h1 className="sr-only">{nav[idx]}</h1>}
        {idx === 1 && (
          <>
            <ServicesIntro />
            <Services />
          </>
        )}
        {idx <= 2 && idx > 0 && <Engine />}
        {idx === 2 && (
          <>
            <Timeline />
            <Process />
          </>
        )}
        {idx === 3 && <About />}
        {idx >= 6 && idx < 10 && <Detail i={idx - 6} />}
        {idx === 4 && <Contact />}
        {idx === 5 && (
          <section>
            <h1>Privacy policy</h1>
            <p>
              BGWT Marketing uses your contact details and project brief to
              respond to enquiries and plan work with you. Please leave out
              sensitive information.
            </p>
            <p>
              The diagnostic runs in your browser. Choosing to discuss your plan
              passes answer codes in the address fragment to the enquiry page.
              When you submit the form, Vercel processes your enquiry and we
              store it in Supabase.
            </p>
            <p>
              Hosting providers may keep technical access logs. This site
              includes no advertising trackers. To request access, correction or
              deletion, contact <a href={"mailto:" + email}>{email}</a>.
            </p>
          </section>
        )}
        {idx >= 0 && idx < 4 && (
          <>
            <FAQ />
            <Quiz />
            <Closing />
          </>
        )}
        {idx >= 6 && idx < 16 && <Closing />}
        {idx < 0 && (
          <section>
            <h1>Page not found</h1>
            <a href="/">Return home</a>
          </section>
        )}
        {work.length > 0 && (
          <section>
            {work.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
export { routes, email, phone } from "./data";
