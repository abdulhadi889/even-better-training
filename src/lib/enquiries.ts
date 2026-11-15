import { createClient } from "@/lib/supabase/client";

export type EnquiryKind = "contact" | "trainer" | "newsletter";

export type Enquiry = {
  id: string;
  kind: EnquiryKind;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
};

export async function saveEnquiry(input: {
  kind: EnquiryKind;
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const supabase = createClient();
  const { error } = await supabase.from("enquiries").insert({
    kind: input.kind,
    name: input.name.trim(),
    email: input.email.trim(),
    subject: input.subject.trim(),
    message: input.message.trim(),
  });
  if (error) {
    if (error.code === "PGRST205") {
      throw new Error("The enquiry table is not ready in Supabase yet.");
    }
    throw new Error(error.message);
  }
}

export async function listEnquiries(): Promise<Enquiry[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("enquiries")
    .select("id, kind, name, email, subject, message, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({
    id: row.id as string,
    kind: row.kind as EnquiryKind,
    name: row.name as string,
    email: row.email as string,
    subject: row.subject as string,
    message: row.message as string,
    createdAt: row.created_at as string,
  }));
}
