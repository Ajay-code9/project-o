import { useState } from 'react'
import { FiDownload, FiCalendar, FiTrendingUp, FiTrendingDown } from 'react-icons/fi'

const salesData = [
  { month: 'Jan', revenue: 45000, orders: 120, growth: 12 },
  { month: 'Feb', revenue: 52000, orders: 145, growth: 15 },
  { month: 'Mar', revenue: 48000, orders: 135, growth: -8 },
  { month: 'Apr', revenue: 61000, orders: 168, growth: 27 },
  { month: 'May', revenue: 55000, orders: 152, growth: -10 },
  { month: 'Jun', revenue: 67000, orders: 185, growth: 22 }
]

const topProducts = [
  { name: 'Vitamin D3 60000 IU', sales: 450, revenue: 134550 },
  { name: 'Multivitamin Capsules', sales: 380, revenue: 189620 },
  { name: 'Protein Powder', sales: 220, revenue: 285780 },
  { name: 'Omega-3 Fish Oil', sales: 310, revenue: 185690 },
  { name: 'Calcium Tablets', sales: 290, revenue: 101210 }
]

export default function AdminReports() {
  const [dateRange, setDateRange] = useState('month')

  const totalRevenue = salesData.reduce((sum, d) => sum + d.revenue, 0)
  const totalOrders = salesData.reduce((sum, d) => sum + d.orders, 0)
  const avgOrderValue = totalRevenue / totalOrders
  const growthRate = salesData[salesData.length - 1]?.growth || 0

  const maxRevenue = Math.max(...salesData.map(d => d.revenue))

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white">
          Reports & Analytics
        </h1>
        <div className="flex gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input-field"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
          <button className="btn-primary flex items-center gap-2">
            <FiDownload />
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Revenue</h3>
          <div className="text-3xl font-bold mb-1">₹{totalRevenue.toLocaleString()}</div>
          <div className="flex items-center gap-1 text-xs opacity-80">
            {growthRate > 0 ? <FiTrendingUp /> : <FiTrendingDown />}
            {Math.abs(growthRate)}% from previous period
          </div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Orders</h3>
          <div className="text-3xl font-bold mb-1">{totalOrders}</div>
          <div className="text-xs opacity-80">Completed orders</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Avg Order Value</h3>
          <div className="text-3xl font-bold mb-1">₹{Math.round(avgOrderValue)}</div>
          <div className="text-xs opacity-80">Per order</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Growth Rate</h3>
          <div className={`text-3xl font-bold mb-1 ${growthRate > 0 ? 'text-green-300' : 'text-red-300'}`}>
            {growthRate > 0 ? '+' : ''}{growthRate}%
          </div>
          <div className="text-xs opacity-80">Month over month</div>
        </div>
      </div>

      {/* Sales Chart */}
      <div className="card mb-6">
        <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Revenue Overview
        </h2>
        <div className="flex items-end gap-4 h-64 mt-6">
          {salesData.map((data, index) => {
            const height = (data.revenue / maxRevenue) * 100
            return (
              <div key={index} className="flex-1 flex flex-col items-center group">
                <div
                  className="w-full bg-gradient-2 rounded-t-lg transition-all duration-300 hover:opacity-80 cursor-pointer group-hover:scale-y-105"
                  style={{ height: `${height}%` }}
                  title={`₹${data.revenue.toLocaleString()}`}
                ></div>
                <div className="mt-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
                  {data.month}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  ₹{(data.revenue / 1000).toFixed(0)}k
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Top Products */}
      <div className="card">
        <h2 className="font-poppins text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Top Selling Products
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-luxury-blue text-white dark:bg-blue-700">
                <th className="px-6 py-3 text-left rounded-tl-lg font-semibold">Rank</th>
                <th className="px-6 py-3 text-left font-semibold">Product Name</th>
                <th className="px-6 py-3 text-center font-semibold">Units Sold</th>
                <th className="px-6 py-3 text-right rounded-tr-lg font-semibold">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, index) => (
                <tr
                  key={index}
                  className={`border-b border-gray-200 dark:border-gray-700/50 ${
                    index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/30' : ''
                  }`}
                >
                  <td className="px-6 py-4">
                    <span className="bg-luxury-blue dark:bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-gray-100">{product.name}</td>
                  <td className="px-6 py-4 text-center text-gray-700 dark:text-gray-300">{product.sales}</td>
                  <td className="px-6 py-4 text-right text-gray-900 dark:text-gray-100 font-semibold">
                    ₹{product.revenue.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

