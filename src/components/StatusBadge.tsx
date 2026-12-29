interface StatusBadgeProps {
    status: string
}

const STATUS_CLASS: Record<string, string> = {
  Evaluated: 'status-evaluated',
  Applied: 'status-applied',
  Interview: 'status-interview',
  Offer: 'status-offer',
  Rejected: 'status-rejected',
  SKIP: 'status-skip',
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusClass = STATUS_CLASS[status] || 'status-default';
  return (
    <span className={statusClass}>
      {status}
    </span>
  );
}