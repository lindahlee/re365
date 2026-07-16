
import { Search, User, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { sampleUser } from '@/data/sampleData';

interface HeaderProps {
  onSearchChange: (query: string) => void;
  searchQuery: string;
}

export function Header({ onSearchChange, searchQuery }: HeaderProps) {
  return (
    <header className="bg-white microsoft-shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-microsoft-blue rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-microsoft-gray-800">Re365</h1>
                <p className="text-xs text-microsoft-gray-600">Internal Marketplace</p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-microsoft-gray-500 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search listings, posts, or discussions..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 fluent-input border-microsoft-gray-300 focus:border-microsoft-blue"
              />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-microsoft-red rounded-full"></span>
            </Button>
            
            <div className="flex items-center space-x-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={sampleUser.avatar} alt={sampleUser.name} />
                <AvatarFallback>{sampleUser.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-microsoft-gray-800">{sampleUser.name}</p>
                <p className="text-xs text-microsoft-gray-600">{sampleUser.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
