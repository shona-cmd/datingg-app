
import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('chat')
@Controller('chat')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Get('rooms')
  @ApiOperation({ summary: 'Get user chat rooms' })
  async getMyChatRooms(@Request() req: any) {
    return this.chatService.getUserChatRooms(req.user.sub);
  }

  @Get('history/:matchId')
  @ApiOperation({ summary: 'Get chat history for a match' })
  async getChatHistory(@Param('matchId') matchId: string) {
    return this.chatService.getChatHistory(matchId);
  }

  @Post('message/:matchId')
  @ApiOperation({ summary: 'Send a message' })
  async sendMessage(
    @Param('matchId') matchId: string,
    @Request() req: any,
    @Body() body: { content: string; type?: string },
  ) {
    return this.chatService.sendMessage(matchId, req.user.sub, body.content, body.type);
  }
}

