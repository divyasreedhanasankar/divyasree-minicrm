import { LeadStatus } from '@/types/lead';
import { cn } from '@/lib/utils';
import { Circle, Phone, CheckCircle2 } from 'lucide-react';

interface StatusBadgeProps {
  status: LeadStatus;
  className?: string;
  showIcon?: boolean;
}

const statusConfig: Record<LeadStatus, { 
  label: string; 
  className: string; 
  icon: typeof Circle;
}> = {
  new: {
    label: 'New',
    className: 'bg-status-new/10 text-status-new border-status-new/20 hover:bg-status-new/15',
    icon: Circle,
  },
  contacted: {
    label: 'Contacted',
    className: 'bg-status-contacted/10 text-status-contacted border-status-contacted/20 hover:bg-status-contacted/15',
    icon: Phone,
  },
  converted: {
    label: 'Converted',
    className: 'bg-status-converted/10 text-status-converted border-status-converted/20 hover:bg-status-converted/15',
    icon: CheckCircle2,
  },
};

export const StatusBadge = ({ status, className, showIcon = true }: StatusBadgeProps) => {
  const config = statusConfig[status];
  const IconComponent = config.icon;
  
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-200',
        config.className,
        status === 'new' && 'badge-new',
        className
      )}
    >
      {showIcon && <IconComponent className="w-3 h-3" />}
      {config.label}
    </span>
  );
};
