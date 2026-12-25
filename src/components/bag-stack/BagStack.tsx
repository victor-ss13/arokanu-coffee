"use client";

import { useEffect, useRef, useState } from "react";
import { orderSizes, sizeIndexFor } from "@/data/lots";
import type { Locale } from "@/i18n/locales";
import { formatBags, formatNumber, formatWeight } from "@/lib/format";
import type { Stack } from "./createStack";
import styles from "./BagStack.module.scss";

const PER_PIXEL = 0.008; // radians per pixel of drag
const PER_SCROLL = 0.0015; // radians per pixel of scroll
const MAX_LOSSES = 3; // after that the image stays
const KEYS: Record<string, number> = { ArrowLeft: -0.2, ArrowRight: 0.2 }; // radians

type BagStackProps = { locale: Locale; bags: number; label: string; caption: string };

// Starts as an image. The 3D code loads after the page and replaces it.
// Without WebGL the image stays, one for each order size
export function BagStack({ locale, bags, label, caption }: BagStackProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const showRef = useRef<(bags: number) => void>(null); // exists once the 3D is ready
  const [height, setHeight] = useState<number>(); // meters. Without it, there is no 3D
  const [losses, setLosses] = useState(0); // times the browser took the 3D away

  // Like ngAfterViewInit in Angular: runs with the elements on the page, and again if the 3D is lost
  useEffect(() => {
    const stage = stageRef.current;
    const mark = markRef.current;
    if (!stage || !mark || losses > MAX_LOSSES) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController(); // removes every listener at once
    const { signal } = controller;
    let stack: Stack | undefined;
    let frame = 0;
    let before = 0;
    let dragX: number | null = null;
    let taken = false; // the visitor turned it, so the scroll no longer does
    let scrolled = scrollY;

    const draw = () => {
      const { clientWidth: width, clientHeight } = stage;
      if (!stack || !width) return; // hidden, as on paper
      // Meters kept free on the left, for the mark and its number
      const room = width < 300 ? 1.1 : width < 500 ? 0.85 : 0.55;
      const { x, top, bottom } = stack.draw(width, clientHeight, room);
      const numberWidth = mark.firstElementChild?.clientWidth ?? 0;
      mark.style.translate = `${Math.max(x, numberWidth + 13)}px ${top}px`;
      mark.style.height = `${bottom - top}px`;
    };

    const tick = (now: number) => {
      frame = 0;
      const moving = stack?.step(Math.min(0.05, (now - before) / 1000));
      before = now;
      draw();
      if (moving) frame = requestAnimationFrame(tick);
    };

    // Draws only when something changed: a still stack costs nothing
    const ask = () => {
      if (!stack || frame) return;
      before = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const turn = (radians: number) => {
      stack?.turn(radians);
      ask();
    };

    const load = async () => {
      const css = getComputedStyle(stage);
      const serif = css.getPropertyValue("--font-newsreader");
      const sans = css.getPropertyValue("--font-hanken");
      const code = import("./createStack");
      // The bags are printed with the fonts of the site. allSettled: a missing font does not stop the 3D
      await Promise.allSettled([
        document.fonts.load(`500 40px ${serif}`),
        document.fonts.load(`600 40px ${sans}`),
      ]);
      const { createStack } = await code;
      if (signal.aborted) return; // the component left the page
      const created = createStack([serif, sans]);
      stack = created;
      stage.append(created.canvas);
      // A phone may drop the 3D of a page in the background. The image comes back, and the 3D starts again
      created.canvas.addEventListener("webglcontextlost", () => setLosses((n) => n + 1), {
        signal,
      });

      let first = true;
      showRef.current = (count) => {
        created.set(count, first || reduced.matches); // the first stack is already in place
        first = false;
        setHeight(created.height(count));
        ask();
      };
    };

    stage.addEventListener(
      "pointerdown",
      (event) => {
        if (!event.isPrimary || event.button) return;
        dragX = event.clientX;
        stage.setPointerCapture(event.pointerId);
      },
      { signal },
    );
    stage.addEventListener(
      "pointermove",
      (event) => {
        if (dragX === null || !event.isPrimary) return;
        taken = true;
        turn((event.clientX - dragX) * PER_PIXEL);
        dragX = event.clientX;
      },
      { signal },
    );
    for (const end of ["pointerup", "pointercancel"]) {
      stage.addEventListener(end, () => (dragX = null), { signal });
    }
    stage.addEventListener(
      "keydown",
      (event) => {
        if (!(event.key in KEYS)) return;
        event.preventDefault();
        taken = true;
        turn(KEYS[event.key]);
      },
      { signal },
    );

    addEventListener(
      "scroll",
      () => {
        if (!taken && !reduced.matches) turn((scrollY - scrolled) * PER_SCROLL);
        scrolled = scrollY;
      },
      { passive: true, signal },
    );

    const size = new ResizeObserver(ask);
    size.observe(stage);
    load()
      .then(() => showRef.current?.(Number(stage.dataset.bags)))
      .catch(() => {}); // no WebGL or no network: the image stays

    // Like ngOnDestroy
    return () => {
      controller.abort();
      size.disconnect();
      cancelAnimationFrame(frame);
      showRef.current = null;
      stack?.canvas.remove();
      stack?.dispose();
      setHeight(undefined);
    };
  }, [losses]);

  // Runs again whenever `bags` changes, like ngOnChanges
  useEffect(() => showRef.current?.(bags), [bags]);

  const ready = height !== undefined;
  return (
    <figure className={`${styles.stack} screen-only`}>
      <div
        ref={stageRef}
        className={`${styles.stage} ${ready ? "" : styles.still}`}
        data-bags={bags}
        role="group"
        aria-label={ready ? label : undefined}
        tabIndex={ready ? 0 : undefined}
      >
        <img
          src={`/images/bags-${orderSizes[sizeIndexFor(bags)].from}.webp`}
          width={1232}
          height={892}
          alt=""
          draggable={false}
          hidden={ready}
        />
        <div ref={markRef} className={styles.mark} hidden={!ready} aria-hidden="true">
          <span>{formatNumber(locale, height ?? 0, 1)} m</span>
        </div>
      </div>
      <figcaption>
        <span className={styles.count} role="status">
          {formatBags(locale, bags)}, {formatWeight(locale, bags)}
        </span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
