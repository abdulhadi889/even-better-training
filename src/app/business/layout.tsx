import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Organisation Portal",
    template: "%s · Organisation Portal",
  },
};

export default function BusinessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
