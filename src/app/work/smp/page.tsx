import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const metadata: Metadata = {
  title: "Sustainable Menstrual Products Awareness Campaign",
};
export const dynamic = "force-static";

export default function SMPPage() {
  const exhibition = readFileSync(join(process.cwd(), "public", "smp-exhibition.html"), "utf8");
  return (
    <iframe
      srcDoc={exhibition}
      title="Sustainable Menstrual Products Awareness Campaign"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100dvh",
        border: 0,
        zIndex: 2147483647,
        display: "block",
      }}
    />
  );
}
