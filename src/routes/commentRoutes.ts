import { Router } from 'express';
import { CommentController } from '../controllers/commentController';

const router = Router();
const commentController = new CommentController();

// Route to add a comment
router.post('/:ticketId/comments', commentController.addComment);

// Route to get comments for a ticket
router.get('/:ticketId/comments', commentController.getComments);

// Route to delete a comment
router.delete('/comments/:commentId', commentController.deleteComment);

export default router;