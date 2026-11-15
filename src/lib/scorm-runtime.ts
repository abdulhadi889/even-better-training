type RuntimeOptions = {
  storageKey: string;
  learnerName: string;
  onStatus: (status: string) => void;
  onLocation: (location: string) => void;
};

const READ_ONLY = new Set([
  "cmi.core.student_id",
  "cmi.core.student_name",
  "cmi.core.credit",
  "cmi.core.entry",
  "cmi.core.lesson_mode",
  "cmi.core.total_time",
  "cmi.launch_data",
]);

const WRITE_ONLY = new Set(["cmi.core.session_time"]);

function formatName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 2) return name.trim() || "Learner";
  return `${parts[parts.length - 1]}, ${parts.slice(0, -1).join(" ")}`;
}

function toSeconds(value: string) {
  const [hours = "0", minutes = "0", seconds = "0"] = value.split(":");
  const total = Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
  return Number.isFinite(total) ? total : 0;
}

function addTime(total: string, session: string) {
  const seconds = toSeconds(total) + toSeconds(session);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remain = seconds % 60;
  return `${String(hours).padStart(4, "0")}:${String(minutes).padStart(2, "0")}:${remain.toFixed(2).padStart(5, "0")}`;
}

function finished(status: string) {
  return /^(completed|passed)$/i.test(status);
}

export function createScormRuntime(options: RuntimeOptions) {
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(localStorage.getItem(options.storageKey) || "{}") as Record<string, string>;
  } catch {
    saved = {};
  }
  const data: Record<string, string> = { ...saved };
  let error = "0";
  let initialized = false;
  const hasResume = Boolean(data["cmi.suspend_data"] || data["cmi.core.lesson_location"]);

  const defaults: Record<string, string> = {
    "cmi.core.student_id": "learner",
    "cmi.core.student_name": formatName(options.learnerName),
    "cmi.core.lesson_mode": "normal",
    "cmi.core.credit": "credit",
    "cmi.core.entry": hasResume ? "resume" : "ab-initio",
    "cmi.core.lesson_status": "not attempted",
    "cmi.core.score.min": "0",
    "cmi.core.score.max": "100",
    "cmi.core.total_time": "0000:00:00.00",
    "cmi.core.lesson_location": "",
    "cmi.suspend_data": "",
    "cmi.launch_data": "",
    "cmi.core.score._children": "raw,min,max",
    "cmi.core._children":
      "student_id,student_name,lesson_location,credit,lesson_status,entry,score,total_time,lesson_mode,exit,session_time",
    "cmi.objectives._count": "0",
    "cmi.interactions._count": "0",
    "cmi.student_data._children": "mastery_score,max_time_allowed,time_limit_action",
    "cmi.student_data.mastery_score": "",
    "cmi.student_data.max_time_allowed": "",
    "cmi.student_data.time_limit_action": "continue,no message",
    "cmi.student_preference._children": "audio,language,speed,text",
    "cmi.student_preference.audio": "0",
    "cmi.student_preference.language": "",
    "cmi.student_preference.speed": "0",
    "cmi.student_preference.text": "0",
    "cmi.core.exit": "",
  };

  function countFor(key: string) {
    const prefix = `${key.slice(0, -"_count".length)}.`;
    let max = -1;
    for (const stored of Object.keys(data)) {
      if (!stored.startsWith(prefix)) continue;
      const index = Number(stored.slice(prefix.length).split(".")[0]);
      if (Number.isInteger(index)) max = Math.max(max, index);
    }
    return String(Math.max(Number(data[key] ?? defaults[key] ?? 0) || 0, max + 1));
  }

  function read(key: string) {
    if (key.endsWith("._count")) return countFor(key);
    if (Object.prototype.hasOwnProperty.call(data, key)) return data[key];
    return defaults[key] ?? "";
  }

  function persist() {
    localStorage.setItem(options.storageKey, JSON.stringify(data));
  }

  function report() {
    const status = read("cmi.core.lesson_status");
    if (finished(status)) options.onStatus(status);
    const location = read("cmi.core.lesson_location");
    if (location) options.onLocation(location);
  }

  return {
    LMSInitialize() {
      error = "0";
      initialized = true;
      return "true";
    },
    LMSFinish() {
      error = "0";
      initialized = false;
      report();
      persist();
      return "true";
    },
    LMSGetValue(key: string) {
      if (!initialized) {
        error = "301";
        return "";
      }
      if (WRITE_ONLY.has(key)) {
        error = "404";
        return "";
      }
      error = "0";
      return read(String(key));
    },
    LMSSetValue(key: string, value: string) {
      if (!initialized) {
        error = "301";
        return "false";
      }
      const name = String(key);
      if (READ_ONLY.has(name) || name.endsWith("._children")) {
        error = "403";
        return "false";
      }
      error = "0";
      const text = String(value ?? "");
      data[name] = text;
      if (name === "cmi.core.session_time") {
        data["cmi.core.total_time"] = addTime(read("cmi.core.total_time"), text);
      }
      persist();
      if (name === "cmi.core.lesson_status" || name === "cmi.core.lesson_location") report();
      return "true";
    },
    LMSCommit() {
      if (!initialized) {
        error = "301";
        return "false";
      }
      error = "0";
      persist();
      report();
      return "true";
    },
    LMSGetLastError() {
      return error;
    },
    LMSGetErrorString(code: string) {
      const messages: Record<string, string> = {
        "0": "No error",
        "301": "Not initialized",
        "403": "Element is read only",
        "404": "Element is write only",
      };
      return messages[String(code)] ?? "";
    },
    LMSGetDiagnostic() {
      return "";
    },
  };
}

export function sectionsFromInformation(xml: string) {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  const sections: string[] = [];
  for (const screen of doc.getElementsByTagName("screen")) {
    const title = [...screen.children].find((node) => node.tagName.toLowerCase() === "section")?.textContent?.trim();
    if (title) sections.push(title);
  }
  return sections;
}

export function isCourseComplete(status: string) {
  return finished(status);
}
