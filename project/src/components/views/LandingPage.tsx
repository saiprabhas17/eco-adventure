import React from 'react';
import { Sparkles, TreePine, Recycle, Zap } from 'lucide-react';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { globalStats } from '../../data/mockData';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-400 via-blue-500 to-green-500 text-white">
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        <div className="relative z-10 px-6 py-16 text-center">
          <div className="mb-8 animate-bounce">
            <div className="inline-block p-4 bg-white bg-opacity-20 rounded-full">
              <TreePine className="w-16 h-16" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold mb-4 animate-pulse">
            Join the Earth Heroes!
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Become a real-life superhero by protecting our planet! Complete eco-missions, 
            earn achievements, and make a difference with every action.
          </p>
          
          <Button
            onClick={onGetStarted}
            size="lg"
            variant="accent"
            icon={Sparkles}
            className="animate-pulse hover:animate-none"
          >
            Become an Earth Hero
          </Button>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-float">
          <TreePine className="w-8 h-8 text-green-200 opacity-60" />
        </div>
        <div className="absolute top-32 right-20 animate-float-delayed">
          <Recycle className="w-6 h-6 text-blue-200 opacity-60" />
        </div>
        <div className="absolute bottom-20 left-1/4 animate-float">
          <Zap className="w-10 h-10 text-yellow-200 opacity-60" />
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Our Global Impact
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="p-6 text-center" glow>
              <TreePine className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-green-600 mb-2">
                <AnimatedCounter value={globalStats.totalTreesPlanted} />
              </div>
              <p className="text-gray-600">Trees Planted</p>
            </Card>
            
            <Card className="p-6 text-center" glow>
              <Recycle className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-blue-600 mb-2">
                <AnimatedCounter value={globalStats.totalPlasticCleaned} suffix="kg" />
              </div>
              <p className="text-gray-600">Plastic Cleaned</p>
            </Card>
            
            <Card className="p-6 text-center" glow>
              <Zap className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-yellow-600 mb-2">
                <AnimatedCounter value={globalStats.totalEnergySaved} suffix="kWh" />
              </div>
              <p className="text-gray-600">Energy Saved</p>
            </Card>
            
            <Card className="p-6 text-center" glow>
              <Sparkles className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-purple-600 mb-2">
                <AnimatedCounter value={globalStats.activeHeroes} />
              </div>
              <p className="text-gray-600">Active Heroes</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Preview */}
      <div className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Your Adventure Awaits
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center" hover>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <TreePine className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800">Complete Quests</h3>
              <p className="text-gray-600">
                Take on exciting environmental missions from planting trees to cleaning beaches!
              </p>
            </Card>
            
            <Card className="p-8 text-center" hover>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800">Earn Achievements</h3>
              <p className="text-gray-600">
                Unlock badges and trophies as you become a true environmental champion!
              </p>
            </Card>
            
            <Card className="p-8 text-center" hover>
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Recycle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800">Make Impact</h3>
              <p className="text-gray-600">
                See your real environmental impact and inspire others to join the cause!
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};