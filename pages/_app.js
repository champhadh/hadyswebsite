import { Inter } from "next/font/google";
import { useRouter } from "next/router";
import "../src/app/globals.css";
import Background from "../src/app/components/site/Background";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function App({ Component, pageProps }) {
  const { pathname } = useRouter();
  return (
    <div className={`${inter.variable} font-sans`}>
      <Background />
      {/* Fade in on in-app page changes (experience <-> projects). */}
      <div key={pathname} className="page-in">
        <Component {...pageProps} />
      </div>
    </div>
  );
}
