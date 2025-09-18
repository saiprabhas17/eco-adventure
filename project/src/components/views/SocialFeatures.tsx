import React, { useState } from 'react';
import { Users, Heart, MessageCircle, Share, Plus, Search, UserPlus, Trophy, Star } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

export const SocialFeatures: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'feed' | 'groups' | 'challenges'>('feed');

  const feedPosts = [
    {
      id: 1,
      user: { name: 'Maya TreeLover', avatar: 'M', level: 15 },
      content: 'Just planted 5 trees in Riverside Park! 🌳 The future is looking greener!',
      image: 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 24,
      comments: 8,
      timeAgo: '2 hours ago',
      quest: 'Tree Planting Champion'
    },
    {
      id: 2,
      user: { name: 'Alex OceanSaver', avatar: 'A', level: 12 },
      content: 'Beach cleanup success! Removed 15kg of plastic waste today. Every piece counts! 🌊',
      image: 'https://images.pexels.com/photos/2983103/pexels-photo-2983103.jpeg?auto=compress&cs=tinysrgb&w=400',
      likes: 31,
      comments: 12,
      timeAgo: '4 hours ago',
      quest: 'Ocean Guardian Mission'
    },
    {
      id: 3,
      user: { name: 'Sam EcoWarrior', avatar: 'S', level: 20 },
      content: 'My family just switched to solar panels! Excited to see our energy savings! ⚡',
      likes: 18,
      comments: 6,
      timeAgo: '1 day ago',
      quest: 'Solar Energy Pioneer'
    }
  ];

  const ecoGroups = [
    {
      id: 1,
      name: 'Young Forest Guardians',
      members: 234,
      description: 'Dedicated to planting and protecting trees worldwide',
      image: 'https://images.pexels.com/photos/957024/pexels-photo-957024.jpeg?auto=compress&cs=tinysrgb&w=200',
      isJoined: true
    },
    {
      id: 2,
      name: 'Ocean Cleanup Crew',
      members: 189,
      description: 'Removing plastic from our oceans, one cleanup at a time',
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=200',
      isJoined: false
    },
    {
      id: 3,
      name: 'Renewable Energy Kids',
      members: 156,
      description: 'Learning about and promoting clean energy solutions',
      image: 'https://images.pexels.com/photos/414928/pexels-photo-414928.jpeg?auto=compress&cs=tinysrgb&w=200',
      isJoined: true
    }
  ];

  const groupChallenges = [
    {
      id: 1,
      title: 'March Tree Planting Challenge',
      participants: 45,
      description: 'Plant 100 trees as a community this month!',
      progress: 67,
      daysLeft: 8,
      reward: '500 bonus points'
    },
    {
      id: 2,
      title: 'Zero Waste Week',
      participants: 89,
      description: 'Go completely zero waste for 7 days',
      progress: 23,
      daysLeft: 4,
      reward: 'Exclusive eco-warrior badge'
    },
    {
      id: 3,
      title: 'Energy Conservation Challenge',
      participants: 67,
      description: 'Reduce household energy usage by 20%',
      progress: 78,
      daysLeft: 12,
      reward: '300 points + certificate'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Eco-Community</h1>
        <p className="text-gray-600">Connect with fellow Earth Heroes and make a bigger impact together!</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center mb-6">
        <div className="bg-gray-100 rounded-lg p-1">
          {[
            { key: 'feed', label: 'Activity Feed', icon: Heart },
            { key: 'groups', label: 'Eco Groups', icon: Users },
            { key: 'challenges', label: 'Challenges', icon: Trophy }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === key 
                  ? 'bg-green-500 text-white shadow-md' 
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Activity Feed */}
      {activeTab === 'feed' && (
        <div className="space-y-6">
          {/* Create Post */}
          <Card className="p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
              <div className="flex-1">
                <input 
                  type="text" 
                  placeholder="Share your latest eco-achievement..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex space-x-2">
                <Button variant="secondary" size="sm" icon={Plus}>Photo</Button>
                <Button variant="secondary" size="sm">Quest</Button>
              </div>
              <Button variant="primary" size="sm">Share</Button>
            </div>
          </Card>

          {/* Posts */}
          {feedPosts.map((post) => (
            <Card key={post.id} className="p-6">
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                  {post.user.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-bold text-gray-800">{post.user.name}</h3>
                    <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
                      Level {post.user.level}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{post.timeAgo}</p>
                  {post.quest && (
                    <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-semibold inline-block">
                      🎯 {post.quest}
                    </div>
                  )}
                </div>
              </div>
              
              <p className="text-gray-800 mb-4">{post.content}</p>
              
              {post.image && (
                <img 
                  src={post.image} 
                  alt="Post content"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}
              
              <div className="flex items-center justify-between border-t pt-4">
                <div className="flex space-x-6">
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                    <span className="text-sm font-semibold">{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm font-semibold">{post.comments}</span>
                  </button>
                </div>
                <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
                  <Share className="w-5 h-5" />
                  <span className="text-sm font-semibold">Share</span>
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Eco Groups */}
      {activeTab === 'groups' && (
        <div className="space-y-6">
          {/* Search and Create */}
          <Card className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search eco groups..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <Button variant="primary" icon={Plus}>Create Group</Button>
            </div>
          </Card>

          {/* Groups Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecoGroups.map((group) => (
              <Card key={group.id} className="overflow-hidden" hover>
                <img 
                  src={group.image} 
                  alt={group.name}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-2">{group.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{group.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      <span>{group.members} members</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-1 text-yellow-500" />
                      <span>4.8</span>
                    </div>
                  </div>
                  <Button 
                    variant={group.isJoined ? 'success' : 'primary'} 
                    size="sm" 
                    className="w-full"
                    icon={group.isJoined ? Users : UserPlus}
                  >
                    {group.isJoined ? 'Joined' : 'Join Group'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Group Challenges */}
      {activeTab === 'challenges' && (
        <div className="space-y-6">
          <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50">
            <div className="text-center mb-6">
              <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Group Challenges</h2>
              <p className="text-gray-600">Join forces with other Earth Heroes for maximum impact!</p>
            </div>
          </Card>

          {/* Challenges List */}
          {groupChallenges.map((challenge) => (
            <Card key={challenge.id} className="p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{challenge.title}</h3>
                  <p className="text-gray-600 mb-3">{challenge.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      <span>{challenge.participants} participants</span>
                    </div>
                    <div>
                      <span>{challenge.daysLeft} days left</span>
                    </div>
                    <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-semibold">
                      {challenge.reward}
                    </div>
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <Button variant="primary">Join Challenge</Button>
                </div>
              </div>
              
              <div className="mb-2">
                <div className="flex justify-between items-center text-sm text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{challenge.progress}% complete</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${challenge.progress}%` }}
                  ></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};