import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface StockData {
  category: string;
  current: number;
  reorderLevel: number;
}

interface StockChartProps {
  data: StockData[];
}

export default function StockChart({ data }: StockChartProps) {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 shadow-lg">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">Stock Levels by Category</h3>
        <p className="text-sm text-slate-600 mt-1">Current inventory vs. reorder thresholds</p>
      </div>

      <div className="w-full h-80 bg-white rounded-lg p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#0891b2" stopOpacity={0.8} />
              </linearGradient>
              <linearGradient id="colorReorder" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#cbd5e1" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="category" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
              cursor={{ fill: 'rgba(6, 182, 212, 0.1)' }}
            />
            <Legend />
            <Bar dataKey="current" fill="url(#colorCurrent)" name="Current Stock" radius={[8, 8, 0, 0]} />
            <Bar dataKey="reorderLevel" fill="url(#colorReorder)" name="Reorder Level" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
