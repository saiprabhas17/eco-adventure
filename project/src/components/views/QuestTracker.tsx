import React, { useState } from 'react';
import { Camera, CheckCircle, Clock, Users, ArrowLeft, Upload, Star } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Quest } from '../../types';

interface QuestTrackerProps {
  quest: Quest;
  onBack: () => void;
  onComplete: () => void;
}

export const QuestTracker: React.FC<QuestTrackerProps> = ({ quest, onBack, onComplete }) => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [timeElapsed, setTimeElapsed] = useState(0);

  const handleStepComplete = (stepIndex: number) => {
    if (!completedSteps.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex]);
    }
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setPhotos([...photos, e.target.result as string]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const canComplete = completedSteps.length >= quest.requirements.length && photos.length > 0;

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-green-50">
        <div className="flex items-center justify-between mb-4">
          <Button onClick={onBack} variant="secondary" size="sm" icon={ArrowLeft}>
            Back to Map
          </Button>
          <div className="text-right">
            <div className="flex items-center text-green-600">
              <Clock className="w-5 h-5 mr-2" />
              <span className="font-mono font-bold">{formatTime(timeElapsed)}</span>
            </div>
            <p className="text-sm text-gray-600">Est. {quest.estimatedTime} min</p>
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{quest.title}</h1>
        <p className="text-gray-600 mb-4">{quest.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
              {quest.ecoPoints} Points
            </div>
            <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold capitalize">
              {quest.difficulty}
            </div>
          </div>
          <Button icon={Users} variant="accent" size="sm">
            Call for Backup
          </Button>
        </div>
      </Card>

      {/* Progress */}
      <Card className="p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Mission Progress</h2>
        <div className="space-y-4">
          {quest.requirements.map((requirement, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                  completedSteps.includes(index) 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-300 text-gray-600'
                }`}>
                  {completedSteps.includes(index) ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <span className="font-bold">{index + 1}</span>
                  )}
                </div>
                <span className={`${
                  completedSteps.includes(index) ? 'line-through text-gray-500' : 'text-gray-800'
                }`}>
                  {requirement}
                </span>
              </div>
              <Button
                onClick={() => handleStepComplete(index)}
                variant={completedSteps.includes(index) ? 'success' : 'primary'}
                size="sm"
                disabled={completedSteps.includes(index)}
              >
                {completedSteps.includes(index) ? 'Done!' : 'Complete'}
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Photo Upload */}
      <Card className="p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Document Your Impact</h2>
        <p className="text-gray-600 mb-4">Take photos to prove your awesome environmental work!</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {photos.map((photo, index) => (
            <div key={index} className="relative">
              <img 
                src={photo} 
                alt={`Progress ${index + 1}`} 
                className="w-full h-24 object-cover rounded-lg border-2 border-green-200"
              />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>
          ))}
          
          <label className="w-full h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition-all">
            <Camera className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">Add Photo</span>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handlePhotoUpload}
            />
          </label>
        </div>
      </Card>

      {/* Encouragement */}
      <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50" glow>
        <div className="text-center">
          <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4 animate-pulse" />
          <h3 className="text-lg font-bold text-gray-800 mb-2">You're Making a Difference!</h3>
          <p className="text-gray-600 mb-4">Every action you take helps protect our planet. Keep going, Earth Hero!</p>
          <div className="text-sm text-gray-500">
            💡 <strong>Eco-Fact:</strong> A single tree can absorb 22 pounds of CO2 per year!
          </div>
        </div>
      </Card>

      {/* Complete Quest */}
      <Card className="p-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Ready to Complete Your Quest?</h2>
          <p className="text-gray-600 mb-6">
            You've completed {completedSteps.length} of {quest.requirements.length} steps 
            and uploaded {photos.length} photo{photos.length !== 1 ? 's' : ''}
          </p>
          <Button
            onClick={onComplete}
            variant="success"
            size="lg"
            disabled={!canComplete}
            className={`${canComplete ? 'animate-pulse' : ''}`}
          >
            {canComplete ? 'Complete Quest & Earn Points! 🎉' : 'Complete All Steps First'}
          </Button>
        </div>
      </Card>
    </div>
  );
};