
import { useState, useEffect } from 'react';
import { Header } from '@/components/Layout/Header';
import { Navigation } from '@/components/Layout/Navigation';
import { FeedPage } from '@/components/Feed/FeedPage';
import { ListingsPage } from '@/components/Listings/ListingsPage';
import { SustainabilityPage } from '@/components/Sustainability/SustainabilityPage';
import { CreateListingPage } from '@/components/CreateListing/CreateListingPage';
import { Chatbot } from '@/components/Chatbot/Chatbot';
import { OnboardingModal } from '@/components/Onboarding/OnboardingModal';

const Index = () => {
  const [activeTab, setActiveTab] = useState('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnboarding, setShowOnboarding] = useState(true);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    // In a real app, you'd save the onboarding completion status
    localStorage.setItem('re365-onboarding-complete', 'true');
  };

  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingComplete = localStorage.getItem('re365-onboarding-complete');
    if (onboardingComplete) {
      setShowOnboarding(false);
    }
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'feed':
        return <FeedPage searchQuery={searchQuery} />;
      case 'listings':
        return <ListingsPage searchQuery={searchQuery} />;
      case 'sustainability':
        return <SustainabilityPage />;
      case 'create':
        return <CreateListingPage />;
      case 'settings':
        return (
          <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-microsoft-gray-800 mb-6">Settings</h1>
            <div className="space-y-6">
              <div className="bg-white microsoft-shadow rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">Account Settings</h2>
                <p className="text-microsoft-gray-600">
                  Manage your profile, notifications, and privacy settings.
                </p>
              </div>
            </div>
          </div>
        );
      default:
        return <FeedPage searchQuery={searchQuery} />;
    }
  };

  return (
    <div className="min-h-screen bg-microsoft-gray-50">
      <Header onSearchChange={setSearchQuery} searchQuery={searchQuery} />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="pb-8">
        {renderContent()}
      </main>

      <Chatbot />
      
      <OnboardingModal 
        isOpen={showOnboarding}
        onComplete={handleOnboardingComplete}
      />
    </div>
  );
};

export default Index;
