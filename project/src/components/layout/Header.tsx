import React from 'react';
import { Leaf, Bell } from 'lucide-react';
import { currentUser } from '../../data/mockData';

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-4 rounded-b-3xl shadow-lg mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white p-2 rounded-full">
            <Leaf className="w-8 h-8 text-green-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-green-100">Level {currentUser.level} • {currentUser.totalPoints} points</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="relative p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all">
            <Bell className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-gray-800">3</span>
            </div>
          </button>
          
          <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center font-bold text-lg">
            {currentUser.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};