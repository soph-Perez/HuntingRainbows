import type { Metadata } from "next";
import CreatureBrowser from "@/components/CreatureBrowser";
import { creatures, regions } from "@/lib/data";

export const metadata: Metadata = { title: "Creatures" };

export default function CreaturesPage() {
  return <CreatureBrowser creatures={creatures} regions={regions} />;
}
