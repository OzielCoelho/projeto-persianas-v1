const http = require('http');

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      const { statusCode } = res;
      let raw = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => raw += chunk);
      res.on('end', () => {
        if (statusCode >= 200 && statusCode < 300) {
          try { resolve(JSON.parse(raw)); } catch (e) { reject(e); }
        } else {
          reject(new Error(`HTTP ${statusCode}: ${raw}`));
        }
      });
    }).on('error', reject);
  });
}

(async () => {
  try {
    const data = await getJson('http://localhost:4000/api/pedidos');
    console.log(JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Fetch failed:', err.message || err);
    process.exit(1);
  }
})();
