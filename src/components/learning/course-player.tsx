"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, Maximize2, Minimize2 } from "lucide-react";
import { CompleteCourse } from "@/components/learning/complete-course";
import { ModuleStage } from "@/components/learning/module-stage";
import { saveCourseProgress } from "@/lib/learning-records";
import { currentLearnerCanStudy } from "@/lib/payments";
import { parseCourseOutline, parseExePackage, type CourseOutline } from "@/lib/course-outline";
import type { ScormRecord } from "@/lib/scorm-library";
import { cachedScormAssetUrl, courseAssetRoot } from "@/lib/scorm-assets";
import { launchHtmlFromStoredZip, outlineFromStoredZip, storagePathForCourse } from "@/lib/course-zip";
import { useScormSrc } from "@/spa/hooks/use-scorm-src";

async function launchUrl(id: string, href: string) {
  return cachedScormAssetUrl(id, href.replace(/^\/+/, ""));
}

export function CoursePlayer({
  record,
  learnerName,
}: {
  record: ScormRecord | null;
  learnerName: string;
}) {
  const [outline, setOutline] = useState<CourseOutline | null>(null);
  const [index, setIndex] = useState(0);
  const [unlocked, setUnlocked] = useState(0);
  const [ready, setReady] = useState(false);
  const [courseDone, setCourseDone] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [missing, setMissing] = useState(false);
  const [root, setRoot] = useState("");
  const [zipLaunchSrc, setZipLaunchSrc] = useState("");
  // On phones the module list is folded away so the lesson gets the screen.
  const [modulesOpen, setModulesOpen] = useState(false);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const launchPath =
    !zipLaunchSrc && fallback && record?.launchHref
      ? `${root}${record.launchHref.replace(/^\/+/, "")}`
      : null;
  const launchSrc = useScormSrc(record?.id ?? "", launchPath);

  useEffect(() => {
    void currentLearnerCanStudy().then(setAllowed);
  }, []);

  useEffect(() => {
    document.documentElement.classList.add("course-open");
    return () => document.documentElement.classList.remove("course-open");
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement !== null);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    if (!record) return;
    const placeKey = `ebt-place:${record.id}`;
    const saved = localStorage.getItem(placeKey);
    if (saved) {
      try {
        const place = JSON.parse(saved) as { index?: number; unlocked?: number; done?: boolean };
        setIndex(place.index ?? 0);
        setUnlocked(place.unlocked ?? 0);
        setCourseDone(Boolean(place.done));
      } catch {
        setIndex(0);
        setUnlocked(0);
      }
    }
    setFallback(false);
    setMissing(false);
    setRoot("");
    setZipLaunchSrc("");
    setOutline(null);
    let cancelled = false;
    const created: string[] = [];
    void (async () => {
      const base = await courseAssetRoot(record.id);
      if (cancelled) return;
      setRoot(base);
      const info = await fetch(await launchUrl(record.id, `${base}xml/information.xml`));
      if (cancelled) return;
      if (info.ok) {
        const parsed = parseCourseOutline(await info.text());
        if (cancelled) return;
        if (parsed.slides.length) {
          setOutline(parsed);
          return;
        }
      }
      const exe = await fetch(await launchUrl(record.id, `${base}content.xml`));
      if (cancelled) return;
      if (exe.ok) {
        const parsed = parseExePackage(await exe.text());
        if (cancelled) return;
        if (parsed?.slides.length) {
          setOutline(parsed);
          return;
        }
      }
      const storagePath = record.storagePath || (await storagePathForCourse(record.id));
      if (cancelled) return;
      if (storagePath) {
        const packed = await outlineFromStoredZip(storagePath, created);
        if (cancelled) return;
        if (packed) {
          setOutline(packed);
          return;
        }
        const launchBlob = await launchHtmlFromStoredZip(
          storagePath,
          record.launchHref || "training.htm",
          created,
        );
        if (cancelled) return;
        if (launchBlob) {
          setZipLaunchSrc(launchBlob);
          setFallback(true);
          return;
        }
      }
      if (record.launchHref) {
        const launch = await fetch(await launchUrl(record.id, `${base}${record.launchHref.replace(/^\/+/, "")}`));
        if (cancelled) return;
        if (launch.ok) {
          setFallback(true);
          return;
        }
      }
      setMissing(true);
    })().catch(() => {
      if (!cancelled) setMissing(true);
    });
    return () => {
      cancelled = true;
      for (const url of created) URL.revokeObjectURL(url);
    };
  }, [record]);

  const markReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    setReady(index < unlocked);
  }, [index, unlocked]);

  if (allowed == null) {
    return (
      <main className="course-player grid place-items-center bg-[#f7f4ee] px-6 text-center text-[#1c1915]">
        <p className="font-heading text-2xl">Opening course…</p>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className="course-player grid place-items-center bg-[#f7f4ee] px-6 text-center text-[#1c1915]">
        <div>
          <p className="font-heading text-3xl">Start courses</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#5c5346]">
            Send the transfer and wait for it to be accepted. Then this course will open.
          </p>
          <Link href="/pay?package=single" className="btn-gold mt-5 inline-flex rounded-full px-5 py-2.5 text-sm font-bold">
            Buy a package
          </Link>
        </div>
      </main>
    );
  }

  if (!record) {
    return (
      <main className="course-player grid place-items-center" style={{ gridTemplateColumns: "1fr" }}>
        <div className="text-center">
          <p className="font-heading text-2xl text-[#1c1915]">Course not found</p>
          <Link href="/student/courses" className="mt-4 inline-block font-bold text-[#8a5a12] underline">
            Back to my courses
          </Link>
        </div>
      </main>
    );
  }

  const modules = outline?.modules ?? record.lessons?.filter(Boolean) ?? [];
  const slide = outline?.slides[index];
  const moduleIndex = slide?.moduleIndex ?? 0;

  function remember(nextIndex: number, nextUnlocked: number, done: boolean) {
    localStorage.setItem(
      `ebt-place:${record!.id}`,
      JSON.stringify({ index: nextIndex, unlocked: nextUnlocked, done }),
    );
    if (!outline) return;
    const progress = done ? 100 : Math.round((nextUnlocked / outline.slides.length) * 100);
    void saveCourseProgress({
      courseKey: `scorm:${record!.id}`,
      courseTitle: record!.title,
      progress,
    }).catch(() => undefined);
  }

  function finishSlide() {
    if (!outline) return;
    const nextUnlocked = Math.max(unlocked, index + 1);
    const done = nextUnlocked >= outline.slides.length;
    setUnlocked(nextUnlocked);
    setCourseDone(done);
    if (index + 1 < outline.slides.length) setIndex(index + 1);
    remember(Math.min(index + 1, outline.slides.length - 1), nextUnlocked, done);
  }

  function openModule(target: number) {
    if (!outline) return;
    const slideIndex = outline.slides.findIndex((item) => item.moduleIndex === target);
    if (slideIndex < 0 || slideIndex > unlocked) return;
    setIndex(slideIndex);
    remember(slideIndex, unlocked, courseDone);
  }

  async function toggleFullscreen() {
    const node = document.querySelector(".course-player");
    if (!(node instanceof HTMLElement)) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await node.requestFullscreen();
  }

  return (
    <main className="course-player" data-modules={modulesOpen ? "open" : "closed"}>
      <aside className="flex min-h-0 flex-col border-r border-[#e4d7c4] bg-[#fffdf8]">
        <div className="border-b border-[#e4d7c4] px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <Link href="/student/courses" className="text-sm font-bold text-[#8a5a12]">
              ← My courses
            </Link>
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#14332f] px-3 py-1.5 text-xs font-bold text-[#fffdf8]"
            >
              {fullscreen ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
              {fullscreen ? "Exit" : "Full screen"}
            </button>
          </div>
          <p className="mt-3 text-[11px] font-bold tracking-[0.16em] text-[#8a5a12] uppercase max-[800px]:hidden">Start courses</p>
          <h1 className="mt-1 font-heading text-xl leading-tight text-[#1c1915] max-[800px]:mt-2 max-[800px]:text-base">{record.title}</h1>
          <p className="mt-2 text-xs text-[#5c5346] max-[800px]:hidden">
            {modules.length ? `${modules.length} modules. Only the current one is loaded.` : "Opening the course"}
          </p>
          <button
            type="button"
            className="course-modules-toggle mt-2 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#e4d7c4] px-3 text-xs font-bold text-[#14332f]"
            aria-expanded={modulesOpen}
            onClick={() => setModulesOpen((open) => !open)}
          >
            {modulesOpen ? "Hide modules" : `Module ${moduleIndex + 1} of ${modules.length || "…"}`}
            <ChevronRight className={`size-3.5 transition ${modulesOpen ? "-rotate-90" : "rotate-90"}`} />
          </button>
        </div>
        <ol className="course-modules min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {modules.map((title, item) => {
            const current = outline ? item === moduleIndex : item === 0;
            const finished = outline
              ? outline.slides.every((part) => part.moduleIndex !== item || outline.slides.indexOf(part) < unlocked)
              : false;
            const openable = outline
              ? outline.slides.some((part, partIndex) => part.moduleIndex === item && partIndex <= unlocked)
              : false;
            return (
              <li key={`${title}-${item}`}>
                <button
                  type="button"
                  disabled={!openable}
                  onClick={() => {
                    openModule(item);
                    setModulesOpen(false);
                  }}
                  className={`flex w-full items-start gap-3 rounded-2xl px-3 py-3 text-left ${current ? "bg-[#f3ecdf]" : ""} disabled:cursor-default`}
                >
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-[#14332f] text-xs font-bold text-[#fffdf8]">
                    {finished ? <Check className="size-3.5" /> : item + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-[#1c1915]">{title}</span>
                    <span className="mt-0.5 block text-xs text-[#5c5346]">{current ? "You are here" : finished ? "Watched" : "Locked until you arrive"}</span>
                  </span>
                  {current ? <ChevronRight className="mt-1 size-4 shrink-0 text-[#8a5a12]" aria-label="Current module" /> : null}
                </button>
              </li>
            );
          })}
        </ol>
        <div className="course-modules border-t border-[#e4d7c4] px-4 py-4">
          <CompleteCourse
            courseKey={`scorm:${record.id}`}
            courseTitle={record.title}
            learnerName={learnerName}
            locked={!courseDone}
            light
          />
        </div>
      </aside>
      <section className="relative h-full min-h-0 bg-[#f7f4ee]">
        {slide ? (
          <div className="flex h-full min-h-0 flex-col">
            <ModuleStage key={`${record.id}-${index}`} courseId={record.id} root={root} slide={slide} onReady={markReady} />
            <div className="flex items-center justify-between gap-3 border-t border-[#e4d7c4] bg-[#fffdf8] px-4 py-3">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => {
                  const next = Math.max(0, index - 1);
                  setIndex(next);
                  remember(next, unlocked, courseDone);
                }}
                className="rounded-full px-4 py-2 text-sm font-bold text-[#14332f] disabled:opacity-40"
              >
                Back
              </button>
              <p className="text-xs font-semibold text-[#5c5346]">
                {slide.moduleTitle}
                {outline && outline.slides.filter((item) => item.moduleIndex === slide.moduleIndex).length > 1
                  ? ` · part ${outline.slides.slice(0, index + 1).filter((item) => item.moduleIndex === slide.moduleIndex).length}`
                  : ""}
              </p>
              <button
                type="button"
                disabled={!ready || courseDone && index >= (outline?.slides.length ?? 1) - 1}
                onClick={finishSlide}
                className="rounded-full bg-[#14332f] px-4 py-2 text-sm font-bold text-[#fffdf8] disabled:bg-[#cfc6b8]"
              >
                Next
              </button>
            </div>
          </div>
        ) : missing ? (
          <div className="grid h-full place-items-center px-6 text-center">
            <div>
              <p className="font-heading text-2xl text-[#1c1915]">Course not found</p>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#5c5346]">
                The lesson files for this course are missing. Ask an admin to upload the SCORM bundle again.
              </p>
              <Link href="/student/courses" className="mt-4 inline-block font-bold text-[#8a5a12] underline">
                Back to my courses
              </Link>
            </div>
          </div>
        ) : fallback && (zipLaunchSrc || launchSrc) ? (
          <iframe
            title={record.title}
            src={zipLaunchSrc || launchSrc}
            allow="autoplay; fullscreen"
            className="h-full w-full border-0 bg-white"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <p className="text-sm font-semibold text-[#5c5346]">Opening the first module…</p>
          </div>
        )}
      </section>
    </main>
  );
}
