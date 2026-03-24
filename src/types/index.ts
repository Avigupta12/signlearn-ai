export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  daily_streak: number;
  total_attempts: number;
  total_correct: number;
  accuracy: number;
  last_practice_date: string;
  badges: string[];
  created_at: string;
  updated_at: string;
}

export interface PracticeSession {
  id: string;
  user_id: string;
  letter: string;
  confidence: number;
  is_correct: boolean;
  created_at: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: 'alphabet' | 'words' | 'phrases';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  video_url?: string;
  image_url?: string;
  content: LessonContent[];
  order: number;
  created_at: string;
}

export interface LessonContent {
  id: string;
  sign: string;
  video_url?: string;
  image_url?: string;
  description: string;
}

export interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

export interface GesturePrediction {
  letter: string;
  confidence: number;
}

