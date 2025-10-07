import { Router } from 'express';
import { getTopics, getTopicById } from '../controllers/topicController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All topic routes require authentication
router.use(authenticateToken);

router.get('/', getTopics);
router.get('/:id', getTopicById);

export default router;
