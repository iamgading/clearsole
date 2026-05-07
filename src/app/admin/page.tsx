'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import SideNav from '@/components/SideNav'
import { RevenueChart, OrdersChart, ServicesChart } from '@/components/Charts'
import { SearchBar, FilterDropdown } from '@/components/SearchBar'
import { formatNumber, formatCurrency } from '@/lib/format'
import { 
  Search, 
  Menu, 
  TrendingUp, 
  Users, 
  Package, 
  DollarSign,
  ChevronRight,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  Calendar,
  BarChart3,
  Filter,
  Download,
  Plus,
  Settings,
  LogOut,
  Bell,
  UserCheck,
  ShoppingCart,
  Award
} from 'lucide-react'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')

  const stats = {
    today: {
      orders: 24,
      revenue: 1250000,
      customers: 8,
      completed: 18
    },
    week: {
      orders: 156,
      revenue: 8750000,
      customers: 42,
      completed: 132
    },
    month: {
      orders: 624,
      revenue: 35000000,
      customers: 168,
      completed: 528
    }
  }

  const recentOrders = [
    { id: 'ORD-001', customer: 'Ahmad Fauzi', service: 'Deep Clean', status: 'in-progress', amount: 50000, date: '2024-01-15 09:30' },
    { id: 'ORD-002', customer: 'Siti Rahayu', service: 'Repaint', status: 'completed', amount: 75000, date: '2024-01-15 08:15' },
    { id: 'ORD-003', customer: 'Budi Santoso', service: 'Whitening Canvas', status: 'pending', amount: 45000, date: '2024-01-15 07:00' },
    { id: 'ORD-004', customer: 'Dewi Lestari', service: 'Deep Clean', status: 'in-progress', amount: 50000, date: '2024-01-15 06:45' },
    { id: 'ORD-005', customer: 'Rudi Hermawan', service: 'Repaint', status: 'completed', amount: 75000, date: '2024-01-15 05:30' }
  ]

  const topCustomers = [
    { name: 'Ahmad Fauzi', orders: 12, totalSpent: 650000, points: 1250, member: 'Gold' },
    { name: 'Siti Rahayu', orders: 10, totalSpent: 580000, points: 980, member: 'Gold' },
    { name: 'Budi Santoso', orders: 8, totalSpent: 420000, points: 750, member: 'Silver' },
    { name: 'Dewi Lestari', orders: 7, totalSpent: 380000, points: 680, member: 'Silver' },
    { name: 'Rudi Hermawan', orders: 6, totalSpent: 320000, points: 560, member: 'Silver' }
  ]

  const popularServices = [
    { name: 'Deep Clean', orders: 285, revenue: 14250000, growth: 12.5 },
    { name: 'Repaint', orders: 156, revenue: 11700000, growth: 8.3 },
    { name: 'Whitening Canvas', orders: 183, revenue: 8235000, growth: 15.7 },
    { name: 'Premium Care', orders: 42, revenue: 4200000, growth: 22.1 }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50'
      case 'in-progress': return 'text-blue-600 bg-blue-50'
      case 'pending': return 'text-yellow-600 bg-yellow-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Selesai'
      case 'in-progress': return 'Proses'
      case 'pending': return 'Menunggu'
      default: return status
    }
  }

  const getMemberColor = (member: string) => {
    switch (member) {
      case 'Gold': return 'text-yellow-600 bg-yellow-50'
      case 'Silver': return 'text-gray-600 bg-gray-100'
      default: return 'text-blue-600 bg-blue-50'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SideNav />
      <header className="bg-white/80 backdrop-blur-xl border-b border-border shadow-sm sticky top-0 z-40 lg:pr-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                  <span className="text-white font-bold text-xl">CS</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground">Clearsole</h1>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-primary">Admin Console</p>
                </div>
              </div>
              
              <nav className="hidden lg:flex items-center space-x-1">
                {[
                  { id: 'overview', label: 'Overview', icon: <TrendingUp className="w-4 h-4" /> },
                  { id: 'orders', label: 'Pesanan', icon: <Package className="w-4 h-4" /> },
                  { id: 'customers', label: 'Pelanggan', icon: <Users className="w-4 h-4" /> },
                  { id: 'services', label: 'Layanan', icon: <Settings className="w-4 h-4" /> },
                  { id: 'reports', label: 'Laporan', icon: <BarChart3 className="w-4 h-4" /> }
                ].map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      activeTab === item.id 
                        ? 'bg-primary/10 text-primary font-bold' 
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    {item.icon}
                    <span className="text-sm">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex items-center space-x-6">
              <div className="relative hidden xl:block">
                <SearchBar
                  placeholder="Cari data..."
                  onSearch={setSearchQuery}
                  className="w-72"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="relative p-2.5 hover:bg-secondary rounded-xl transition-colors text-muted-foreground">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                
                <div className="h-8 w-px bg-border mx-2" />

                <div className="flex items-center space-x-3 pl-2">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-foreground leading-none">Admin Gading</p>
                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter mt-1 text-right">Super Admin</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 transition-transform hover:scale-105 cursor-pointer">
                    <span className="font-bold">AG</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 lg:pr-32 pb-32 lg:pb-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
                <p className="text-gray-500">Selamat datang kembali, Admin!</p>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Hari Ini</span>
                </Button>
                <Button className="flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Export Data</span>
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: 'Pesanan Hari Ini', value: stats.today.orders, trend: '+12.5%', icon: <ShoppingCart className="w-6 h-6" />, color: 'blue' },
                { label: 'Pendapatan Hari Ini', value: `Rp ${(stats.today.revenue / 1000000).toFixed(1)}M`, trend: '+8.3%', icon: <DollarSign className="w-6 h-6" />, color: 'green' },
                { label: 'Pelanggan Baru', value: stats.today.customers, trend: '5 orang', icon: <Users className="w-6 h-6" />, color: 'purple' },
                { label: 'Pesanan Selesai', value: stats.today.completed, trend: '75% rate', icon: <CheckCircle className="w-6 h-6" />, color: 'yellow' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="border-none shadow-premium hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                    <CardContent className="p-0">
                      <div className="p-6 flex items-center justify-between relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
                        <div className="relative z-10">
                          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">{item.label}</p>
                          <p className="text-3xl font-black text-foreground tracking-tight">{item.value}</p>
                          <div className={`flex items-center space-x-1 mt-2 ${item.trend.includes('+') || item.trend.includes('orang') ? 'text-green-600' : 'text-primary'}`}>
                            <TrendingUp className="w-3 h-3" />
                            <span className="text-[11px] font-bold">{item.trend} dari kemarin</span>
                          </div>
                        </div>
                        <div className={`w-14 h-14 bg-${item.color}-500/10 rounded-2xl flex items-center justify-center text-${item.color}-600 relative z-10 group-hover:bg-${item.color}-500 group-hover:text-white transition-all duration-300`}>
                          {item.icon}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Pesanan Terbaru</CardTitle>
                      <Button variant="ghost" size="sm" onClick={() => setActiveTab('orders')}>
                        Lihat Semua <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentOrders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Package className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium">{order.customer}</p>
                              <p className="text-sm text-gray-500">{order.service} • {order.date}</p>
                            </div>
                          </div>
                           <div className="flex items-center space-x-4">
                             <div className="text-right">
                               <p className="font-semibold">{formatCurrency(order.amount)}</p>
                               <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                 {getStatusText(order.status)}
                               </span>
                             </div>
                           </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Pelanggan Top</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topCustomers.map((customer, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:border-blue-300 transition">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-blue-600 font-semibold text-xs">{customer.name.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                            <div>
                              <p className="font-medium text-sm">{customer.name}</p>
                              <p className="text-xs text-gray-500">{customer.orders} pesanan</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-sm">Rp {(customer.totalSpent / 1000).toFixed(0)}K</p>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMemberColor(customer.member)}`}>
                              {customer.member}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>Layanan Populer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {popularServices.map((service, index) => (
                        <div key={index} className="p-3 border border-gray-100 rounded-lg hover:border-blue-300 transition">
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-medium text-sm">{service.name}</p>
                            <div className={`flex items-center space-x-1 ${service.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {service.growth > 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                              <span className="text-xs font-medium">{Math.abs(service.growth)}%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-500">{service.orders} pesanan</p>
                            <p className="text-xs font-semibold">Rp {(service.revenue / 1000).toFixed(0)}K</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RevenueChart />
              </div>
              <div>
                <ServicesChart />
              </div>
            </div>

            <div>
              <OrdersChart />
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Semua Pesanan</h2>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Filter className="w-4 h-4" />
                  <span>Filter</span>
                </Button>
                <Button className="flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Pesanan Baru</span>
                </Button>
              </div>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Package className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{order.customer}</h3>
                            <p className="text-sm text-gray-500">{order.id} • {order.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                            {getStatusText(order.status)}
                          </span>
                          <Button variant="outline" size="sm">Detail</Button>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-100">
                        <div>
                          <p className="text-sm text-gray-500">Layanan</p>
                          <p className="font-medium">{order.service}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Biaya</p>
                          <p className="font-medium">Rp {order.amount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Metode</p>
                          <p className="font-medium">Transfer</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Poin</p>
                          <p className="font-medium">+{Math.floor(order.amount / 100)}</p>
                        </div>
                      </div>

                      {order.status === 'in-progress' && (
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <p className="text-sm text-gray-500 mb-2">Progress Pengerjaan</p>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-2 bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs">
                              <CheckCircle className="w-3 h-3" />
                              <span>Diterima</span>
                            </div>
                            <div className="flex items-center space-x-2 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs">
                              <Clock className="w-3 h-3" />
                              <span>Pengerjaan</span>
                            </div>
                            <div className="flex items-center space-x-2 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">
                              <Package className="w-3 h-3" />
                              <span>Selesai</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Daftar Pelanggan</h2>
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Tambah Pelanggan</span>
              </Button>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {topCustomers.map((customer, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-blue-600 font-semibold text-lg">{customer.name.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{customer.name}</h3>
                            <p className="text-sm text-gray-500">Member sejak Jan 2024</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-4 py-2 rounded-full text-sm font-medium ${getMemberColor(customer.member)}`}>
                            {customer.member} Member
                          </span>
                          <Button variant="outline" size="sm">Lihat Profil</Button>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-100">
                        <div>
                          <p className="text-sm text-gray-500">Total Pesanan</p>
                          <p className="font-medium">{customer.orders}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Total Pengeluaran</p>
                          <p className="font-medium">{formatCurrency(customer.totalSpent)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Poin Tersedia</p>
                          <p className="font-medium text-blue-600">{customer.points} poin</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Status</p>
                          <p className="font-medium text-green-600">Aktif</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Kelola Layanan</h2>
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Tambah Layanan</span>
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularServices.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition">
                  <CardHeader>
                    <CardTitle>{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Total Pesanan</span>
                        <span className="font-semibold">{service.orders}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Pendapatan</span>
                        <span className="font-semibold">Rp {(service.revenue / 1000).toFixed(0)}K</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Growth</span>
                        <div className={`flex items-center space-x-1 ${service.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {service.growth > 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                          <span className="font-semibold text-sm">{Math.abs(service.growth)}%</span>
                        </div>
                      </div>
                      <div className="flex space-x-2 pt-4 border-t border-gray-100">
                        <Button variant="outline" size="sm" className="flex-1">
                          Edit
                        </Button>
                        <Button size="sm" className="flex-1">
                          Aktif
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Laporan Bisnis</h2>
              <Button className="flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export PDF</span>
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Pendapatan Bulanan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Januari 2024</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-blue-100 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                        <span className="font-semibold text-sm">Rp 35M</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Desember 2023</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-blue-100 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '68%' }}></div>
                        </div>
                        <span className="font-semibold text-sm">Rp 32M</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">November 2023</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-blue-100 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '82%' }}></div>
                        </div>
                        <span className="font-semibold text-sm">Rp 38M</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Pelanggan Aktif</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Member Gold</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-yellow-100 rounded-full h-2">
                          <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                        </div>
                        <span className="font-semibold text-sm">48</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Member Silver</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-100 rounded-full h-2">
                          <div className="bg-gray-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                        <span className="font-semibold text-sm">96</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Member Regular</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-blue-100 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-semibold text-sm">168</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Layanan Terpopuler</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {popularServices.map((service, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-semibold text-blue-600">
                            {index + 1}
                          </div>
                          <span className="text-sm font-medium">{service.name}</span>
                        </div>
                        <span className="font-semibold text-sm">{service.orders} pesanan</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Churn Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Januari 2024</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-red-100 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                        </div>
                        <span className="font-semibold text-sm text-red-600">5%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Desember 2023</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-red-100 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{ width: '20%' }}></div>
                        </div>
                        <span className="font-semibold text-sm text-red-600">8%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">November 2023</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-red-100 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{ width: '12%' }}></div>
                        </div>
                        <span className="font-semibold text-sm text-red-600">4%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
