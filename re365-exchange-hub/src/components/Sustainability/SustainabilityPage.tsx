
import { Leaf, Recycle, Users, TrendingUp, Target, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { sustainabilityStats } from '@/data/sampleData';

export function SustainabilityPage() {
  const monthlyGoal = 2000; // CO2 savings goal in kg
  const progressPercentage = (sustainabilityStats.co2Saved / monthlyGoal) * 100;

  const achievements = [
    { title: 'First Trade', description: 'Completed your first sustainable trade', earned: true },
    { title: 'Eco Warrior', description: 'Saved 100kg+ CO₂ through trades', earned: true },
    { title: 'Community Helper', description: 'Helped 10+ colleagues find items', earned: true },
    { title: 'Green Champion', description: 'Saved 500kg+ CO₂ through trades', earned: false },
  ];

  const partnerOrgs = [
    { name: 'Boys & Girls Club', impact: 'Donated 15 electronics', logo: '🏫' },
    { name: 'Seattle Goodwill', impact: 'Donated 8 clothing items', logo: '👕' },
    { name: 'Redmond Community Center', impact: 'Donated 5 home goods', logo: '🏠' },
    { name: 'Tech for All', impact: 'Donated 3 computers', logo: '💻' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-microsoft-gray-800 mb-2">
          Your Sustainability Impact
        </h1>
        <p className="text-microsoft-gray-600">
          See how you're helping Microsoft build a more sustainable future
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="microsoft-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Leaf className="w-5 h-5 text-microsoft-green" />
              <span>CO₂ Saved</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-microsoft-green mb-2">
              {sustainabilityStats.co2Saved}kg
            </div>
            <div className="text-sm text-microsoft-gray-600 mb-3">
              Equivalent to planting {Math.round(sustainabilityStats.co2Saved / 22)} trees
            </div>
            <Progress value={progressPercentage} className="h-2" />
            <div className="text-xs text-microsoft-gray-500 mt-1">
              {Math.round(progressPercentage)}% of monthly goal ({monthlyGoal}kg)
            </div>
          </CardContent>
        </Card>

        <Card className="microsoft-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Recycle className="w-5 h-5 text-microsoft-blue" />
              <span>Items Traded</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-microsoft-blue mb-2">
              {sustainabilityStats.itemsTraded}
            </div>
            <div className="text-sm text-microsoft-gray-600">
              Items kept out of landfills
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Electronics</span>
                <span className="font-medium">23</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Apparel</span>
                <span className="font-medium">45</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Equipment</span>
                <span className="font-medium">31</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Home goods</span>
                <span className="font-medium">57</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="microsoft-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Users className="w-5 h-5 text-microsoft-purple" />
              <span>Community Impact</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-microsoft-purple mb-2">
              {sustainabilityStats.donationsReceived}
            </div>
            <div className="text-sm text-microsoft-gray-600 mb-3">
              Donations to partner organizations
            </div>
            <div className="text-sm text-microsoft-gray-600">
              <TrendingUp className="w-4 h-4 inline mr-1" />
              +15% from last month
            </div>
            <div className="text-xs text-microsoft-green mt-2">
              🏆 Top 10% of contributors
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card className="microsoft-shadow">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-microsoft-yellow" />
            <span>Achievements</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 ${
                  achievement.earned
                    ? 'border-microsoft-green bg-microsoft-green bg-opacity-5'
                    : 'border-microsoft-gray-300 bg-microsoft-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`font-semibold ${
                    achievement.earned ? 'text-microsoft-green' : 'text-microsoft-gray-500'
                  }`}>
                    {achievement.title}
                  </h3>
                  {achievement.earned && (
                    <Badge className="bg-microsoft-green text-white">Earned</Badge>
                  )}
                </div>
                <p className="text-sm text-microsoft-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Partner Organizations */}
      <Card className="microsoft-shadow">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-microsoft-blue" />
            <span>Partner Organizations</span>
          </CardTitle>
          <p className="text-sm text-microsoft-gray-600">
            Organizations supported through your donations
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partnerOrgs.map((org, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-microsoft-blue-light rounded-lg">
                <div className="text-2xl">{org.logo}</div>
                <div>
                  <h3 className="font-semibold text-microsoft-gray-800">{org.name}</h3>
                  <p className="text-sm text-microsoft-gray-600">{org.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Microsoft Sustainability Goals */}
      <Card className="microsoft-shadow bg-gradient-to-r from-microsoft-blue-light to-microsoft-green bg-opacity-10">
        <CardHeader>
          <CardTitle className="text-center">Microsoft's Sustainability Commitment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-4">
            <p className="text-microsoft-gray-700">
              By participating in Re365, you're directly contributing to Microsoft's goal of being
              <strong> carbon negative by 2030</strong> and removing all historical emissions by 2050.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-microsoft-blue">2030</div>
                <div className="text-sm text-microsoft-gray-600">Carbon Negative Goal</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-microsoft-green">100%</div>
                <div className="text-sm text-microsoft-gray-600">Renewable Energy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-microsoft-purple">2050</div>
                <div className="text-sm text-microsoft-gray-600">Historical Emissions Removed</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
