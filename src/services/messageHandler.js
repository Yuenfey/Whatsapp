import whatsappService from './whatsappService.js';

//manejador de mensajes, hay que tener en cuenta que hay tipos de mensajes
class MessageHandler {
    async handleIncomingMessage(message, senderInfo) {
        if (message?.type === 'text') {
            const incomingMessage = message.text.body.toLowerCase().trim();

            if (this.isGreeting(incomingMessage)){
                await this.sendWelcomeMessage(message.from, message.id, senderInfo)
            }else{                
                const response = `Echo: ${message.text.body}`;
                await whatsappService.sendMessage(message.from, response, message.id);
            }
            await whatsappService.markAsRead(message.id);            
        }
    }

    isGreeting(message) {
        const greetings = ["hola","holaa","holaaa","hello","hi","hey","buenas","buenas tardes","buenos dias","buen día","buen dia","buenas noches","saludos","que tal","qué tal","como estas","cómo estás","como va","cómo va","hay alguien","alguien ahi","alguien ahí","están?","estas?","estás?","buenas buenas","holi","holis","holiss","ola","olaa","ola buenas","ey","eyy","eyyy","yo","prueba","test","inicio","start"];

        return greetings.includes(message);
    }

    getSenderName(senderInfo) {
        return senderInfo.profile?.name || senderInfo.wa_id || "";
    }

    async sendWelcomeMessage(to, messageId, senderInfo) {
        const name =this.getSenderName(senderInfo)
        const welcomeMessage = `Hola ${name} Bienvenido a nuestro servicio de conservas online.\n\n ¿En que puedo ayudarte hoy?`;
        await whatsappService.sendMessage(to, welcomeMessage, messageId)
    }
}

export default new MessageHandler()