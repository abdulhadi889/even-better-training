"use server";

import { provisionOrganisationFromPayment } from "@/lib/organisations";
import { createClient } from "@/lib/supabase/server";

export async function reviewPaymentAction(id: string, status: "approved" | "rejected") {
  const supabase = await createClient();
  const { data: row, error: loadError } = await supabase
    .from("payment_proofs")
    .select("id, payer_name, email, package_id, status")
    .eq("id", id)
    .single();
  if (loadError || !row) throw new Error(loadError?.message || "Payment not found.");

  const { error } = await supabase
    .from("payment_proofs")
    .update({ status, reviewed_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error(error.message);

  if (status === "approved" && (row.package_id === "corporate" || row.package_id === "bundle")) {
    await provisionOrganisationFromPayment({
      payerName: row.payer_name,
      email: row.email,
      packageId: row.package_id,
    });
  }
}
