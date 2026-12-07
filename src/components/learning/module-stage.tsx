"use client";

import { useEffect, useRef, useState } from "react";
import { MediaBar, NarrationBar } from "@/components/learning/media-bar";
import { isGenericNarrator, spokenWords, type CourseSlide, type QuizQuestion } from "@/lib/course-outline";
import { useScormSrc, useScormSrcList } from "@/spa/hooks/use-scorm-src";

function Quiz({
  questions,
  onPassed,
}: {
  questions: QuizQuestion[];
  onPassed: () => void;
}) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string>("");
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [note, setNote] = useState("");
  const question = questions[step];
  if (!question) return null;

  function submit() {
    if (question.kind === "choice") {
      const option = question.options.find((item) => item.id === picked);
      if (!option) {
        setNote("Choose an answer.");
        return;
      }
      if (!option.correct) {
        setNote(option.feedback || "That answer is not right. Try again.");
        return;
      }
      advance();
      return;
    }
    if (question.kind === "match") {
      const wrong = question.options.some((option) => matches[option.id] !== option.match);
      if (question.options.some((option) => !matches[option.id])) {
        setNote("Match every item.");
        return;
      }
      if (wrong) {
        setNote("Some matches are not right. Try again.");
        return;
      }
      advance();
      return;
    }
    const missing = question.options.some((option) => flags[option.id] === undefined);
    if (missing) {
      setNote("Mark every statement true or false.");
      return;
    }
    const wrong = question.options.some((option) => flags[option.id] !== option.correct);
    if (wrong) {
      setNote("Some statements are marked the wrong way. Try again.");
      return;
    }
    advance();
  }

  function advance() {
    setNote("");
    setPicked("");
    setMatches({});
    setFlags({});
    if (step + 1 >= questions.length) {
      onPassed();
      return;
    }
    setStep((value) => value + 1);
  }

  return (
    <div className="rounded-3xl bg-white/95 p-5 text-[#1c1915] shadow">
      <p className="text-xs font-bold tracking-[0.14em] text-[#8a5a12] uppercase">
        Question {step + 1} of {questions.length}
      </p>
      <p className="mt-2 text-lg font-semibold">{question.prompt}</p>
      {question.kind === "choice" ? (
        <div className="mt-4 space-y-2">
          {question.options.map((option) => (
            <label key={option.id} className="flex cursor-pointer gap-3 rounded-2xl border border-[#e4d7c4] px-3 py-3">
              <input type="radio" name={question.id} checked={picked === option.id} onChange={() => setPicked(option.id)} />
              <span>{option.text}</span>
            </label>
          ))}
        </div>
      ) : null}
      {question.kind === "match" ? (
        <div className="mt-4 space-y-3">
          {question.options.map((option) => (
            <label key={option.id} className="block text-sm">
              <span className="font-semibold">{option.text}</span>
              <select
                className="mt-1 w-full rounded-xl border border-[#e4d7c4] bg-white px-3 py-2"
                value={matches[option.id] || ""}
                onChange={(event) => setMatches((current) => ({ ...current, [option.id]: event.target.value }))}
              >
                <option value="">Choose the match</option>
                {question.options.map((item) => (
                  <option key={item.match} value={item.match}>
                    {item.match}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      ) : null}
      {question.kind === "truefalse" ? (
        <div className="mt-4 space-y-3">
          {question.options.map((option) => (
            <div key={option.id} className="rounded-2xl border border-[#e4d7c4] px-3 py-3">
              <p>{option.text}</p>
              <div className="mt-2 flex gap-2">
                <button type="button" className={`rounded-full px-3 py-1 text-sm font-bold ${flags[option.id] === true ? "bg-[#14332f] text-white" : "bg-[#f3ecdf]"}`} onClick={() => setFlags((current) => ({ ...current, [option.id]: true }))}>
                  True
                </button>
                <button type="button" className={`rounded-full px-3 py-1 text-sm font-bold ${flags[option.id] === false ? "bg-[#14332f] text-white" : "bg-[#f3ecdf]"}`} onClick={() => setFlags((current) => ({ ...current, [option.id]: false }))}>
                  False
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
      {note ? <p className="mt-3 text-sm font-semibold text-[#8a3a12]">{note}</p> : null}
      <button type="button" onClick={submit} className="mt-4 rounded-full bg-[#14332f] px-4 py-2 text-sm font-bold text-[#fffdf8]">
        Check answer
      </button>
    </div>
  );
}

function withRoot(root: string, path?: string | null) {
  if (!path) return null;
  if (/^(blob:|https?:|data:)/i.test(path)) return path;
  return `${root}${path.replace(/^\/+/, "")}`;
}

export function ModuleStage({
  courseId,
  root = "",
  slide,
  onReady,
}: {
  courseId: string;
  root?: string;
  slide: CourseSlide;
  onReady: () => void;
}) {
  const tracks = [slide.audio, ...slide.narration].filter(Boolean) as string[];
  const portrait = Boolean(slide.video && isGenericNarrator(slide.video));
  // A presenter clip on a screen without narration is that screen's voice, as in the original course.
  const presenterSpeaks = portrait && tracks.length === 0;
  const presenterRef = useRef<HTMLVideoElement>(null);
  const waitsForMedia = Boolean(slide.video || tracks.length || slide.html);
  const [mediaDone, setMediaDone] = useState(!waitsForMedia);
  const [quizDone, setQuizDone] = useState(slide.questions.length === 0);
  const imageSrc = useScormSrc(courseId, withRoot(root, slide.image));
  const videoSrc = useScormSrc(courseId, withRoot(root, slide.video));
  const trackSrcs = useScormSrcList(courseId, tracks.map((path) => withRoot(root, path) || path));

  useEffect(() => {
    if (mediaDone && quizDone) onReady();
  }, [mediaDone, onReady, quizDone]);

  useEffect(() => {
    const video = presenterRef.current;
    if (!video || !presenterSpeaks) return;
    // If the browser blocks sound before the learner has clicked, play muted so the screen still finishes.
    void video.play().catch(() => {
      video.muted = true;
      void video.play().catch(() => setMediaDone(true));
    });
  }, [presenterSpeaks, videoSrc]);

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#efe8dc]">
      <div className="relative min-h-0 flex-1 overflow-y-auto">
        {slide.image && imageSrc ? (
          // The picture is the course artwork for this screen only.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : null}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col gap-4 p-4 sm:p-8">
          <article className="overflow-hidden rounded-3xl bg-white/95 text-[#1c1915] shadow [&_blockquote]:my-3 [&_blockquote]:border-l-4 [&_blockquote]:border-[#e4c39a] [&_blockquote]:pl-3 [&_h3]:mt-4 [&_h3]:font-heading [&_h3]:text-xl [&_table]:my-3 [&_table]:w-full [&_table]:text-sm [&_td]:border [&_td]:border-[#eadfce] [&_td]:px-2 [&_td]:py-1 [&_th]:border [&_th]:border-[#eadfce] [&_th]:px-2 [&_th]:py-1">
            {slide.video && !portrait && videoSrc ? (
              <MediaBar key={slide.video} tone="paper" kind="video" src={videoSrc} onComplete={() => setMediaDone(true)} />
            ) : null}
            <div className="p-5 sm:p-6">
              {portrait && videoSrc ? (
                <video
                  key={slide.video}
                  ref={presenterRef}
                  src={videoSrc}
                  muted={!presenterSpeaks}
                  autoPlay={!presenterSpeaks}
                  playsInline
                  onEnded={presenterSpeaks ? () => setMediaDone(true) : undefined}
                  onError={presenterSpeaks ? () => setMediaDone(true) : undefined}
                  className="float-right mb-2 ml-3 aspect-[3/4] w-24 rounded-2xl object-cover sm:ml-5 sm:w-48"
                />
              ) : null}
              {slide.html ? (
                <div
                  className="slide-html break-words [&_img]:h-auto [&_img]:max-w-full [&_li]:my-1 [&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-5"
                  dangerouslySetInnerHTML={{ __html: slide.html }}
                />
              ) : null}
              <div className="clear-both" />
            </div>
            {(slide.video && !portrait) || presenterSpeaks || !trackSrcs ? null : (
              <div className="px-5 pb-2 sm:px-6">
                <NarrationBar
                  key={tracks.join("|") || slide.html.slice(0, 48)}
                  sources={trackSrcs}
                  spoken={spokenWords(slide.html)}
                  onComplete={() => setMediaDone(true)}
                />
              </div>
            )}
          </article>
          {slide.questions.length && mediaDone ? (
            <Quiz questions={slide.questions} onPassed={() => setQuizDone(true)} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
