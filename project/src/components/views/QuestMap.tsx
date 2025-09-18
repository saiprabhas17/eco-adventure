import React, { useState } from 'react';
import { TreePine, Waves, Building, Recycle, Flower, Star, Clock, Award } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { availableQuests } from '../../data/mockData';
import { Quest, Zone } from '../../types';

interface QuestMapProps {
  onSelectQuest: (quest: Quest) => void;
}

export const QuestMap: React.FC<QuestMapProps> = ({ onSelectQuest }) => {
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);

  const zones = [
    { id: 'forest' as Zone, name: 'Forest Kingdom', icon: TreePine, color: 'green', description: 'Plant trees and restore nature' },
    { id: 'ocean' as Zone, name: 'Ocean Realm', icon: Waves, color: 'blue', description: 'Clean beaches and protect marine life' },
    { id: 'city' as Zone, name: 'City Clean-Up District', icon: Building, color: 'gray', description: 'Make cities more sustainable' },
    { id: 'recycling' as Zone, name: 'Recycling Republic', icon: Recycle, color: 'purple', description: 'Turn waste into treasure' },
    { id: 'garden' as Zone, name: 'Garden Paradise', icon: Flower, color: 'pink', description: 'Grow your own eco-paradise' }
  ];

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'seedling': return '🌱';
      case 'sapling': return '🌿';
      case 'mighty-oak': return '🌳';
      default: return '🌱';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'seedling': return 'text-green-500';
      case 'sapling': return 'text-yellow-500';
      case 'mighty-oak': return 'text-red-500';
      default: return 'text-green-500';
    }
  };

  const filteredQuests = selectedZone 
    ? availableQuests.filter(quest => quest.zone === selectedZone)
    : availableQuests;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Green Adventure Awaits</h1>
        <p className="text-gray-600">Choose your zone and start making a difference!</p>
      </div>

      {/* Zone Selection */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        {zones.map((zone) => {
          const Icon = zone.icon;
          const isSelected = selectedZone === zone.id;
          
          return (
            <Card
              key={zone.id}
              className={`p-4 cursor-pointer transition-all duration-300 ${
                isSelected ? 'ring-2 ring-green-500 bg-green-50' : 'hover:shadow-lg'
              }`}
              onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
            >
              <div className="text-center">
                <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${
                  isSelected ? 'bg-green-500 text-white' : `bg-${zone.color}-100 text-${zone.color}-600`
                }`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-sm mb-2">{zone.name}</h3>
                <p className="text-xs text-gray-600">{zone.description}</p>
                {isSelected && <Star className="w-4 h-4 text-yellow-500 mx-auto mt-2 animate-pulse" />}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quest of the Day */}
      <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200" glow>
        <div className="flex items-center mb-4">
          <Star className="w-6 h-6 text-yellow-500 mr-2 animate-spin-slow" />
          <h2 className="text-xl font-bold text-gray-800">Quest of the Day</h2>
          <div className="ml-auto bg-yellow-400 text-gray-800 px-3 py-1 rounded-full text-sm font-bold">
            2x Points!
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 items-center">
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Plant a Tree Buddy</h3>
            <p className="text-gray-600 mb-4">Plant a tree in your backyard or local park and watch it grow!</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                30 min
              </div>
              <div className="flex items-center">
                <Award className="w-4 h-4 mr-1" />
                200 points
              </div>
              <div className={`flex items-center ${getDifficultyColor('seedling')}`}>
                <span className="mr-1">{getDifficultyIcon('seedling')}</span>
                Seedling
              </div>
            </div>
          </div>
          <div className="text-center">
            <Button onClick={() => onSelectQuest(availableQuests[0])} variant="accent" size="lg">
              Start Quest
            </Button>
          </div>
        </div>
      </Card>

      {/* Available Quests */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {selectedZone ? `${zones.find(z => z.id === selectedZone)?.name} Quests` : 'All Available Quests'}
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQuests.map((quest) => (
            <Card key={quest.id} className="p-6" hover>
              <div className="flex items-start justify-between mb-4">
                <div className={`p-2 rounded-full ${
                  quest.zone === 'forest' ? 'bg-green-100 text-green-600' :
                  quest.zone === 'ocean' ? 'bg-blue-100 text-blue-600' :
                  quest.zone === 'city' ? 'bg-gray-100 text-gray-600' :
                  quest.zone === 'recycling' ? 'bg-purple-100 text-purple-600' :
                  'bg-pink-100 text-pink-600'
                }`}>
                  {quest.zone === 'forest' && <TreePine className="w-6 h-6" />}
                  {quest.zone === 'ocean' && <Waves className="w-6 h-6" />}
                  {quest.zone === 'city' && <Building className="w-6 h-6" />}
                  {quest.zone === 'recycling' && <Recycle className="w-6 h-6" />}
                  {quest.zone === 'garden' && <Flower className="w-6 h-6" />}
                </div>
                
                <div className={`flex items-center ${getDifficultyColor(quest.difficulty)}`}>
                  <span className="mr-1">{getDifficultyIcon(quest.difficulty)}</span>
                  <span className="text-xs font-semibold capitalize">{quest.difficulty}</span>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-2">{quest.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{quest.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {quest.estimatedTime} min
                </div>
                <div className="flex items-center">
                  <Award className="w-4 h-4 mr-1" />
                  {quest.ecoPoints} points
                </div>
              </div>
              
              <Button 
                onClick={() => onSelectQuest(quest)}
                variant={quest.isCompleted ? 'success' : 'primary'}
                className="w-full"
                disabled={quest.isLocked}
              >
                {quest.isCompleted ? 'Completed ✅' : quest.isLocked ? 'Locked 🔒' : 'Start Quest'}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};