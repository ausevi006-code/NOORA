'use client';

import { LucideIcon } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  items: NavItem[];
}

export default function BottomNav({ activeTab, onTabChange, items }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-noora-surface border-t border-noora-border bottom-nav-safe">
      <div className="app-container max-w-none">
        <div className="flex justify-around items-center h-16 px-2">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`flex flex-col items-center justify-center w-full py-2 transition-colors ${
                  isActive ? 'text-noora-wine' : 'text-noora-text-muted'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
