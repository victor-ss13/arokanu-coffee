"use client";

import { useState, type ReactNode } from "react";
import { BagStack } from "@/components/bag-stack/BagStack";
import { orderSizes, sizeIndexFor } from "@/data/lots";
import type { Dictionary } from "@/i18n/en";
import type { Locale } from "@/i18n/languages";
import { formatBags, formatOrderSize } from "@/lib/format";
import styles from "./OrderPicker.module.scss";

const START = 10; // bags, the same as in the image shown before the 3D
const MAX = orderSizes[orderSizes.length - 1].from; // where the last size starts

type OrderPickerProps = {
  locale: Locale;
  texts: Pick<Dictionary, "lots" | "coffees" | "illustrativeModel">;
  children: ReactNode;
};

// `children` is the heading of the page. PricePanel reads data-size to mark the prices
export function OrderPicker({ locale, texts, children }: OrderPickerProps) {
  const [bags, setBags] = useState(START);
  const chosen = sizeIndexFor(bags);

  return (
    <div className={styles.picker} data-size={chosen}>
      <div>{children}</div>

      <div className={styles.stack}>
        <BagStack
          locale={locale}
          bags={bags}
          words={texts.lots}
          label={texts.coffees.stack}
          caption={texts.illustrativeModel}
        />
      </div>

      <fieldset className={`${styles.sizes} screen-only`}>
        <legend>{texts.lots.orderSize}</legend>
        <div className={styles.buttons}>
          {orderSizes.map((size, index) => (
            <button
              key={size.from}
              type="button"
              aria-pressed={index === chosen}
              onClick={() => setBags(size.from)}
            >
              {formatOrderSize(texts.lots, size)}
            </button>
          ))}
        </div>
        <input
          type="range"
          min={1}
          max={MAX}
          value={bags}
          onChange={(event) => setBags(event.target.valueAsNumber)}
          aria-label={texts.coffees.bagCount}
          aria-valuetext={formatBags(locale, texts.lots, bags)}
        />
      </fieldset>
    </div>
  );
}
