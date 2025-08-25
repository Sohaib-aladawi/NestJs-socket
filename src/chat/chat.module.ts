import { Module } from '@nestjs/common';
import { ChatGateway } from './chat-getway';

@Module({
    providers: [ChatGateway],
})
export class ChatModule {}
