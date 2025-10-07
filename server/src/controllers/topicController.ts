import { Response } from 'express';
import Topic from '../models/Topic';
import Lesson from '../models/Lesson';
import UserProgress from '../models/UserProgress';
import { AuthRequest, TopicWithProgress } from '../types';
import logger from '../utils/logger';

export const getTopics = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const topics = await Topic.query();

    const topicsWithProgress: TopicWithProgress[] = await Promise.all(
      topics.map(async (topic) => {
        const lessons = await Lesson.query().where('topic_id', topic.id);
        const completedProgress = await UserProgress.query()
          .whereIn('lesson_id', lessons.map(l => l.id))
          .where('user_id', userId);

        const totalLessons = lessons.length;
        const completedLessons = completedProgress.length;
        const progressPercentage = totalLessons > 0 
          ? Math.round((completedLessons / totalLessons) * 100) 
          : 0;

        return {
          id: topic.id,
          title: topic.title,
          description: topic.description,
          icon: topic.icon,
          color: topic.color,
          created_at: topic.created_at,
          total_lessons: totalLessons,
          completed_lessons: completedLessons,
          progress_percentage: progressPercentage,
        };
      })
    );

    return res.json({
      message: 'Topics loaded successfully! 🎯',
      topics: topicsWithProgress
    });
  } catch (error) {
    logger.error({ error }, 'Get topics error');
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTopicById = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const userId = req.user?.id;
    const topicId = parseInt(req.params.id);

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const topic = await Topic.query().findById(topicId);

    if (!topic) {
      return res.status(404).json({ error: 'Topic not found' });
    }

    const lessons = await Lesson.query().where('topic_id', topic.id);
    const completedProgress = await UserProgress.query()
      .whereIn('lesson_id', lessons.map(l => l.id))
      .where('user_id', userId);

    const totalLessons = lessons.length;
    const completedLessons = completedProgress.length;
    const progressPercentage = totalLessons > 0 
      ? Math.round((completedLessons / totalLessons) * 100) 
      : 0;

    const topicWithProgress: TopicWithProgress = {
      id: topic.id,
      title: topic.title,
      description: topic.description,
      icon: topic.icon,
      color: topic.color,
      created_at: topic.created_at,
      total_lessons: totalLessons,
      completed_lessons: completedLessons,
      progress_percentage: progressPercentage,
    };

    return res.json({
      message: `Welcome to ${topic.title}! 🚀`,
      topic: topicWithProgress
    });
  } catch (error) {
    logger.error({ error }, 'Get topic error');
    return res.status(500).json({ error: 'Internal server error' });
  }
};
