
import { useState } from 'react';
import { MapPin, Heart, Target, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: () => void;
}

export function OnboardingModal({ isOpen, onComplete }: OnboardingModalProps) {
  const [step, setStep] = useState(1);
  const [location, setLocation] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [usageIntent, setUsageIntent] = useState('');

  const locations = [
    'Redmond, WA',
    'Seattle, WA',
    'Bellevue, WA',
    'San Francisco, CA',
    'New York, NY',
    'Austin, TX',
    'Remote'
  ];

  const availableInterests = [
    'Tech', 'Gaming', 'Photography', 'Hiking', 'Cooking', 'Fashion',
    'Fitness', 'Reading', 'Music', 'Art', 'Travel', 'Gardening'
  ];

  const handleInterestToggle = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(i => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return location !== '';
      case 2: return interests.length > 0;
      case 3: return usageIntent !== '';
      default: return false;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl microsoft-shadow-elevated">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-microsoft-blue rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">R</span>
            </div>
          </div>
          <CardTitle className="text-2xl">Welcome to Re365!</CardTitle>
          <p className="text-microsoft-gray-600">
            Let's set up your profile to provide the best marketplace experience
          </p>
          <div className="flex justify-center space-x-2 mt-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === step ? 'bg-microsoft-blue' : 
                  i < step ? 'bg-microsoft-green' : 'bg-microsoft-gray-300'
                }`}
              />
            ))}
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-microsoft-blue mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Where are you located?</h3>
                <p className="text-microsoft-gray-600">
                  This helps us show you items from nearby colleagues
                </p>
              </div>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="fluent-input">
                  <SelectValue placeholder="Select your location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map(loc => (
                    <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center">
                <Heart className="w-12 h-12 text-microsoft-blue mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">What are your interests?</h3>
                <p className="text-microsoft-gray-600">
                  Select topics you're interested in to see relevant listings
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {availableInterests.map(interest => (
                  <Label
                    key={interest}
                    className={`cursor-pointer p-3 border-2 rounded-lg text-center transition-colors ${
                      interests.includes(interest)
                        ? 'border-microsoft-blue bg-microsoft-blue-light'
                        : 'border-microsoft-gray-300 hover:border-microsoft-blue'
                    }`}
                    onClick={() => handleInterestToggle(interest)}
                  >
                    <span className="text-sm font-medium">{interest}</span>
                  </Label>
                ))}
              </div>
              {interests.length > 0 && (
                <div className="text-center">
                  <div className="text-sm text-microsoft-gray-600 mb-2">Selected interests:</div>
                  <div className="flex flex-wrap justify-center gap-2">
                    {interests.map(interest => (
                      <Badge key={interest} className="bg-microsoft-blue text-white">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="text-center">
                <Target className="w-12 h-12 text-microsoft-blue mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">How do you plan to use Re365?</h3>
                <p className="text-microsoft-gray-600">
                  This helps us customize your experience
                </p>
              </div>
              <RadioGroup value={usageIntent} onValueChange={setUsageIntent}>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="buy" id="buy" />
                    <Label htmlFor="buy" className="flex-1 cursor-pointer p-4 border rounded-lg hover:bg-microsoft-gray-50">
                      <div className="font-medium">Primarily buying/renting items</div>
                      <div className="text-sm text-microsoft-gray-600">
                        I'm looking to find items I need from colleagues
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sell" id="sell" />
                    <Label htmlFor="sell" className="flex-1 cursor-pointer p-4 border rounded-lg hover:bg-microsoft-gray-50">
                      <div className="font-medium">Primarily selling/donating items</div>
                      <div className="text-sm text-microsoft-gray-600">
                        I have items to share with the Microsoft community
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="both" id="both" />
                    <Label htmlFor="both" className="flex-1 cursor-pointer p-4 border rounded-lg hover:bg-microsoft-gray-50">
                      <div className="font-medium">Both buying and selling</div>
                      <div className="text-sm text-microsoft-gray-600">
                        I want to both find items and share my own
                      </div>
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>
          )}

          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="fluent-button-secondary"
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="fluent-button-primary"
            >
              {step === 3 ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete Setup
                </>
              ) : (
                'Next'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
