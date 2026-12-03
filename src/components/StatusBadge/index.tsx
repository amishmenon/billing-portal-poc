const tones: Record<string, string> = {
  'Past due': 'bg-[#fcf7f3] text-[#b91c1c]',
  Disputed: 'bg-[#fcf7f3] text-[#b91c1c]',
  'Returned / NSF': 'bg-[#fcf7f3] text-[#b91c1c]',
  Declined: 'bg-[#fcf7f3] text-[#b91c1c]',
  Bounced: 'bg-[#fcf7f3] text-[#b91c1c]',
  Open: 'bg-[#f2f5f7] text-[#003057]',
  Credit: 'bg-[#f2f5f7] text-[#003057]',
  Opened: 'bg-[#f2f5f7] text-[#003057]',
  Paid: 'bg-[#f4fbf7] text-[#006d37]',
  Completed: 'bg-[#f4fbf7] text-[#006d37]',
  Delivered: 'bg-[#f4fbf7] text-[#006d37]',
  Closed: 'bg-[#f8f8f8] text-[#525252]',
  Pending: 'bg-[#f8f8f8] text-[#525252]',
  Reversed: 'bg-[#f8f8f8] text-[#525252]'
};

type StatusBadgeProps = { status: string };

const StatusBadge = ({ status }: StatusBadgeProps) => (
  <span
    className={`inline-flex h-[26px] items-center whitespace-nowrap rounded-md border border-[#cccccc]/10 px-2 text-sm ${tones[status] || 'bg-[#f8f8f8] text-[#525252]'}`}
  >
    {status}
  </span>
);

export default StatusBadge;
