"use client";

import { INTEGRATIONS } from "../palines-data";
import type { IntegrationId } from "../palines-data";
import { IntegrationIcon } from "../palines-icons";

interface IntegrationsSectionProps {
  readonly connectedApps: ReadonlySet<IntegrationId>;
  readonly onToggleIntegration: (id: IntegrationId, name: string) => void;
}

export const IntegrationsSection = ({
  connectedApps,
  onToggleIntegration,
}: IntegrationsSectionProps) => (
  <section
    className="solo"
    id="integrations"
    aria-labelledby="integrations-heading"
  >
    <h2 id="integrations-heading">Integrations</h2>
    <p className="intro2">The apps Palines already knows how to use.</p>
    <div className="ilist">
      {INTEGRATIONS.map((app) => {
        const isConnected = connectedApps.has(app.id);
        return (
          <div className="row int" key={app.id}>
            <span className="ic">
              <IntegrationIcon id={app.id} />
            </span>
            <div className="txt">
              <div className="t">{app.name}</div>
              <div className="s">{app.category}</div>
            </div>
            <button
              type="button"
              className={isConnected ? "btn sm on" : "btn sm"}
              aria-pressed={isConnected}
              aria-label={`${isConnected ? "Disconnect" : "Connect"} ${app.name}`}
              onClick={() => {
                onToggleIntegration(app.id, app.name);
              }}
            >
              {isConnected ? "Connected" : "Connect"}
            </button>
          </div>
        );
      })}
    </div>
  </section>
);
