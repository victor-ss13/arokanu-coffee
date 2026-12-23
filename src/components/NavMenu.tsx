"use client";

import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import styles from "./NavMenu.module.scss";

export type NavLink = { href: string; label: string; current: boolean };

type NavMenuProps = {
  links: NavLink[];
  action: NavLink; // the button after the links
  labels: { nav: string; toggle: string };
};

// The header around it needs position: relative, because the phone panel hangs from it
export function NavMenu({ links, action, labels }: NavMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null); // like @ViewChild
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Listens to the page only while the menu is open
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // A tap outside, or keyboard focus leaving the menu, closes it
    const onOutside = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.addEventListener("keydown", onKeyDown);
      document.addEventListener("pointerdown", onOutside);
      document.addEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <div ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="primary-nav"
        aria-label={labels.toggle}
        onClick={() => setOpen((value) => !value)}
      >
        {/* icon */}
      </button>

      <nav id="primary-nav" className={styles.nav} data-open={open} aria-label={labels.nav}>
        <ul className={styles.list}>
          {links.map((link) => (
            <li key={link.href}>
              <a
                className={styles.link}
                href={link.href}
                aria-current={link.current ? "page" : undefined}
                onClick={close}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className={styles.action}>
            <ButtonLink
              compact
              href={action.href}
              aria-current={action.current ? "page" : undefined}
              onClick={close}
            >
              {action.label}
            </ButtonLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}
