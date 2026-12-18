interface PendingFieldProps {
  value: string;
  className?: string;
}

export function isPendingVerification(value: string): boolean {
  return value.includes('【待查核') || value.includes('【請依');
}

export function PendingField({ value, className = 'text-[#202522]/90' }: PendingFieldProps) {
  if (isPendingVerification(value)) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-normal leading-snug bg-[#EAE6DF] text-[#5A605C] border border-[#D8D2C7]">
        待查核（詳見官方連結）
      </span>
    );
  }
  return <span className={className}>{value}</span>;
}
