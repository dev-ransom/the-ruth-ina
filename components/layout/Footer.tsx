import { profile } from "@/data/profile";
import { Flourish } from "@/components/ui/Flourish";

export function Footer() {
  return (
    <footer className="bg-ivory px-6 pt-10 pb-28 text-center">
      <Flourish className="mx-auto" />
      <p className="mt-4 font-serif text-lg italic text-wine">{profile.siteTitle}</p>
      <p className="mt-1 text-xs tracking-[0.2em] text-ink-soft uppercase">Made with love · {profile.birthday}</p>
    </footer>
  );
}
