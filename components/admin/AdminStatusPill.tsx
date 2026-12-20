import { Badge } from "@/components/ui/Badge";

export type AnyAdminReviewStatus =
  | "pending"
  | "approved"
  | "revision"
  | "edits"
  | "declined";

const STATUS_META: Record<
  AnyAdminReviewStatus,
  { label: string; variant: "brand" | "neutral" | "outline" }
> = {
  pending: { label: "Pending review", variant: "neutral" },
  approved: { label: "Approved", variant: "brand" },
  revision: { label: "Needs revision", variant: "outline" },
  edits: { label: "Edits requested", variant: "outline" },
  declined: { label: "Declined", variant: "outline" },
};

/**
 * Unified status badge shared across Student application, Alumni, and Mentor
 * review queues.
 */
export function AdminStatusPill({ status }: { status: AnyAdminReviewStatus }) {
  const meta = STATUS_META[status];
  return <Badge variant={meta.variant}>{meta.label}</Badge>;
}
