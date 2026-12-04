import { Module } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { TicketsController } from './tickets.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  controllers: [TicketsController],
  providers: [TicketsService],
  imports:[PrismaModule]
})
export class TicketsModule {}
