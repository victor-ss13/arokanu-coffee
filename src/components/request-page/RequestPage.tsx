import { Suspense } from "react";
import { PageShell } from "@/components/page-shell/PageShell";
import { RequestForm, RequestFormFromUrl } from "@/components/request-form/RequestForm";
import { locales, type Locale } from "@/i18n/locales";
import styles from "./RequestPage.module.scss";

export function RequestPage({ locale }: { locale: Locale }) {
  const { title, text } = locales[locale].dict.request;

  return (
    <PageShell locale={locale} page="request">
      <div className={styles.page}>
        <div className={styles.opening} data-theme="dark">
          <div className="container">
            <h1>{title}</h1>
            <p>{text}</p>
          </div>
        </div>
        <div className={styles.paper}>
          <div className="container">
            <div className={styles.panel}>
              {/* The build does not know what comes after "?" in the address, so the HTML has the
                  empty form and the browser replaces it with the one that has the lot chosen */}
              <Suspense fallback={<RequestForm locale={locale} />}>
                <RequestFormFromUrl locale={locale} />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
