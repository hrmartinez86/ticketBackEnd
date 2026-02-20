import { Router } from 'express';
import { UserController } from '../controllers/userController';

const router = Router();
const userController = new UserController();

// User registration
router.post('/register', userController.register);

// User login
router.post('/login', userController.login);

// Get user profile
router.get('/profile', userController.getProfile);

// Update user profile
// router.put('/profile', userController.updateProfile);

// Delete user account
// router.delete('/profile', userController.deleteAccount);

export default router;