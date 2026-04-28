const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-object') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        // Перевірка на наявність полів та тип даних віку (Edge Cases)
        if (
          !data.name || 
          data.age === undefined || 
          typeof data.age !== 'number'
        ) {
          res.writeHead(422, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: "Invalid data" }));
        }

        // Логіка обробки даних
        const responseData = {
          greeting: `Hello ${data.name}`,
          isAdult: data.age >= 18
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseData));

      } catch (error) {
        // Якщо JSON взагалі "битий"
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
