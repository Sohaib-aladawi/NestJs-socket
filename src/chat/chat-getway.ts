import { MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import {Socket, Server} from 'Socket.io'


@WebSocketGateway(3002,{cors:{origin:'*'}})
export class ChatGetway implements OnGatewayConnection, OnGatewayDisconnect {

    @WebSocketServer()
    server: Server;

    handleConnection(client: Socket) {

        console.log("New user connect...", client.id)


        client.broadcast.emit('user-join',{
            message : `User-joined the chat: ${client.id}`
        })
        
    }
    handleDisconnect(client: Socket) {

        console.log("User Disconnected...", client.id)
        client.broadcast.emit('user-leave',{
            message : `User-Leaved the chat: ${client.id}`
        })
        
    }

    @SubscribeMessage('newMessage') 
    handleNewMessage(client: Socket, message: any) {
        console.log(message);
        client.broadcast.emit('reply', {id :client.id, msg :message});
    

        // this.server.emit('reply', message)
    }


}