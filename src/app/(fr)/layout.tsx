import { buildMetadata, RootShell } from "../shared";
export { viewport } from "../shared";

export const metadata = buildMetadata("fr");

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="fr">{children}</RootShell>;
}
