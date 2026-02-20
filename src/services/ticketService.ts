import Ticket from '../models/Ticket';

class TicketService {
  async getAllTickets() {
    try {
        const tickets = await Ticket.findAll();
        return tickets;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error('Error retrieving tickets: ' + message);
    }
  }

  async getTicketById(id: number) {
    try {
        const ticket = await Ticket.findByPk(id);
        if (!ticket) {
            throw new Error('Ticket not found');
        }
        return ticket;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error('Error retrieving ticket: ' + message);
    }
  }

  async createTicket(data: any) {
    try {
        const ticket = await Ticket.create(data);
        return ticket;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error('Error creating ticket: ' + message);
    }
  }

  async updateTicket(id: number, data: any) {
    try {
        const ticket = await Ticket.findByPk(id);
        if (!ticket) {
            throw new Error('Ticket not found');
        }
        await ticket.update(data);
        return ticket;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error('Error updating ticket: ' + message);
    }
  }

  async deleteTicket(id: number) {
    try {
        const ticket = await Ticket.findByPk(id);
        if (!ticket) {
            throw new Error('Ticket not found');
        }
        await ticket.destroy();
        return { message: 'Ticket deleted successfully' };
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error('Error deleting ticket: ' + message);
    }
  }
}

export default new TicketService();