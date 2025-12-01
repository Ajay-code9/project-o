import { useState } from 'react'
import { FiBell, FiCheck, FiX, FiAlertCircle, FiInfo, FiAlertTriangle } from 'react-icons/fi'

const notifications = [
  { id: 1, type: 'order', title: 'New Order Received', message: 'Order ORD-009 has been placed by customer', time: '2 minutes ago', read: false, priority: 'high' },
  { id: 2, type: 'stock', title: 'Low Stock Alert', message: 'Calcium Tablets stock is below minimum level (30 units)', time: '15 minutes ago', read: false, priority: 'high' },
  { id: 3, type: 'prescription', title: 'Prescription Pending', message: 'New prescription uploaded by customer needs review', time: '1 hour ago', read: false, priority: 'medium' },
  { id: 4, type: 'order', title: 'Order Completed', message: 'Order ORD-008 has been successfully delivered', time: '2 hours ago', read: true, priority: 'low' },
  { id: 5, type: 'system', title: 'System Update', message: 'New features available in admin panel', time: '3 hours ago', read: true, priority: 'low' },
  { id: 6, type: 'stock', title: 'Stock Restocked', message: 'Vitamin D3 60000 IU has been restocked (150 units)', time: '5 hours ago', read: true, priority: 'low' }
]

export default function AdminNotifications() {
  const [notificationsList, setNotificationsList] = useState(notifications)
  const [filter, setFilter] = useState('all')

  const filteredNotifications = notificationsList.filter(notif => {
    if (filter === 'unread') return !notif.read
    if (filter === 'read') return notif.read
    return true
  })

  const unreadCount = notificationsList.filter(n => !n.read).length

  const getIcon = (type) => {
    switch (type) {
      case 'order': return <FiBell className="text-lg" />
      case 'stock': return <FiAlertTriangle className="text-lg" />
      case 'prescription': return <FiAlertCircle className="text-lg" />
      default: return <FiInfo className="text-lg" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-red-500'
      case 'medium': return 'border-l-yellow-500'
      default: return 'border-l-blue-500'
    }
  }

  const markAsRead = (id) => {
    setNotificationsList(notificationsList.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotificationsList(notificationsList.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id) => {
    setNotificationsList(notificationsList.filter(n => n.id !== id))
  }

  return (
    <div className="w-full p-4" style={{ width: '100%', maxWidth: '100%', margin: 0, boxSizing: 'border-box' }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-poppins text-4xl font-bold text-gray-900 dark:text-white">
          Notifications
        </h1>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="btn-secondary flex items-center gap-2"
          >
            <FiCheck />
            Mark All as Read
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Total Notifications</h3>
          <div className="text-3xl font-bold mb-1">{notificationsList.length}</div>
          <div className="text-xs opacity-80">All notifications</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Unread</h3>
          <div className="text-3xl font-bold mb-1 text-yellow-300">{unreadCount}</div>
          <div className="text-xs opacity-80">Requires attention</div>
        </div>
        <div className="card-primary">
          <h3 className="font-poppins text-base font-semibold opacity-90 mb-2">Read</h3>
          <div className="text-3xl font-bold mb-1">{notificationsList.length - unreadCount}</div>
          <div className="text-xs opacity-80">Viewed notifications</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              filter === 'all'
                ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              filter === 'unread'
                ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              filter === 'read'
                ? 'bg-luxury-blue text-white shadow-md dark:bg-blue-600'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Read
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <div className="card text-center py-12">
            <FiBell className="text-6xl mx-auto mb-4 text-gray-400 dark:text-gray-500" />
            <p className="text-gray-500 dark:text-gray-400 text-lg">No notifications found</p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`card border-l-4 ${getPriorityColor(notification.priority)} ${
                !notification.read ? 'bg-blue-50 dark:bg-blue-900/10' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  notification.priority === 'high' ? 'bg-red-100 dark:bg-red-900/30' :
                  notification.priority === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                  'bg-blue-100 dark:bg-blue-900/30'
                }`}>
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-poppins text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {notification.title}
                        {!notification.read && (
                          <span className="ml-2 w-2 h-2 bg-blue-500 rounded-full inline-block"></span>
                        )}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-2">{notification.message}</p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm">{notification.time}</p>
                    </div>
                    <div className="flex gap-2">
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-all"
                          title="Mark as read"
                        >
                          <FiCheck />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-all"
                        title="Delete"
                      >
                        <FiX />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

