const http = require('http');
const data = JSON.stringify({ modelo: 'TesteAutomatizado', largura: 120, altura: 150, cor: 'Branco', cliente: 'Usuario Teste', telefone: '11999990000' });

const options = {
  hostname: '127.0.0.1',
  port: 4000,
  path: '/api/pedidos',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};

const req = http.request(options, (res) => {
  let raw = '';
  res.setEncoding('utf8');
  res.on('data', (chunk) => raw += chunk);
  res.on('end', () => {
    console.log('STATUS', res.statusCode);
    try { console.log(JSON.parse(raw)); } catch(e) { console.log(raw); }
  });
});

req.on('error', (e) => { console.error('request error', e.message); process.exit(1); });
req.write(data);
req.end();
