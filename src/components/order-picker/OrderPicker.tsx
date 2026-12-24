"use client";

import { useState, type ReactNode } from "react";
import { BagStack } from "@/components/bag-stack/BagStack";
import { orderSizes, sizeIndexFor } from "@/data/lots";
import { locales, type Locale } from "@/i18n/locales";
import { formatBags, formatOrderSize } from "@/lib/format";
import styles from "./OrderPicker.module.scss";

const START = 10; // bags, the same as in the image shown before the 3D
const MAX = orderSizes[orderSizes.length - 1].from; // where the last size starts

// `children` is the heading of the page. PricePanel reads data-size to mark the prices
export function OrderPicker({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [bags, setBags] = useState(START);
  const { dict } = locales[locale];
  const chosen = sizeIndexFor(bags);

  return (
    <div className={styles.picker} data-size={chosen}>
      <div>{children}</div>

      <div className={styles.stack}>
        <BagStack
          locale={locale}
          bags={bags}
          label={dict.coffees.stack}
          caption={dict.illustrativeModel}
        />
      </div>

      <fieldset className={`${styles.sizes} screen-only`}>
        <legend>{dict.lots.orderSize}</legend>
        <div className={styles.buttons}>
          {orderSizes.map((size, index) => (
            <button
              key={size.from}
              type="button"
              aria-pressed={index === chosen}
              onClick={() => setBags(size.from)}
            >
              {formatOrderSize(locale, size)}
            </button>
          ))}
        </div>
        <input
          type="range"
          min={1}
          max={MAX}
          value={bags}
          onChange={(event) => setBags(event.target.valueAsNumber)}
          aria-label={dict.coffees.bagCount}
          aria-valuetext={formatBags(locale, bags)}
        />
      </fieldset>
    </div>
  );
}
