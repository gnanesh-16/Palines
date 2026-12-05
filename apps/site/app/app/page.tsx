import type { Metadata } from "next";
import { PalinesWorkspace } from "@/components/app/palines-workspace";

export const metadata: Metadata = {
  title: "Workspace",
  description:
    "Set up Palines and chat with your personal agent that asks before it acts.",
  alternates: { canonical: "/app" },
};

const AppPage = () => <PalinesWorkspace />;

export default AppPage;
