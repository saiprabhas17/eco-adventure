export interface User {
  id: string;
  name: string;
  avatar: Avatar;
  level: number;
  totalPoints: number;
  ecoImpact: EcoImpact;
  achievements: Achievement[];
  joinedDate: Date;
}

export interface Avatar {
  hairStyle: string;
  hairColor: string;
  outfit: string;
  accessories: string[];
  superpower: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  difficulty: Difficulty;
  estimatedTime: number;
  ecoPoints: number;
  zone: Zone;
  requirements: string[];
  isCompleted: boolean;
  isLocked: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  rarity: 'common' | 'rare' | 'legendary';
  unlockedAt?: Date;
}

export interface EcoImpact {
  treesPlanted: number;
  plasticCleaned: number; // in kg
  energySaved: number; // in kWh
  co2Reduced: number; // in kg
  waterSaved: number; // in liters
}

export type QuestCategory = 'planting' | 'cleaning' | 'recycling' | 'energy' | 'water' | 'education';
export type Difficulty = 'seedling' | 'sapling' | 'mighty-oak';
export type Zone = 'forest' | 'ocean' | 'city' | 'recycling' | 'garden';
export type AchievementCategory = 'tree-whisperer' | 'waste-warrior' | 'energy-saver' | 'ocean-protector' | 'eco-educator';

export interface LeaderboardEntry {
  user: User;
  rank: number;
  weeklyPoints: number;
  monthlyPoints: number;
}