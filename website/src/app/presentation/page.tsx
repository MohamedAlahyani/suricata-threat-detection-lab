import type { Metadata } from "next";
import { Slideshow } from "@/components/presentation/slideshow";

export const metadata: Metadata = { title: "Presentation" };

export default function Presentation() {
  return <Slideshow />;
}
