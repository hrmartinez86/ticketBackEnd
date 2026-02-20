import { Request, Response } from 'express';
import  ticketService   from '../services/ticketService';

class TicketController {
    async createTicket(req: Request, res: Response) {
        try {
            const ticketData = req.body;
            const newTicket = await ticketService.createTicket(ticketData);
            res.status(201).json(newTicket);
        } catch (error) {
            res.status(500).json({ message: 'Error creating ticket', error });
        }
    }

    async getAllTickets(req: Request, res: Response) {
        try {
            const tickets = await ticketService.getAllTickets();
            res.status(200).json(tickets);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving tickets', error });
        }
    }

    async getTicketById(req: Request, res: Response) {
        try {
            const ticketId = parseInt(req.params.id, 10);
            const ticket = await ticketService.getTicketById(ticketId);
            if (ticket) {
                res.status(200).json(ticket);
            } else {
                res.status(404).json({ message: 'Ticket not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving ticket', error });
        }
    }

    async updateTicket(req: Request, res: Response) {
        try {
            const ticketId = parseInt(req.params.id, 10);
            const updatedData = req.body;
            const updatedTicket = await ticketService.updateTicket(ticketId, updatedData);
            if (updatedTicket) {
                res.status(200).json(updatedTicket);
            } else {
                res.status(404).json({ message: 'Ticket not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error updating ticket', error });
        }
    }

    async deleteTicket(req: Request, res: Response) {
        try {
            const ticketId = parseInt(req.params.id, 10);
            const deleted = await ticketService.deleteTicket(ticketId);
            if (deleted) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Ticket not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error deleting ticket', error });
        }
    }
}

export default new TicketController();