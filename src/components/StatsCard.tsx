import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  iconClassName?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  delay?: number;
}

export const StatsCard = ({ title, value, icon: Icon, iconClassName, trend, delay = 0 }: StatsCardProps) => {
  return (
    <Card 
      className="stats-card hover-lift shadow-card border-0 bg-card overflow-hidden group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardContent className="p-6 relative">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground tracking-wide">{title}</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-display font-bold text-foreground animate-count-up">
                {value}
              </p>
              {trend && (
                <span className={cn(
                  'text-xs font-medium px-2 py-0.5 rounded-full',
                  trend.isPositive 
                    ? 'bg-status-converted/10 text-status-converted' 
                    : 'bg-destructive/10 text-destructive'
                )}>
                  {trend.isPositive ? '+' : ''}{trend.value}%
                </span>
              )}
            </div>
          </div>
          <div className={cn(
            'w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110',
            iconClassName
          )}>
            <Icon className="w-7 h-7" />
          </div>
        </div>
        
        {/* Decorative gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </CardContent>
    </Card>
  );
};