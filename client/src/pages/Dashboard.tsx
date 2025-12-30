import { Package, AlertTriangle, ShoppingCart } from 'lucide-react';
import KPICard from '@/components/KPICard';
import StockChart from '@/components/StockChart';
import AlertItem from '@/components/AlertItem';
import WarehouseMap from '@/components/WarehouseMap';

export default function Dashboard() {
  // Sample data for KPI cards
  const kpiData = [
    {
      title: 'Total SKUs',
      value: '1,247',
      subtitle: 'Active products',
      icon: Package,
      trend: { value: 12, isPositive: true },
      variant: 'primary' as const,
    },
    {
      title: 'Low Stock Alerts',
      value: '23',
      subtitle: 'Require attention',
      icon: AlertTriangle,
      trend: { value: 8, isPositive: false },
      variant: 'accent' as const,
    },
    {
      title: 'Orders Pending',
      value: '47',
      subtitle: 'In processing',
      icon: ShoppingCart,
      trend: { value: 5, isPositive: true },
      variant: 'default' as const,
    },
  ];

  // Sample data for stock chart
  const stockData = [
    { category: 'Electronics', current: 2400, reorderLevel: 1500 },
    { category: 'Tools', current: 1800, reorderLevel: 1200 },
    { category: 'Hardware', current: 3200, reorderLevel: 2000 },
    { category: 'Fasteners', current: 1500, reorderLevel: 1000 },
    { category: 'Safety Gear', current: 900, reorderLevel: 800 },
    { category: 'Accessories', current: 2100, reorderLevel: 1500 },
  ];

  // Sample data for alerts
  const alerts = [
    {
      sku: 'SKU-001-E',
      productName: 'Industrial Drill Bit Set',
      currentStock: 45,
      reorderLevel: 100,
      warehouse: 'Warehouse A',
      severity: 'critical' as const,
    },
    {
      sku: 'SKU-002-T',
      productName: 'Precision Screwdriver Kit',
      currentStock: 120,
      reorderLevel: 150,
      warehouse: 'Warehouse B',
      severity: 'warning' as const,
    },
    {
      sku: 'SKU-003-H',
      productName: 'Stainless Steel Bolts (M8)',
      currentStock: 250,
      reorderLevel: 300,
      warehouse: 'Warehouse C',
      severity: 'warning' as const,
    },
  ];

  // Sample data for warehouses
  const warehouses = [
    {
      id: '1',
      name: 'Warehouse A',
      location: 'New York, NY',
      itemCount: 8500,
      capacity: 10000,
      utilization: 85,
    },
    {
      id: '2',
      name: 'Warehouse B',
      location: 'Los Angeles, CA',
      itemCount: 7200,
      capacity: 10000,
      utilization: 72,
    },
    {
      id: '3',
      name: 'Warehouse C',
      location: 'Chicago, IL',
      itemCount: 6800,
      capacity: 8000,
      utilization: 85,
    },
    {
      id: '4',
      name: 'Warehouse D',
      location: 'Houston, TX',
      itemCount: 5400,
      capacity: 8000,
      utilization: 68,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-2">Real-time inventory monitoring and insights</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpiData.map((kpi, index) => (
          <KPICard
            key={index}
            title={kpi.title}
            value={kpi.value}
            subtitle={kpi.subtitle}
            icon={kpi.icon}
            trend={kpi.trend}
            variant={kpi.variant}
          />
        ))}
      </div>

      {/* Stock Chart */}
      <div>
        <StockChart data={stockData} />
      </div>

      {/* Warehouse Map and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Warehouse Distribution */}
        <div className="lg:col-span-2">
          <WarehouseMap warehouses={warehouses} />
        </div>

        {/* Reorder Alerts */}
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 shadow-lg">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-slate-900">Reorder Alerts</h3>
            <p className="text-sm text-slate-600 mt-1">{alerts.length} items need attention</p>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {alerts.map((alert, index) => (
              <AlertItem
                key={index}
                sku={alert.sku}
                productName={alert.productName}
                currentStock={alert.currentStock}
                reorderLevel={alert.reorderLevel}
                warehouse={alert.warehouse}
                severity={alert.severity}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
