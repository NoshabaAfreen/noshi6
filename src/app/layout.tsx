import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Weather App",
  description: "Simple Next.js Weather App Example",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <Link href="/">Home</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
