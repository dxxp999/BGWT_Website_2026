import React from "react";
import { portfolio } from "./portfolio";
const href = (i: number) => "/projects/" + portfolio[i].slug;
function Panel({ i, step = 0 }: { i: number; step?: number }) {
  const item = portfolio[i];
  if (item.images.length)
    return (
      <img
        src={"/" + item.images[step] + ".webp"}
        alt={item.name + " campaign creative " + (step + 1)}
        loading="lazy"
      />
    );
  if (i === 4)
    return (
      <div className="regional">
        {step === 0 ? (
          <img src="/l57.png" alt="Naga Relish" />
        ) : (
          <>
            <b>Northeast India</b>
            <span>↓</span>
            <b>Mumbai</b>
          </>
        )}
      </div>
    );
  return (
    <div className="popArt">
      {step === 0 ? (
        <b>Poptales</b>
      ) : (
        <>
          <b>Enquiry</b>
          <span>↓</span>
          <b>Sales call</b>
          <span>↓</span>
          <b>Order</b>
        </>
      )}
    </div>
  );
}
export function CaseIndex({ mode }: { mode: "home" | "cases" | "projects" }) {
  const home = mode === "home",
    cases = mode === "cases";
  return (
    <section className="caseIndex" id={home ? "work" : "directory"}>
      {home ? (
        <h2>
          Selected projects<span>.</span>
        </h2>
      ) : (
        <h1>
          {cases ? "Case studies" : "Projects"}
          <span>.</span>
        </h1>
      )}
      <div>
        {(home
          ? [0, 5, 1, 2, 3]
          : cases
            ? [0, 1, 2, 3, 4]
            : [0, 1, 2, 5, 3, 4]
        ).map((i) => (
          <a key={i} href={href(i)}>
            <figure>
              <Panel i={i} />
            </figure>
            <h3>{portfolio[i].name}</h3>
            <p>{cases ? portfolio[i].headline : portfolio[i].type}</p>
          </a>
        ))}
      </div>
      <a className="line" href={cases ? "/projects" : "/case-studies"}>
        {cases ? "All projects" : "Read all five case studies"}
      </a>
    </section>
  );
}
export function CasePage({ i }: { i: number }) {
  const x = portfolio[i];
  return (
    <section className="casePage">
      <a className="line" href={i === 5 ? "/projects" : "/case-studies"}>
        {i === 5 ? "All projects" : "All case studies"}
      </a>
      <h1>{x.name}</h1>
      <div className="casePair">
        <figure>
          <Panel i={i} />
        </figure>
        <div>
          <small>{i === 5 ? "The series" : "The objective"}</small>
          <h2>{x.headline}</h2>
          <p>{x.objective}</p>
        </div>
      </div>
      <div className="casePair">
        <figure>
          <Panel i={i} step={1} />
        </figure>
        <div>
          <h2>{i === 5 ? "Art direction" : "Our plan"}</h2>
          <p>{x.plan}</p>
        </div>
      </div>
      {x.images.length > 2 && (
        <div className="caseGrid">
          {x.images.slice(2).map((file, j) => (
            <a
              href={"/" + file + ".webp"}
              key={file}
              target="_blank"
              rel="noopener"
            >
              <img
                loading="lazy"
                src={"/" + file + ".webp"}
                alt={x.name + " artwork " + (j + 3)}
              />
            </a>
          ))}
        </div>
      )}
      <div className="proof">
        <h2>Results</h2>
        {x.outcome && <p>{x.outcome}</p>}
        {x.proof.length ? (
          x.proof.map((file, j) => (
            <a
              key={file}
              href={"/" + file + ".webp"}
              target="_blank"
              rel="noopener"
            >
              <img
                loading="lazy"
                src={"/" + file + ".webp"}
                alt={x.name + " results screenshot " + (j + 1)}
              />
            </a>
          ))
        ) : (
          <a className="line" href="/contact">
            Results showcase on demo (NDA)
          </a>
        )}
      </div>
    </section>
  );
}
