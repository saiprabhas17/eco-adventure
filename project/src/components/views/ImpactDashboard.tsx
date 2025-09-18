import React from 'react';
import { TreePine, Recycle, Zap, Droplets, Globe, TrendingUp, Award, Share } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { currentUser } from '../../data/mockData';

export const ImpactDashboard: React.FC = () => {
  const impactData = [
    {
      title: 'Trees Planted',
      value: currentUser.ecoImpact.treesPlanted,
      icon: TreePine,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      description: 'Young trees growing strong!',
      globalEquivalent: 'Equal to creating 0.3 acres of forest',
      carbonOffset: `${currentUser.ecoImpact.treesPlanted * 22}kg CO2 absorbed annually`
    },
    {
      title: 'Plastic Cleaned',
      value: currentUser.ecoImpact.plasticCleaned,
      suffix: 'kg',
      icon: Recycle,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      description: 'Ocean plastic removed!',
      globalEquivalent: 'Saved 850 marine animals from harm',
      carbonOffset: `${Math.round(currentUser.ecoImpact.plasticCleaned * 2.1)}kg CO2 prevented`
    },
    {
      title: 'Energy Saved',
      value: currentUser.ecoImpact.energySaved,
      suffix: 'kWh',
      icon: Zap,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
      description: 'Clean energy champion!',
      globalEquivalent: 'Powers a home for 4 days',
      carbonOffset: `${Math.round(currentUser.ecoImpact.energySaved * 0.4)}kg CO2 reduced`
    },
    {
      title: 'Water Saved',
      value: currentUser.ecoImpact.waterSaved,
      suffix: 'L',
      icon: Droplets,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-50',
      description: 'Every drop counts!',
      globalEquivalent: 'Drinking water for 100 people for 1 day',
      carbonOffset: `${Math.round(currentUser.ecoImpact.waterSaved * 0.001)}kg CO2 saved`
    }
  ];

  const totalCO2Reduced = currentUser.ecoImpact.co2Reduced;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Environmental Superpowers</h1>
        <p className="text-gray-600">See the real-world impact of your eco-heroic actions!</p>
      </div>

      {/* Total Impact Overview */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50" glow>
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Total CO2 Reduced</h2>
          <div className="text-4xl font-bold text-green-600 mb-2">
            <AnimatedCounter value={totalCO2Reduced} suffix="kg" />
          </div>
          <p className="text-gray-600">Equivalent to driving 186 miles less in a car!</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4 text-center">
          <div>
            <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-lg font-bold text-gray-800">+15%</div>
            <p className="text-sm text-gray-600">This month</p>
          </div>
          <div>
            <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-lg font-bold text-gray-800">Top 10%</div>
            <p className="text-sm text-gray-600">In your region</p>
          </div>
          <div>
            <Share className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-lg font-bold text-gray-800">8 Friends</div>
            <p className="text-sm text-gray-600">Inspired by you</p>
          </div>
        </div>
      </Card>

      {/* Detailed Impact Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {impactData.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card key={index} className={`p-6 ${item.bgColor} border-2 border-opacity-30`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-full bg-white shadow-md`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className={`text-3xl font-bold ${item.color} mb-2`}>
                  <AnimatedCounter value={item.value} suffix={item.suffix || ''} />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <Globe className="w-4 h-4 mr-2" />
                    <span>{item.globalEquivalent}</span>
                  </div>
                  <div className="flex items-center text-sm text-green-600 font-semibold">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    <span>{item.carbonOffset}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="text-xs text-gray-500">
                  Updated 2 hours ago
                </div>
                <Button variant="secondary" size="sm">
                  View Details
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Environmental Timeline */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Your Environmental Journey</h3>
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-green-50 rounded-lg">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-4"></div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800">Planted 3 trees in Central Park</h4>
              <p className="text-sm text-gray-600">2 days ago • +66kg CO2 offset annually</p>
            </div>
            <TreePine className="w-5 h-5 text-green-500" />
          </div>
          
          <div className="flex items-center p-4 bg-blue-50 rounded-lg">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800">Beach cleanup at Sunset Bay</h4>
              <p className="text-sm text-gray-600">1 week ago • 2.5kg plastic removed</p>
            </div>
            <Recycle className="w-5 h-5 text-blue-500" />
          </div>
          
          <div className="flex items-center p-4 bg-yellow-50 rounded-lg">
            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-4"></div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800">Home energy audit completed</h4>
              <p className="text-sm text-gray-600">2 weeks ago • 45kWh monthly savings</p>
            </div>
            <Zap className="w-5 h-5 text-yellow-500" />
          </div>
        </div>
      </Card>

      {/* Share Impact */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="text-center">
          <Share className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Share Your Impact</h3>
          <p className="text-gray-600 mb-4">
            Inspire your friends and family to become Earth Heroes too!
          </p>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{currentUser.ecoImpact.treesPlanted}</div>
              <p className="text-sm text-gray-600">Trees Planted</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{currentUser.ecoImpact.plasticCleaned}kg</div>
              <p className="text-sm text-gray-600">Plastic Cleaned</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{totalCO2Reduced}kg</div>
              <p className="text-sm text-gray-600">CO2 Reduced</p>
            </div>
          </div>
          <div className="flex justify-center space-x-4">
            <Button variant="accent">Share on Social</Button>
            <Button variant="secondary">Create Report</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};