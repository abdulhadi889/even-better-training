export type QuizQuestion = {
  id: string;
  prompt: string;
  kind: "choice" | "match" | "truefalse";
  options: { id: string; text: string; correct: boolean; match: string; feedback: string }[];
};

export type CourseSlide = {
  moduleTitle: string;
  moduleIndex: number;
  html: string;
  image: string;
  video: string;
  audio: string;
  narration: string[];
  questions: QuizQuestion[];
};

export type CourseOutline = {
  modules: string[];
  slides: CourseSlide[];
};

function clean(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function mediaPath(value: string) {
  const text = value.trim();
  if (!text || text.length > 180 || /\s{2,}/.test(text)) return "";
  if (/\.(webm|mp4|m4v|ogg|mp3|wav|m4a)$/i.test(text)) return text.replace(/^\/+/, "");
  return "";
}

function imagePath(value: string) {
  const text = value.trim();
  if (!text || text.length > 180) return "";
  if (/\.(png|jpe?g|webp|gif|svg)$/i.test(text)) return text.replace(/^\/+/, "");
  return "";
}

const GENERIC_NARRATORS = new Set([
  "man40s_hello.webm",
  "man40s_welcome_to_elearning.webm",
  "man40s_well_done.webm",
  "man50s_hello and welcome_l.webm",
  "man50s_well done training completed_l.webm",
  "woman20s_hello.webm",
  "woman20s_well_done.webm",
  "woman30s_hello.webm",
  "woman30s_welcome_to_elearning.webm",
  "woman30s_well_done.webm",
  "woman40s_hello.webm",
  "woman40s_welcome_to_elearning.webm",
  "woman40s_well_done.webm",
  "sakura_start.webm",
  "sakura_end.webm",
  "lee_start.webm",
  "lee_end.webm",
  "melody_start.webm",
  "melody_end.webm",
  "jack_start.webm",
  "jack_end.webm",
]);

export function isGenericNarrator(path: string) {
  const name = path.split("/").pop()?.toLowerCase() || "";
  if (!name) return false;
  if (/_(start|end)_(fe)?male\.webm$/.test(name)) return true;
  return GENERIC_NARRATORS.has(name);
}

function crc32(value: string) {
  const bytes = new TextEncoder().encode(value);
  let crc = -1;
  for (const byte of bytes) {
    let step = (crc ^ byte) & 255;
    for (let bit = 0; bit < 8; bit += 1) step = (step >>> 1) ^ (-(step & 1) & -306674912);
    crc = (crc >>> 8) ^ step;
  }
  return (crc ^ -1) >>> 0;
}

function narrationText(html: string) {
  const marked = html
    .replace(/<li>/gi, " - ")
    .replace(/<\/li>/gi, "\n")
    .replace(/<\/p>/gi, "</p>\n")
    .replace(/<p[^<]+?>/gi, "<p>")
    .replace(/<(?!p|\/p)[^<]+?>/gi, "");
  const plain = marked
    .replace(/<[^<]+?>/gi, "")
    .replace(/&hellip;/gi, "…")
    .replace(/&pound;/gi, "£")
    .replace(/&nbsp;/gi, "\u00a0")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, "&")
    .replace(/&gt;/gi, ">")
    .replace(/&lt;/gi, "<")
    .replace(/&apos;/gi, "'")
    .replace(/&copy;/gi, "©")
    .replace(/&rsquo;/gi, "’")
    .replace(/&ldquo;/gi, "“")
    .replace(/&rdquo;/gi, "”")
    .replace(/&lsquo;/gi, "‘")
    .replace(/&mdash;/gi, "—");
  return plain;
}

function narrationKey(html: string) {
  return narrationText(html)
    .replace(/[\u0000-\u002F\u003A-\u0040\u005B-\u0060\u007B-\u007F\u00A0\u00AD\u1680\u2000-\u200B\u2028\u2029\u202F\u205F\u3000\uFEFF]+/g, "")
    .toLowerCase();
}

export function spokenWords(html: string) {
  return narrationText(html).replace(/\s+/g, " ").trim();
}

function narrationFile(html: string, voice: string) {
  const key = narrationKey(html);
  if (!key) return "";
  return `sound/auto_narrator/n2_${crc32(`${key}|${voice}`)}.mp3`;
}

function questionFrom(node: Element): QuizQuestion | null {
  const prompt = clean(node.getElementsByTagName("Text")[0]?.textContent || "");
  const id = node.getAttribute("QuestionID") || prompt.slice(0, 24);
  const type = (node.getAttribute("qType") || "").toUpperCase();
  if (type === "TFSR") {
    const options = [...node.getElementsByTagName("Statement")].map((statement, index) => ({
      id: statement.getAttribute("StatementID") || String(index),
      text: clean(statement.getElementsByTagName("Text")[0]?.textContent || ""),
      correct: statement.getAttribute("Correct") === "1",
      match: "",
      feedback: clean(statement.getElementsByTagName("Feedback")[0]?.textContent || ""),
    }));
    return options.length ? { id, prompt, kind: "truefalse", options } : null;
  }
  const options = [...node.getElementsByTagName("Answer")].map((answer, index) => ({
    id: answer.getAttribute("AnswerID") || String(index),
    text: clean(answer.getElementsByTagName("Text")[0]?.textContent || ""),
    correct: answer.getAttribute("Correct") === "1",
    match: clean(answer.getElementsByTagName("Match")[0]?.textContent || ""),
    feedback: clean(answer.getElementsByTagName("Feedback")[0]?.textContent || ""),
  }));
  if (!prompt || options.length === 0) return null;
  return { id, prompt, kind: options.some((option) => option.match) ? "match" : "choice", options };
}

export function parseCourseOutline(xml: string): CourseOutline {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  const modules: string[] = [];
  const slides: CourseSlide[] = [];
  let moduleIndex = -1;
  const voice = doc.getElementsByTagName("voice")[0]?.textContent?.trim() || "Eleanor";

  for (const screen of doc.getElementsByTagName("screen")) {
    const section = [...screen.children].find((node) => node.tagName.toLowerCase() === "section")?.textContent?.trim();
    if (section) {
      modules.push(section);
      moduleIndex = modules.length - 1;
    } else if (moduleIndex < 0) {
      modules.push("Start");
      moduleIndex = 0;
    }

    const blocks = [...screen.children].filter((node) => /^(title|preface|content)(_\d+)?$/.test(node.tagName.toLowerCase()));
    const content = blocks
      .map((node) => node.textContent?.trim() || "")
      .filter(Boolean)
      .join("");
    const narrator = [...screen.children].find((node) => node.tagName.toLowerCase() === "narrator")?.textContent || "";
    const videoNode = [...screen.children].find((node) => node.tagName.toLowerCase() === "video")?.textContent || "";
    const audioNode = [...screen.children].find((node) => node.tagName.toLowerCase() === "audio")?.textContent || "";
    const background = [...screen.children].find((node) => node.tagName.toLowerCase() === "background")?.textContent || "";
    const questions = [...screen.getElementsByTagName("Question")]
      .map(questionFrom)
      .filter((question): question is QuizQuestion => Boolean(question));
    // Course text is shown on the site itself, so drop anything in an uploaded package that could run code.
    const html = content
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<\/?(script|iframe|object|embed|form|base|meta|link)\b[^>]*>/gi, "")
      .replace(/<[^>]+>/g, (tag) =>
        tag
          .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
          .replace(/\b(href|src)\s*=\s*(["'])\s*(javascript|vbscript|data:text\/html)[^"']*\2/gi, "$1=$2#$2"),
      );
    const narratorFile = mediaPath(narrator);
    const lessonVideo = mediaPath(videoNode);
    const video = lessonVideo || narratorFile;
    const audio = mediaPath(audioNode);
    const narration = blocks
      // Only blocks the author marked auto_narrator have a narration file in the package.
      .filter((node) => /^(preface|content)(_\d+)?$/.test(node.tagName.toLowerCase()) && node.getAttribute("auto_narrator") === "true")
      .map((node) => narrationFile(node.textContent || "", node.getAttribute("voice") || voice))
      .filter((path, index, all) => path && all.indexOf(path) === index);
    const image = imagePath(background);
    if (!html && !video && !audio && narration.length === 0 && !image && questions.length === 0) continue;

    slides.push({
      moduleTitle: modules[moduleIndex],
      moduleIndex,
      html,
      image,
      video,
      audio,
      narration,
      questions,
    });
  }

  return { modules, slides };
}

export function readingSeconds(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.min(40, Math.max(8, Math.round(8 + words / 12)));
}

function inlineMarkup(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function markdownToHtml(markdown: string) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const parts: string[] = [];
  let list = "";
  let table = "";

  function closeList() {
    if (!list) return;
    parts.push(`<ul>${list}</ul>`);
    list = "";
  }

  function closeTable() {
    if (!table) return;
    parts.push(`<table>${table}</table>`);
    table = "";
  }

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed === "---" || trimmed === "Table") {
      closeList();
      closeTable();
      continue;
    }
    if (trimmed.startsWith("|")) {
      closeList();
      const cells = trimmed.split("|").slice(1, -1).map((cell) => cell.trim());
      if (cells.every((cell) => /^:?-+:?$/.test(cell))) continue;
      const tag = table ? "td" : "th";
      table += `<tr>${cells.map((cell) => `<${tag}>${inlineMarkup(cell)}</${tag}>`).join("")}</tr>`;
      continue;
    }
    closeTable();
    if (/^#{1,3}\s+/.test(trimmed)) {
      closeList();
      parts.push(`<h3>${inlineMarkup(trimmed.replace(/^#{1,3}\s+/, ""))}</h3>`);
      continue;
    }
    if (/^[-*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      list += `<li>${inlineMarkup(trimmed.replace(/^([-*]|\d+\.)\s+/, ""))}</li>`;
      continue;
    }
    if (trimmed.startsWith(">")) {
      closeList();
      const quote = trimmed.replace(/^>\s?/, "");
      if (quote) parts.push(`<blockquote>${inlineMarkup(quote)}</blockquote>`);
      continue;
    }
    closeList();
    parts.push(`<p>${inlineMarkup(trimmed)}</p>`);
  }
  closeList();
  closeTable();
  return parts.join("");
}

function quizFromTable(markdown: string): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  for (const line of markdown.split("\n")) {
    if (!line.trim().startsWith("|")) continue;
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    if (cells.length < 4 || cells[0] === "#" || /^:?-+:?$/.test(cells[0])) continue;
    const answer = cells[3].replace(/[^A-D]/gi, "").slice(0, 1).toUpperCase();
    const options = cells[2]
      .split(/(?=[A-D]\.\s)/)
      .map((option) => option.trim())
      .filter((option) => /^[A-D]\./.test(option));
    if (!cells[1] || options.length < 2) continue;
    questions.push({
      id: cells[0],
      prompt: cells[1],
      kind: "choice",
      options: options.map((option) => ({
        id: option.slice(0, 1),
        text: option.replace(/^[A-D]\.\s*/, ""),
        correct: option.slice(0, 1).toUpperCase() === answer,
        match: "",
        feedback: "",
      })),
    });
  }
  return questions;
}

export function parseExePackage(xml: string): CourseOutline | null {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  const description = [...doc.getElementsByTagName("odeProperty")].find(
    (node) => node.getElementsByTagName("key")[0]?.textContent?.trim() === "pp_description",
  )?.getElementsByTagName("value")[0]?.textContent;
  if (!description || !description.includes("##")) return null;

  const chunks = description.replace(/\r/g, "").split(/\n(?=##\s+)/);
  const modules: string[] = [];
  const slides: CourseSlide[] = [];

  chunks.forEach((chunk) => {
    const heading = chunk.match(/^##\s+(.+)$/m)?.[1]?.trim();
    if (!heading || /how to deliver/i.test(heading)) return;
    const title = heading.replace(/^#+\s*/, "").trim();
    const body = chunk.replace(/^##\s+.+\n?/, "");
    const questions = /quiz/i.test(title) ? quizFromTable(body) : [];
    const html = markdownToHtml(questions.length ? body.split(/\n\|/)[0] : body);
    modules.push(title);
    slides.push({
      moduleTitle: title,
      moduleIndex: modules.length - 1,
      html: html || `<h3>${title}</h3>`,
      image: "",
      video: "",
      audio: "",
      narration: [],
      questions,
    });
  });

  return slides.length ? { modules, slides } : null;
}
