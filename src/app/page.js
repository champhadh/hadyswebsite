import HeroSection from "./components/HeroSection";
import FeaturedProjects from "./components/FeaturedProjects";
import WhosHady from "./components/WhosHady";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-hacker-bg">
      <div className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
        <Navbar active="home" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <HeroSection />
          <FeaturedProjects />
        </div>

        <div className="mt-20 max-w-xl">
          <WhosHady />
        </div>

        <Footer />
      </div>
    </main>
  );
}
