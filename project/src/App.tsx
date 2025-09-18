import React, { useState } from 'react';
import { Navigation } from './components/layout/Navigation';
import { Header } from './components/layout/Header';
import { LandingPage } from './components/views/LandingPage';
import { QuestMap } from './components/views/QuestMap';
import { QuestTracker } from './components/views/QuestTracker';
import { Profile } from './components/views/Profile';
import { Achievements } from './components/views/Achievements';
import { Leaderboard } from './components/views/Leaderboard';
import { ImpactDashboard } from './components/views/ImpactDashboard';
import { EducationHub } from './components/views/EducationHub';
import { SocialFeatures } from './components/views/SocialFeatures';
import { Quest } from './types';

function App() {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);

  const handleGetStarted = () => {
    setCurrentView('home');
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    if (view !== 'quest-tracker') {
      setSelectedQuest(null);
    }
  };

  const handleSelectQuest = (quest: Quest) => {
    setSelectedQuest(quest);
    setCurrentView('quest-tracker');
  };

  const handleQuestComplete = () => {
    // Handle quest completion logic here
    console.log('Quest completed!');
    setCurrentView('quest-map');
    setSelectedQuest(null);
  };

  const getPageTitle = () => {
    switch (currentView) {
      case 'landing': return 'Welcome to Earth Heroes';
      case 'home': return 'Earth Heroes Hub';
      case 'quest-map': return 'Adventure Map';
      case 'quest-tracker': return selectedQuest?.title || 'Mission Control';
      case 'profile': return 'Your Profile';
      case 'achievements': return 'Hall of Fame';
      case 'leaderboard': return 'Champions';
      case 'impact': return 'Your Impact';
      case 'education': return 'Learn & Grow';
      case 'social': return 'Community';
      default: return 'Earth Heroes';
    }
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage onGetStarted={handleGetStarted} />;
      case 'home':
        return (
          <div className="text-center py-16">
            <div className="mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🌍</span>
              </div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome, Earth Hero!</h1>
              <p className="text-xl text-gray-600 mb-8">Ready to make a difference? Choose your adventure!</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <button
                onClick={() => handleNavigate('quest-map')}
                className="p-6 bg-green-50 rounded-2xl hover:bg-green-100 transition-all hover:scale-105 border-2 border-green-200"
              >
                <div className="text-4xl mb-4">🗺️</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Start Quests</h3>
                <p className="text-sm text-gray-600">Begin your environmental missions</p>
              </button>
              
              <button
                onClick={() => handleNavigate('impact')}
                className="p-6 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-all hover:scale-105 border-2 border-blue-200"
              >
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">View Impact</h3>
                <p className="text-sm text-gray-600">See your environmental difference</p>
              </button>
              
              <button
                onClick={() => handleNavigate('education')}
                className="p-6 bg-yellow-50 rounded-2xl hover:bg-yellow-100 transition-all hover:scale-105 border-2 border-yellow-200"
              >
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Learn More</h3>
                <p className="text-sm text-gray-600">Expand your eco-knowledge</p>
              </button>
              
              <button
                onClick={() => handleNavigate('social')}
                className="p-6 bg-purple-50 rounded-2xl hover:bg-purple-100 transition-all hover:scale-105 border-2 border-purple-200"
              >
                <div className="text-4xl mb-4">👥</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Join Community</h3>
                <p className="text-sm text-gray-600">Connect with fellow heroes</p>
              </button>
            </div>
          </div>
        );
      case 'quest-map':
        return <QuestMap onSelectQuest={handleSelectQuest} />;
      case 'quest-tracker':
        return selectedQuest ? (
          <QuestTracker 
            quest={selectedQuest} 
            onBack={() => handleNavigate('quest-map')}
            onComplete={handleQuestComplete}
          />
        ) : (
          <div>No quest selected</div>
        );
      case 'profile':
        return <Profile />;
      case 'achievements':
        return <Achievements />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'impact':
        return <ImpactDashboard />;
      case 'education':
        return <EducationHub />;
      case 'social':
        return <SocialFeatures />;
      default:
        return <div>View not found</div>;
    }
  };

  if (currentView === 'landing') {
    return renderCurrentView();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="flex flex-col md:flex-row min-h-screen">
        {/* Sidebar Navigation - Hidden on mobile, shown on desktop */}
        <div className="hidden md:block w-64 bg-white shadow-lg">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-xl">🌍</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Earth Heroes</h1>
                <p className="text-sm text-gray-600">Save the planet!</p>
              </div>
            </div>
            <Navigation currentView={currentView} onNavigate={handleNavigate} />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <Header title={getPageTitle()} />
          <main className="flex-1 p-6 pb-24 md:pb-6">
            <div className="max-w-6xl mx-auto">
              {renderCurrentView()}
            </div>
          </main>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Navigation currentView={currentView} onNavigate={handleNavigate} />
        </div>
      </div>
    </div>
  );
}

export default App;