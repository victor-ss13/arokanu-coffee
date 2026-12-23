// The <html> shared by every root layout and by the 404: only the language changes.
import type { ReactNode } from "react";
import { fontVariables } from "@/styles/fonts";
import "@/styles/globals.scss";

type RootDocumentProps = {
  lang: string;
  skipLabel: string;
  children: ReactNode;
};

export function RootDocument({ lang, skipLabel, children }: RootDocumentProps) {
  return (
    <html lang={lang} className={fontVariables}>
      <body>
        {/* First focusable element: skips the header. Every page needs <main id="main"> */}
        <a className="skip-link" href="#main" data-theme="dark">
          {skipLabel}
        </a>
        {children}
      </body>
    </html>
  );
}
