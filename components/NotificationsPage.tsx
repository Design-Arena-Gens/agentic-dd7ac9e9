'use client';

import { useState } from 'react';
import { ThumbsUp, MessageCircle, UserPlus, Briefcase, Bell, CheckCheck } from 'lucide-react';

interface Notification {
  id: number;
  type: 'like' | 'comment' | 'connection' | 'job' | 'mention';
  user: {
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  read: boolean;
}

export default function NotificationsPage() {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'like',
      user: {
        name: 'Sarah Johnson',
        avatar: '👩‍💼',
      },
      content: 'liked your post about product management',
      timestamp: '5m ago',
      read: false,
    },
    {
      id: 2,
      type: 'comment',
      user: {
        name: 'Michael Chen',
        avatar: '👨‍💻',
      },
      content: 'commented on your article about microservices',
      timestamp: '15m ago',
      read: false,
    },
    {
      id: 3,
      type: 'connection',
      user: {
        name: 'Emily Rodriguez',
        avatar: '👩‍🎨',
      },
      content: 'accepted your connection request',
      timestamp: '1h ago',
      read: false,
    },
    {
      id: 4,
      type: 'job',
      user: {
        name: 'TechCorp',
        avatar: '🏢',
      },
      content: 'posted a new job that matches your profile: Senior Developer',
      timestamp: '2h ago',
      read: true,
    },
    {
      id: 5,
      type: 'mention',
      user: {
        name: 'David Martinez',
        avatar: '👨‍💼',
      },
      content: 'mentioned you in a post',
      timestamp: '3h ago',
      read: true,
    },
    {
      id: 6,
      type: 'like',
      user: {
        name: 'Jennifer Williams',
        avatar: '👩‍💼',
      },
      content: 'and 15 others liked your comment',
      timestamp: '5h ago',
      read: true,
    },
    {
      id: 7,
      type: 'connection',
      user: {
        name: 'Robert Taylor',
        avatar: '👨‍💻',
      },
      content: 'wants to connect with you',
      timestamp: '1d ago',
      read: true,
    },
    {
      id: 8,
      type: 'job',
      user: {
        name: 'StartupX',
        avatar: '🚀',
      },
      content: 'Your application for Frontend Developer is being reviewed',
      timestamp: '2d ago',
      read: true,
    },
  ]);

  const handleMarkAsRead = (notificationId: number) => {
    setNotifications(notifications.map(notif =>
      notif.id === notificationId ? { ...notif, read: true } : notif
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'like':
        return <ThumbsUp size={20} className="text-primary-600" />;
      case 'comment':
        return <MessageCircle size={20} className="text-green-600" />;
      case 'connection':
        return <UserPlus size={20} className="text-purple-600" />;
      case 'job':
        return <Briefcase size={20} className="text-orange-600" />;
      case 'mention':
        return <Bell size={20} className="text-blue-600" />;
      default:
        return <Bell size={20} className="text-gray-600" />;
    }
  };

  const filteredNotifications = notifications.filter(notif =>
    filter === 'all' || (filter === 'unread' && !notif.read)
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-2xl mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-sm text-gray-600 mt-1">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              <CheckCheck size={18} />
              Mark all read
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors relative ${
              filter === 'unread'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Unread
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="divide-y divide-gray-200 pb-16">
        {filteredNotifications.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Bell size={48} className="mx-auto mb-3 opacity-50" />
            <p className="font-medium mb-1">No notifications</p>
            <p className="text-sm">You're all caught up!</p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => !notification.read && handleMarkAsRead(notification.id)}
              className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                !notification.read ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <div className="text-3xl">{notification.user.avatar}</div>
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">{notification.user.name}</span>{' '}
                    <span className="text-gray-700">{notification.content}</span>
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{notification.timestamp}</span>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-primary-600 rounded-full"></span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
