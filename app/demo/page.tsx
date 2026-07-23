import type { Metadata } from "next";
import DemoClient from "./DemoClient";

export const metadata: Metadata = {
  title: "Demo Mission & Care Intelligence",
  description:
    "Demo interattiva Streetbeat per la Lega del Filo d’Oro, costruita su dati pubblici e scenari dimostrativi.",
};

export default function DemoPage() {
  return <DemoClient />;
}
