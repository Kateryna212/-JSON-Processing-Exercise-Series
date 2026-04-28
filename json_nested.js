const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-nested') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        // Перевірка Edge Cases: наявність об'єкта user та масиву roles всередині нього
        if (
          !data.user || 
          !data.user.roles || 
          !Array.isArray(data.user.roles)
        ) {
          res.writeHead(422, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: "Invalid nested data" }));
        }

        const { name, roles } = data.user;

        // Формуємо результат
        const responseData = {
          name: name || "Anonymous", // Якщо імені немає, ставимо дефолтне (хоча зазвичай воно є)
          roleCount: roles.length,
          // Перевіряємо, чи є рядок "admin" у масиві ролей
          isAdmin: roles.includes("admin")
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseData));

      } catch (error) {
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
