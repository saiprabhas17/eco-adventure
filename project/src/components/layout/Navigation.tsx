import React from 'react';
import { Home, Map, Trophy, User, BookOpen, Users, Target, BarChart } from 'lucide-react';

interface NavigationProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'quest-map', icon: Map, label: 'Quests' },
    { id: 'achievements', icon: Trophy, label: 'Achievements' },
    { id: 'leaderboard', icon: BarChart, label: 'Leaderboard' },
    { id: 'impact', icon: Target, label: 'Impact' },
    { id: 'education', icon: BookOpen, label: 'Learn' },
    { id: 'social', icon: Users, label: 'Community' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="bg-white shadow-lg rounded-t-3xl fixed bottom-0 left-0 right-0 z-50 md:relative md:shadow-none md:bg-transparent">
      <div className="flex justify-around items-center py-2 px-4 md:flex-col md:space-y-2 md:py-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 md:flex-row md:w-full md:justify-start md:px-4 ${
                isActive 
                  ? 'bg-green-100 text-green-600 shadow-md' 
                  : 'text-gray-500 hover:text-green-500 hover:bg-green-50'
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'scale-110' : ''}`} />
              <span className={`text-xs mt-1 md:text-sm md:mt-0 md:ml-3 ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};