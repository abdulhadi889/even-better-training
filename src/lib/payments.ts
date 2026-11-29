import { createClient } from "@/lib/supabase/client";

export type PaymentProof = {
  id: string;
  payerName: string;
  email: string;
  packageId: string;
  packageName: string;
  amountLabel: string;
  reference: string;
  note: string;
  screenshot: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

/** Test accounts that can open every course without payment. */
const OPEN_EMAILS = new Set([
  "student@evenbetters.com",
  "student.test@gmail.com",
  "admin@evenbetters.com",
  "trainer@evenbetters.com",
  "learner@evenbettertraining.co.uk",
  "admin@evenbettertraining.co.uk",
  "trainer@evenbettertraining.co.uk",
]);

type PaymentRow = {
  id: string;
  payer_name: string;
  email: string;
  package_id: string;
  package_name: string;
  amount_label: string;
  reference: string;
  note: string | null;
  screenshot: string | null;
  status: PaymentProof["status"];
  created_at: string;
};

function toProof(row: PaymentRow): PaymentProof {
  return {
    id: row.id,
    payerName: row.payer_name,
    email: row.email,
    packageId: row.package_id,
    packageName: row.package_name,
    amountLabel: row.amount_label,
    reference: row.reference,
    note: row.note || "",
    screenshot: row.screenshot || "",
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function submitPaymentProof(input: {
  payerName: string;
  email: string;
  packageId: string;
  packageName: string;
  amountLabel: string;
  reference: string;
  note: string;
  screenshot: string;
}) {
  const supabase = createClient();
  const { error } = await supabase.from("payment_proofs").insert({
    payer_name: input.payerName.trim(),
    email: input.email.trim(),
    package_id: input.packageId,
    package_name: input.packageName,
    amount_label: input.amountLabel,
    reference: input.reference.trim(),
    note: input.note.trim(),
    screenshot: input.screenshot,
    status: "pending",
  });
  if (error) {
    if (error.code === "PGRST205") throw new Error("Payments are not ready in Supabase yet.");
    throw new Error(error.message);
  }
}

export async function listPaymentProofs(): Promise<PaymentProof[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("payment_proofs")
    .select("id, payer_name, email, package_id, package_name, amount_label, reference, note, screenshot, status, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => toProof(row as PaymentRow));
}

export async function reviewPayment(id: string, status: "approved" | "rejected") {
  const supabase = createClient();
  const { error } = await supabase
    .from("payment_proofs")
    .update({ status, reviewed_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error(error.message);
}

export async function currentLearnerCanStudy() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const email = (user?.email ?? "").trim().toLowerCase();
  if (email && OPEN_EMAILS.has(email)) return true;

  // Demo cookie logins may not have a Supabase user yet.
  try {
    const cookie = document.cookie
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith("pft_demo_portal="));
    if (cookie?.endsWith("student") || cookie?.endsWith("admin") || cookie?.endsWith("instructor")) {
      return true;
    }
  } catch {
    // ignore
  }

  if (!email) return false;
  const { data, error } = await supabase
    .from("payment_proofs")
    .select("id")
    .eq("status", "approved")
    .ilike("email", email)
    .limit(1);
  if (!error && (data?.length ?? 0) > 0) return true;

  // Organisation seat holders with an active/invited membership can study assigned courses.
  if (user?.id) {
    const { data: byUser } = await supabase
      .from("organisation_members")
      .select("id")
      .eq("user_id", user.id)
      .neq("status", "paused")
      .limit(1);
    if ((byUser?.length ?? 0) > 0) return true;
  }
  const { data: byEmail } = await supabase
    .from("organisation_members")
    .select("id")
    .ilike("email", email)
    .neq("status", "paused")
    .limit(1);
  return (byEmail?.length ?? 0) > 0;
}
