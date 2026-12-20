import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-ivory px-6 pt-10 pb-28 text-center">
      <div className="mx-auto max-w-6xl border-t-4 border-ink pt-4">
        <p className="font-masthead text-3xl text-ink">{profile.frontPage.masthead}</p>
        <p className="mt-1 kicker text-ink-soft">Printed with love · {profile.birthday} · One copy only</p>
      </div>
    </footer>
  );
}
