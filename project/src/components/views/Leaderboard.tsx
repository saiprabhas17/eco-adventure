import React, { useState } from 'react';
import { Trophy, Medal, Crown, Star, TrendingUp, Users, Target, Calendar } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { leaderboard } from '../../data/mockData';

export const Leaderboard: React.FC = () => {
  const [timeFrame, setTimeFrame] = useState<'weekly' | 'monthly' | 'allTime'>('weekly');
  const [category, setCategory] = useState<'individual' | 'teams'>('individual');

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Medal className="w-6 h-6 text-orange-500" />;
      default: return <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold text-gray-600">{rank}</div>;
    }
  };

  const getRankBackground = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200';
      case 2: return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200';
      case 3: return 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200';
      default: return 'bg-white border-gray-200';
    }
  };

  const getPoints = (entry: any) => {
    switch (timeFrame) {
      case 'weekly': return entry.weeklyPoints;
      case 'monthly': return entry.monthlyPoints;
      case 'allTime': return entry.user.totalPoints;
      default: return entry.weeklyPoints;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Green Champions</h1>
        <p className="text-gray-600">See how you stack up against other Earth Heroes!</p>
      </div>

      {/* Filter Controls */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold text-gray-700">Time Frame:</span>
            <div className="flex bg-gray-100 rounded-lg p-1">
              {[
                { key: 'weekly', label: 'This Week', icon: Calendar },
                { key: 'monthly', label: 'This Month', icon: TrendingUp },
                { key: 'allTime', label: 'All Time', icon: Trophy }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setTimeFrame(key as any)}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    timeFrame === key 
                      ? 'bg-green-500 text-white shadow-md' 
                      : 'text-gray-600 hover:text-green-600'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-1" />
                  {label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold text-gray-700">Category:</span>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setCategory('individual')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  category === 'individual' 
                    ? 'bg-blue-500 text-white shadow-md' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <Target className="w-4 h-4 mr-1" />
                Individual
              </button>
              <button
                onClick={() => setCategory('teams')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  category === 'teams' 
                    ? 'bg-blue-500 text-white shadow-md' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <Users className="w-4 h-4 mr-1" />
                Teams
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Top 3 Podium */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {leaderboard.slice(0, 3).map((entry, index) => {
          const actualRank = entry.rank;
          const podiumOrder = actualRank === 1 ? 1 : actualRank === 2 ? 0 : 2; // 2nd, 1st, 3rd visual order
          
          return (
            <Card 
              key={entry.user.id} 
              className={`p-6 text-center ${getRankBackground(actualRank)} border-2 ${
                actualRank === 1 ? 'md:order-2 transform md:scale-105' : 
                actualRank === 2 ? 'md:order-1' : 'md:order-3'
              }`}
              glow={actualRank === 1}
            >
              <div className="mb-4">
                {getRankIcon(actualRank)}
              </div>
              
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                {entry.user.name.charAt(0)}
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-2">{entry.user.name}</h3>
              <div className="text-2xl font-bold text-green-600 mb-1">
                {getPoints(entry)}
              </div>
              <p className="text-sm text-gray-600">
                {timeFrame === 'weekly' ? 'Weekly' : timeFrame === 'monthly' ? 'Monthly' : 'Total'} Points
              </p>
              
              <div className="flex justify-center mt-4">
                <div className="flex items-center text-yellow-500">
                  {[...Array(Math.min(actualRank === 1 ? 3 : actualRank === 2 ? 2 : 1, 3))].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Full Leaderboard */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Full Rankings</h3>
        <div className="space-y-3">
          {leaderboard.map((entry, index) => (
            <div 
              key={entry.user.id}
              className={`flex items-center p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                getRankBackground(entry.rank)
              } ${entry.rank === 3 ? 'bg-green-50 border-green-200' : ''}`}
            >
              <div className="flex items-center space-x-4 flex-1">
                <div className="flex items-center justify-center w-10">
                  {getRankIcon(entry.rank)}
                </div>
                
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {entry.user.name.charAt(0)}
                </div>
                
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{entry.user.name}</h4>
                  <p className="text-sm text-gray-600">Level {entry.user.level}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-xl font-bold text-green-600">
                  {getPoints(entry)}
                </div>
                <p className="text-sm text-gray-600">points</p>
              </div>
              
              <div className="ml-4 text-right min-w-[80px]">
                {entry.rank <= 3 && (
                  <div className="flex justify-end">
                    {[...Array(Math.min(4 - entry.rank, 3))].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                )}
                {entry.rank === 3 && (
                  <p className="text-xs text-green-600 font-semibold">That's you! 🎉</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Challenge Section */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="text-center">
          <Trophy className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Weekly Challenge</h3>
          <p className="text-gray-600 mb-4">Join this week's "Clean Beach Challenge" and earn double points!</p>
          <div className="flex justify-center space-x-4">
            <Button variant="accent" icon={Users}>Join Challenge</Button>
            <Button variant="secondary">Invite Friends</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};