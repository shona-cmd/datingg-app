import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SwipesService {
  constructor(private prisma: PrismaService) {}

  async like(userId: string, targetUserId: string) {
    return this.prisma.swipe.create({
      data: {
        userId,
        targetUserId,
        type: 'LIKE',
      },
    });
  }

  async pass(userId: string, targetUserId: string) {
    return this.prisma.swipe.create({
      data: {
        userId,
        targetUserId,
        type: 'PASS',
      },
    });
  }

  async superLike(userId: string, targetUserId: string) {
    return this.prisma.swipe.create({
      data: {
        userId,
        targetUserId,
        type: 'SUPER_LIKE',
      },
    });
  }

  async hasLiked(userId: string, targetUserId: string) {
    const swipe = await this.prisma.swipe.findFirst({
      where: {
        userId,
        targetUserId,
        type: 'LIKE',
      },
    });
    return !!swipe;
  }

  async getUserSwipes(userId: string) {
    return this.prisma.swipe.findMany({
      where: { userId },
    });
  }
}

