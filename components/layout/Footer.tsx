import { profile } from "@/data/profile";
import { Heart } from "@/components/ui/Scrap";

export function Footer() {
  return (
    <footer className="px-6 pt-10 pb-28 text-center">
      <Heart className="mx-auto h-8 w-8" />
      <p className="mt-2 font-hand text-3xl font-bold text-ink">{profile.siteTitle}</p>
      <p className="typed mt-1 text-ink-soft">made by hand, with love · {profile.birthday.toLowerCase()}</p>
    </footer>
  );
}
