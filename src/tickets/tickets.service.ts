import { Injectable } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { UpdateTicketDto } from './dto/update-ticket.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TicketsService {
  constructor(private readonly db:PrismaService){
  }

  create(createTicketDto: CreateTicketDto) {
    return this.db.speedingTicket.create({data:createTicketDto})
  }

  findAll() {
    return `This action returns all tickets`;
  }

  findOne(id: number) {
    return `This action returns a #${id} ticket`;
  }

  update(id: number, updateTicketDto: UpdateTicketDto) {
    return this.db.speedingTicket.update({
      data:updateTicketDto,
      where:{id}
    })
  }

  remove(id: number) {
    return `This action removes a #${id} ticket`;
  }
}
