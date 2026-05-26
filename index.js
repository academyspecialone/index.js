const { create } = require('@open-wa/wa-automate');

create({
  sessionId: 'specialone',
  multiDevice: true,
  qrTimeout: 0,
  authTimeout: 0,
  headless: true
}).then(client => start(client));

function start(client){

  client.onMessage(async message => {

    const text = message.body.toLowerCase();

    if(text.includes('hola') || text.includes('buenas')){
      return client.sendText(
        message.from,
        `👋 Hola, soy el asistente de Special One Academy.

Puedo ayudarte con:

⚽ Programas
📍 Ubicación
📅 Clínics y experiencias
🌍 International Experience
📲 Contacto

Escribe lo que necesitas.`
      );
    }

    if(text.includes('programa')){
      return client.sendText(
        message.from,
        `Special One Academy cuenta con:

⚽ Special One Training
🌍 Special One Experience
✈️ Special One International Experience

¿Sobre cuál quieres información?`
      );
    }

    if(text.includes('ubicacion') || text.includes('donde')){
      return client.sendText(
        message.from,
        `📍 Nuestra sede principal es Club Río Grande, Mairena del Aljarafe (Sevilla).

Algunas experiencias o clínics pueden desarrollarse en otras instalaciones según organización.`
      );
    }

    if(text.includes('international')){
      return client.sendText(
        message.from,
        `🌍 Special One International Experience está dirigida a jugadores internacionales que buscan vivir una experiencia formativa dentro del fútbol español.`
      );
    }

  });

}
