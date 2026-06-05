import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-hacker-bg">
      <div className="max-w-xl mx-auto px-6 py-16 sm:py-24">
        <Navbar active="home" />
        <HeroSection />
        <Footer />
      </div>
    </main>
  );
}
