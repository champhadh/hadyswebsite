import Navbar from "./components/Navbar";
import Background from "./components/site/Background";
import GithubGraph from "./components/site/GithubGraph";
import VoxelMe from "./components/site/VoxelMe";
import Bio from "./components/site/Bio";
import LinksRow from "./components/site/LinksRow";
import ProductCards from "./components/site/ProductCards";

export default function Home() {
  return (
    <main className="relative min-h-screen text-white">
      <Background />
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <Navbar active="home" />

        <div className="page-in grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <h1 className="text-5xl font-semibold leading-none tracking-[-0.03em] sm:text-6xl">
              Hady Wehbe
            </h1>
            <div className="mt-8">
              <Bio />
            </div>
            <LinksRow className="mt-10" />
            <a
              href="mailto:hadywehbi@gmail.com"
              className="mt-6 inline-block text-[17px] text-white/70 underline decoration-white/30 underline-offset-[6px] hover:text-white"
            >
              Open to new roles. Let&apos;s talk.
            </a>
          </div>

          <div className="flex flex-col gap-10">
            <GithubGraph />
            <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-[250px_minmax(0,1fr)]">
              <div className="flex justify-center">
                <VoxelMe width={250} height={350} />
              </div>
              <ProductCards />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
