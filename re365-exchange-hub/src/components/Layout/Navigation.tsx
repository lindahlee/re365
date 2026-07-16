
import { useState } from 'react';
import { Home, Plus, Package, Leaf, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navigationItems = [
  { id: 'feed', label: 'Feed', icon: Home },
  { id: 'create', label: 'Create Listing', icon: Plus },
  { id: 'listings', label: 'Browse', icon: Package },
  { id: 'sustainability', label: 'Impact', icon: Leaf },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="bg-white microsoft-shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors duration-200",
                  isActive
                    ? "border-microsoft-blue text-microsoft-blue"
                    : "border-transparent text-microsoft-gray-600 hover:text-microsoft-blue hover:border-microsoft-gray-300"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
