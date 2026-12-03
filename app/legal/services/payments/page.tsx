import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocView, { legalMetadata } from "../../LegalDocView";
import { getLegalDoc } from "../../content";

// Technology Services Payment Policy. A plain static page (no dynamic segment) keeps the
// deployment within the serverless-function limit.
export function generateMetadata(): Metadata {
  const doc = getLegalDoc("services", "payments");
  return doc ? legalMetadata(doc) : {};
}

export default function ServicesPaymentsPage() {
  const doc = getLegalDoc("services", "payments");
  if (!doc) notFound();
  return <LegalDocView doc={doc} />;
}
