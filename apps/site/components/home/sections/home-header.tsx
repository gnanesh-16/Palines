"use client";

import type { RefObject } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { docsNavigationHref } from "@/lib/site-config";
import { ModeSwitcher } from "@/vendor/shadcn-create/components/mode-switcher";
import { NAV_ITEMS } from "../palines-data";
import type { HomeView } from "../palines-data";

interface HomeHeaderProps {
  readonly view: HomeView;
  readonly onNavigateView: (nextView: HomeView) => void;
  readonly mobileMenuId: string;
  readonly mobileMenuRef: RefObject<HTMLDivElement | null>;
  readonly fallbackMenuOpen: boolean;
  readonly onMenuButtonClick: () => void;
  readonly onCloseMobileMenu: () => void;
}

export const HomeHeader = ({
  view,
  onNavigateView,
  mobileMenuId,
  mobileMenuRef,
  fallbackMenuOpen,
  onMenuButtonClick,
  onCloseMobileMenu,
}: HomeHeaderProps) => (
  <header>
    <button
      type="button"
      className="logo"
      aria-label="Palines home"
      onClick={() => {
        onNavigateView("home");
      }}
    >
      Palines
    </button>

    <nav className="nav" aria-label="Main">
      {NAV_ITEMS.map((item) => (
        <a
          key={item.view}
          href={item.href}
          className={view === item.view ? "on" : undefined}
          aria-current={view === item.view ? "page" : undefined}
          onClick={(event) => {
            event.preventDefault();
            onNavigateView(item.view);
          }}
        >
          {item.label}
        </a>
      ))}
    </nav>

    <div className="rw-hdr-actions">
      <button
        type="button"
        className="rw-menu-btn"
        popoverTarget={mobileMenuId}
        aria-controls={mobileMenuId}
        onClick={onMenuButtonClick}
      >
        <Menu size={16} aria-hidden="true" />
        <span>Menu</span>
      </button>

      <div
        ref={mobileMenuRef}
        id={mobileMenuId}
        className={
          fallbackMenuOpen ? "rw-mobile-menu :popover-open" : "rw-mobile-menu"
        }
        popover="auto"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.view}
            href={item.href}
            className={view === item.view ? "on" : undefined}
            aria-current={view === item.view ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              onNavigateView(item.view);
            }}
          >
            {item.label}
          </a>
        ))}
        <div className="rw-mobile-sep" />
        <Link href="/app" onClick={onCloseMobileMenu}>
          Message Palines
        </Link>
        <Link href="/create" onClick={onCloseMobileMenu}>
          Create
        </Link>
        <a href={docsNavigationHref} onClick={onCloseMobileMenu}>
          Docs
        </a>
        <div className="rw-mobile-sep" />
        <ModeSwitcher showLabel />
      </div>

      <ModeSwitcher />

      <Link className="hb" href="/app">
        Message Palines
      </Link>
    </div>
  </header>
);
