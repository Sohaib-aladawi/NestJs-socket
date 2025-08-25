import { MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Socket, Server } from 'socket.io'

interface ChatMessage {
    text: string;
    sender?: string;
    timestamp?: string;
}

@WebSocketGateway(3002, { cors: { origin: '*' } })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {

    @WebSocketServer()
    server: Server;

    handleConnection(client: Socket) {

        console.log("New user connect...", client.id)


        client.broadcast.emit('user-join', {
            message: `User-joined the chat: ${client.id}`
        })

    }
    handleDisconnect(client: Socket) {

        console.log("User Disconnected...", client.id)
        client.broadcast.emit('user-leave', {
            message: `User-Leaved the chat: ${client.id}`
        })

    }

    @SubscribeMessage('newMessage')
    handleNewMessage(client: Socket, message: any) {
        try {
            console.log(message.text);
            const now = new Date();
            const hours = now.getHours() % 12 || 12;
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
            const day = now.getDate().toString().padStart(2, '0');
            const month = (now.getMonth() + 1).toString().padStart(2, '0');
            const timestamps = `${day}/${month} , ${hours}:${minutes} ${ampm}`;
            client.broadcast.emit('reply', {
                text: message,
                sender: client.id,
                timestamp : timestamps
            } as ChatMessage);
        } catch (error) {
            console.error('Error handling message:', error);
            client.emit('error', { message: 'Failed to process message' });
        }
    }


}