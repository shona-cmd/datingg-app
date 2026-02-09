import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class MessagesGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { matchId: string },
  ) {
    client.join(data.matchId);
  }

  @SubscribeMessage('sendMessage')
  handleMessage(
    @MessageBody() data: { matchId: string; message: any },
  ) {
    this.server.to(data.matchId).emit('newMessage', data.message);
  }

  @SubscribeMessage('typing')
  handleTyping(
    @MessageBody() data: { matchId: string; userId: string },
  ) {
    this.server.to(data.matchId).emit('userTyping', data.userId);
  }

  @SubscribeMessage('stopTyping')
  handleStopTyping(
    @MessageBody() data: { matchId: string; userId: string },
  ) {
    this.server.to(data.matchId).emit('userStopTyping', data.userId);
  }
}

