import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SwipesService } from './swipes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('swipes')
@Controller('swipes')
export class SwipesController {
  constructor(private swipesService: SwipesService) {}

  @Post('like')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Like a user' })
  async like(@Request() req: any, @Body() body: { targetUserId: string }) {
    return this.swipesService.like(req.user.sub, body.targetUserId);
  }

  @Post('pass')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Pass on a user' })
  async pass(@Request() req: any, @Body() body: { targetUserId: string }) {
    return this.swipesService.pass(req.user.sub, body.targetUserId);
  }

  @Post('super-like')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Super like a user' })
  async superLike(@Request() req: any, @Body() body: { targetUserId: string }) {
    return this.swipesService.superLike(req.user.sub, body.targetUserId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user swipes' })
  async getMySwipes(@Request() req: any) {
    return this.swipesService.getUserSwipes(req.user.sub);
  }
}

