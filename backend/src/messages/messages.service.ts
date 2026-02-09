import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async create(matchId: string, senderId: string, content: string) {
    return this.prisma.message.create({
      data: {
        matchId,
        senderId,
        content,
      },
    });
  }

  async getMessages(matchId: string) {
    return this.prisma.message.findMany({
      where: { matchId },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: {
          select: { id: true, firstName: true, lastName: true },
        },
      },
    });
  }

  async markAsRead(messageIds: string[]) {
    return this.prisma.message.updateMany({
      where: { id: { in: messageIds } },
      data: { readAt: new Date() },
    });
  }

  async getUnreadCount(matchId: string, userId: string) {
    return this.prisma.message.count({
      where: {
        matchId,
        senderId: { not: userId },
        readAt: null,
      },
    });
  }
}

