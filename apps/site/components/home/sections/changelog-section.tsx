"use client";

import { CHANGELOG_ROWS, LATEST_RELEASE } from "../palines-data";

interface ChangelogSectionProps {
  readonly onNotify: (message: string) => void;
}

export const ChangelogSection = ({ onNotify }: ChangelogSectionProps) => (
  <section className="chg" id="changelog" aria-labelledby="changelog-heading">
    <div>
      <p className="eyebrow">Changelog</p>
      <h2 id="changelog-heading">Recently shipped.</h2>
      <a
        className="chcard"
        href="#changelog"
        onClick={(event) => {
          event.preventDefault();
          onNotify("Full release notes coming soon");
        }}
      >
        <span className="chlatest">{LATEST_RELEASE.dateLabel}</span>
        <span className="chver">{LATEST_RELEASE.version}</span>
        <span className="chtitle">{LATEST_RELEASE.title}</span>
      </a>
    </div>
    <div className="chrows">
      {CHANGELOG_ROWS.map((row) => (
        <a
          key={row.version}
          className="chrow"
          href="#changelog"
          onClick={(event) => {
            event.preventDefault();
            onNotify("Full release notes coming soon");
          }}
        >
          <span className="d">{row.date}</span>
          <span className="t">
            {row.title}
            {row.more !== undefined && <span className="more">{row.more}</span>}
          </span>
          <span className="v">{row.version}</span>
          <span className="chev" aria-hidden="true">
            &rsaquo;
          </span>
        </a>
      ))}
      <a
        className="chall"
        href="#changelog"
        onClick={(event) => {
          event.preventDefault();
          onNotify("Full release notes coming soon");
        }}
      >
        All releases &rarr;
      </a>
    </div>
  </section>
);
