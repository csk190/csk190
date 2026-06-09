import { NextResponse } from 'next/server';

const topics = [
  // Science
  'The Water Cycle',
  'Photosynthesis',
  'Solar System',
  'Climate Change',
  'Human Brain',
  'Dinosaurs',
  'Renewable Energy',
  'Ocean Life',

  // History & Culture
  'Ancient Egypt',
  'The Renaissance',
  'Industrial Revolution',
  'Space Exploration',
  'Olympic Games',
  'Traditional Festivals',
  'World Cuisines',
  'Ancient Civilizations',

  // Technology
  'Artificial Intelligence',
  'Internet History',
  'Electric Vehicles',
  'Smartphones',
  'Virtual Reality',
  'Robotics',

  // Nature & Environment
  'Rainforests',
  'Endangered Species',
  'Mountains',
  'Coral Reefs',
  'Seasons',
  'Natural Disasters',

  // Society & Life
  'Healthy Habits',
  'Time Management',
  'Cultural Diversity',
  'Urban Planning',
  'Education Systems',
  'Communication Skills',

  // Arts
  'Classical Music',
  'Photography',
  'Modern Art',
  'Theater History',
  'Film Making',
  'Literature',
];

export async function GET() {
  const randomTopic = topics[Math.floor(Math.random() * topics.length)];
  return NextResponse.json({ topic: randomTopic });
}
