import { Router } from 'express';
import { getLessonsByTopic, getLessonById, completeLesson } from '../controllers/lessonController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All lesson routes require authentication
router.use(authenticateToken);

router.get('/topic/:topicId', getLessonsByTopic);
router.get('/:lessonId', getLessonById);
router.post('/:lessonId/complete', completeLesson);

export default router;
