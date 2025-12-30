import { AlertCircle, TrendingDown } from 'lucide-react';

interface AlertItemProps {
  sku: string;
  productName: string;
  currentStock: number;
  reorderLevel: number;
  warehouse: string;
  severity: 'critical' | 'warning';
}

export default function AlertItem({
  sku,
  productName,
  currentStock,
  reorderLevel,
  warehouse,
  severity,
}: AlertItemProps) {
  const isCritical = severity === 'critical';
  const bgColor = isCritical ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200';
  const iconColor = isCritical ? 'text-red-600' : 'text-amber-600';
  const badgeColor = isCritical ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800';

  return (
    <div className={`border rounded-lg p-4 ${bgColor} transition-all duration-200 hover:shadow-md`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${isCritical ? 'bg-red-200' : 'bg-amber-200'}`}>
          <AlertCircle className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="font-semibold text-slate-900 truncate">{productName}</p>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${badgeColor}`}>
              {isCritical ? 'Critical' : 'Warning'}
            </span>
          </div>
          <p className="text-xs text-slate-600 mb-2">SKU: {sku}</p>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <p className="text-slate-500">Current</p>
              <p className="font-semibold text-slate-900">{currentStock} units</p>
            </div>
            <div>
              <p className="text-slate-500">Reorder Level</p>
              <p className="font-semibold text-slate-900">{reorderLevel} units</p>
            </div>
            <div>
              <p className="text-slate-500">Location</p>
              <p className="font-semibold text-slate-900">{warehouse}</p>
            </div>
          </div>
        </div>
        <TrendingDown className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-1`} />
      </div>
    </div>
  );
}
