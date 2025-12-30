import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'accent';
}

export default function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'default',
}: KPICardProps) {
  const variantClasses = {
    default: 'from-slate-50 to-slate-100',
    primary: 'from-cyan-50 to-teal-100',
    accent: 'from-amber-50 to-orange-100',
  };

  return (
    <div className={`bg-gradient-to-br ${variantClasses[variant]} rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600 mb-2">{title}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
            {trend && (
              <span className={`text-sm font-semibold ${trend.isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${variant === 'accent' ? 'bg-amber-200' : variant === 'primary' ? 'bg-cyan-200' : 'bg-slate-200'}`}>
          <Icon className={`w-6 h-6 ${variant === 'accent' ? 'text-amber-700' : variant === 'primary' ? 'text-cyan-700' : 'text-slate-700'}`} />
        </div>
      </div>
    </div>
  );
}
