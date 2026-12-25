"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { defectWeights, gradeLimits, trayDefects, traysPerKilo, traySize } from "@/data/tray";
import type { Dictionary } from "@/i18n/en";
import { languages, type Locale } from "@/i18n/languages";
import styles from "./DefectTray.module.scss";

type DefectTrayProps = {
  locale: Locale;
  texts: Dictionary["quality"]["grades"];
  children: ReactNode;
};

// The visitor takes the defects out of the tray, and the table marks the grade.
// `children` is the heading of the section
export function DefectTray({ locale, texts, children }: DefectTrayProps) {
  const { list, tray } = texts;
  const [removed, setRemoved] = useState<number[]>([]); // positions in trayDefects
  const [message, setMessage] = useState(tray.start);
  const resetButton = useRef<HTMLButtonElement>(null);

  const countWithout = (out: number[]) =>
    trayDefects.reduce(
      (sum, { kind }, i) => (out.includes(i) ? sum : sum + defectWeights[kind]),
      0,
    ) * traysPerKilo;
  const count = countWithout(removed);
  const grade = gradeLimits.find(({ limit }) => count <= limit)?.grade;

  const takeOut = (index: number, event: MouseEvent<HTMLButtonElement>) => {
    const { kind } = trayDefects[index];
    const next = [...removed, index];
    const left = countWithout(next);
    let text = tray.defects[kind] + languages[locale].colon;
    text += defectWeights[kind] === 2 ? tray.twice : tray.once;
    if (left === 0) text = tray.clean;
    else if (left <= gradeLimits[0].limit) text = tray.almost;
    setRemoved(next);
    setMessage(text);

    // This button is about to be disabled, so the keyboard goes on from another one
    const buttons = [...event.currentTarget.parentElement!.querySelectorAll("button")];
    const free = buttons.filter((button, i) => i !== index && !button.disabled);
    const after = free.find((button) => buttons.indexOf(button) > index) ?? free[0];
    (after ?? resetButton.current)?.focus({ preventScroll: true });
  };

  const reset = () => {
    setRemoved([]);
    setMessage(tray.start);
  };

  return (
    <div className={styles.layout}>
      <div className={styles.heading}>{children}</div>

      <div className={`${styles.sorting} screen-only`}>
        <div className={styles.tray}>
          <img
            src="/images/tray.webp"
            width={traySize.width}
            height={traySize.height}
            alt={tray.alt}
            loading="lazy"
            onClick={() => setMessage(tray.good)}
          />
          {trayDefects.map(({ kind, x, y, width, height }, i) => (
            <button
              key={i}
              type="button"
              className={styles.defect}
              disabled={removed.includes(i)}
              aria-label={`${tray.remove} ${tray.defects[kind]}`}
              onClick={(event) => takeOut(i, event)}
              style={
                {
                  "--x": x / traySize.width,
                  "--y": y / traySize.height,
                  "--w": width / traySize.width,
                  "--h": height / traySize.height,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className={styles.result}>
          <p role="status">
            <strong>{grade}</strong>
            <span>
              <b>
                {count} {tray.perKilo}
              </b>
              <span>{message}</span>
            </span>
          </p>
          <button ref={resetButton} type="button" onClick={reset} data-idle={removed.length === 0}>
            {tray.reset}
          </button>
        </div>
        <p className={styles.note}>{tray.note}</p>
      </div>

      <dl className={styles.grades}>
        {list.map(({ grade: name, limit, cup }) => (
          <div key={name} data-current={name === grade}>
            <dt>{name}</dt>
            <dd className={styles.limit}>{limit}</dd>
            <dd>{cup}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
