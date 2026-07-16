
import { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ChatMessage {
  id: string;
  content: string;
  isFromBot: boolean;
  timestamp: Date;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: "Hi! I'm your Re365 assistant. I can help you find listings, understand our sustainability impact, or guide you through posting items. What would you like to know?",
      isFromBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputMessage,
      isFromBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: getBotResponse(inputMessage),
        isFromBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('sustainability') || input.includes('co2') || input.includes('environment')) {
      return "Great question! Re365 helps Microsoft employees reduce environmental impact through item reuse. You've collectively saved 1,247kg of CO₂ this month - equivalent to planting 56 trees! Each trade keeps items out of landfills and supports our carbon negative goals.";
    }
    
    if (input.includes('find') || input.includes('search') || input.includes('looking for')) {
      return "I can help you find items! Try using our search filters on the Browse page. You can filter by category (Equipment, Apparel, Electronics, Home goods), type (Buy/Rent/Free), and even donation status. What specific item are you looking for?";
    }
    
    if (input.includes('sell') || input.includes('list') || input.includes('post')) {
      return "To create a listing, go to the 'Create Listing' tab. You'll choose whether to sell, rent, or donate your item, add photos and description, set pricing, and even choose to donate proceeds to partner organizations like Boys & Girls Club!";
    }
    
    if (input.includes('price') || input.includes('cost') || input.includes('expensive')) {
      return "Prices on Re365 vary widely! We have free items (donations), rentals starting at $5/day, and sales from $10-$1000+. Many sellers offer below-market prices since they're helping colleagues and supporting sustainability.";
    }
    
    if (input.includes('rent') || input.includes('rental')) {
      return "Rentals are perfect for items you need temporarily! Camera equipment, tools, formal wear, and electronics are popular rental categories. You can request specific dates, and owners approve/deny requests through their dashboard.";
    }
    
    if (input.includes('partner') || input.includes('donation') || input.includes('charity')) {
      return "We partner with amazing local organizations! Boys & Girls Club (15 electronics donated), Seattle Goodwill (8 clothing items), Redmond Community Center (5 home goods), and Tech for All (3 computers). When you donate proceeds, you're directly supporting these communities.";
    }

    if (input.includes('help') || input.includes('how') || input.includes('guide')) {
      return "I'm here to help! I can assist with: 🔍 Finding specific items, 📝 Creating listings, 💚 Understanding sustainability impact, 🏢 Learning about partner organizations, 💬 Connecting with sellers, or 📊 Tracking your environmental contributions. What would you like help with?";
    }
    
    return "That's a great question! I can help you with finding listings, creating posts, understanding our sustainability impact, or connecting with other Microsoft employees. You can also browse our FAQ section or contact the Re365 team directly. What specific assistance do you need?";
  };

  const quickActions = [
    "Find a standing desk",
    "How do I create a listing?",
    "Show sustainability impact",
    "How do rentals work?"
  ];

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 rounded-full w-14 h-14 fluent-button-primary shadow-lg hover:shadow-xl transition-all z-40"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] microsoft-shadow-elevated z-40 flex flex-col">
          <CardHeader className="pb-3 bg-microsoft-blue text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Bot className="w-5 h-5" />
                <span>Re365 Assistant</span>
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white hover:bg-opacity-20 p-1"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="text-sm opacity-90">
              Here to help with your marketplace needs
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-2 ${
                      message.isFromBot ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    {message.isFromBot && (
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-microsoft-blue text-white">
                          <Bot className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    
                    <div
                      className={`max-w-[280px] p-3 rounded-lg text-sm ${
                        message.isFromBot
                          ? 'bg-microsoft-gray-100 text-microsoft-gray-800'
                          : 'bg-microsoft-blue text-white'
                      }`}
                    >
                      {message.content}
                    </div>

                    {!message.isFromBot && (
                      <Avatar className="w-8 h-8">
                        <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face" />
                        <AvatarFallback>
                          <User className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <div className="text-xs text-microsoft-gray-500 mb-2">Quick actions:</div>
                <div className="space-y-1">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setInputMessage(action);
                        handleSendMessage();
                      }}
                      className="w-full justify-start text-left text-xs h-auto py-1 px-2 text-microsoft-blue hover:bg-microsoft-blue-light"
                    >
                      {action}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="fluent-input text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="fluent-button-primary px-3"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
