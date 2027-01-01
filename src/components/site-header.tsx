"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

const links = [
  ["About", "about"],
  ["Services", "services"],
  ["Portfolio", "portfolio"],
  ["Process", "process"],
  ["FAQ", "faq"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="lettermark" href="#home" onClick={close} aria-label="LINKUP Digital Solutions, home">
          LDS
        </a>
        <div className="nav-links" aria-label="Page sections">
          {links.map(([label, id]) => (
            <a href={`#${id}`} key={id}>{label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`} title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
            {theme === "light" ? <Moon size={17} strokeWidth={1.8} /> : <Sun size={17} strokeWidth={1.8} />}
          </button>
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
          <button className="mobile-menu-toggle" type="button" aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined} aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav-panel"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {links.map(([label, id], index) => (
              <a href={`#${id}`} key={id} onClick={close} style={{ transitionDelay: `${index * 25}ms` }}>{label}<ArrowUpRight size={15} /></a>
            ))}
            <a className="mobile-contact-link" href="#contact" onClick={close}>Start a conversation<ArrowUpRight size={15} /></a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
