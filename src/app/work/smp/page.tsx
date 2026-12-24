import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sustainable Menstrual Products Awareness Campaign",
};

export default function SMPPage() {
  return (
    <iframe
      src="/smp-exhibition.html"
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
