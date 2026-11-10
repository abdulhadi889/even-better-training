import Link from "next/link";
import { Logo } from "@/components/marketing/logo";
import { SceneCanvas } from "@/components/motion/scene-canvas";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden bg-[#05080f]">
      <SceneCanvas variant="hero" />
      <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <div data-animate="hero" className="mb-8 flex justify-center">
          <Logo showTagline light />
        </div>
        <div
          data-animate="hero"
          data-delay="0.12"
          className="glass-panel rounded-[1.75rem] p-6 sm:p-8"
        >
          {children}
        </div>
        <p className="mt-6 text-center text-sm text-slate-400">
          <Link href="/" className="font-semibold text-amber-200 hover:text-amber-100 hover:underline">
            ← Back to homepage
          </Link>
        </p>
      </div>
    </div>
  );
}
