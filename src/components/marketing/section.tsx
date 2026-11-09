import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  id,
  tone = "plain",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  tone?: "plain" | "mist" | "contrast";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-16 sm:py-24",
        tone === "mist" && "bg-[linear-gradient(180deg,rgba(15,23,42,0.55)_0%,rgba(5,8,15,0.2)_100%)]",
        tone === "contrast" && "border-y border-white/10 bg-[#0b1220]/80",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      data-animate="fade-up"
      className={cn("mb-12 max-w-2xl", align === "center" && "mx-auto text-center")}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
