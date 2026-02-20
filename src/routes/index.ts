import { Router } from 'express';
import ticketRoutes from './ticketRoutes';
import userRoutes from './userRoutes';
import commentRoutes from './commentRoutes';

const router = Router();

router.use('/tickets', ticketRoutes);
router.use('/users', userRoutes);
router.use('/comments', commentRoutes);

export default router;