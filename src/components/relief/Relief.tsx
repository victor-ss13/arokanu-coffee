"use client";

import { useEffect, useRef, useState } from "react";
import type { ReliefModel } from "./createRelief";
import styles from "./Relief.module.scss";

const PER_PIXEL = 0.006; // radians per pixel of drag
const BUTTON_TURN = 0.35; // radians
const SCROLL_TURN = 0.5; // radians to each side, while the page scrolls
const MAX_LOSSES = 3; // after that the image stays
// To turn the land to the right, the camera goes to the left: hence the minus sign
const KEYS: Record<string, [sideways: number, upward: number]> = {
  ArrowLeft: [0.17, 0],
  ArrowRight: [-0.17, 0],
  ArrowUp: [0, 0.09],
  ArrowDown: [0, -0.09],
};

type ReliefProps = {
  town: string;
  label: string;
  turnLeft: string;
  turnRight: string;
};

// Starts as an image. The 3D loads when the visitor gets near, and replaces it.
// Without WebGL the image stays
export function Relief({ town, label, turnLeft, turnRight }: ReliefProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const turnRef = useRef<(sideways: number, upward?: number) => void>(null);
  const [ready, setReady] = useState(false);
  const [losses, setLosses] = useState(0); // times the browser took the 3D away

  // Like ngAfterViewInit in Angular
  useEffect(() => {
    const stage = stageRef.current;
    const pin = pinRef.current;
    if (!stage || !pin || losses > MAX_LOSSES) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController(); // removes every listener at once
    const { signal } = controller;
    let relief: ReliefModel | undefined;
    let frame = 0;
    let taken = false; // the visitor turned it, so the scroll no longer does
    let last: { x: number; y: number } | null = null;

    const draw = () => {
      frame = 0;
      const { clientWidth: width, clientHeight: height } = stage;
      if (!relief || !width) return; // hidden, as on paper
      if (!taken && !reduced.matches) {
        // 0 when it enters at the bottom of the screen, 1 when it leaves at the top
        const seen = (innerHeight - stage.getBoundingClientRect().top) / (innerHeight + height);
        relief.face((Math.min(1, Math.max(0, seen)) * 2 - 1) * SCROLL_TURN);
      }
      const { x, y } = relief.draw(width, height);
      pin.style.left = `${x * 100}%`;
      pin.style.top = `${y * 100}%`;
    };

    // Draws only when something changed: a still relief costs nothing
    const ask = () => {
      if (relief && !frame) frame = requestAnimationFrame(draw);
    };

    const turn = (sideways: number, upward = 0) => {
      taken = true;
      relief?.turn(sideways, upward);
      ask();
    };
    turnRef.current = turn;

    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        try {
          const { createRelief } = await import("./createRelief");
          const created = await createRelief();
          if (signal.aborted) return created.dispose(); // the component left the page
          relief = created;
        } catch {
          return; // no WebGL or no network: the image stays
        }
        stage.append(relief.canvas);
        // A phone may drop the 3D of a page in the background. The image comes back, and the 3D starts again
        relief.canvas.addEventListener("webglcontextlost", () => setLosses((n) => n + 1), {
          signal,
        });
        draw();
        setReady(true);
      },
      { rootMargin: "400px" },
    );

    stage.addEventListener(
      "pointerdown",
      (event) => {
        if (!relief || !event.isPrimary || event.button) return;
        last = { x: event.clientX, y: event.clientY };
        stage.setPointerCapture(event.pointerId);
      },
      { signal },
    );
    stage.addEventListener(
      "pointermove",
      (event) => {
        if (!last || !event.isPrimary) return;
        // A finger only turns it sideways: up and down belong to the page
        const upward = event.pointerType === "mouse" ? event.clientY - last.y : 0;
        turn((last.x - event.clientX) * PER_PIXEL, upward * PER_PIXEL);
        last = { x: event.clientX, y: event.clientY };
      },
      { signal },
    );
    for (const end of ["pointerup", "pointercancel"]) {
      stage.addEventListener(end, () => (last = null), { signal });
    }
    stage.addEventListener(
      "keydown",
      (event) => {
        if (!relief || !(event.key in KEYS)) return;
        event.preventDefault();
        turn(...KEYS[event.key]);
      },
      { signal },
    );
    addEventListener("scroll", () => !taken && ask(), { passive: true, signal });

    const size = new ResizeObserver(ask);
    near.observe(stage);
    size.observe(stage);

    // Like ngOnDestroy
    return () => {
      controller.abort();
      near.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      turnRef.current = null;
      relief?.canvas.remove();
      relief?.dispose();
      setReady(false);
    };
  }, [losses]);

  return (
    <div className="screen-only">
      <div
        ref={stageRef}
        className={`${styles.stage} ${ready ? "" : styles.still}`}
        role="group"
        aria-label={label}
        tabIndex={ready ? 0 : undefined}
      >
        <img
          src="/images/relief-kainantu.webp"
          width={1200}
          height={900}
          alt=""
          loading="lazy"
          draggable={false}
          hidden={ready}
        />
        <div ref={pinRef} className={styles.pin} hidden={!ready} aria-hidden="true">
          {town}
        </div>
      </div>
      <div className={styles.buttons} hidden={!ready}>
        <button type="button" aria-label={turnLeft} onClick={() => turnRef.current?.(BUTTON_TURN)}>
          ←
        </button>
        <button
          type="button"
          aria-label={turnRight}
          onClick={() => turnRef.current?.(-BUTTON_TURN)}
        >
          →
        </button>
      </div>
    </div>
  );
}
