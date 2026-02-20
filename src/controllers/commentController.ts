import { Request, Response } from 'express';
import Comment from '../models/Comment';

export class CommentController {
    // Method to add a new comment
    async addComment(req: Request, res: Response) {
        try {
            const { content, ticketId, userId } = req.body;
            const newComment = await Comment.create({ content, ticketId, userId });
            res.status(201).json(newComment);
        } catch (error) {
            res.status(500).json({ message: 'Error adding comment', error });
        }
    }

    // Method to retrieve comments for a specific ticket
    async getComments(req: Request, res: Response) {
        try {
            const { ticketId } = req.params;
            const comments = await Comment.findAll({ where: { ticketId } });
            res.status(200).json(comments);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving comments', error });
        }
    }

    // Method to delete a comment
    async deleteComment(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deletedComment = await Comment.destroy({ where: { id } });
            if (deletedComment) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Comment not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error deleting comment', error });
        }
    }
}