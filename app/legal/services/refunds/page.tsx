import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocView, { legalMetadata } from "../../LegalDocView";
import { getLegalDoc } from "../../content";

// Technology Services Cancellation & Refund Policy. A plain static page (no dynamic segment) keeps the
// deployment within the serverless-function limit.
export function generateMetadata(): Metadata {
  const doc = getLegalDoc("services", "refunds");
  return doc ? legalMetadata(doc) : {};
}

export default function ServicesRefundsPage() {
  const doc = getLegalDoc("services", "refunds");
  if (!doc) notFound();
  return <LegalDocView doc={doc} />;
}
