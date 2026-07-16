
import { useState } from 'react';
import { Plus, MessageCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { samplePosts } from '@/data/sampleData';
import { Post } from '@/types';

interface FeedPageProps {
  searchQuery: string;
}

export function FeedPage({ searchQuery }: FeedPageProps) {
  const [posts] = useState<Post[]>(samplePosts);

  const filteredPosts = posts.filter(post =>
    post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (post.category && post.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Create Post */}
      <Card className="microsoft-shadow">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <Avatar className="w-10 h-10">
              <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face" />
              <AvatarFallback>SC</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <textarea
                placeholder="What do you need? Share requests, discuss sustainability, or help others find what they're looking for..."
                className="w-full p-3 border border-microsoft-gray-300 rounded-lg resize-none focus:border-microsoft-blue focus:ring-1 focus:ring-microsoft-blue outline-none"
                rows={3}
              />
            </div>
          </div>
          <div className="flex justify-between items-center mt-4">
            <div className="flex space-x-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-microsoft-blue-light">
                Equipment
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-microsoft-blue-light">
                Apparel
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-microsoft-blue-light">
                Electronics
              </Badge>
            </div>
            <Button className="fluent-button-primary">
              <Plus className="w-4 h-4 mr-2" />
              Post
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Posts Feed */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <Card key={post.id} className="microsoft-shadow hover:microsoft-shadow-elevated transition-shadow duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={post.authorAvatar} alt={post.authorName} />
                    <AvatarFallback>{post.authorName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-microsoft-gray-800">{post.authorName}</h4>
                    <div className="flex items-center space-x-2 text-sm text-microsoft-gray-600">
                      <Clock className="w-3 h-3" />
                      <span>{formatTimeAgo(post.createdAt)}</span>
                      {post.category && (
                        <>
                          <span>•</span>
                          <Badge variant="secondary" className="text-xs capitalize">
                            {post.category}
                          </Badge>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                {post.canCreateListing && (
                  <Button variant="outline" size="sm" className="fluent-button-secondary">
                    Create Listing
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-microsoft-gray-700 mb-4">{post.content}</p>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" className="text-microsoft-gray-600 hover:text-microsoft-blue">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {post.responses} responses
                </Button>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" className="text-microsoft-gray-600 hover:text-microsoft-blue">
                    Share
                  </Button>
                  <Button variant="ghost" size="sm" className="text-microsoft-gray-600 hover:text-microsoft-blue">
                    Save
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
