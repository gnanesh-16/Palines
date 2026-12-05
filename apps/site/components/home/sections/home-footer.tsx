import Link from "next/link";
import { Brand } from "@/components/brand";
import { docsNavigationHref, siteLinks } from "@/lib/site-config";

export const HomeFooter = () => (
  <footer className="rw-footer">
    <div className="rw-footer-brand">
      <Brand className="palines-home-link">Palines</Brand>
      <span>The personal agent that asks first.</span>
    </div>
    <nav aria-label="Footer">
      <Link href="/app">Workspace</Link>
      <a href={docsNavigationHref}>Docs</a>
      <Link href="/create">Create</Link>
      <Link href="/threads">Threads</Link>
      <a href={siteLinks.github} rel="noopener noreferrer" target="_blank">
        GitHub
      </a>
    </nav>
  </footer>
);
