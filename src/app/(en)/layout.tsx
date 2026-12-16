import { buildMetadata, RootShell } from "../shared";
export { viewport } from "../shared";

export const metadata = buildMetadata("en");

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
