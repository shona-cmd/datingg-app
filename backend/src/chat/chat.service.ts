
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async getChatHistory(matchId: string) {
    return this.prisma.message.findMany({
      where: { matchId },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: {
          select: { id: true, firstName: true, lastName: true, avatar: true },
        },
      },
    });
  }

  async startChat(matchId: string, userId1: string, userId2: string) {
    return this.prisma.chatRoom.create({
      data: {
        matchId,
        participants: {
          connect: [{ id: userId1 }, { id: userId2 }],
        },
      },
    });
  }

  async getUserChatRooms(userId: string) {
    return this.prisma.chatRoom.findMany({
      where: {
        participants: {
          some: { id: userId },
        },
      },
      include: {
        participants: {
          select: { id: true, firstName: true, lastName: true, avatar: true },
        },
        lastMessage: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });
  }

  async sendMessage(matchId: string, senderId: string, content: string, type: string = 'TEXT') {
    return this.prisma.message.create({
      data: {
        matchId,
        senderId,
        content,
        type,
      },
    });
  }
}

