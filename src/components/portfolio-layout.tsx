import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { contactEmail, siteLinks, whatsappMessage } from "@/lib/portfolio-data";

const anchorLinks = [
  { label: "About", id: "about" },
  { label: "Stack", id: "stack" },
  { label: "Experience", id: "experience" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const whatsappHref = `${siteLinks.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <header className="site-header sticky top-0 z-40 w-full border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="site-wordmark shrink-0" aria-label="Arnold Roy home">
          <img className="wordmark-logo" src="/images/ar-logo.png" alt="" width={40} height={40} />
          <span>
            Arnold Roy <span className="text-primary">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {anchorLinks.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className={`nav-link ${activeSection === item.id ? "nav-link-active" : ""}`}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/projects"
            className={`nav-link ${activeSection === "projects" ? "nav-link-active" : ""}`}
          >
            Projects
          </Link>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="nav-link">
            WhatsApp
          </a>
          <Link
            to="/contact"
            className={`nav-link ${activeSection === "contact" ? "nav-link-active" : ""}`}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <span className="availability">
            <span aria-hidden="true" />
            Open to work
          </span>
          <ThemeToggle />
          <Button asChild variant="outline" size="sm">
            <Link to="/contact">
              Let’s build <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <span className="availability hidden sm:inline-flex">
            <span aria-hidden="true" />
            Open to work
          </span>
          <ThemeToggle />
          <Button
            variant="outline"
            size="icon"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-navigation border-t border-border/70 px-5 py-4 sm:px-8"
          aria-label="Mobile navigation"
        >
          {anchorLinks.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={() => setMenuOpen(false)}
              className="mobile-nav-link"
            >
              {item.label}
              <ArrowDownRight aria-hidden="true" />
            </a>
          ))}
          <Link to="/projects" onClick={() => setMenuOpen(false)} className="mobile-nav-link">
            Projects
            <ArrowDownRight aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mobile-nav-link"
          >
            WhatsApp
            <ArrowDownRight aria-hidden="true" />
          </a>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="mobile-nav-link">
            Contact
            <ArrowDownRight aria-hidden="true" />
          </Link>
          <a className="mobile-email" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-border/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <Link to="/" className="site-wordmark" aria-label="Arnold Roy home">
            <img
              className="wordmark-logo"
              src="/images/ar-logo.png"
              alt=""
              width={40}
              height={40}
            />
            <span>
              Arnold Roy <span className="text-primary">AI</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
            AI Automation · Full Stack Development. Building AI systems for a smarter, more
            automated future.
          </p>
          <p className="mt-5 font-mono text-xs uppercase text-primary">
            Automate · Integrate · Accelerate
          </p>
        </div>

        <div>
          <h2 className="footer-heading">Quick links</h2>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <a href="/#about" className="footer-link">
              About
            </a>
            <a href="/#stack" className="footer-link">
              Stack
            </a>
            <a href="/#experience" className="footer-link">
              Experience
            </a>
            <a href="/#approach" className="footer-link">
              Approach
            </a>
            <Link to="/projects" className="footer-link">
              Projects
            </Link>
            <a href="/#references" className="footer-link">
              References
            </a>
            <a href="/#education" className="footer-link">
              Education
            </a>
            <a href="/#awards" className="footer-link">
              Awards
            </a>
            <Link to="/contact" className="footer-link">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <h2 className="footer-heading">Follow & connect</h2>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm">
            <a href={`mailto:${contactEmail}`} className="footer-link">
              Email Arnold <ArrowUpRight aria-hidden="true" />
            </a>
            {siteLinks.linkedin ? (
              <a href={siteLinks.linkedin} className="footer-link">
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
            ) : null}
            {siteLinks.github ? (
              <a href={siteLinks.github} className="footer-link">
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
            ) : null}
            {siteLinks.whatsapp ? (
              <a href={siteLinks.whatsapp} className="footer-link">
                WhatsApp <ArrowUpRight aria-hidden="true" />
              </a>
            ) : null}
            {!siteLinks.linkedin && !siteLinks.github && !siteLinks.whatsapp ? (
              <span className="text-muted-foreground">
                LinkedIn, GitHub and WhatsApp links are not supplied yet.
              </span>
            ) : null}
            <Link to="/contact" className="footer-link">
              Send an enquiry <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-border/60 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>© 2026 Arnold Roy. All rights reserved.</span>
        <span>AI systems · Business automation · Application integration</span>
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  detail,
  className = "",
}: {
  eyebrow: string;
  title: string;
  detail?: string;
  className?: string;
}) {
  return (
    <div className={`section-heading ${className}`}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {detail ? <p className="section-detail">{detail}</p> : null}
    </div>
  );
}
