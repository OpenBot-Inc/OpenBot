import localFont from "next/font/local";

export const display = localFont({
  src: "../fonts/bagel-fat-one.woff2",
  variable: "--font-bagel",
  weight: "400",
  display: "swap",
});

export const sans = localFont({
  src: "../fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

export const mono = localFont({
  src: "../fonts/martian-mono.woff2",
  variable: "--font-martian",
  weight: "100 800",
  display: "swap",
  preload: false,
});
