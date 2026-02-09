import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Post('initiate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Initiate a payment' })
  async initiate(
    @Request() req: any,
    @Body() body: { amount: number; phoneNumber: string; provider: 'MTN' | 'AIRTEL'; subscriptionType: string },
  ) {
    return this.paymentsService.initiatePayment(
      req.user.sub,
      body.amount,
      body.phoneNumber,
      body.provider,
      body.subscriptionType,
    );
  }

  @Post(':paymentId/verify')
  @ApiOperation({ summary: 'Verify a payment' })
  async verify(
    @Param('paymentId') paymentId: string,
    @Body() body: { transactionId: string },
  ) {
    return this.paymentsService.verifyPayment(paymentId, body.transactionId);
  }

  @Get('my-payments')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user payments' })
  async getMyPayments(@Request() req: any) {
    return this.paymentsService.getUserPayments(req.user.sub);
  }

  @Get('subscriptions')
  @ApiOperation({ summary: 'Get available subscriptions' })
  async getSubscriptions() {
    return [
      { type: 'MONTHLY', amount: 50000, duration: 30, features: ['Unlimited swipes', 'See who liked you'] },
      { type: 'QUARTERLY', amount: 120000, duration: 90, features: ['All monthly features', 'Priority likes'] },
      { type: 'YEARLY', amount: 400000, duration: 365, features: ['All features', '1 month free'] },
    ];
  }
}

