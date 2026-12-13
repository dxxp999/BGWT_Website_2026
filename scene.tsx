import React, { useEffect, useState, useRef, lazy, Suspense } from "react";
const World = lazy(() => import("./world"));
class Safe extends React.Component<any, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function Scene({ paused }: { paused: boolean }) {
  const [gpu, enable] = useState(false),
    [ready, show] = useState(false),
    [visible, toggle] = useState(true),
    ref = useRef<HTMLCanvasElement>(null),
    state = useRef({ x: 0, y: 0, z: 0, chapter: 0 });
  useEffect(() => {
    const c = ref.current!,
      ctx = c.getContext("2d")!,
      s = state.current;
    let w = 0,
      h = 0,
      t = 0,
      id = 0,
      last = 0,
      trail: number[][] = [],
      seed = 431;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const pts = Array.from({ length: innerWidth < 760 ? 3200 : 10400 }, () => [
      rnd(),
      rnd(),
      rnd(),
      rnd(),
    ]);
    const move = (e: PointerEvent) => {
      s.x = (e.clientX / w) * 2 - 1;
      s.y = (e.clientY / h) * 2 - 1;
      trail.unshift([e.clientX, e.clientY]);
      trail.length = Math.min(18, trail.length);
    };
    function resize() {
      w = innerWidth;
      h = innerHeight;
      const d = Math.min(1.5, devicePixelRatio);
      c.width = w * d;
      c.height = h * d;
      ctx.scale(d, d);
    }
    function draw(now: number) {
      if (!paused) id = requestAnimationFrame(draw);
      if (scrollY > document.body.scrollHeight - h * 2.3) return;
      if (now - last < 32 && last) return;
      last = now;
      s.z = Math.min(2, scrollY / h);
      if (!paused) t += 0.016;
      const backup = document.querySelector<HTMLElement>(".backup");
      if (backup && !paused)
        backup.style.translate =
          s.x * 12 + "px " + (Math.sin(t * 2) * 6 + s.y * 9) + "px";
      const progress = scrollY / Math.max(1, document.body.scrollHeight - h),
        phase = progress * 6,
        scatter = Math.max(0, 1 - Math.abs(s.z - 1)),
        mx = ((s.x + 1) * w) / 2,
        my = ((s.y + 1) * h) / 2;
      ctx.clearRect(0, 0, w, h);
      const base = w <= 760 ? 0.73 : 0.56;
      for (let i = 0; i < pts.length; i++) {
        let [u, b, r, k] = pts[i],
          dust = i % 5 === 0,
          blue = i % 3 === 0;
        let x = ((u + t * 0.006 * k) % 1) * w,
          q = x / w;
        let y =
          h *
          (base +
            0.16 * Math.sin(q * 5.4 - 1.4 + t * 0.24 + phase) +
            0.06 * Math.sin(q * 9 + t * 0.4 + b * 2) +
            0.22 * (b - 0.5) * Math.sin(q * 6 + t * 0.2) +
            0.26 * (k - 0.5) * r ** 4 +
            (blue ? 0.07 : 0));
        if (dust) y = b * h;
        else y += (b * h - y) * scatter;
        if (phase > 1 && !dust) {
          const blend = Math.min(1, phase - 1);
          y +=
            blend *
            (h *
              (0.5 +
                0.29 * Math.sin(q * 6 + phase + b * 0.5) +
                (k - 0.5) * (0.04 + 0.32 * (1 - q))) -
              y);
        }
        let dx = x - mx,
          dy = y - my,
          force = paused
            ? 0
            : Math.max(0, 1 - (dx * dx + dy * dy) / 26000) ** 3;
        x += dx * force * 1.6 + s.x * r * 12;
        y += dy * force * 1.6 + s.y * r * 12;
        let size = dust ? 0.6 + k ** 12 * 3 : 0.55 + 1.45 * r;
        ctx.fillStyle = blue ? "#5365ff" : k > 0.86 ? "#ffffdf" : "#fff71e";
        ctx.globalAlpha =
          (0.16 + 0.78 * k) *
          Math.min(1, 0.09 + q * q * 2.5) *
          (dust ? 0.8 : 1);
        ctx.fillRect(x, y, size, size);
      }
      trail.forEach(([x, y], j) => {
        ctx.globalAlpha = 1 - j / 18;
        ctx.fillStyle = "#fff71e";
        ctx.fillRect(x + j * Math.sin(t + j), y + j * 0.8, 2, 2);
      });
      trail.pop();
    }
    const anchors = [
      ".hero",
      "#problem",
      "#services",
      ".blue",
      ".journey",
      "#diagnostic",
      ".closing",
    ].map((q) => document.querySelector(q)!);
    function scroll() {
      const y = innerHeight * 0.38;
      const coords = anchors.map((e) => e.getBoundingClientRect().top);
      let n = 0;
      while (n < 6 && coords[n + 1] <= y) n++;
      s.chapter =
        n +
        (n === 6
          ? 0
          : Math.max(
              0,
              Math.min(1, (y - coords[n]) / (coords[n + 1] - coords[n])),
            ));
      toggle(coords[6] > 0);
      c.style.opacity = String(Math.min(1, Math.max(0, coords[6] / h)));
      const backup = document.querySelector<HTMLElement>(".backup");
      if (backup) backup.style.opacity = String(Math.max(0, 1 - scrollY / h));
    }
    resize();
    draw(0);
    scroll();
    if (!paused) {
      enable(!!document.createElement("canvas").getContext("webgl2"));
      window.addEventListener("pointermove", move);
    }
    window.addEventListener("scroll", scroll);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("resize", resize);
      removeEventListener("scroll", scroll);
      removeEventListener("pointermove", move);
    };
  }, [paused]);
  return (
    <div className="scene" aria-hidden>
      <canvas ref={ref} />
      {visible && (
        <div className="object">
          {(!ready || paused) && (
            <div className="backup">
              {Array.from({ length: 24 }, (_, i) => (
                <img
                  key={i}
                  style={{
                    transform:
                      "translate(" + (-23 + i) + "px," + (23 - i) + "px)",
                    filter:
                      i === 23
                        ? "none"
                        : "brightness(" + (0.48 + i * 0.016) + ")",
                  }}
                  src="/mark.svg"
                  alt=""
                />
              ))}
            </div>
          )}
          {gpu && !paused && (
            <Safe>
              <Suspense fallback={null}>
                <World state={state} ready={() => show(true)} />
              </Suspense>
            </Safe>
          )}
        </div>
      )}
    </div>
  );
}
