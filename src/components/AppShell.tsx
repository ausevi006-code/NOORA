'use client';

import { useState } from 'react';
import TodayScreen from './TodayScreen';
import MyPathScreen from './MyPathScreen';
import NuraScreen from './NuraScreen';
import AzkarsScreen from './AzkarsScreen';
import ProfileScreen from './ProfileScreen';
import BottomNav from './BottomNav';
import { Calendar, BookOpen, Sparkles, Moon, User } from 'lucide-react';

type Tab = 'today' | 'mypath' | 'nura' | 'azkars' | 'profile';

export default function AppShell() {
  const [activeTab, setActiveTab] = useState<Tab>('today');

  const renderScreen = () => {
    switch (activeTab) {
      case 'today':
        return <TodayScreen />;
      case 'mypath':
        return <MyPathScreen />;
      case 'nura':
        return <NuraScreen />;
      case 'azkars':
        return <AzkarsScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <TodayScreen />;
    }
  };

  const navItems = [
    { id: 'today' as Tab, label: 'Сегодня', icon: Calendar },
    { id: 'mypath' as Tab, label: 'Мой путь', icon: BookOpen },
    { id: 'nura' as Tab, label: 'Нура', icon: Sparkles },
    { id: 'azkars' as Tab, label: 'Азкары', icon: Moon },
    { id: 'profile' as Tab, label: 'Профиль', icon: User },
  ];

  return (
    <div className="min-h-screen bg-noora-bg pb-20">
      {renderScreen()}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} items={navItems} />
    </div>
  );
}
