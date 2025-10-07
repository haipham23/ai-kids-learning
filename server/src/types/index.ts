import { Request } from 'express';

export interface User {
  id: number;
  username: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface Topic {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  created_at: string;
}

export interface Lesson {
  id: number;
  topic_id: number;
  title: string;
  description: string;
  content: string;
  order_index: number;
  is_completed: boolean;
  created_at: string;
}

export interface UserProgress {
  id: number;
  user_id: number;
  lesson_id: number;
  completed_at: string;
}

export interface AuthRequest extends Request {
  user?: User;
}

export interface TopicWithProgress extends Topic {
  total_lessons: number;
  completed_lessons: number;
  progress_percentage: number;
}

export interface LessonWithProgress extends Lesson {
  is_user_completed: boolean;
  completed_at?: string;
}
