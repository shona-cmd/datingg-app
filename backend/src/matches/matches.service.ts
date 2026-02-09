import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchesService {
  constructor(private prisma: PrismaService) {}

  async create(userId1: string, userId2: string) {
    const existingMatch = await this.prisma.match.findFirst({
      where: {
        OR: [
          { userId1, userId2 },
          { userId1: userId2, userId2: userId1 },
        ],
      },
    });

    if (existingMatch) {
      return existingMatch;
    }

    return this.prisma.match.create({
      data: {
        userId1,
        userId2,
      },
    });
  }

  async findUserMatches(userId: string) {
    return this.prisma.match.findMany({
      where: {
        OR: [{ userId1: userId }, { userId2: userId }],
      },
      include: {
        user1: { include: { photos: true } },
        user2: { include: { photos: true } },
      },
    });
  }

  async delete(matchId: string) {
    return this.prisma.match.delete({ where: { id: matchId } });
  }
}

