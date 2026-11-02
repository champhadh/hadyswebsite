import { Html, Head, Main, NextScript } from "next/document";

// Paint the page black before any CSS loads, so moving between pages never
// flashes white.
export default function Document() {
  return (
    <Html lang="en" className="dark" style={{ backgroundColor: "#000", colorScheme: "dark" }}>
      <Head>
        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" content="#000000" />
      </Head>
      <body style={{ margin: 0 }}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
