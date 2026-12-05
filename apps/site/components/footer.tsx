import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Brand } from "./brand";
import { docsNavigationHref, siteLinks } from "@/lib/site-config";

export const Footer = () => (
  <footer className="carbon-wrap carbon-footer">
    <Brand className="carbon-brand">Palines</Brand>
    <span>The personal agent with its own computer that asks first.</span>
    <nav aria-label="Footer">
      <a href={docsNavigationHref}>Documentation</a>
      <Link href="/threads">Thread library</Link>
      <a href={siteLinks.github}>
        GitHub <ArrowUpRight size={12} aria-hidden="true" />
      </a>
    </nav>
  </footer>
);
