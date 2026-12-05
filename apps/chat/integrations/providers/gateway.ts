import { Gateway } from "@/palines/providers/gateway";

export const createGateway = (
  ...options: ConstructorParameters<typeof Gateway>
) => new Gateway(...options);
