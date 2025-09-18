import { User, Quest, Achievement, LeaderboardEntry, EcoImpact } from '../types';

export const currentUser: User = {
  id: '1',
  name: 'Alex Green',
  avatar: {
    hairStyle: 'leafy-crown',
    hairColor: 'forest-green',
    outfit: 'eco-warrior-jacket',
    accessories: ['recycling-badge', 'tree-pendant'],
    superpower: 'plant-growth'
  },
  level: 12,
  totalPoints: 2450,
  ecoImpact: {
    treesPlanted: 15,
    plasticCleaned: 8.5,
    energySaved: 120,
    co2Reduced: 45,
    waterSaved: 200
  },
  achievements: [],
  joinedDate: new Date('2024-01-15')
};

export const availableQuests: Quest[] = [
  {
    id: '1',
    title: 'Plant a Tree Buddy',
    description: 'Plant a tree in your backyard or local park and watch it grow!',
    category: 'planting',
    difficulty: 'seedling',
    estimatedTime: 30,
    ecoPoints: 100,
    zone: 'forest',
    requirements: ['Get parent permission', 'Find suitable location', 'Take before/after photos'],
    isCompleted: false,
    isLocked: false
  },
  {
    id: '2',
    title: 'Plastic Beach Cleanup',
    description: 'Join the fight against ocean pollution by cleaning up plastic waste!',
    category: 'cleaning',
    difficulty: 'sapling',
    estimatedTime: 60,
    ecoPoints: 200,
    zone: 'ocean',
    requirements: ['Bring gloves and bags', 'Take safety precautions', 'Document your cleanup'],
    isCompleted: true,
    isLocked: false
  },
  {
    id: '3',
    title: 'Energy Detective Mission',
    description: 'Investigate energy waste in your home and become an efficiency expert!',
    category: 'energy',
    difficulty: 'mighty-oak',
    estimatedTime: 120,
    ecoPoints: 300,
    zone: 'city',
    requirements: ['Energy audit checklist', 'Family cooperation', 'Before/after measurements'],
    isCompleted: false,
    isLocked: false
  }
];

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Completed your very first eco-quest!',
    icon: 'seedling',
    category: 'tree-whisperer',
    rarity: 'common',
    unlockedAt: new Date('2024-01-20')
  },
  {
    id: '2',
    title: 'Ocean Guardian',
    description: 'Cleaned up 10kg of ocean plastic waste!',
    icon: 'waves',
    category: 'ocean-protector',
    rarity: 'rare',
    unlockedAt: new Date('2024-02-15')
  }
];

export const globalStats = {
  totalTreesPlanted: 125847,
  totalPlasticCleaned: 8429,
  totalEnergySaved: 245891,
  activeHeroes: 15623
};

export const leaderboard: LeaderboardEntry[] = [
  {
    user: { ...currentUser, name: 'Sophia TreeHugger', totalPoints: 3200 },
    rank: 1,
    weeklyPoints: 450,
    monthlyPoints: 1200
  },
  {
    user: { ...currentUser, name: 'Marcus OceanSaver', totalPoints: 2950 },
    rank: 2,
    weeklyPoints: 380,
    monthlyPoints: 980
  },
  {
    user: currentUser,
    rank: 3,
    weeklyPoints: 320,
    monthlyPoints: 850
  }
];