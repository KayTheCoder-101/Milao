import { STATUS_LABEL, STATUS_TONE, STEP_ORDER, type LineStatus } from "@/lib/orders";

const SHORT: Record<LineStatus, string> = {
  requested: "Requested", accepted: "Accepted", declined: "Declined", shipped: "Sent", received: "Received",
  submitted: "Reel in", verified: "Verified", paid: "Paid",
};

/** Seven dots showing how far one creator's line has moved. */
export function LineProgress({ status, barter = false }: { status: LineStatus; barter?: boolean }) {
  if (status === "declined") return null;
  const at = STEP_ORDER.indexOf(status);
  return (
    <ol className="flex items-center gap-1" aria-label={`Progress: ${STATUS_LABEL[status]}`}>
      {STEP_ORDER.map((s, k) => (
        <li key={s} className="flex flex-1 flex-col items-center gap-1">
          <span className={`h-1.5 w-full rounded-full ${k <= at ? "bg-green" : "bg-sand-2"}`} />
          <span className={`hidden text-[10px] font-bold sm:block ${k === at ? "text-ink" : "text-faint"}`}>{s === "paid" && barter ? "Done" : SHORT[s]}</span>
        </li>
      ))}
    </ol>
  );
}

/** What the creator sees for each status (the brand sees STATUS_LABEL). */
const CREATOR_LABEL: Partial<Record<LineStatus, string>> = {
  requested: "New request", accepted: "Waiting for product", declined: "You declined", shipped: "Product on the way",
  received: "Make the reel", submitted: "Being checked", verified: "Verified", paid: "Paid",
};

export function StatusPill({ status, barter = false, viewer = "brand" }: { status: LineStatus; barter?: boolean; viewer?: "brand" | "creator" }) {
  const label = status === "paid" && barter ? "Done" : viewer === "creator" ? CREATOR_LABEL[status] ?? STATUS_LABEL[status] : STATUS_LABEL[status];
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-extrabold whitespace-nowrap ${STATUS_TONE[status]}`}>{label}</span>;
}
