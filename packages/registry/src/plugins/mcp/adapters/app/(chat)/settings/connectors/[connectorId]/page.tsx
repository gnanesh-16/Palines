// Palines source: mcp. Ownership: palines/plugins/mcp/plugin.json.
import { ConnectorDetailsPage } from "@/palines/plugins/mcp/routes/connector-page";

const Page = (props: { readonly params: Promise<{ connectorId: string }> }) => (
  <ConnectorDetailsPage {...props} />
);

export default Page;
