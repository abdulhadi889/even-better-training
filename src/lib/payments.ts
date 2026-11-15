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

const OPEN_EMAILS = new Set([
  "student@evenbetters.com",
  "student.test@gmail.com",
  "admin@evenbetters.com",
  "trainer@evenbetters.com",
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
  const email = user?.email?.toLowerCase() ?? "";
  if (OPEN_EMAILS.has(email)) return true;
  const { data, error } = await supabase
    .from("payment_proofs")
    .select("id")
    .eq("status", "approved")
    .ilike("email", email)
    .limit(1);
  if (error) return true;
  return (data?.length ?? 0) > 0;
}
