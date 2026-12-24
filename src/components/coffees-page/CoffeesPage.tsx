import { PageShell } from "@/components/page-shell/PageShell";
import { PricePanel } from "@/components/price-panel/PricePanel";
import { locales, type Locale } from "@/i18n/locales";
import styles from "./CoffeesPage.module.scss";
import { OrderPicker } from "@/components/order-picker/OrderPicker";

export function CoffeesPage({ locale }: { locale: Locale }) {
  const { title, text } = locales[locale].dict.coffees;

  return (
    <PageShell locale={locale} page="coffees">
      <div className={styles.page}>
        <div className={styles.opening} data-theme="dark">
          <div className="container">
            <OrderPicker locale={locale}>
              <h1>{title}</h1>
              <p>{text}</p>
            </OrderPicker>
          </div>
        </div>
        <PricePanel locale={locale} />
      </div>
    </PageShell>
  );
}
