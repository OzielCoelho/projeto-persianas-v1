const http = require('http');

function reqJson(options, data) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let raw = '';
      res.setEncoding('utf8');
      res.on('data', (c) => raw += c);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try { resolve(JSON.parse(raw)); } catch (e) { resolve(raw); }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${raw}`));
        }
      });
    });
    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

(async () => {
  try {
    // 1) listar
    const optsGet = { hostname: '127.0.0.1', port: 4000, path: '/api/pedidos', method: 'GET' };
    let list = await reqJson(optsGet);
    if (!Array.isArray(list) || list.length === 0) {
      // criar
      const payload = { modelo: 'TesteFlow', largura: 100, altura: 200, cor: 'Branco', cliente: 'Script', telefone: '11999990000' };
      const optsPost = { hostname: '127.0.0.1', port: 4000, path: '/api/pedidos', method: 'POST', headers: { 'Content-Type': 'application/json' } };
      const created = await reqJson(optsPost, payload);
      console.log('Pedido criado:', created._id || created);
      list = await reqJson(optsGet);
    }
    console.log('Total pedidos:', Array.isArray(list) ? list.length : '??');
    const id = Array.isArray(list) && list[0] && list[0]._id ? list[0]._id : null;
    if (!id) {
      console.log('Não foi possível obter _id do primeiro pedido');
      process.exit(0);
    }
    console.log('Usando id:', id);
    const optsGetOne = { hostname: '127.0.0.1', port: 4000, path: `/api/pedidos/${id}`, method: 'GET' };
    const one = await reqJson(optsGetOne);
    console.log('Pedido:', JSON.stringify(one, null, 2));
  } catch (err) {
    console.error('Erro:', err.message || err);
    process.exit(1);
  }
})();
