import { Response } from 'express';
import Lesson from '../models/Lesson';
import UserProgress from '../models/UserProgress';
import { AuthRequest, LessonWithProgress } from '../types';
import logger from '../utils/logger';

export const getLessonsByTopic = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const userId = req.user?.id;
    const topicId = parseInt(req.params.topicId);

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const lessons = await Lesson.query()
      .where('topic_id', topicId)
      .orderBy('order_index');

    const lessonsWithProgress: LessonWithProgress[] = await Promise.all(
      lessons.map(async (lesson) => {
        const progress = await UserProgress.query()
          .where('lesson_id', lesson.id)
          .where('user_id', userId)
          .first();

        return {
          id: lesson.id,
          topic_id: lesson.topic_id,
          title: lesson.title,
          description: lesson.description,
          content: lesson.content,
          order_index: lesson.order_index,
          is_completed: lesson.is_completed,
          created_at: lesson.created_at,
          is_user_completed: !!progress,
          completed_at: progress?.completed_at,
        };
      })
    );

    return res.json({
      message: 'Lessons loaded successfully! 📚',
      lessons: lessonsWithProgress
    });
  } catch (error) {
    logger.error({ error }, 'Get lessons error');
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const getLessonById = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const userId = req.user?.id;
    const lessonId = parseInt(req.params.lessonId);

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const lesson = await Lesson.query().findById(lessonId);

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    const progress = await UserProgress.query()
      .where('lesson_id', lesson.id)
      .where('user_id', userId)
      .first();

    const lessonWithProgress: LessonWithProgress = {
      id: lesson.id,
      topic_id: lesson.topic_id,
      title: lesson.title,
      description: lesson.description,
      content: lesson.content,
      order_index: lesson.order_index,
      is_completed: lesson.is_completed,
      created_at: lesson.created_at,
      is_user_completed: !!progress,
      completed_at: progress?.completed_at,
    };

    return res.json({
      message: `Ready to learn: ${lesson.title}! 🎓`,
      lesson: lessonWithProgress
    });
  } catch (error) {
    logger.error({ error }, 'Get lesson error');
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const completeLesson = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const userId = req.user?.id;
    const lessonId = parseInt(req.params.lessonId);

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Check if lesson exists
    const lesson = await Lesson.query().findById(lessonId);

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    // Check if already completed
    const existingProgress = await UserProgress.query()
      .where('user_id', userId)
      .where('lesson_id', lessonId)
      .first();

    if (existingProgress) {
      return res.status(400).json({ error: 'Lesson already completed' });
    }

    // Mark lesson as completed
    const progress = await UserProgress.query().insert({
      user_id: userId,
      lesson_id: lessonId,
    });

    return res.json({
      message: 'Congratulations! You completed the lesson! 🎉✨',
      completed_at: progress.completed_at
    });
  } catch (error) {
    logger.error({ error }, 'Complete lesson error');
    return res.status(500).json({ error: 'Internal server error' });
  }
};
