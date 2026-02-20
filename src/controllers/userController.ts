import { Request, Response } from 'express';
import { UserService } from '../services/userService';

interface AuthRequest extends Request {
    user?: { id: string };
}

export class UserController {
    private userService: UserService;

    constructor() {
        this.userService = new UserService();
    }

    public async register(req: Request, res: Response): Promise<void> {
        try {
            const user = await this.userService.register(req.body);
            res.status(201).json(user);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'An error occurred';
            res.status(400).json({ message });
        }
    }

    public async login(req: Request, res: Response): Promise<void> {
        try {
            const token = await this.userService.login(req.body);
            res.status(200).json({ token });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'An error occurred';
            res.status(401).json({ message });
        }
    }

    public async getProfile(req: AuthRequest, res: Response): Promise<void> {
        try {
            const user = await this.userService.getProfile(req.user!.id);
            res.status(200).json(user);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'An error occurred';
            res.status(404).json({ message });
        }
    }
}