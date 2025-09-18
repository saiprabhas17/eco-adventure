import React, { useState } from 'react';
import { Trophy, Star, Crown, Zap, TreePine, Recycle, Droplets, Users, Lock } from 'lucide-react';
import { Card } from '../common/Card';
import { achievements } from '../../data/mockData';
import { Achievement, AchievementCategory } from '../../types';

export const Achievements: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory | 'all'>('all');

  const categories = [
    { id: 'all' as const, name: 'All Achievements', icon: Trophy },
    { id: 'tree-whisperer' as AchievementCategory, name: 'Tree Whisperer', icon: TreePine },
    { id: 'waste-warrior' as AchievementCategory, name: 'Waste Warrior', icon: Recycle },
    { id: 'energy-saver' as AchievementCategory, name: 'Energy Saver', icon: Zap },
    { id: 'ocean-protector' as AchievementCategory, name: 'Ocean Protector', icon: Droplets },
    { id: 'eco-educator' as AchievementCategory, name: 'Eco Educator', icon: Users }
  ];

  const allAchievements: Achievement[] = [
    ...achievements,
    // Mock locked achievements
    {
      id: '3',
      title: 'Master Gardener',
      description: 'Grow 50 plants from seed',
      icon: 'flower',
      category: 'tree-whisperer',
      rarity: 'legendary'
    },
    {
      id: '4',
      title: 'Carbon Crusher',
      description: 'Offset 1000kg of CO2',
      icon: 'zap',
      category: 'energy-saver',
      rarity: 'legendary'
    },
    {
      id: '5',
      title: 'Community Leader',
      description: 'Organize 10 group eco-missions',
      icon: 'users',
      category: 'eco-educator',
      rarity: 'rare'
    }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? allAchievements 
    : allAchievements.filter(achievement => achievement.category === selectedCategory);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-400 to-gray-600';
      case 'rare': return 'from-blue-400 to-purple-600';
      case 'legendary': return 'from-yellow-400 to-orange-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300';
      case 'rare': return 'border-blue-300';
      case 'legendary': return 'border-yellow-300';
      default: return 'border-gray-300';
    }
  };

  const getAchievementIcon = (iconName: string) => {
    switch (iconName) {
      case 'seedling': return TreePine;
      case 'waves': return Droplets;
      case 'flower': return Star;
      case 'zap': return Zap;
      case 'users': return Users;
      default: return Trophy;
    }
  };

  const unlockedCount = achievements.length;
  const totalCount = allAchievements.length;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Hall of Green Fame</h1>
        <p className="text-gray-600 mb-4">Your environmental achievements showcase</p>
        <div className="flex justify-center space-x-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">{unlockedCount}</div>
            <p className="text-sm text-gray-600">Unlocked</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-400">{totalCount - unlockedCount}</div>
            <p className="text-sm text-gray-600">Locked</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">{Math.round((unlockedCount / totalCount) * 100)}%</div>
            <p className="text-sm text-gray-600">Complete</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-800">Overall Progress</h3>
          <div className="flex items-center text-yellow-600">
            <Crown className="w-5 h-5 mr-1" />
            <span className="font-semibold">Achievement Hunter</span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
          <div 
            className="bg-gradient-to-r from-green-500 to-blue-500 h-4 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600">{unlockedCount} of {totalCount} achievements unlocked</p>
      </Card>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center px-4 py-2 rounded-full transition-all duration-300 ${
                isSelected 
                  ? 'bg-green-500 text-white shadow-lg transform scale-105' 
                  : 'bg-white text-gray-700 hover:bg-green-50 hover:text-green-600 shadow-md'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">{category.name}</span>
            </button>
          );
        })}
      </div>

      {/* Achievements Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAchievements.map((achievement) => {
          const Icon = getAchievementIcon(achievement.icon);
          const isUnlocked = achievement.unlockedAt !== undefined;
          
          return (
            <Card 
              key={achievement.id} 
              className={`p-6 relative overflow-hidden ${
                isUnlocked ? 'hover:shadow-xl' : 'opacity-75'
              } ${getRarityBorder(achievement.rarity)} border-2`}
              hover={isUnlocked}
            >
              {/* Rarity Background */}
              <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${getRarityColor(achievement.rarity)} opacity-20 rounded-bl-full`}></div>
              
              {/* Lock Overlay */}
              {!isUnlocked && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 rounded-2xl">
                  <Lock className="w-12 h-12 text-white" />
                </div>
              )}
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-full ${
                    isUnlocked 
                      ? `bg-gradient-to-r ${getRarityColor(achievement.rarity)} text-white` 
                      : 'bg-gray-200 text-gray-400'
                  }`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <div className="flex items-center">
                    {achievement.rarity === 'legendary' && (
                      <Crown className="w-5 h-5 text-yellow-500 mr-1" />
                    )}
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      achievement.rarity === 'common' ? 'bg-gray-200 text-gray-700' :
                      achievement.rarity === 'rare' ? 'bg-blue-200 text-blue-700' :
                      'bg-yellow-200 text-yellow-700'
                    }`}>
                      {achievement.rarity.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <h3 className={`text-lg font-bold mb-2 ${isUnlocked ? 'text-gray-800' : 'text-gray-600'}`}>
                  {achievement.title}
                </h3>
                <p className={`text-sm mb-4 ${isUnlocked ? 'text-gray-600' : 'text-gray-500'}`}>
                  {achievement.description}
                </p>
                
                {isUnlocked && achievement.unlockedAt && (
                  <div className="flex items-center text-green-600 text-sm">
                    <Star className="w-4 h-4 mr-1 fill-current" />
                    <span>Unlocked {achievement.unlockedAt.toLocaleDateString()}</span>
                  </div>
                )}
                
                {!isUnlocked && (
                  <div className="text-center">
                    <div className="text-sm text-gray-500 font-semibold">Keep exploring to unlock!</div>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Upcoming Achievements */}
      <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50">
        <h3 className="text-xl font-bold text-gray-800 mb-4">🎯 Achievement Spotlight</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-gray-800 mb-2">Master Gardener</h4>
            <p className="text-sm text-gray-600 mb-2">Grow 50 plants from seed</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '30%' }}></div>
            </div>
            <p className="text-xs text-gray-500">15/50 plants grown</p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-800 mb-2">Community Leader</h4>
            <p className="text-sm text-gray-600 mb-2">Organize 10 group eco-missions</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '20%' }}></div>
            </div>
            <p className="text-xs text-gray-500">2/10 missions organized</p>
          </div>
        </div>
      </Card>
    </div>
  );
};