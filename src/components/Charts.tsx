'use client'

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6']

interface ChartProps {
  data: any[]
  type: 'bar' | 'line' | 'pie'
  xKey?: string
  yKey?: string
  title?: string
  height?: number
}

export function Chart({ data, type, xKey, yKey, title, height = 300 }: ChartProps) {
  if (type === 'bar') {
    return (
      <div>
        {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey={yKey} fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  if (type === 'line') {
    return (
      <div>
        {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey={yKey} stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    )
  }

  if (type === 'pie') {
    return (
      <div>
        {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return null
}

// Predefined chart data components
export function RevenueChart() {
  const data = [
    { name: 'Jan', value: 35000000 },
    { name: 'Feb', value: 42000000 },
    { name: 'Mar', value: 38000000 },
    { name: 'Apr', value: 45000000 },
    { name: 'Mei', value: 52000000 },
    { name: 'Jun', value: 48000000 },
  ]

  return <Chart type="bar" data={data} xKey="name" yKey="value" title="Pendapatan Bulanan" height={300} />
}

export function OrdersChart() {
  const data = [
    { name: 'Sen', orders: 24 },
    { name: 'Sel', orders: 32 },
    { name: 'Rab', orders: 28 },
    { name: 'Kam', orders: 35 },
    { name: 'Jum', orders: 42 },
    { name: 'Sab', orders: 48 },
    { name: 'Min', orders: 18 },
  ]

  return <Chart type="line" data={data} xKey="name" yKey="orders" title="Pesanan Mingguan" height={300} />
}

export function ServicesChart() {
  const data = [
    { name: 'Deep Clean', value: 285 },
    { name: 'Repaint', value: 156 },
    { name: 'Whitening Canvas', value: 183 },
    { name: 'Premium Care', value: 42 },
  ]

  return <Chart type="pie" data={data} title="Distribusi Layanan" height={300} />
}
