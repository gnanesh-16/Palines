"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { HomeView, IntegrationId } from "./palines-data";
import {
  ChangelogSection,
  ContactSection,
  CtaSection,
  FaqSection,
  FeaturesSection,
  HeroSection,
  HomeFooter,
  HomeHeader,
  IntegrationsSection,
  UseCasesSection,
} from "./sections";
import "./home.css";

export const Homepage = () => {
  const [view, setView] = useState<HomeView>("home");
  const [connectedApps, setConnectedApps] = useState<
    ReadonlySet<IntegrationId>
  >(() => new Set());
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [fallbackMenuOpen, setFallbackMenuOpen] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuId = useId();

  useEffect(
    () => () => {
      if (toastTimer.current !== null) {
        clearTimeout(toastTimer.current);
      }
    },
    []
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimer.current !== null) {
      clearTimeout(toastTimer.current);
    }
    toastTimer.current = setTimeout(() => {
      setToastVisible(false);
    }, 1800);
  };

  const closeMobileMenu = () => {
    const menu = mobileMenuRef.current;
    if (menu && typeof menu.hidePopover === "function") {
      try {
        if (menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      } catch {
        // Ignore if popover is not open or unsupported.
      }
    }
    setFallbackMenuOpen(false);
  };

  const navigateView = (nextView: HomeView) => {
    setView(nextView);
    closeMobileMenu();
    window.scrollTo(0, 0);
  };

  const toggleIntegration = (id: IntegrationId, name: string) => {
    setConnectedApps((prev) => {
      const next = new Set(prev);
      const connecting = !next.has(id);
      if (connecting) {
        next.add(id);
      } else {
        next.delete(id);
      }
      showToast(connecting ? `${name} connected` : `${name} disconnected`);
      return next;
    });
  };

  const handleMenuButtonClick = () => {
    if (
      typeof HTMLElement !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      setFallbackMenuOpen((open) => !open);
    }
  };

  return (
    <div id="rw" data-view={view} data-testid="homepage">
      <a className="rw-skip" href="#main">
        Skip to content
      </a>

      <HomeHeader
        view={view}
        onNavigateView={navigateView}
        mobileMenuId={mobileMenuId}
        mobileMenuRef={mobileMenuRef}
        fallbackMenuOpen={fallbackMenuOpen}
        onMenuButtonClick={handleMenuButtonClick}
        onCloseMobileMenu={closeMobileMenu}
      />

      <main id="main" tabIndex={-1}>
        <HeroSection />
        <FeaturesSection />
        <UseCasesSection />

        <div className="duo">
          <ContactSection onNotify={showToast} />
          <IntegrationsSection
            connectedApps={connectedApps}
            onToggleIntegration={toggleIntegration}
          />
        </div>

        <ChangelogSection onNotify={showToast} />
        <FaqSection />
        <CtaSection />
      </main>

      <HomeFooter />

      <output className={toastVisible ? "toast show" : "toast"} id="toast">
        {toastMessage}
      </output>
    </div>
  );
};
