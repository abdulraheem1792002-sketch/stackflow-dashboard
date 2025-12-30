import { MapPin, Package } from 'lucide-react';

interface Warehouse {
  id: string;
  name: string;
  location: string;
  itemCount: number;
  capacity: number;
  utilization: number;
}

interface WarehouseMapProps {
  warehouses: Warehouse[];
}

export default function WarehouseMap({ warehouses }: WarehouseMapProps) {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 shadow-lg">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">Warehouse Distribution</h3>
        <p className="text-sm text-slate-600 mt-1">Inventory across all locations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {warehouses.map((warehouse) => (
          <div
            key={warehouse.id}
            className="bg-white rounded-lg p-4 border border-slate-200 hover:shadow-lg transition-all duration-200"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-cyan-100">
                  <MapPin className="w-5 h-5 text-cyan-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{warehouse.name}</h4>
                  <p className="text-xs text-slate-600">{warehouse.location}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">{warehouse.itemCount}</p>
                <p className="text-xs text-slate-600">items</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600">Capacity</span>
                <span className="font-semibold text-slate-900">
                  {warehouse.itemCount} / {warehouse.capacity}
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-teal-600 transition-all duration-300"
                  style={{ width: `${warehouse.utilization}%` }}
                />
              </div>
              <p className="text-xs text-slate-600 text-right">{warehouse.utilization}% utilized</p>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-200">
              <button className="w-full text-xs font-medium text-cyan-600 hover:text-cyan-700 transition-colors flex items-center justify-center gap-1">
                <Package className="w-3 h-3" />
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
