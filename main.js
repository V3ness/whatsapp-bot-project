// Import the necessary modules
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Create a new WhatsApp client instance
const client = new Client({
    // Local auth
    authStrategy: new LocalAuth({
        dataPath: 'auth_session_stored'
    })
});

// When the client is ready, run this code (only once)
client.once('ready', () => {
    console.log('WhatsApp client is ready!');
});

// Listen for QR code generation
client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true});
    console.log('QR RECEIVED', qr);
});

client.on('message_create', message => {
    console.log('Message received:', message.body);
    if (message.body === '!ping') {
        // sending a new message to the same chat
        client.sendMessage(message.from, '!pong');
        // directly replying to the message
        message.reply('!pong');
    }
});

// If bot disconnected, let me know
client.on('disconnected', (reason) => {
    console.log('Client has been disconnected,', reason)
});

// Start your client
client.initialize();
