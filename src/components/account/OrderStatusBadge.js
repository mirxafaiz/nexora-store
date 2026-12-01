// Coloured pill for an order's status (uses only the NEXORA palette).
const styles = {
  pending: "bg-brand/10 text-brand",
  processing: "bg-ink text-white",
  shipped: "bg-mine-shaft text-white",
  delivered: "bg-alabaster text-ink border border-ink/10",
  cancelled: "bg-alabaster text-ship-gray line-through",
};

export default function OrderStatusBadge({ status }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold capitalize ${styles[status] ?? styles.pending}`}>
      {status}
    </span>
  );
}
