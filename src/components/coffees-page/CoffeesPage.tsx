import { PageShell } from "@/components/page-shell/PageShell";
import { PricePanel } from "@/components/price-panel/PricePanel";
import { locales, type Locale } from "@/i18n/locales";
import styles from "./CoffeesPage.module.scss";
import { OrderPicker } from "@/components/order-picker/OrderPicker";

export function CoffeesPage({ locale }: { locale: Locale }) {
  const { coffees, lots, illustrativeModel } = locales[locale].dict;

  return (
    <PageShell locale={locale} page="coffees">
      <div className={styles.page}>
        <div className={styles.opening} data-theme="dark">
          <div className="container">
            <OrderPicker locale={locale} texts={{ coffees, lots, illustrativeModel }}>
              <h1>{coffees.title}</h1>
              <p>{coffees.text}</p>
            </OrderPicker>
          </div>
        </div>
        <PricePanel locale={locale} />
      </div>
    </PageShell>
  );
}
