"use client";

import { useEffect, useRef, useState } from "react";
import type { Bean } from "./createBean";
import styles from "./GreenBean.module.scss";

const TURN = 2 * Math.PI; // one full turn, in radians
const TURN_SECONDS = 4.5; // under 5 s, movement needs no pause button (WCAG 2.2.2)
const PER_PIXEL = 0.009; // radians per pixel of drag
const MAX_LOSSES = 3; // after that the image stays

// Starts as an image. The 3D code loads when the visitor gets near, and replaces it.
// Without WebGL the image stays
export function GreenBean({ label, caption }: { label: string; caption: string }) {
  const button = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [losses, setLosses] = useState(0); // times the browser took the 3D away

  useEffect(() => {
    const stage = button.current;
    if (!stage || losses > MAX_LOSSES) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let bean: Bean | undefined;
    let closed = false; // the component left the page
    let visible = false;
    let turned = losses > 0; // the first turn, which happens alone, is done
    let left = 0; // radians still to turn
    let frame = 0;
    let before = 0;
    let drag: { x: number; y: number } | null = null;
    let moved = false;

    const tick = (now: number) => {
      frame = 0;
      if (!bean) return;
      const seconds = Math.min(0.05, (now - before) / 1000);
      before = now;
      if (left > 0 && !drag) {
        const step = Math.min(left, (TURN / TURN_SECONDS) * seconds);
        bean.turn(step, 0);
        left -= step;
      }
      bean.draw(bean.canvas.clientWidth);
      if (left > 0 && !drag && visible) ask();
    };

    // Draws only when something changed: a still bean costs nothing
    const ask = () => {
      if (!bean || frame) return;
      frame = requestAnimationFrame(tick);
    };

    const spin = () => {
      if (reduced.matches) {
        bean?.turn(TURN / 8, 0); // a step, without movement
      } else {
        left = TURN;
        before = performance.now();
      }
      ask();
    };

    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        try {
          const { createBean } = await import("./createBean");
          if (closed) return;
          bean = createBean();
        } catch {
          return; // no WebGL or no network: the image stays
        }
        stage.append(bean.canvas);
        // A phone may drop the 3D of a page in the background. The image comes back, and the 3D starts again
        bean.canvas.addEventListener("webglcontextlost", () => setLosses((n) => n + 1));
        bean.draw(bean.canvas.clientWidth);
        setReady(true);
        firstTurn();
      },
      { rootMargin: "400px" },
    );

    const firstTurn = () => {
      if (!bean || !visible || turned) return;
      turned = true;
      if (!reduced.matches) spin();
    };

    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        before = performance.now();
        firstTurn();
        if (visible) ask();
      },
      { threshold: 0.5 },
    );

    const onDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button) return;
      drag = { x: event.clientX, y: event.clientY };
      moved = false;
      stage.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (!drag || !event.isPrimary) return;
      const x = event.clientX - drag.x;
      const y = event.clientY - drag.y;
      if (!moved && Math.hypot(x, y) < 4) return; // still a click
      moved = true;
      left = 0;
      drag = { x: event.clientX, y: event.clientY };
      bean?.turn(x * PER_PIXEL, y * PER_PIXEL);
      ask();
    };
    const onUp = () => {
      drag = null;
      before = performance.now();
      ask();
    };
    const onClick = () => {
      if (!moved) spin();
      moved = false;
    };

    const size = new ResizeObserver(ask);
    near.observe(stage);
    seen.observe(stage);
    size.observe(stage);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("click", onClick);

    // Like ngOnDestroy in Angular
    return () => {
      closed = true;
      cancelAnimationFrame(frame);
      near.disconnect();
      seen.disconnect();
      size.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("click", onClick);
      bean?.canvas.remove();
      bean?.dispose();
      setReady(false);
    };
  }, [losses]);

  return (
    <figure className={styles.bean}>
      <button ref={button} type="button" className={styles.stage} aria-label={label}>
        <img
          src="/images/green-bean.webp"
          width={800}
          height={800}
          alt=""
          loading="lazy"
          draggable={false}
          hidden={ready}
        />
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
