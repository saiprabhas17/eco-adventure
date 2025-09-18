import React, { useState } from 'react';
import { BookOpen, Video, Image, Zap, TreePine, Recycle, Globe, ChevronRight, Star, Play } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

export const EducationHub: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const topics = [
    {
      id: 'climate',
      title: 'Climate Change',
      icon: Globe,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      description: 'Understanding our changing climate and what we can do about it',
      articles: 5,
      videos: 3,
      quizzes: 2
    },
    {
      id: 'renewable',
      title: 'Renewable Energy',
      icon: Zap,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
      description: 'Solar, wind, and other clean energy sources',
      articles: 4,
      videos: 6,
      quizzes: 3
    },
    {
      id: 'forests',
      title: 'Forest Conservation',
      icon: TreePine,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      description: 'Protecting our forests and planting for the future',
      articles: 6,
      videos: 4,
      quizzes: 2
    },
    {
      id: 'recycling',
      title: 'Waste & Recycling',
      icon: Recycle,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      description: 'Reducing waste and creating a circular economy',
      articles: 7,
      videos: 5,
      quizzes: 4
    }
  ];

  const featuredContent = [
    {
      id: 1,
      title: 'How One Tree Can Save the World',
      type: 'video',
      duration: '5:32',
      thumbnail: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Discover the amazing superpowers of trees and how they fight climate change!',
      difficulty: 'Beginner',
      rating: 4.8,
      views: '12.5K'
    },
    {
      id: 2,
      title: 'The Journey of a Plastic Bottle',
      type: 'interactive',
      duration: '8 min',
      thumbnail: 'https://images.pexels.com/photos/3786011/pexels-photo-3786011.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Follow a plastic bottle through its lifecycle and learn about recycling.',
      difficulty: 'Intermediate',
      rating: 4.9,
      views: '8.7K'
    },
    {
      id: 3,
      title: 'Young Climate Heroes Around the World',
      type: 'article',
      duration: '6 min read',
      thumbnail: 'https://images.pexels.com/photos/6147094/pexels-photo-6147094.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Meet inspiring young people making a difference in environmental protection.',
      difficulty: 'All Levels',
      rating: 5.0,
      views: '15.2K'
    }
  ];

  const quizzes = [
    {
      title: 'Climate Change Quiz',
      questions: 10,
      difficulty: 'Medium',
      completed: false,
      score: null
    },
    {
      title: 'Renewable Energy Challenge',
      questions: 8,
      difficulty: 'Hard',
      completed: true,
      score: 85
    },
    {
      title: 'Recycling Master Quiz',
      questions: 12,
      difficulty: 'Easy',
      completed: false,
      score: null
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Eco-Knowledge Base</h1>
        <p className="text-gray-600">Learn, explore, and become an environmental expert!</p>
      </div>

      {/* Featured Content */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">🌟 Featured Content</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredContent.map((content) => (
            <Card key={content.id} className="overflow-hidden" hover>
              <div className="relative">
                <img 
                  src={content.thumbnail} 
                  alt={content.title}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Play className="w-8 h-8 text-white" />
                </div>
                <div className="absolute top-2 left-2">
                  <span className="bg-white bg-opacity-90 text-gray-800 px-2 py-1 rounded-full text-xs font-semibold">
                    {content.type}
                  </span>
                </div>
                <div className="absolute bottom-2 right-2">
                  <span className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                    {content.duration}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 mb-2">{content.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{content.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span>{content.difficulty}</span>
                  <div className="flex items-center">
                    <Star className="w-3 h-3 text-yellow-500 mr-1 fill-current" />
                    <span>{content.rating}</span>
                  </div>
                  <span>{content.views} views</span>
                </div>
                <Button variant="primary" size="sm" className="w-full">
                  Start Learning
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Learning Topics */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Learning Topics</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <Card 
                key={topic.id} 
                className={`p-6 cursor-pointer ${topic.bgColor} border-2 border-opacity-30`}
                hover
                onClick={() => setSelectedTopic(topic.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-white rounded-full shadow-md">
                      <Icon className={`w-6 h-6 ${topic.color}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{topic.title}</h3>
                      <p className="text-sm text-gray-600">{topic.description}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <BookOpen className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-semibold text-gray-700">{topic.articles}</span>
                    <span className="text-xs text-gray-500">articles</span>
                  </div>
                  <div className="flex items-center justify-center space-x-1">
                    <Video className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-semibold text-gray-700">{topic.videos}</span>
                    <span className="text-xs text-gray-500">videos</span>
                  </div>
                  <div className="flex items-center justify-center space-x-1">
                    <Image className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-semibold text-gray-700">{topic.quizzes}</span>
                    <span className="text-xs text-gray-500">quizzes</span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Interactive Quizzes */}
      <Card className="p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Test Your Knowledge</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {quizzes.map((quiz, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-800">{quiz.title}</h3>
                {quiz.completed && (
                  <div className="flex items-center text-green-600">
                    <Star className="w-4 h-4 mr-1 fill-current" />
                    <span className="text-sm font-semibold">{quiz.score}%</span>
                  </div>
                )}
              </div>
              
              <div className="text-sm text-gray-600 mb-4">
                <p>{quiz.questions} questions • {quiz.difficulty}</p>
              </div>
              
              <Button 
                variant={quiz.completed ? 'success' : 'primary'} 
                size="sm" 
                className="w-full"
              >
                {quiz.completed ? 'Retake Quiz' : 'Start Quiz'}
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Environmental Timeline */}
      <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">🌍 Climate Timeline</h2>
        <p className="text-gray-600 mb-4">
          Explore key moments in environmental history and see how we can shape the future!
        </p>
        <div className="space-y-4">
          <div className="flex items-center p-3 bg-white rounded-lg shadow-sm">
            <div className="w-4 h-4 bg-green-500 rounded-full mr-4"></div>
            <div>
              <h4 className="font-semibold text-gray-800">1970 - First Earth Day</h4>
              <p className="text-sm text-gray-600">20 million Americans participated in environmental demonstrations</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-white rounded-lg shadow-sm">
            <div className="w-4 h-4 bg-blue-500 rounded-full mr-4"></div>
            <div>
              <h4 className="font-semibold text-gray-800">1987 - Montreal Protocol</h4>
              <p className="text-sm text-gray-600">Global agreement to protect the ozone layer</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-white rounded-lg shadow-sm">
            <div className="w-4 h-4 bg-yellow-500 rounded-full mr-4"></div>
            <div>
              <h4 className="font-semibold text-gray-800">2015 - Paris Agreement</h4>
              <p className="text-sm text-gray-600">196 countries commit to limiting global warming</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg border-2 border-purple-200">
            <div className="w-4 h-4 bg-purple-500 rounded-full mr-4 animate-pulse"></div>
            <div>
              <h4 className="font-semibold text-gray-800">2025 - Your Impact Continues!</h4>
              <p className="text-sm text-gray-600">You're part of the solution - keep making a difference!</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};