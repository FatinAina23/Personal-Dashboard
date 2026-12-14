import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Get That Done — your space, your goals, your progress.",
  description: "A friendly personal productivity workspace for your goals, tasks and progress.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
