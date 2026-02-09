import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('messages')
@Controller('messages')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class MessagesController {
  constructor(private messagesService: MessagesService) {}

  @Post(':matchId')
  @ApiOperation({ summary: 'Send a message' })
  async create(
    @Param('matchId') matchId: string,
    @Request() req: any,
    @Body() body: { content: string },
  ) {
    return this.messagesService.create(matchId, req.user.sub, body.content);
  }

  @Get(':matchId')
  @ApiOperation({ summary: 'Get messages for a match' })
  async getMessages(@Param('matchId') matchId: string) {
    return this.messagesService.getMessages(matchId);
  }
}

