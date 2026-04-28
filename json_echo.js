const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Перевіряємо метод POST та шлях /json-echo
  if (req.method === 'POST' && req.url === '/json-echo') {
    let body = '';

    // Збираємо дані частинами
    req.on('data', chunk => {
      body += chunk.toString();
    });

    // Коли всі дані отримано
    req.on('end', () => {
      // Обробка порожнього тіла
      if (!body) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: "Invalid JSON" }));
      }

      try {
        // Пробуємо розпарсити JSON
        const parsedData = JSON.parse(body);

        // Повертаємо той самий об'єкт
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(parsedData));
      } catch (error) {
        // Якщо JSON некоректний
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);
