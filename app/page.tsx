import { Providers } from "@/components/layout/Providers";
import { SiteNav } from "@/components/layout/SiteNav";
import { MusicPlayer } from "@/components/layout/MusicPlayer";
import { Footer } from "@/components/layout/Footer";
import { Invitation } from "@/components/sections/Invitation";
import { ArtOfBeing } from "@/components/sections/ArtOfBeing";
import { Gallery } from "@/components/sections/Gallery";
import { Contradictions } from "@/components/sections/Contradictions";
import { ThroughOthers } from "@/components/sections/ThroughOthers";
import { Possibilities } from "@/components/sections/Possibilities";
import { LetterSection } from "@/components/sections/LetterSection";
import { Finale } from "@/components/sections/Finale";

export default function Home() {
  return (
    <Providers>
      <SiteNav />
      <main>
        <Invitation />
        <ArtOfBeing />
        <Gallery />
        <Contradictions />
        <ThroughOthers />
        <Possibilities />
        <LetterSection />
        <Finale />
      </main>
      <Footer />
      <MusicPlayer />
    </Providers>
  );
}
