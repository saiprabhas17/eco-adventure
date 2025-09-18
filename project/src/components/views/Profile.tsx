import React, { useState } from 'react';
import { Edit, Star, TreePine, Recycle, Zap, Droplets, Award, Calendar } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { currentUser } from '../../data/mockData';

export const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);

  const impactStats = [
    { label: 'Trees Planted', value: currentUser.ecoImpact.treesPlanted, icon: TreePine, color: 'text-green-500', suffix: '' },
    { label: 'Plastic Cleaned', value: currentUser.ecoImpact.plasticCleaned, icon: Recycle, color: 'text-blue-500', suffix: 'kg' },
    { label: 'Energy Saved', value: currentUser.ecoImpact.energySaved, icon: Zap, color: 'text-yellow-500', suffix: 'kWh' },
    { label: 'Water Saved', value: currentUser.ecoImpact.waterSaved, icon: Droplets, color: 'text-cyan-500', suffix: 'L' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Eco-Hero Profile</h1>
        <p className="text-gray-600">Customize your identity and track your environmental journey</p>
      </div>

      {/* Avatar Section */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
              {currentUser.name.charAt(0)}
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-gray-800 font-bold text-lg">
              {currentUser.level}
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{currentUser.name}</h2>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
              <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                Level {currentUser.level} Hero
              </div>
              <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                {currentUser.totalPoints} Points
              </div>
              <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                {currentUser.avatar.superpower}
              </div>
            </div>
            
            <div className="flex items-center justify-center md:justify-start text-gray-600 mb-4">
              <Calendar className="w-4 h-4 mr-2" />
              <span>Earth Hero since {currentUser.joinedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
            </div>
            
            <Button onClick={() => setIsEditing(!isEditing)} icon={Edit} variant="secondary">
              {isEditing ? 'Save Changes' : 'Customize Avatar'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Avatar Customization */}
      {isEditing && (
        <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Customize Your Eco-Hero</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Hair Style</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                <option>Leafy Crown</option>
                <option>Wind-swept</option>
                <option>Nature Dreads</option>
                <option>Solar Spikes</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Outfit</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                <option>Eco-Warrior Jacket</option>
                <option>Garden Guardian Cape</option>
                <option>Ocean Protector Suit</option>
                <option>Recycling Champion Gear</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Superpower</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                <option>Plant Growth</option>
                <option>Pollution Detection</option>
                <option>Animal Communication</option>
                <option>Renewable Energy</option>
              </select>
            </div>
          </div>
        </Card>
      )}

      {/* Impact Statistics */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Your Environmental Impact</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {impactStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                  {stat.value}{stat.suffix}
                </div>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Recent Achievements */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Recent Achievements</h3>
          <Button variant="secondary" size="sm">View All</Button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-center p-4 bg-green-50 rounded-lg">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
              <TreePine className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Tree Whisperer</h4>
              <p className="text-sm text-gray-600">Planted 10 trees</p>
              <p className="text-xs text-green-600">Earned 2 days ago</p>
            </div>
          </div>
          
          <div className="flex items-center p-4 bg-blue-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <Recycle className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Waste Warrior</h4>
              <p className="text-sm text-gray-600">Cleaned 50kg of plastic</p>
              <p className="text-xs text-blue-600">Earned 1 week ago</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Goals & Challenges */}
      <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50">
        <h3 className="text-xl font-bold text-gray-800 mb-4">This Month's Challenge</h3>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-semibold text-gray-800">Plant 5 Trees Challenge</h4>
            <p className="text-sm text-gray-600">Help restore our forests!</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-600">3/5</div>
            <p className="text-sm text-gray-600">Trees planted</p>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{ width: '60%' }}></div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center text-yellow-600">
            <Award className="w-4 h-4 mr-1" />
            <span className="text-sm font-semibold">500 bonus points</span>
          </div>
          <Button variant="accent" size="sm">Join Challenge</Button>
        </div>
      </Card>
    </div>
  );
};