'use client';

import { useState } from 'react';
import FeedPage from '@/components/FeedPage';
import ChatPage from '@/components/ChatPage';
import JobsPage from '@/components/JobsPage';
import NetworkPage from '@/components/NetworkPage';
import NotificationsPage from '@/components/NotificationsPage';
import ProfilePage from '@/components/ProfilePage';
import BottomNav from '@/components/BottomNav';

export default function Home() {
  const [activeTab, setActiveTab] = useState('feed');

  const renderPage = () => {
    switch (activeTab) {
      case 'feed':
        return <FeedPage />;
      case 'network':
        return <NetworkPage />;
      case 'jobs':
        return <JobsPage />;
      case 'chat':
        return <ChatPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <FeedPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {renderPage()}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
