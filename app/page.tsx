import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { Menu } from "@/components/Menu";
import { Gallery } from "@/components/Gallery";
import { Experiences } from "@/components/Experiences";
import { Visit } from "@/components/Visit";
import { Reviews } from "@/components/Reviews";
import { Footer } from "@/components/Footer";
import { InstagramFab } from "@/components/InstagramFab";

export default function Home() {
  return (
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <Highlights />
      <Menu />
      <Gallery />
      <Experiences />
      <Visit />
      <Reviews />
      <Footer />
      <InstagramFab />
    </div>
  );
}
