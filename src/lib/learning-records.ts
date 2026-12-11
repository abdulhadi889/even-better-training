import { plainTitle } from "@/lib/scorm-files";
import { createClient } from "@/lib/supabase/client";
import { brand } from "@/config/brand";

export type CertificateRecord = {
  code: string;
  learnerName: string;
  courseKey: string;
  courseTitle: string;
  issuedAt: string;
};

type CertificateRow = {
  code: string;
  learner_name: string;
  course_key: string;
  course_title: string;
  issued_at: string;
};

function toCertificate(row: CertificateRow): CertificateRecord {
  return {
    code: row.code,
    learnerName: row.learner_name,
    courseKey: row.course_key,
    courseTitle: plainTitle(row.course_title),
    issuedAt: row.issued_at,
  };
}

function makeCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const body = Array.from(bytes, (value) => alphabet[value % alphabet.length]).join("");
  return `${brand.certificatePrefix}-${body.slice(0, 4)}-${body.slice(4)}`;
}

export async function listMyCertificates(): Promise<CertificateRecord[]> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];
  const { data, error } = await supabase
    .from("certificates")
    .select("code, learner_name, course_key, course_title, issued_at")
    .eq("user_id", user.id)
    .order("issued_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data as CertificateRow[] | null)?.map(toCertificate) ?? [];
}

export async function listMyProgress() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [] as { courseKey: string; progress: number }[];
  const { data, error } = await supabase
    .from("learner_progress")
    .select("course_key, progress")
    .eq("user_id", user.id);
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({
    courseKey: row.course_key as string,
    progress: row.progress as number,
  }));
}

export async function saveCourseProgress(input: {
  courseKey: string;
  courseTitle: string;
  progress: number;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;
  const progress = Math.max(0, Math.min(100, Math.round(input.progress)));
  const saved = await supabase.from("learner_progress").upsert(
    {
      user_id: user.id,
      course_key: input.courseKey,
      course_title: input.courseTitle,
      progress,
      completed_at: progress >= 100 ? new Date().toISOString() : null,
    },
    { onConflict: "user_id,course_key" },
  );
  if (saved.error) throw new Error(saved.error.message);
}

export async function completeCourse(input: {
  courseKey: string;
  courseTitle: string;
  learnerName: string;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Sign in as a learner before completing a course.");

  const progress = await supabase.from("learner_progress").upsert(
    {
      user_id: user.id,
      course_key: input.courseKey,
      course_title: input.courseTitle,
      progress: 100,
      completed_at: new Date().toISOString(),
    },
    { onConflict: "user_id,course_key" },
  );
  if (progress.error) throw new Error(progress.error.message);

  const existing = await supabase
    .from("certificates")
    .select("code, learner_name, course_key, course_title, issued_at")
    .eq("user_id", user.id)
    .eq("course_key", input.courseKey)
    .maybeSingle();
  if (existing.error) throw new Error(existing.error.message);
  if (existing.data) return toCertificate(existing.data as CertificateRow);

  const created = await supabase
    .from("certificates")
    .insert({
      code: makeCode(),
      user_id: user.id,
      learner_name: input.learnerName,
      course_key: input.courseKey,
      course_title: input.courseTitle,
    })
    .select("code, learner_name, course_key, course_title, issued_at")
    .single();
  if (created.error) throw new Error(created.error.message);
  return toCertificate(created.data as CertificateRow);
}

export async function findCertificate(code: string): Promise<CertificateRecord | null> {
  const cleaned = code.trim().toUpperCase();
  if (!cleaned) return null;
  const supabase = createClient();
  const { data, error } = await supabase
    .from("certificates")
    .select("code, learner_name, course_key, course_title, issued_at")
    .eq("code", cleaned)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toCertificate(data as CertificateRow) : null;
}
