const http = require('http');
const opts = { hostname: 'localhost', port: 4000, path: '/api/persianas', method: 'GET' };
const req = http.request(opts, res => {
  console.log('status', res.statusCode);
  let data=''; res.on('data', c=>data+=c); res.on('end', ()=>{ try{ const j=JSON.parse(data); console.log('items', Array.isArray(j)?j.length:j); }catch(e){ console.log('body', data.slice(0,400)); }});
});
req.on('error', e=> console.error('err', e.message));
req.end();
