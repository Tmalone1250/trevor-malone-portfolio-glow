import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#080D14] text-[#E2E8F0]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
