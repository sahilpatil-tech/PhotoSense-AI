import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

// Custom sleek dark tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0b1728]/95 backdrop-blur-md p-3 rounded-xl border border-secondary/30 shadow-2xl font-label-mono text-xs">
        <p className="text-secondary font-bold mb-1.5 pb-1 border-b border-surface-container-high">
          {label}
        </p>
        <div className="flex flex-col gap-1">
          {payload.map((entry, index) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-on-surface-variant text-[11px]">
                <span
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ backgroundColor: entry.color }}
                />
                {entry.name}:
              </span>
              <span className="font-bold text-on-surface">
                {typeof entry.value === 'number' && entry.value > 1000
                  ? `₹${entry.value.toLocaleString('en-IN')}`
                  : `${entry.value}%`}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export default function PriceChart({ data, type = 'line', lines = [], dataKeyX = 'month', height = 320 }) {
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-surface-container-low rounded-xl text-outline font-label-mono text-xs">
        No telemetry series available
      </div>
    );
  }

  return (
    <div className="w-full h-[320px] md:h-[360px] pt-2">
      <ResponsiveContainer width="100%" height="100%">
        {type === 'area' ? (
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="chartCyanGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06D6F0" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#06D6F0" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1c2b3d" vertical={false} />
            <XAxis
              dataKey={dataKeyX}
              stroke="#687a92"
              tick={{ fill: '#8d90a0', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={{ stroke: '#2a3b52' }}
              tickLine={false}
            />
            <YAxis
              stroke="#687a92"
              tick={{ fill: '#8d90a0', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={{ stroke: '#2a3b52' }}
              tickLine={false}
              tickFormatter={(val) => (val >= 1000 ? `₹${Math.round(val / 1000)}k` : `${val}%`)}
            />
            <Tooltip content={<CustomTooltip />} />
            {lines.map((line) => (
              <Area
                key={line.key}
                type="monotone"
                dataKey={line.key}
                name={line.name || line.key}
                stroke={line.color || '#06D6F0'}
                strokeWidth={2.5}
                fill="url(#chartCyanGrad)"
                dot={{ fill: line.color || '#06D6F0', r: 3 }}
                activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
              />
            ))}
          </AreaChart>
        ) : (
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1c2b3d" vertical={false} />
            <XAxis
              dataKey={dataKeyX}
              stroke="#687a92"
              tick={{ fill: '#8d90a0', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={{ stroke: '#2a3b52' }}
              tickLine={false}
            />
            <YAxis
              stroke="#687a92"
              tick={{ fill: '#8d90a0', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={{ stroke: '#2a3b52' }}
              tickLine={false}
              tickFormatter={(val) => (val >= 1000 ? `₹${Math.round(val / 1000)}k` : `${val}%`)}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{
                paddingTop: '16px',
                fontFamily: 'Inter',
                fontSize: '12px',
                color: '#c3c6d7',
              }}
            />
            {lines.map((line) => (
              <Line
                key={line.key}
                type="monotone"
                dataKey={line.key}
                name={line.name || line.key}
                stroke={line.color || '#06D6F0'}
                strokeWidth={2.5}
                dot={{ fill: line.color, r: 3 }}
                activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
              />
            ))}
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
