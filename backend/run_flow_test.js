const http = require('http');

function request(method, path, body){
  return new Promise((resolve,reject)=>{
    const opts = { hostname: 'localhost', port: 4000, path, method, headers: { 'Content-Type': 'application/json' } };
    const req = http.request(opts, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });
    req.on('error', err => reject(err));
    if(body) req.write(JSON.stringify(body));
    req.end();
  });
}

(async ()=>{
  try{
    console.log('Fetching /__routes...');
    const r1 = await request('GET','/__routes');
    console.log('routes status', r1.status);
    try{ console.log(JSON.parse(r1.body)); }catch(e){ console.log(r1.body); }
  }catch(e){ console.error('routes error', e.message); }

  try{
    console.log('\nPOST /api/auth/register');
    const payload = { name: 'AutoTester', email: 'autotest@local', password: 'senha123', birthDate: '1990-01-01' };
    const r2 = await request('POST','/api/auth/register', payload);
    console.log('register status', r2.status);
    console.log(r2.body);
  }catch(e){ console.error('register error', e.message); }

  try{
    console.log('\nPOST /api/auth/login');
    const r3 = await request('POST','/api/auth/login', { email: 'autotest@local', password: 'senha123' });
    console.log('login status', r3.status);
    console.log(r3.body);
  }catch(e){ console.error('login error', e.message); }

})();