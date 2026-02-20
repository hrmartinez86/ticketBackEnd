import { Router } from 'express';
import ticketController from '../controllers/ticketController';

const router = Router();

// Route to create a new ticket
router.post('/', ticketController.createTicket);

// Route to get all tickets
router.get('/', ticketController.getAllTickets);

// Route to get a ticket by ID
router.get('/:id', ticketController.getTicketById);

// Route to update a ticket by ID
router.put('/:id', ticketController.updateTicket);

// Route to delete a ticket by ID
router.delete('/:id', ticketController.deleteTicket);

export default router;