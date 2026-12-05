import type { InstallationCatalogItem } from "./installation-catalog";
import type { EveCatalogItem } from "./eve-catalog";
import registryPackage from "./package.json";

export const palinesEveRegistry = `https://unpkg.com/@palines/registry@${registryPackage.version}/dist/r/eve/{name}.json`;

export const portablePalinesCapabilities = (
  catalog: readonly InstallationCatalogItem[]
): EveCatalogItem[] =>
  catalog.flatMap((item) =>
    item.address === undefined &&
    item.definition?.kind === "tool" &&
    item.definition.native
      ? [
          {
            id: `@palines/${item.name}`,
            title: item.title,
            description: item.description,
            category: item.definition.agentCategory ?? "tool",
            source: "Palines",
            requiresPalines: false,
            setup: false,
            environment: item.definition.envRequirements.flatMap(
              (requirement) => requirement.options.flat()
            ),
            docs: "https://www.palines.dev/docs/registry",
          },
        ]
      : []
  );
