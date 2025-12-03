(async ()=>{
  const fetch = (...args) => import('node-fetch').then(({default: f}) => f(...args));
  try{
    const r = await fetch('http://localhost:4000/__routes');
    const routes = await r.json();
    console.log('ROUTES:', routes);
  }catch(e){
    console.error('Erro listando rotas:', e.message || e);
  }

  try{
    const payload = { name: 'ScriptTest', email: 'scripttest@local', password: 'senha123', birthDate: '1991-02-03' };
    const r2 = await fetch('http://localhost:4000/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const text = await r2.text();
    console.log('POST /api/auth/register status', r2.status);
    console.log(text);
  }catch(e){
    console.error('Erro no POST:', e.message || e);
  }
})();