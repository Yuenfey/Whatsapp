import whatsappService from './whatsappService.js';

//manejador de mensajes, hay que tener en cuenta que hay tipos de mensajes
class MessageHandler {
    async handleIncomingMessage(message, senderInfo) {
        if (message?.type === 'text') {
            const incomingMessage = message.text.body.toLowerCase().trim();

            if (this.isGreeting(incomingMessage)){
                await this.sendWelcomeMessage(message.from, message.id, senderInfo)
                await this.sendWelcomeMenu(message.from)
            }else{                
                const response = `Echo: ${message.text.body}`;
                await whatsappService.sendMessage(message.from, response, message.id);
            }
            await whatsappService.markAsRead(message.id);            
        } else if (message?.type === 'interactive') {
            const option = message?.interactive?.button_reply?.title.toLowerCase().trim();
            await this.handleMenuOption(message.from, option );
            await whatsappService.markAsRead(message.id);
        }
    }

    isGreeting(message) {
        const greetings = ["hola","holaa","holaaa","hello","hi","hey","buenas","buenas tardes","buenos dias","buen día","buen dia","buenas noches","saludos","que tal","qué tal","como estas","cómo estás","como va","cómo va","hay alguien","alguien ahi","alguien ahí","están?","estas?","estás?","buenas buenas","holi","holis","holiss","ola","olaa","ola buenas","ey","eyy","eyyy","yo","prueba","test","inicio","start"];

        return greetings.some(greetings => message.includes(greetings));
    }

    getSenderName(senderInfo) {
        return senderInfo.profile?.name || senderInfo.wa_id || "";
    }

    async sendWelcomeMessage(to, messageId, senderInfo) {
        const name =this.getSenderName(senderInfo)
        const welcomeMessage = `Hola ${name} Bienvenido a nuestro servicio de conservas online.\n\n ¿En que puedo ayudarte hoy?`;
        await whatsappService.sendMessage(to, welcomeMessage, messageId)
    }

    async sendWelcomeMenu(to) {
        const menuMessage = "Elige una opción:";
        const buttons = [
            {
                type: 'reply',
                reply: {
                    id: 'option_1', title: 'Agendar cita'
                }       
            },
            {
                type: 'reply',
                reply: {
                    id: 'option_2', title: 'Consultar'
                } 
            },
            {
                type: 'reply',
                reply: {
                    id: 'option_3', title: 'ubicación'
                } 
            },
        ]
        await whatsappService.sendInteractiveButtons(to, menuMessage, buttons);
    }

    async handleMenuOption(to, option) {
        let response;
        switch (option) {
            case 'agendar':
                response = "agendar cita";
                break
            case 'consultar':
                response = "realiza tu consulta";
            break
            case 'ubicación':
                response = "esta es nuestra ubicacion"
                break
            default:
                response = "no entendi tu seleccion, por favor elige una de las opciones del menú"
        }
        await whatsappService.sendMessage(to, response);
    }
}

export default new MessageHandler()