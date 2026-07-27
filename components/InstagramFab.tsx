import { site } from "@/lib/content";
import { InstagramIcon } from "./icons";

export function InstagramFab() {
  return (
    <a
      href={site.instagramUrl}
      target="_blank"
      rel="noopener"
      aria-label="Instagram"
      className="fixed right-6 bottom-6 z-[120] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-terracotta text-cream shadow-[0_6px_20px_rgba(28,25,23,0.28)] transition-transform hover:scale-110"
    >
      <InstagramIcon className="h-[30px] w-[30px]" />
    </a>
  );
}
