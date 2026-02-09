import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentsService {
  private adminPhoneNumber = '0761485613';

  constructor(private prisma: PrismaService) {}

  async initiatePayment(
    userId: string,
    amount: number,
    phoneNumber: string,
    provider: 'MTN' | 'AIRTEL',
    subscriptionType: string,
  ) {
    const payment = await this.prisma.payment.create({
      data: {
        userId,
        amount,
        phoneNumber,
        provider,
        type: subscriptionType,
        status: 'PENDING',
      },
    });

    return {
      paymentId: payment.id,
      amount,
      adminNumber: this.adminPhoneNumber,
      instructions: `Please send UGX ${amount} to ${this.adminPhoneNumber} (${provider}) and we'll verify your payment.`,
      message: `Payment initiated. Send ${amount} UGX to ${this.adminPhoneNumber} via ${provider} Mobile Money`,
    };
  }

  async verifyPayment(paymentId: string, transactionId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
    });

    if (!payment) {
      throw new BadRequestException('Payment not found');
    }

    const updatedPayment = await this.prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: 'COMPLETED',
        transactionId,
      },
    });

    if (payment.type === 'PREMIUM_MONTHLY') {
      await this.prisma.user.update({
        where: { id: payment.userId },
        data: {
          isPremium: true,
          premiumExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      });
    }

    return {
      success: true,
      payment: updatedPayment,
      message: 'Payment verified successfully',
    };
  }

  async getUserPayments(userId: string) {
    return this.prisma.payment.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getAllPayments() {
    return this.prisma.payment.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async createSubscription(userId: string, type: string, amount: number) {
    const subscriptions = {
      MONTHLY: { amount: 50000, duration: 30 },
      QUARTERLY: { amount: 120000, duration: 90 },
      YEARLY: { amount: 400000, duration: 365 },
    };

    const sub = subscriptions[type as keyof typeof subscriptions];
    if (!sub) {
      throw new BadRequestException('Invalid subscription type');
    }

    return {
      type,
      amount: sub.amount,
      duration: sub.duration,
      features: [
        'Unlimited swipes',
        'See who liked you',
        'Advanced filters',
        'Ad-free experience',
        'Premium badges',
      ],
    };
  }
}

